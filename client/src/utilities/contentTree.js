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
