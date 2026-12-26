import mongoose from 'mongoose';

/**
 * Sticky and side note boards for registered accounts (owner or learner).
 * `ownerId` holds the owning account's _id — either an Owner or a User — and
 * is intentionally not populated: the admin panel joins by id.
 *
 * Anonymous viewers keep these notes in sessionStorage only, so nothing in
 * this collection is ever written without a registered session.
 *
 * `notes` is stored as the validated array the client sends (unknown fields
 * are stripped by the controller), so the admin panel can render it without
 * re-parsing a JSON string.
 */
const noteBoardSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, required: true },
    kind: { type: String, enum: ['sticky', 'side'], required: true },
    topicId: { type: String, required: true, trim: true, maxlength: 200 },
    // Validated and normalised by the controller before every write.
    notes: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true, versionKey: false },
);

noteBoardSchema.index({ ownerId: 1, kind: 1, topicId: 1 }, { unique: true });

export const NoteBoard = mongoose.model('NoteBoard', noteBoardSchema);
