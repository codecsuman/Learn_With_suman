import mongoose from 'mongoose';

/**
 * Private per-owner state for one question.
 * Every write in Phases 8-11 must update ONLY its own field ($set) so that
 * toggling a favourite never clears a note, progress or revision result.
 */
const studyStateSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner', required: true, index: true },
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true, index: true },
    done: { type: Boolean, default: false },
    favorite: { type: Boolean, default: false },
    note: { type: String, default: '', maxlength: [20000, 'Note is too long.'] },
    revisionResult: { type: String, enum: ['', 'got-it', 'review'], default: '' },
    lastReviewedAt: { type: Date, default: null },
  },
  { timestamps: true, versionKey: false },
);

studyStateSchema.index({ ownerId: 1, questionId: 1 }, { unique: true });

export const StudyState = mongoose.model('StudyState', studyStateSchema);
