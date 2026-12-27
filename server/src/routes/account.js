import express, { Router } from 'express';
import { requireAccount } from '../middleware/requireAccount.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { HttpError } from '../utils/httpError.js';
import * as account from '../controllers/accountController.js';

export const accountRouter = Router();
accountRouter.use(requireAccount);
accountRouter.use((req, _res, next) => {
  const expected = req.get('X-LWS-Account');
  if (expected && expected !== `${req.account.kind}:${req.account.id}`) return next(new HttpError(409, 'ACCOUNT_CHANGED', 'The signed-in account changed in another tab. Refreshing your session.'));
  next();
});
accountRouter.use((_req, res, next) => { res.set('Cache-Control', 'private, no-store'); next(); });
const attempts = new Map();
function sensitiveLimit(req, _res, next) {
  const now = Date.now();
  for (const [key, row] of attempts) if (row.until < now) attempts.delete(key);
  const key = `${req.account.kind}:${req.account.id}`;
  const row = attempts.get(key) ?? { count: 0, until: now + 15 * 60 * 1000 };
  row.count += 1; attempts.set(key, row);
  if (row.count > 15) return next(new HttpError(429, 'RATE_LIMITED', 'Too many sensitive account requests. Try again in 15 minutes.'));
  next();
}
accountRouter.get('/profile', asyncHandler(account.getProfile));
accountRouter.patch('/profile', asyncHandler(account.updateProfile));
accountRouter.get('/preferences', asyncHandler(account.getPreferences));
accountRouter.patch('/preferences', asyncHandler(account.updatePreferences));
accountRouter.patch('/password', sensitiveLimit, asyncHandler(account.changePassword));
accountRouter.post('/sessions/revoke', sensitiveLimit, asyncHandler(account.revokeSessions));
accountRouter.get('/avatar', asyncHandler(account.getAvatar));
accountRouter.put('/avatar', sensitiveLimit, express.raw({ type: ['image/png', 'image/jpeg', 'image/webp'], limit: '2mb' }), asyncHandler(account.uploadAvatar));
accountRouter.delete('/avatar', sensitiveLimit, asyncHandler(account.deleteAvatar));
accountRouter.get('/stats', asyncHandler(account.getStats));
accountRouter.get('/export', asyncHandler(account.exportAccount));
