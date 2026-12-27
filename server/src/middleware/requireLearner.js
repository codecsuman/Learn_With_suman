import { env } from '../config/env.js';
import { Owner } from '../models/Owner.js';
import { User } from '../models/User.js';
import {
  assertAccountBinding,
  clearSessionCookieOptions,
  verifyGuestToken,
  verifySessionToken,
} from '../services/authService.js';
import { unauthorized } from '../utils/httpError.js';
import { isObjectId } from '../utils/normalize.js';
import { asyncHandler } from './asyncHandler.js';

/**
 * Resolves who owns checkbox progress: a registered account (the owner or a
 * signed-up learner) or an anonymous guest browser. Favourites, notes and
 * revision for accounts go through requireAccount elsewhere; admin, backup and
 * content-owner writes stay behind requireOwner.
 *
 * An account cookie always wins. If it is present but invalid/expired the
 * request fails with 401 (so the client can clear the session and start guest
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

    // Tokens minted before multi-user login carry no `kind`; they are owner.
    const kind = payload?.kind ?? 'owner';
    if ((kind !== 'owner' && kind !== 'user') || !isObjectId(payload?.sub)) {
      res.clearCookie(env.cookieName, clearSessionCookieOptions());
      return next(unauthorized('Your session is not valid. Sign in again.'));
    }

    const Model = kind === 'owner' ? Owner : User;
    const account = await Model.findById(payload.sub);
    if (!account || (payload.sv ?? 0) !== (account.sessionVersion ?? 0)) {
      res.clearCookie(env.cookieName, clearSessionCookieOptions());
      return next(unauthorized('Your session is no longer valid. Sign in again.'));
    }

    assertAccountBinding(req, kind, account._id);
    req.account = { kind, id: String(account._id), doc: account };
    if (kind === 'owner') req.owner = account;
    else req.user = account;
    req.learner = { kind, id: String(account._id) };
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
