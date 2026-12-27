import mongoose from 'mongoose';
import { normalizeKey } from '../utils/normalize.js';

export const MODULE_TYPES = ['qa', 'notes', 'cheatsheet', 'roadmap', 'prompt'];

const moduleSchema = new mongoose.Schema(
  {
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill',
      required: [true, 'A module must belong to a skill.'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Module title is required.'],
      trim: true,
      maxlength: [160, 'Module title must be 160 characters or fewer.'],
    },
    normalizedTitle: { type: String, required: true, select: false },
    order: { type: Number, default: 0 },
    // Drafts stay hidden from learners until the owner publishes them.
    published: { type: Boolean, default: false, index: true },
    type: {
      type: String,
      enum: { values: MODULE_TYPES, message: 'Unknown module type "{VALUE}".' },
      default: 'qa',
      index: true,
    },
  },
  { timestamps: true, versionKey: false },
);

moduleSchema.pre('validate', function setNormalizedTitle(next) {
  if (typeof this.title === 'string') this.normalizedTitle = normalizeKey(this.title);
  next();
});

// Titles are unique inside one skill, but may repeat across skills.
moduleSchema.index({ skillId: 1, normalizedTitle: 1 }, { unique: true });
// Ordered child lists.
moduleSchema.index({ skillId: 1, order: 1, _id: 1 });

export const Module = mongoose.model('Module', moduleSchema);
