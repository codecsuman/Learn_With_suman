export const EMPTY_LIST = Object.freeze([]);
export const byOrder = (left, right) =>
  (left.order ?? 0) - (right.order ?? 0) || String(left.id).localeCompare(String(right.id));

export function buildTree(entities) {
  const byId = new Map(entities.map(entity => [entity.id, entity]));
  const children = new Map();
  for (const entity of entities) {
    if (!entity.parentRef) continue;
    const list = children.get(entity.parentRef) ?? [];
    list.push(entity);
    children.set(entity.parentRef, list);
  }
  for (const list of children.values()) list.sort(byOrder);
  return { byId, children };
}

export function descendantsOf(id, children, visited = new Set()) {
  if (visited.has(id)) return [];
  const next = new Set(visited).add(id);
  return (children.get(id) ?? []).flatMap(child => [child, ...descendantsOf(child.id, children, next)]);
}

/**
 * Learning topics that can be ticked in the study checklist: published learning
 * articles only. Source references, drafts and pending topics stay outside the
 * completion totals and do not get a checkbox.
 */
export function isMarkableTopic(entity) {
  if (!entity || entity.kind !== 'article' || entity.role === 'reference') return false;
  if (entity.source === 'file') {
    return !entity.contentStatus || entity.contentStatus === 'published';
  }
  return true;
}

export function markableTopicIds(id, children) {
  return descendantsOf(id, children).filter(isMarkableTopic).map((entity) => entity.id);
}
