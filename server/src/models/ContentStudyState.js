import mongoose from 'mongoose';

/**
 * Private per-owner study state for one file-based learning article.
 *
 * File content keeps its permanent `file:<id>` identity (for example
 * `file:what-is-java`), so progress, favourites, notes and revision results
 * survive renames, moves and edits of the Markdown file. This collection is
 * deliberately separate from the legacy `StudyState` collection, whose
 * `(ownerId, questionId)` unique index and ObjectId references stay untouched.
 *
 * Every writer updates ONLY its own field with `$set`, exactly like StudyState.
 */
const contentStudyStateSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner', required: true, index: true },
    contentId: { type: String, required: true },
    done: { type: Boolean, default: false },
    favorite: { type: Boolean, default: false },
    note: { type: String, default: '', maxlength: [20000, 'Note is too long.'] },
    revisionResult: { type: String, enum: ['', 'got-it', 'review'], default: '' },
    lastReviewedAt: { type: Date, default: null },
  },
  { timestamps: true, versionKey: false },
);

// One state row per owner + permanent file article id.
contentStudyStateSchema.index({ ownerId: 1, contentId: 1 }, { unique: true });

export const ContentStudyState = mongoose.model('ContentStudyState', contentStudyStateSchema);
