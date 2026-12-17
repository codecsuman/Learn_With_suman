import mongoose from 'mongoose';

const OBJECT_ID_PATTERN = /^[a-f\d]{24}$/i;

export const isObjectId = (value) =>
  typeof value === 'string' && OBJECT_ID_PATTERN.test(value) && mongoose.isValidObjectId(value);

/** Lower-cased, whitespace-collapsed key used for duplicate detection. */
export function normalizeKey(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function normalizeTags(tags) {
  if (!Array.isArray(tags)) return [];
  const seen = new Set();
  const result = [];
  for (const raw of tags) {
    const tag = normalizeKey(raw);
    if (!tag || seen.has(tag)) continue;
    seen.add(tag);
    result.push(tag);
  }
  return result;
}

export const iso = (value) => (value ? new Date(value).toISOString() : null);

export const idOf = (value) => (value ? String(value) : null);
