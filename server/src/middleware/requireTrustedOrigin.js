import { env } from '../config/env.js';
import { forbiddenOrigin } from '../utils/httpError.js';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/**
 * Defence in depth on top of `SameSite=Lax` and the CORS allow-list.
 * Any state-changing request that carries an Origin header must come from an
 * allowed origin. Requests without an Origin header (PowerShell, tests) are
 * local tools, not cross-site browser requests.
 */
export function requireTrustedOrigin(req, _res, next) {
  if (SAFE_METHODS.has(req.method)) return next();

  const origin = req.get('origin');
  if (!origin) return next();
  if (env.allowedOrigins.includes(origin)) return next();

  return next(forbiddenOrigin(origin));
}
