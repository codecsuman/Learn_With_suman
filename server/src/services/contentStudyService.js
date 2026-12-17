import { contentRegistry, sortContent } from '../content/contentRegistry.js';
import { ContentStudyState } from '../models/ContentStudyState.js';
import { invalidId, notFound } from '../utils/httpError.js';

export const CONTENT_ID_PATTERN = /^file:[a-z0-9][a-z0-9-]{0,119}$/;

export function isContentId(value) {
  return CONTENT_ID_PATTERN.test(String(value ?? ''));
}

export function assertContentId(value) {
  if (!isContentId(value)) throw invalidId('contentId');
  return value;
}

/** Refresh the registry and return one published file article, or 404. */
export async function getPublishedArticle(contentId) {
  assertContentId(contentId);
  await contentRegistry.refresh();
  const entity = contentRegistry.entities.get(contentId);
  if (!entity || entity.kind !== 'article' || !contentRegistry.published(entity)) {
    throw notFound('That learning article does not exist.');
  }
  return entity;
}

/** Walk parentRef up to the course root. Returns [course, part?, module?, article?]. */
export function lineageOf(id, entities = contentRegistry.entities) {
  const map = entities instanceof Map ? entities : new Map(entities.map((e) => [e.id, e]));
  const chain = [];
  const visited = new Set();
  let current = map.get(id);
  while (current && !visited.has(current.id)) {
    visited.add(current.id);
    chain.unshift(current);
    current = current.parentRef ? map.get(current.parentRef) : null;
  }
  return chain;
}

export function articleContext(article, entities = contentRegistry.entities) {
  const chain = lineageOf(article.id, entities);
  const course = chain.find((entry) => entry.kind === 'skill') ?? null;
  const part = chain.find((entry) => entry.kind === 'part') ?? null;
  const module = chain.find((entry) => entry.kind === 'module') ?? null;
  return {
    course,
    part,
    module,
    href: course
      ? `/courses/${encodeURIComponent(course.id)}/articles/${encodeURIComponent(article.id)}`
      : `/courses`,
  };
}

export function contentStateDefault(contentId) {
  return {
    contentId,
    done: false,
    favorite: false,
    note: '',
    revisionResult: '',
    lastReviewedAt: null,
    updatedAt: null,
  };
}

/** Published articles currently visible to the public (respects draft ancestors). */
export async function listPublishedArticles({ bodies = false } = {}) {
  await contentRegistry.refresh();
  return contentRegistry.list({ bodies }).filter((entity) => entity.kind === 'article');
}

/**
 * Depth-first syllabus order. Each entry carries the article and its ancestor
 * chain `[course, part?, module, article]`. Sibling lists use the same
 * `order` + permanent-id tie-breaker as the course browser.
 */
export function flattenPublishedHierarchy(entities) {
  const ROOT = '__root__';
  const byParent = new Map();
  for (const entity of entities) {
    const key = entity.parentRef ?? ROOT;
    if (!byParent.has(key)) byParent.set(key, []);
    byParent.get(key).push(entity);
  }
  const output = [];
  const visited = new Set();
  const visit = (parentId, chain) => {
    const rows = (byParent.get(parentId) ?? []).slice().sort(sortContent);
    for (const entity of rows) {
      if (visited.has(entity.id)) continue;
      visited.add(entity.id);
      const nextChain = [...chain, entity];
      if (entity.kind === 'article') output.push({ article: entity, chain: nextChain });
      visit(entity.id, nextChain);
    }
  };
  visit(ROOT, []);
  return output;
}

/**
 * Progress rollup across published file articles (learning topics only;
 * `role: "reference"` source extracts never inflate totals).
 * Courses, parts and modules aggregate their own descendant topics.
 */
export async function loadContentProgress(ownerId) {
  await contentRegistry.refresh();
  const entities = contentRegistry.list();
  const byId = new Map(entities.map((entity) => [entity.id, entity]));
  const articles = entities.filter((entity) => entity.kind === 'article');
  const learning = articles.filter((entity) => entity.role !== 'reference');

  const states = await ContentStudyState.find({
    ownerId,
    $or: [{ done: true }, { favorite: true }],
  })
    .select('contentId done favorite')
    .lean();

  const doneSet = new Set(
    states.filter((state) => state.done).map((state) => state.contentId),
  );
  const favoriteSet = new Set(
    states.filter((state) => state.favorite).map((state) => state.contentId),
  );

  const doneContentIds = articles.filter((a) => doneSet.has(a.id)).map((a) => a.id);
  const favoriteContentIds = articles.filter((a) => favoriteSet.has(a.id)).map((a) => a.id);

  const rollups = new Map();
  const bucket = (id) => {
    if (!rollups.has(id)) rollups.set(id, { done: 0, total: 0 });
    return rollups.get(id);
  };

  for (const article of learning) {
    const chain = lineageOf(article.id, byId);
    const isDone = doneSet.has(article.id);
    // The article itself and every ancestor container counts it once.
    const targets = [article.id, ...chain.filter((e) => e.id !== article.id).map((e) => e.id)];
    for (const target of new Set(targets)) {
      const entry = bucket(target);
      entry.total += 1;
      if (isDone) entry.done += 1;
    }
  }

  const shape = (entity) => {
    const entry = rollups.get(entity.id) ?? { done: 0, total: 0 };
    return {
      id: entity.id,
      parentRef: entity.parentRef ?? null,
      title: entity.title,
      done: entry.done,
      total: entry.total,
      percent: entry.total ? Math.round((entry.done / entry.total) * 100) : 0,
    };
  };

  const ordered = [...entities].sort(sortContent);
  const total = learning.length;
  const done = learning.filter((article) => doneSet.has(article.id)).length;

  return {
    doneContentIds,
    favoriteContentIds,
    contentOverall: {
      done,
      total,
      percent: total ? Math.round((done / total) * 100) : 0,
    },
    courses: ordered.filter((e) => e.kind === 'skill').map(shape),
    parts: ordered.filter((e) => e.kind === 'part').map(shape),
    contentModules: ordered.filter((e) => e.kind === 'module').map(shape),
  };
}
