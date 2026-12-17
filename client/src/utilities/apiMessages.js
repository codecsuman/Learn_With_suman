/** Turns an ApiError into the most specific message available. */
export function messageFor(error) {
  const fields = error?.details?.fields;
  if (fields && typeof fields === 'object') {
    const first = Object.values(fields).find((value) => typeof value === 'string' && value.trim());
    if (first) return first;
  }
  return error?.message ?? 'Something went wrong. Please try again.';
}

/** Field-level errors for forms, shaped as `{ field: message }`. */
export function fieldErrors(error) {
  const fields = error?.details?.fields;
  return fields && typeof fields === 'object' ? fields : {};
}
