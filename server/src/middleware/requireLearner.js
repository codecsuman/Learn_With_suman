import { env } from '../config/env.js';
import { Owner } from '../models/Owner.js';
import {
  clearSessionCookieOptions,
  verifyGuestToken,
  verifySessionToken,
} from '../services/authService.js';
import { unauthorized } from '../utils/httpError.js';
import { isObjectId } from '../utils/normalize.js';
import { asyncHandler } from './asyncHandler.js';

/**
 * Resolves who owns checkbox progress: either the signed-in owner or an
 * anonymous guest browser. Favourites, notes, revision, admin and content
 * writes remain protected by requireOwner elsewhere.
 *
 * An owner cookie always wins. If it is present but invalid/expired the request
 * fails with 401 (so the client can clear the owner session and start guest
 * mode) rather than silently mixing identities.
 */
export const requireLearner = asyncHandler(async (req, res, next) => {
  const ownerToken = req.cookies?.[env.cookieName];

  if (ownerToken) {
    let payload;
    try {
      payload = verifySessionToken(ownerToken);
    } catch (error) {
      res.clearCookie(env.cookieName, clearSessionCookieOptions());
      if (error?.name === 'TokenExpiredError') {
        return next(unauthorized('Your session expired. Sign in again.', 'SESSION_EXPIRED'));
      }
      return next(unauthorized('Your session is not valid. Sign in again.'));
    }

    if (payload?.kind === 'guest' || !isObjectId(payload?.sub)) {
      res.clearCookie(env.cookieName, clearSessionCookieOptions());
      return next(unauthorized('Your session is not valid. Sign in again.'));
    }

    const owner = await Owner.findById(payload.sub);
    if (!owner) {
      res.clearCookie(env.cookieName, clearSessionCookieOptions());
      return next(unauthorized('Your session is no longer valid. Sign in again.'));
    }

    req.owner = owner;
    req.learner = { kind: 'owner', id: String(owner._id) };
    return next();
  }

  const guestToken = req.cookies?.[env.guestCookieName];
  if (!guestToken) {
    return next(unauthorized('Start a guest session to continue.'));
  }

  let payload;
  try {
    payload = verifyGuestToken(guestToken);
  } catch (error) {
    res.clearCookie(env.guestCookieName, clearSessionCookieOptions());
    if (error?.name === 'TokenExpiredError') {
      return next(unauthorized('Your guest session expired. Reload to continue.', 'SESSION_EXPIRED'));
    }
    return next(unauthorized('Your guest session is not valid. Reload to continue.'));
  }

  req.learner = { kind: 'guest', id: payload.sub };
  return next();
});
