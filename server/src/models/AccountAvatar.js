import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  accountKind: { type: String, enum: ['owner', 'user'], required: true },
  accountId: { type: mongoose.Schema.Types.ObjectId, required: true },
  contentType: { type: String, enum: ['image/png', 'image/jpeg', 'image/webp'], required: true },
  bytes: { type: Buffer, required: true, select: false },
}, { timestamps: true, versionKey: false });
schema.index({ accountKind: 1, accountId: 1 }, { unique: true });
export const AccountAvatar = mongoose.model('AccountAvatar', schema);
