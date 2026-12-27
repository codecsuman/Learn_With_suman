import { env } from '../config/env.js';
import { Owner } from '../models/Owner.js';
import { User } from '../models/User.js';
import { assertAccountBinding, clearSessionCookieOptions, verifySessionToken } from '../services/authService.js';
import { unauthorized } from '../utils/httpError.js';
import { isObjectId } from '../utils/normalize.js';
import { asyncHandler } from './asyncHandler.js';

/**
 * Resolves a registered session — the owner (admin) or a signed-up learner.
 * On success it sets:
 *   `req.account = { kind: 'owner' | 'user', id, doc }`
 *   `req.owner`  (owner sessions) or `req.user` (learner sessions)
 *
 * Guest tokens never pass: anonymous viewers stay on the sessionStorage-only
 * path and can only write guest checkbox progress through requireLearner.
 */
export const requireAccount = asyncHandler(async (req, res, next) => {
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
  return next();
});
