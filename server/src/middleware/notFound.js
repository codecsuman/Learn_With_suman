import { routeNotFound } from '../utils/httpError.js';

export function notFoundHandler(req, _res, next) {
  next(routeNotFound(req.method, req.originalUrl));
}
