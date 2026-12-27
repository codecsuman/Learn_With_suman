import jwt from 'jsonwebtoken';
import { authConfigured, env, isProduction } from '../config/env.js';
import { HttpError } from '../utils/httpError.js';
import { isGuestId } from './guestService.js';

const ISSUER = 'learn-with-suman';
const ALGORITHM = 'HS256';
export function assertAccountBinding(req, kind, id) {
  const expected = req.get('X-LWS-Account');
  if (expected && expected !== `${kind}:${id}`) throw new HttpError(409, 'ACCOUNT_CHANGED', 'The signed-in account changed in another tab. Refreshing your session.');
}

export const sessionTtlMs = () => env.sessionTtlHours * 60 * 60 * 1000;
export const guestSessionTtlMs = () => env.guestSessionDays * 24 * 60 * 60 * 1000;

function assertAuthConfigured() {
  if (!authConfigured) {
    throw new HttpError(
      503,
      'AUTH_NOT_CONFIGURED',
      'Authentication is not configured. Add JWT_SECRET (32+ characters) to server/.env and restart the API.',
    );
  }
}

/**
 * Signs an account session. `kind` distinguishes the single owner (admin)
 * from registered learners; legacy tokens without a kind are treated as owner.
 */
export function signSessionToken(account, kind = 'owner') {
  assertAuthConfigured();
  return jwt.sign(
    { sub: String(account._id), kind, username: account.username, sv: account.sessionVersion ?? 0 },
    env.jwtSecret,
    {
      algorithm: ALGORITHM,
      expiresIn: `${env.sessionTtlHours}h`,
      issuer: ISSUER,
    },
  );
}

export function signGuestToken(guestId) {
  assertAuthConfigured();
  return jwt.sign({ sub: guestId, kind: 'guest' }, env.jwtSecret, {
    algorithm: ALGORITHM,
    expiresIn: `${env.guestSessionDays}d`,
    issuer: ISSUER,
  });
}

export function verifySessionToken(token) {
  return jwt.verify(token, env.jwtSecret, { algorithms: [ALGORITHM], issuer: ISSUER });
}

/** Only tokens explicitly minted for anonymous guest checkboxes are accepted. */
export function verifyGuestToken(token) {
  const payload = verifySessionToken(token);
  if (payload?.kind !== 'guest' || !isGuestId(payload.sub)) {
    const error = new Error('Not a guest token.');
    error.name = 'JsonWebTokenError';
    throw error;
  }
  return payload;
}

/**
 * Session cookie: HttpOnly + SameSite=Lax, no token is ever exposed to JavaScript.
 * `Secure` is off only because local development is plain HTTP on loopback.
 */
const secureCookie = () => env.cookieSecure ?? isProduction;

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: secureCookie(),
    path: '/',
    maxAge: sessionTtlMs(),
  };
}

export function clearSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: secureCookie(),
    path: '/',
  };
}

export function guestSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: secureCookie(),
    path: '/',
    maxAge: guestSessionTtlMs(),
  };
}
