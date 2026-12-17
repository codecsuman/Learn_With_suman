import { sortContent } from './contentRegistry.js';

/** Counts actual planned articles, never recommended practice targets. No study writes. */
export function buildContentTracker(entities) {
  const children = new Map();
  for (const entity of entities) {
    const siblings = children.get(entity.parentRef) ?? [];
    siblings.push(entity);
    children.set(entity.parentRef, siblings);
  }
  const descendants = (id, visited = new Set()) => {
    if (visited.has(id)) return [];
    const next = new Set(visited).add(id);
    return (children.get(id) ?? []).sort(sortContent).flatMap(e => [e, ...descendants(e.id, next)]);
  };
  const summarize = items => {
    const articles = items.filter(e => e.kind === 'article' && e.role !== 'reference');
    const count = status => articles.filter(e => e.contentStatus === status).length;
    const publishedTopics = count('published');
    return {
      totalParts: items.filter(e => e.kind === 'part').length,
      totalModules: items.filter(e => e.kind === 'module').length,
      totalPlannedTopics: articles.length,
      referenceArticles: items.filter(e => e.kind === 'article' && e.role === 'reference').length,
      publishedTopics, pendingTopics: count('pending'), draftTopics: count('draft'),
      preparationPercentage: articles.length ? Math.round(publishedTopics / articles.length * 10000) / 100 : 0,
    };
  };
  const scopes = entities.filter(e => ['skill', 'part', 'module'].includes(e.kind)).map(e => ({
    id: e.id, title: e.title, kind: e.kind, parentRef: e.parentRef, ...summarize(descendants(e.id)),
  }));
  return { ...summarize(entities), scopes };
}
