import { randomUUID } from 'node:crypto';
import { invalidId } from '../utils/httpError.js';

/**
 * Anonymous browser identity for study checkboxes.
 *
 * Guests never create an account. The server mints a random UUID-backed id,
 * stores it only in the signed HttpOnly guest cookie, and keeps guest progress
 * in dedicated collections keyed by this id.
 */
export const GUEST_ID_PATTERN =
  /^guest_[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export function newGuestId() {
  return `guest_${randomUUID()}`;
}

export function isGuestId(value) {
  return GUEST_ID_PATTERN.test(String(value ?? ''));
}

export function assertGuestId(value) {
  if (!isGuestId(value)) throw invalidId('guestId');
  return value;
}
