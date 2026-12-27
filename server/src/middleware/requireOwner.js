import { env } from '../config/env.js';
import { Owner } from '../models/Owner.js';
import { assertAccountBinding, clearSessionCookieOptions, verifySessionToken } from '../services/authService.js';
import { unauthorized } from '../utils/httpError.js';
import { isObjectId } from '../utils/normalize.js';
import { asyncHandler } from './asyncHandler.js';

/**
 * Every write route, every admin route and all private owner study data go
 * through this. Missing, malformed, expired, guest-role and orphaned tokens
 * all produce a clear 401.
 */
export const requireOwner = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.[env.cookieName];

  if (!token) {
    return next(unauthorized('Sign in to continue.'));
  }

  let payload;
  try {
    payload = verifySessionToken(token);
  } catch (error) {
    res.clearCookie(env.cookieName, clearSessionCookieOptions());
    if (error?.name === 'TokenExpiredError') {
      return next(unauthorized('Your session expired. Sign in again.', 'SESSION_EXPIRED'));
    }
    return next(unauthorized('Your session is not valid. Sign in again.'));
  }

  // Registered-learner sessions are valid sessions, but never owner sessions.
  if (payload?.kind === 'guest' || payload?.kind === 'user' || !isObjectId(payload?.sub)) {
    res.clearCookie(env.cookieName, clearSessionCookieOptions());
    return next(unauthorized('Your session is not valid. Sign in again.'));
  }

  const owner = await Owner.findById(payload.sub);
  if (!owner || (payload.sv ?? 0) !== (owner.sessionVersion ?? 0)) {
    res.clearCookie(env.cookieName, clearSessionCookieOptions());
    return next(unauthorized('Your session is no longer valid. Sign in again.'));
  }

  assertAccountBinding(req, 'owner', owner._id);
  req.owner = owner;
  return next();
});
