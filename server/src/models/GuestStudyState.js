import mongoose from 'mongoose';

/**
 * Anonymous browser checkbox progress for one database question.
 * Kept separate from owner StudyState so guest data can never satisfy or
 * overwrite owner-only favourites, notes or revision state.
 */
const guestStudyStateSchema = new mongoose.Schema(
  {
    guestId: { type: String, required: true, index: true },
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true, index: true },
    done: { type: Boolean, default: true },
  },
  { timestamps: true, versionKey: false },
);

guestStudyStateSchema.index({ guestId: 1, questionId: 1 }, { unique: true });

export const GuestStudyState = mongoose.model('GuestStudyState', guestStudyStateSchema);
