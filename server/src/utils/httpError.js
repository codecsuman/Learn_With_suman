export class HttpError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.code = code;
    this.details = details;
    this.expose = status < 500;
  }
}

export const badRequest = (code, message, details) => new HttpError(400, code, message, details);

export const invalidId = (field = 'id') =>
  new HttpError(400, 'INVALID_ID', `"${field}" is not a valid id.`);

export const notFound = (message = 'The requested record does not exist.') =>
  new HttpError(404, 'NOT_FOUND', message);

export const routeNotFound = (method, path) =>
  new HttpError(404, 'ROUTE_NOT_FOUND', `No API route matches ${method} ${path}.`);

export const forbiddenOrigin = (origin) =>
  new HttpError(403, 'FORBIDDEN_ORIGIN', `Origin "${origin}" is not allowed to call this API.`);

export const unauthorized = (message = 'Sign in to continue.', code = 'UNAUTHORIZED') =>
  new HttpError(401, code, message);

export const authNotConfigured = () =>
  new HttpError(
    503,
    'AUTH_NOT_CONFIGURED',
    'Authentication is not configured. Add JWT_SECRET (32+ characters) to server/.env and restart the API.',
  );

export const dbUnavailable = () =>
  new HttpError(503, 'DB_UNAVAILABLE', 'MongoDB is not connected. Start MongoDB and retry.');
