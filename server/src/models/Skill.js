import mongoose from 'mongoose';
import { normalizeKey } from '../utils/normalize.js';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required.'],
      trim: true,
      minlength: [1, 'Skill name cannot be empty.'],
      maxlength: [120, 'Skill name must be 120 characters or fewer.'],
    },
    // Derived, hidden from responses, used to block "Java" / " java " duplicates.
    normalizedName: { type: String, required: true, unique: true, select: false },
    description: { type: String, trim: true, maxlength: [2000, 'Description is too long.'], default: '' },
    order: { type: Number, default: 0 },
    // New admin-created projects start as drafts until the owner publishes them.
    // Documents saved before this field existed are treated as published.
    published: { type: Boolean, default: false, index: true },
  },
  { timestamps: true, versionKey: false },
);

skillSchema.pre('validate', function setNormalizedName(next) {
  if (typeof this.name === 'string') this.normalizedName = normalizeKey(this.name);
  next();
});

// Ordered list reads: order first, _id as a stable tie-breaker.
skillSchema.index({ order: 1, _id: 1 });

export const Skill = mongoose.model('Skill', skillSchema);
