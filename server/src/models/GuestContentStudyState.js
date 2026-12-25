import mongoose from 'mongoose';

/**
 * Anonymous browser checkbox progress for one file-based learning article.
 * Separate from ContentStudyState for the same isolation reason as
 * GuestStudyState.
 */
const guestContentStudyStateSchema = new mongoose.Schema(
  {
    guestId: { type: String, required: true, index: true },
    contentId: { type: String, required: true },
    done: { type: Boolean, default: true },
  },
  { timestamps: true, versionKey: false },
);

guestContentStudyStateSchema.index({ guestId: 1, contentId: 1 }, { unique: true });

export const GuestContentStudyState = mongoose.model(
  'GuestContentStudyState',
  guestContentStudyStateSchema,
);
