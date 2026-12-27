import { env } from '../config/env.js';
import { Owner } from '../models/Owner.js';
import { verifySessionToken } from '../services/authService.js';
import { isObjectId } from '../utils/normalize.js';
import { asyncHandler } from './asyncHandler.js';

/**
 * Best-effort owner lookup for read routes. Public reads stay public: an
 * invalid, expired, guest or learner token simply leaves `req.owner` unset.
 * A valid owner session lets the same GET endpoints include drafts so the
 * admin screens (and the owner's learner preview) can see unpublished content.
 */
export const optionalOwner = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.[env.cookieName];
  if (!token) return next();

  try {
    const payload = verifySessionToken(token);
    const kind = payload?.kind ?? 'owner';
    if (kind !== 'owner' || !isObjectId(payload?.sub)) return next();

    const owner = await Owner.findById(payload.sub).select('_id sessionVersion').lean();
    if (!owner || (payload.sv ?? 0) !== (owner.sessionVersion ?? 0)) return next();
    req.owner = owner;
  } catch {
    // Public reads must never fail because of a stale cookie.
  }
  return next();
});
