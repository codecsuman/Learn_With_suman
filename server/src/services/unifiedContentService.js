import { contentRegistry, sortContent } from '../content/contentRegistry.js';
import { Skill } from '../models/Skill.js';
import { Module } from '../models/Module.js';
import { Question } from '../models/Question.js';
import { invalidId, notFound } from '../utils/httpError.js';
import { isPublished } from './publishService.js';

export function validateContentId(id) {
  if (!/^(file:[a-z0-9][a-z0-9-]{0,119}|[a-f\d]{24})$/.test(id)) throw invalidId();
  return id;
}

/**
 * Merged file-based + database content list.
 * `owner: true` returns every database draft (for the admin views); otherwise
 * only items whose own publish flag and every parent's flag are published.
 */
export async function getContent({ owner = false, bodies = false } = {}) {
  await contentRegistry.refresh();
  const [skills, modules, questions] = await Promise.all([
    Skill.find().lean(),
    Module.find().lean(),
    Question.find().select(bodies ? 'title answer moduleId tags order published' : 'title moduleId tags order published').lean(),
  ]);

  const skillById = new Map(skills.map((skill) => [String(skill._id), skill]));
  const moduleById = new Map(modules.map((module) => [String(module._id), module]));

  const moduleVisible = (module) =>
    isPublished(module) && isPublished(skillById.get(String(module.skillId)));
  const questionVisible = (question) => {
    if (!isPublished(question)) return false;
    const module = moduleById.get(String(question.moduleId));
    return Boolean(module) && moduleVisible(module);
  };

  const normalize = (e, kind, parentRef) => ({
    id: String(e._id),
    title: e.title ?? e.name,
    description: e.description ?? '',
    order: e.order ?? 0,
    type: e.type,
    topic: e.topic ?? null,
    tags: e.tags ?? [],
    kind,
    parentRef,
    source: 'database',
    published: isPublished(e),
    capabilities: { editContent: true, deleteContent: true },
    ...(bodies && kind === 'article' ? { answerHtml: e.answer } : {}),
  });

  const fileEntities = contentRegistry
    .list({ owner, bodies })
    .map((e) => ({ ...e, topic: contentRegistry.topicOf(e) }));

  const databaseEntities = [
    ...skills
      .filter((skill) => owner || isPublished(skill))
      .map((e) => normalize(e, 'skill')),
    ...modules
      .filter((module) => owner || moduleVisible(module))
      .map((e) => normalize(e, 'module', String(e.skillId))),
    ...questions
      .filter((question) => owner || questionVisible(question))
      .map((e) => normalize(e, 'article', String(e.moduleId))),
  ];

  return [...fileEntities, ...databaseEntities].sort(sortContent);
}

function courseRootOf(entity, byId) {
  let current = entity;
  const visited = new Set();
  while (current?.parentRef && !visited.has(current.id)) {
    visited.add(current.id);
    const parent = byId.get(current.parentRef);
    if (!parent) break;
    current = parent;
  }
  return current?.kind === 'skill' ? current : null;
}

/**
 * Reading order for learning articles across the whole course: parts and
 * modules are walked in syllabus order so "Next topic" continues into the
 * next module/part instead of stopping when a module has a single lesson.
 * Unpublished file articles and source references stay out of the chain.
 */
function courseReadingOrder(courseId, all) {
  const children = new Map();
  for (const entity of all) {
    if (!entity.parentRef) continue;
    const siblings = children.get(entity.parentRef);
    if (siblings) siblings.push(entity);
    else children.set(entity.parentRef, [entity]);
  }
  const ordered = [];
  const visited = new Set([courseId]);
  const visit = (parentId) => {
    for (const child of (children.get(parentId) ?? []).slice().sort(sortContent)) {
      if (visited.has(child.id)) continue;
      visited.add(child.id);
      if (child.kind === 'article') {
        const available =
          child.role !== 'reference' &&
          (child.source !== 'file' ||
            contentRegistry.published(contentRegistry.entities.get(child.id)));
        if (available) ordered.push(child.id);
      } else {
        visit(child.id);
      }
    }
  };
  visit(courseId);
  return ordered;
}

export async function getContentById(id, { owner = false } = {}) {
  validateContentId(id);
  let all;
  if (id.startsWith('file:')) {
    await contentRegistry.refresh();
    all = contentRegistry.list({ owner });
  } else all = await getContent({ owner });
  const entity = all.find((e) => e.id === id);
  if (!entity) throw notFound('Content not found.');
  // Load only the selected body. Siblings and containers need metadata alone.
  if (entity.kind === 'article') {
    if (entity.source === 'file') {
      const stored = contentRegistry.entities.get(id);
      entity.answerHtml = stored.answerHtml;
      entity.plainText = stored.plainText;
    } else {
      const question = await Question.findById(id).select('answer').lean();
      if (!question) throw notFound('Content not found.');
      entity.answerHtml = question.answer;
    }
  }
  const isLearningArticle = entity.kind === 'article' && entity.role !== 'reference';
  const course = isLearningArticle
    ? courseRootOf(entity, new Map(all.map((item) => [item.id, item])))
    : null;
  const navIds = course
    ? courseReadingOrder(course.id, all)
    : all
        .filter(
          (e) =>
            e.parentRef === entity.parentRef &&
            e.kind === entity.kind &&
            (e.role === 'reference') === (entity.role === 'reference') &&
            (e.source !== 'file' || contentRegistry.published(contentRegistry.entities.get(e.id))),
        )
        .map((e) => e.id);
  const index = navIds.indexOf(id);
  return {
    ...entity,
    previousId: index > 0 ? navIds[index - 1] : null,
    nextId: index >= 0 && index < navIds.length - 1 ? navIds[index + 1] : null,
  };
}
