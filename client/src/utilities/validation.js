/** Lower-cased, whitespace-collapsed key matching server `normalizeKey`. */
export function normalizeKey(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/** Finds an existing item whose key matches `value`, excluding the record being edited. */
export function findDuplicate(items, value, { valueKey = 'title', excludeId = null } = {}) {
  const key = normalizeKey(value);
  if (!key) return null;
  return (
    (items ?? []).find(
      (item) =>
        (excludeId == null || String(item.id) !== String(excludeId)) &&
        normalizeKey(item?.[valueKey]) === key,
    ) ?? null
  );
}
