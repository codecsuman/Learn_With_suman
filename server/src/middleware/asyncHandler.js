/**
 * Express 4 does not forward rejected promises to the error handler.
 * Every async route handler must be wrapped with this helper.
 */
export const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
