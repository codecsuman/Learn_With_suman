import mongoose from 'mongoose';
import { normalizeKey } from '../utils/normalize.js';
import { accountFields } from './accountFields.js';

/**
 * A registered learner account. Browsing and note-taking stays optional: an
 * anonymous visitor only gets a session-scoped browser session, while a
 * registered user's notes and progress persist in MongoDB under this id so the
 * owner can review them from the admin panel.
 *
 * The username namespace is shared with the owner account: registration
 * rejects any name that already belongs to the single Owner document, so the
 * unified login endpoint can resolve an identity without ambiguity.
 */
const userSchema = new mongoose.Schema(
  {
    ...accountFields,
    username: {
      type: String,
      required: [true, 'Username is required.'],
      unique: true,
      trim: true,
      lowercase: true,
      minlength: [3, 'Username must be at least 3 characters.'],
      maxlength: [60, 'Username must be 60 characters or fewer.'],
    },
    // bcrypt hash. Never selected by default, never returned by any endpoint.
    passwordHash: { type: String, required: true, select: false },
    displayName: { type: String, trim: true, maxlength: 80, default: '' },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true, versionKey: false },
);

userSchema.pre('validate', function normalizeUsername(next) {
  if (typeof this.username === 'string') this.username = normalizeKey(this.username);
  next();
});

export const User = mongoose.model('User', userSchema);
