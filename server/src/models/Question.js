import mongoose from 'mongoose';
import { normalizeKey } from '../utils/normalize.js';

const questionSchema = new mongoose.Schema(
  {
    moduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Module',
      required: [true, 'A question must belong to a module.'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Question title is required.'],
      trim: true,
      maxlength: [200, 'Question title must be 200 characters or fewer.'],
    },
    normalizedTitle: { type: String, required: true, select: false },
    // Sanitised HTML. Code whitespace inside <pre> is preserved verbatim.
    answer: { type: String, default: '' },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (tags) => tags.length <= 20,
        message: 'A question can have at most 20 tags.',
      },
    },
    order: { type: Number, default: 0 },
    // Drafts stay hidden from learners until the owner publishes them.
    published: { type: Boolean, default: false, index: true },
  },
  { timestamps: true, versionKey: false },
);

questionSchema.pre('validate', function setNormalizedTitle(next) {
  if (typeof this.title === 'string') this.normalizedTitle = normalizeKey(this.title);
  next();
});

questionSchema.index({ moduleId: 1, order: 1, _id: 1 });
questionSchema.index({ tags: 1 });
// Kept for future ranked search. Phase 4's /api/search uses an escaped regex
// prefilter plus a plain-text verification pass, so HTML tag names never match.
questionSchema.index({ title: 'text', tags: 'text', answer: 'text' }, { name: 'question_search' });

export const Question = mongoose.model('Question', questionSchema);
