import jwt from 'jsonwebtoken';
import { authConfigured, env, isProduction } from '../config/env.js';
import { HttpError } from '../utils/httpError.js';

const ISSUER = 'learn-with-suman';
const ALGORITHM = 'HS256';

export const sessionTtlMs = () => env.sessionTtlHours * 60 * 60 * 1000;

export function signSessionToken(owner) {
  if (!authConfigured) {
    throw new HttpError(
      503,
      'AUTH_NOT_CONFIGURED',
      'Authentication is not configured. Add JWT_SECRET (32+ characters) to server/.env and restart the API.',
    );
  }

  return jwt.sign({ sub: String(owner._id), username: owner.username }, env.jwtSecret, {
    algorithm: ALGORITHM,
    expiresIn: `${env.sessionTtlHours}h`,
    issuer: ISSUER,
  });
}

export function verifySessionToken(token) {
  return jwt.verify(token, env.jwtSecret, { algorithms: [ALGORITHM], issuer: ISSUER });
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
