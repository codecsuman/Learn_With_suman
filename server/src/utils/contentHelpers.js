import { HttpError, badRequest, invalidId } from './httpError.js';
import { isObjectId } from './normalize.js';

export const validationError = (fields, message = 'Some fields are invalid.') =>
  badRequest('VALIDATION_ERROR', message, { fields });

export const duplicateError = (field, message) =>
  new HttpError(409, 'DUPLICATE', message, { fields: { [field]: message } });

export const hasChildrenError = (recordLabel, childLabel, count) =>
  new HttpError(
    409,
    'HAS_CHILDREN',
    `This ${recordLabel} still has ${count} ${childLabel}${count === 1 ? '' : 's'}. Delete or move ${count === 1 ? 'it' : 'them'} first.`,
    { count },
  );

/** Trimmed, required text with a maximum length. */
export function requiredText(value, field, { label, max, min = 1 }) {
  if (typeof value !== 'string') throw validationError({ [field]: `${label} is required.` });
  const text = value.trim();
  if (text.length < min) throw validationError({ [field]: `${label} is required.` });
  if (max && text.length > max) {
    throw validationError({ [field]: `${label} must be ${max} characters or fewer.` });
  }
  return text;
}

/** Trimmed optional text. Returns undefined when the field was not sent. */
export function optionalText(value, field, { label, max }) {
  if (value === undefined) return undefined;
  if (typeof value !== 'string') throw validationError({ [field]: `${label} must be text.` });
  const text = value.trim();
  if (max && text.length > max) {
    throw validationError({ [field]: `${label} must be ${max} characters or fewer.` });
  }
  return text;
}

export function optionalOrder(value, field = 'order') {
  if (value === undefined) return undefined;
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) {
    throw validationError({ [field]: 'Order must be a non-negative number.' });
  }
  return Math.trunc(number);
}

/** Append position inside one sibling group. */
export async function nextOrder(Model, filter) {
  const last = await Model.findOne(filter).select('order').sort({ order: -1, _id: -1 }).lean();
  return last ? (last.order ?? 0) + 1 : 0;
}

/** Rejects a PATCH that changes nothing, instead of silently saving. */
export function ensureAtLeastOne(body, keys) {
  const present = keys.filter((key) => body?.[key] !== undefined);
  if (present.length === 0) {
    throw validationError(
      { body: `Provide at least one of: ${keys.join(', ')}.` },
      'Nothing to update.',
    );
  }
}

export function parseOrderedIds(value, field = 'orderedIds') {
  if (!Array.isArray(value) || value.length === 0) {
    throw validationError({ [field]: 'Provide the ids to reorder.' });
  }
  const ids = value.map((id) => String(id));
  if (ids.some((id) => !isObjectId(id))) throw invalidId(field);
  if (new Set(ids).size !== ids.length) {
    throw validationError({ [field]: 'Ids must be unique.' });
  }
  return ids;
}

/** The reorder payload must be exactly the current sibling set — no adds, no drops. */
export function assertSameSet(providedIds, existingIds, field = 'orderedIds') {
  const existing = new Set(existingIds);
  const complete = providedIds.length === existing.size && providedIds.every((id) => existing.has(id));
  if (!complete) {
    throw badRequest(
      'INVALID_ORDER',
      'The order list must contain every sibling exactly once.',
      { fields: { [field]: 'Reload the list and try again.' } },
    );
  }
}

/** order = index, in one round trip. */
export async function applyOrder(Model, orderedIds) {
  await Model.bulkWrite(
    orderedIds.map((id, index) => ({
      updateOne: { filter: { _id: id }, update: { $set: { order: index } } },
    })),
    { ordered: true },
  );
}
