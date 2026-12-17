import { authConfigured, env } from '../config/env.js';
import { Owner } from '../models/Owner.js';
import { dummyHash, verifyPassword } from '../services/passwordService.js';
import { clearSessionCookieOptions, sessionCookieOptions, signSessionToken } from '../services/authService.js';
import { serializeOwner } from '../utils/serialize.js';
import { HttpError, authNotConfigured, badRequest } from '../utils/httpError.js';
import { normalizeKey } from '../utils/normalize.js';
import { clearFailedLogins, recordFailedLogin } from '../middleware/loginRateLimit.js';

/** POST /api/auth/login */
export async function login(req, res) {
  if (!authConfigured) throw authNotConfigured();

  const body = req.body ?? {};
  const username = typeof body.username === 'string' ? normalizeKey(body.username) : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!username || !password) {
    const fields = {};
    if (!username) fields.username = 'Username is required.';
    if (!password) fields.password = 'Password is required.';
    throw badRequest('VALIDATION_ERROR', 'Username and password are required.', { fields });
  }

  const owner = await Owner.findOne({ username }).select('+passwordHash');

  if (!owner) {
    // Same work as a real check, so timing does not reveal which usernames exist.
    await verifyPassword(password, await dummyHash());
    recordFailedLogin(req);
    throw new HttpError(401, 'UNAUTHORIZED', 'Incorrect username or password.');
  }

  const valid = await verifyPassword(password, owner.passwordHash);
  if (!valid) {
    recordFailedLogin(req);
    throw new HttpError(401, 'UNAUTHORIZED', 'Incorrect username or password.');
  }

  clearFailedLogins(req);
  owner.lastLoginAt = new Date();
  await owner.save();

  res.cookie(env.cookieName, signSessionToken(owner), sessionCookieOptions());
  res.json({ data: { owner: serializeOwner(owner) } });
}

/** GET /api/auth/me — requires requireOwner */
export async function currentOwner(req, res) {
  res.json({ data: { owner: serializeOwner(req.owner) } });
}

/** POST /api/auth/logout */
export async function logout(_req, res) {
  res.clearCookie(env.cookieName, clearSessionCookieOptions());
  res.status(204).end();
}
