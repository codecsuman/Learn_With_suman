import mongoose from 'mongoose';
import { normalizeKey } from '../utils/normalize.js';
import { accountFields } from './accountFields.js';

/**
 * The single owner account. There is no registration endpoint: it is created
 * locally with `npm --prefix server run owner:create`.
 */
const ownerSchema = new mongoose.Schema(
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

ownerSchema.pre('validate', function normalizeUsername(next) {
  if (typeof this.username === 'string') this.username = normalizeKey(this.username);
  next();
});

export const Owner = mongoose.model('Owner', ownerSchema);
