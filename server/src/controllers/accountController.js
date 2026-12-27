import { AccountPreference } from '../models/AccountPreference.js';
import { AccountAvatar } from '../models/AccountAvatar.js';
import { User } from '../models/User.js';
import { Owner } from '../models/Owner.js';
import { StudyState } from '../models/StudyState.js';
import { ContentStudyState } from '../models/ContentStudyState.js';
import { NoteBoard } from '../models/NoteBoard.js';
import { Question } from '../models/Question.js';
import { contentRegistry } from '../content/contentRegistry.js';
import { articleContext } from '../services/contentStudyService.js';
import { defaultPreferences, validatePreferences } from '../../../shared/preferences.js';
import { hashPassword, verifyPassword } from '../services/passwordService.js';
import { signSessionToken, sessionCookieOptions } from '../services/authService.js';
import { validateAvatar } from '../services/avatarService.js';
import { env } from '../config/env.js';
import { badRequest, HttpError, notFound } from '../utils/httpError.js';

const scope = req => ({ accountKind: req.account.kind, accountId: req.account.id });
const Model = req => req.account.kind === 'owner' ? Owner : User;
const invalid = message => badRequest('VALIDATION_ERROR', message);
const conflict = () => new HttpError(409, 'PREFERENCE_CONFLICT', 'Preferences changed on another tab or device. Load the server version or explicitly replace it with your current choices.');
const limits = { displayName: 80, fullName: 100, bio: 1000, location: 100, education: 160, profession: 160, website: 300, githubUrl: 300, linkedinUrl: 300 };
const urls = ['website', 'githubUrl', 'linkedinUrl'];

function profileOf(doc, hasAvatar) {
  return { id: String(doc._id), username: doc.username, displayName: doc.displayName ?? '', ...Object.fromEntries(Object.keys(limits).filter(key => key !== 'displayName').map(key => [key, doc.profile?.[key] ?? ''])), createdAt: doc.createdAt, updatedAt: doc.updatedAt, hasAvatar };
}
export async function getProfile(req, res) {
  const avatar = await AccountAvatar.exists(scope(req));
  res.json({ data: { profile: profileOf(req.account.doc, Boolean(avatar)), kind: req.account.kind } });
}
export async function updateProfile(req, res) {
  const body = req.body;
  if (!body || Array.isArray(body) || Object.keys(body).some(key => !Object.hasOwn(limits, key))) throw invalid('Only approved profile fields may be changed.');
  const update = {};
  for (const [key, value] of Object.entries(body)) {
    if (typeof value !== 'string' || value.trim().length > limits[key]) throw invalid(`Invalid ${key} (maximum ${limits[key]} characters).`);
    const text = value.trim();
    if (urls.includes(key) && text) {
      let url;
      try { url = new URL(text); } catch { throw invalid(`Enter a valid ${key} URL.`); }
      if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw invalid(`Enter a public HTTP or HTTPS ${key} URL.`);
      if (key === 'githubUrl' && url.hostname !== 'github.com') throw invalid('Use a github.com profile URL.');
      if (key === 'linkedinUrl' && !['linkedin.com', 'www.linkedin.com'].includes(url.hostname)) throw invalid('Use a linkedin.com profile URL.');
    }
    update[key === 'displayName' ? key : `profile.${key}`] = text;
  }
  const doc = await Model(req).findByIdAndUpdate(req.account.id, { $set: update }, { new: true, runValidators: true });
  const avatar = await AccountAvatar.exists(scope(req));
  res.json({ data: { profile: profileOf(doc, Boolean(avatar)), kind: req.account.kind } });
}
export async function getPreferences(req, res) {
  const row = await AccountPreference.findOne(scope(req)).lean();
  res.json({ data: { preferences: row ? validatePreferences(row.preferences) : defaultPreferences(), revision: row?.revision ?? 0, updatedAt: row?.updatedAt ?? null } });
}
export async function updatePreferences(req, res) {
  const { revision, preferences } = req.body ?? {};
  if (!Number.isSafeInteger(revision) || revision < 0 || Object.keys(req.body).some(key => !['revision', 'preferences'].includes(key))) throw invalid('A valid preference revision is required.');
  let value;
  try { value = validatePreferences(preferences); } catch (error) { throw invalid(error.message); }
  if (req.account.kind !== 'owner' && JSON.stringify(value.adminWorkspace) !== JSON.stringify(defaultPreferences().adminWorkspace)) throw new HttpError(403, 'FORBIDDEN', 'Dashboard preferences are owner-only.');
  let row;
  if (revision === 0) {
    try { row = await AccountPreference.create({ ...scope(req), revision: 1, preferences: value }); }
    catch (error) { if (error.code === 11000) throw conflict(); throw error; }
  } else {
    row = await AccountPreference.findOneAndUpdate({ ...scope(req), revision }, { $set: { preferences: value }, $inc: { revision: 1 } }, { new: true, runValidators: true });
    if (!row) throw conflict();
  }
  res.json({ data: { preferences: validatePreferences(row.preferences), revision: row.revision, updatedAt: row.updatedAt } });
}
export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body ?? {};
  if (typeof currentPassword !== 'string' || typeof newPassword !== 'string' || newPassword.length < 8 || Buffer.byteLength(newPassword, 'utf8') > 72 || newPassword === currentPassword) throw invalid('Choose a different password of at least 8 characters and at most 72 UTF-8 bytes.');
  const doc = await Model(req).findById(req.account.id).select('+passwordHash');
  if (!await verifyPassword(currentPassword, doc.passwordHash)) throw new HttpError(400, 'INCORRECT_PASSWORD', 'The current password is incorrect.');
  // Compare-and-swap prevents concurrent password changes from overwriting each other.
  const updated = await Model(req).findOneAndUpdate({ _id: doc._id, passwordHash: doc.passwordHash }, { $set: { passwordHash: await hashPassword(newPassword) }, $inc: { sessionVersion: 1 } }, { new: true });
  if (!updated) throw new HttpError(409, 'ACCOUNT_CHANGED', 'Your password changed in another session. Sign in again.');
  res.cookie(env.cookieName, signSessionToken(updated, req.account.kind), sessionCookieOptions());
  res.json({ data: { message: 'Password changed. Other sessions have been signed out.' } });
}
export async function revokeSessions(req, res) {
  const { currentPassword } = req.body ?? {};
  const doc = await Model(req).findById(req.account.id).select('+passwordHash');
  if (typeof currentPassword !== 'string' || !await verifyPassword(currentPassword, doc.passwordHash)) throw new HttpError(400, 'INCORRECT_PASSWORD', 'The current password is incorrect.');
  const updated = await Model(req).findByIdAndUpdate(doc._id, { $inc: { sessionVersion: 1 } }, { new: true });
  res.cookie(env.cookieName, signSessionToken(updated, req.account.kind), sessionCookieOptions());
  res.json({ data: { message: 'Other sessions have been signed out.' } });
}
export async function uploadAvatar(req, res) {
  const contentType = req.get('content-type')?.split(';')[0];
  validateAvatar(req.body, contentType);
  await AccountAvatar.findOneAndUpdate(scope(req), { $set: { bytes: req.body, contentType } }, { new: true, upsert: true, runValidators: true });
  await Model(req).updateOne({ _id: req.account.id }, { $set: { avatarPresent: true }, $inc: { avatarVersion: 1 } });
  res.json({ data: { message: 'Profile photo saved.' } });
}
export async function getAvatar(req, res) {
  const avatar = await AccountAvatar.findOne(scope(req)).select('+bytes');
  if (!avatar) throw notFound('No profile photo has been uploaded.');
  res.set({ 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'", 'Content-Disposition': 'inline; filename="avatar"' });
  res.type(avatar.contentType).send(avatar.bytes);
}
export async function deleteAvatar(req, res) {
  await AccountAvatar.deleteOne(scope(req));
  await Model(req).updateOne({ _id: req.account.id }, { $set: { avatarPresent: false }, $inc: { avatarVersion: 1 } });
  res.status(204).end();
}
async function personalData(req) {
  const query = { ownerId: req.account.id };
  const [questions, articles, boards, preferences] = await Promise.all([
    StudyState.find(query).lean(), ContentStudyState.find(query).lean(), NoteBoard.find(query).lean(), AccountPreference.findOne(scope(req)).lean(),
  ]);
  return { questions, articles, boards, preferences: preferences?.preferences ?? defaultPreferences() };
}
export async function getStats(req, res) {
  const { questions, articles, boards } = await personalData(req);
  const titles = new Map((await Question.find({ _id: { $in: questions.map(row => row.questionId) } }).select('title').lean()).map(row => [String(row._id), row.title]));
  if (articles.length) await contentRegistry.refresh();
  const visible = new Map(contentRegistry.list().map(entity => [entity.id, entity]));
  const all = [...questions.map(row => ({ ...row, href: titles.has(String(row.questionId)) ? `/questions/${row.questionId}` : '/courses', label: titles.get(String(row.questionId)) ?? 'Archived question' })), ...articles.map(row => {
    const article = visible.get(row.contentId);
    return { ...row, href: article ? articleContext(article, visible).href : '/courses', label: article?.title ?? 'Archived topic' };
  })];
  res.json({ data: {
    completedQuestions: questions.filter(row => row.done).length,
    completedTopics: articles.filter(row => row.done).length,
    favorites: all.filter(row => row.favorite).length,
    notes: all.filter(row => row.note?.trim()).length + boards.reduce((total, row) => total + (Array.isArray(row.notes?.notes) ? row.notes.notes.length : Array.isArray(row.notes) ? row.notes.length : 0), 0),
    reviewed: all.filter(row => row.lastReviewedAt).length,
    activity: all.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 10).map(row => ({ label: row.label, href: row.href, done: row.done, updatedAt: row.updatedAt })),
  } });
}
export async function exportAccount(req, res) {
  const data = await personalData(req);
  const avatar = await AccountAvatar.exists(scope(req));
  res.set('Cache-Control', 'no-store');
  res.json({ data: { version: 1, exportedAt: new Date(), kind: req.account.kind, profile: profileOf(req.account.doc, Boolean(avatar)), ...data } });
}
