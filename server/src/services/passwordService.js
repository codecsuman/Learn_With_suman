import bcrypt from 'bcryptjs';

/** Cost 12: deliberately slow, still fast enough for a local single-user app. */
const ROUNDS = 12;

export const hashPassword = (plain) => bcrypt.hash(plain, ROUNDS);

export const verifyPassword = (plain, hash) => bcrypt.compare(plain, hash);

let dummyHashPromise = null;

/**
 * Compared against when the username does not exist, so an unknown user and a
 * wrong password take a similar amount of time.
 */
export function dummyHash() {
  dummyHashPromise ??= bcrypt.hash('timing-parity-placeholder', ROUNDS);
  return dummyHashPromise;
}

export const PASSWORD_MIN_LENGTH = 8;
