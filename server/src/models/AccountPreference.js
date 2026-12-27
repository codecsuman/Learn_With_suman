import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  accountKind: { type: String, enum: ['owner', 'user'], required: true },
  accountId: { type: mongoose.Schema.Types.ObjectId, required: true },
  revision: { type: Number, default: 0, required: true },
  preferences: { type: mongoose.Schema.Types.Mixed, required: true },
}, { timestamps: true, versionKey: false, minimize: false });
schema.index({ accountKind: 1, accountId: 1 }, { unique: true });
export const AccountPreference = mongoose.model('AccountPreference', schema);
