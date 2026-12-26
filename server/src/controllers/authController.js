import { authConfigured, env } from '../config/env.js';
import { Owner } from '../models/Owner.js';
import { User } from '../models/User.js';
import { dummyHash, hashPassword, verifyPassword, PASSWORD_MIN_LENGTH } from '../services/passwordService.js';
import { clearSessionCookieOptions, sessionCookieOptions, signSessionToken } from '../services/authService.js';
import { serializeAccount, serializeOwner, serializeUser } from '../utils/serialize.js';
import { HttpError, authNotConfigured, badRequest } from '../utils/httpError.js';
import { normalizeKey } from '../utils/normalize.js';
import { clearFailedLogins, recordFailedLogin } from '../middleware/loginRateLimit.js';

// bcrypt silently truncates input past 72 bytes, so longer secrets would give
// a false sense of extra entropy.
const PASSWORD_MAX_LENGTH = 72;
const DISPLAY_NAME_MAX_LENGTH = 80;
const USERNAME_MIN_LENGTH = 3;
const USERNAME_MAX_LENGTH = 60;

const taken = () =>
  new HttpError(409, 'USERNAME_TAKEN', 'That username is already taken.', {
    fields: { username: 'That username is already taken.' },
  });

/** POST /api/auth/login — resolves the owner (admin) or a registered learner. */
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

  // Owner first: the single admin account owns the exact credentials.
  const owner = await Owner.findOne({ username }).select('+passwordHash');
  if (owner) {
    const valid = await verifyPassword(password, owner.passwordHash);
    if (!valid) {
      recordFailedLogin(req);
      throw new HttpError(401, 'UNAUTHORIZED', 'Incorrect username or password.');
    }
    clearFailedLogins(req);
    owner.lastLoginAt = new Date();
    await owner.save();

    res.cookie(env.cookieName, signSessionToken(owner, 'owner'), sessionCookieOptions());
    res.json({ data: { account: serializeAccount('owner', owner), owner: serializeOwner(owner) } });
    return;
  }

  const user = await User.findOne({ username }).select('+passwordHash');
  if (user) {
    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      recordFailedLogin(req);
      throw new HttpError(401, 'UNAUTHORIZED', 'Incorrect username or password.');
    }
    clearFailedLogins(req);
    user.lastLoginAt = new Date();
    await user.save();

    res.cookie(env.cookieName, signSessionToken(user, 'user'), sessionCookieOptions());
    res.json({ data: { account: serializeAccount('user', user), user: serializeUser(user) } });
    return;
  }

  // Same work as a real check, so timing does not reveal which usernames exist.
  await verifyPassword(password, await dummyHash());
  recordFailedLogin(req);
  throw new HttpError(401, 'UNAUTHORIZED', 'Incorrect username or password.');
}

/**
 * POST /api/auth/register — optional learner sign-up. Browsing stays open to
 * everyone; registering only adds persistent storage for that learner's own
 * notes and progress, which the owner can review from the admin panel.
 */
export async function register(req, res) {
  if (!authConfigured) throw authNotConfigured();

  const body = req.body ?? {};
  const username = typeof body.username === 'string' ? normalizeKey(body.username) : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const displayName = typeof body.displayName === 'string' ? body.displayName.trim() : '';

  const fields = {};
  if (!username) fields.username = 'Username is required.';
  else if (username.length < USERNAME_MIN_LENGTH) {
    fields.username = `Username must be at least ${USERNAME_MIN_LENGTH} characters.`;
  } else if (username.length > USERNAME_MAX_LENGTH) {
    fields.username = `Username must be ${USERNAME_MAX_LENGTH} characters or fewer.`;
  }

  if (!password) fields.password = 'Password is required.';
  else if (password.length < PASSWORD_MIN_LENGTH) {
    fields.password = `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  } else if (password.length > PASSWORD_MAX_LENGTH) {
    fields.password = `Password must be ${PASSWORD_MAX_LENGTH} characters or fewer.`;
  }

  if (displayName.length > DISPLAY_NAME_MAX_LENGTH) {
    fields.displayName = `Display name must be ${DISPLAY_NAME_MAX_LENGTH} characters or fewer.`;
  }

  if (Object.keys(fields).length > 0) {
    throw badRequest('VALIDATION_ERROR', 'Check the highlighted fields.', { fields });
  }

  // Owner and learners share one username namespace, so login never has to
  // guess which collection an identity belongs to.
  const [ownerTaken, userTaken] = await Promise.all([
    Owner.exists({ username }),
    User.exists({ username }),
  ]);
  if (ownerTaken || userTaken) throw taken();

  const passwordHash = await hashPassword(password);
  let user;
  try {
    user = await User.create({ username, passwordHash, displayName });
  } catch (error) {
    // Two registrations racing on one username: the unique index decides.
    if (error?.code === 11000) throw taken();
    throw error;
  }

  res.cookie(env.cookieName, signSessionToken(user, 'user'), sessionCookieOptions());
  res.status(201).json({ data: { account: serializeAccount('user', user), user: serializeUser(user) } });
}

/** GET /api/auth/me — requires requireAccount (owner or registered learner). */
export async function currentAccount(req, res) {
  const { kind, doc } = req.account;
  const data = { account: serializeAccount(kind, doc) };
  if (kind === 'owner') data.owner = serializeOwner(doc);
  else data.user = serializeUser(doc);
  res.json({ data });
}

/** POST /api/auth/logout */
export async function logout(_req, res) {
  res.clearCookie(env.cookieName, clearSessionCookieOptions());
  res.status(204).end();
}
