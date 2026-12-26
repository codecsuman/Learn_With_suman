import { HttpError } from '../utils/httpError.js';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 10;

/**
 * In-memory limiter for one local owner. Only failed credential checks count
 * toward the limit, and a successful sign-in clears the counter for that IP.
 */
const attempts = new Map();

const keyFor = (req) => req.ip || 'unknown';

function activeEntry(key, now) {
  const entry = attempts.get(key);
  if (!entry) return null;
  if (entry.resetAt <= now) {
    attempts.delete(key);
    return null;
  }
  return entry;
}

export function loginRateLimit(req, res, next) {
  const now = Date.now();
  const entry = activeEntry(keyFor(req), now);

  if (entry && entry.count >= MAX_FAILED_ATTEMPTS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    res.set('Retry-After', String(retryAfterSeconds));
    return next(
      new HttpError(429, 'TOO_MANY_ATTEMPTS', 'Too many sign-in attempts. Wait 15 minutes and try again.'),
    );
  }

  return next();
}

/** Called by the login controller for each 401 credential failure. */
export function recordFailedLogin(req) {
  const key = keyFor(req);
  const now = Date.now();
  const entry = activeEntry(key, now) ?? { count: 0, resetAt: now + WINDOW_MS };
  entry.count += 1;
  attempts.set(key, entry);
}

/** A successful sign-in never uses up the failure quota and starts a clean slate. */
export function clearFailedLogins(req) {
  attempts.delete(keyFor(req));
}

/** Test helper only. */
export function resetLoginAttempts() {
  attempts.clear();
}

/* -------------------------------------------------------------------------- */
/* Sign-up limiter: every register request counts, success included, so a bot  */
/* cannot create unlimited accounts within the window.                         */
/* -------------------------------------------------------------------------- */

const SIGNUP_WINDOW_MS = 60 * 60 * 1000;
const MAX_SIGNUPS = 10;

const signups = new Map();

/**
 * Runs before validation, so malformed register requests still consume the
 * quota. Only failures are *not* counted — every attempt is.
 */
export function signupRateLimit(req, res, next) {
  const now = Date.now();
  const key = keyFor(req);
  const entry = signups.get(key);

  if (entry && entry.resetAt > now && entry.count >= MAX_SIGNUPS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    res.set('Retry-After', String(retryAfterSeconds));
    return next(
      new HttpError(429, 'TOO_MANY_ATTEMPTS', 'Too many sign-up attempts. Wait an hour and try again.'),
    );
  }

  if (!entry || entry.resetAt <= now) signups.set(key, { count: 1, resetAt: now + SIGNUP_WINDOW_MS });
  else entry.count += 1;

  return next();
}

/** Test helper only. */
export function resetSignupAttempts() {
  signups.clear();
}
