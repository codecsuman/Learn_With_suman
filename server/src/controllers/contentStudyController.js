import { ContentStudyState } from '../models/ContentStudyState.js';
import { badRequest } from '../utils/httpError.js';
import { serializeContentStudyState } from '../utils/serialize.js';
import {
  assertContentId,
  contentStateDefault,
  getPublishedArticle,
} from '../services/contentStudyService.js';

const NOTE_MAX_LENGTH = 20_000;
const REVISION_RESULTS = ['', 'got-it', 'review'];

function booleanBody(value, field, message) {
  if (typeof value !== 'boolean') {
    throw badRequest('VALIDATION_ERROR', message, { [field]: message });
  }
  return value;
}

function upsertState(ownerId, contentId, update) {
  return ContentStudyState.findOneAndUpdate(
    { ownerId, contentId },
    { $set: update, $setOnInsert: { ownerId, contentId } },
    { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true },
  ).lean();
}

/** GET /api/study/content/:contentId — owner's private state for a file article. */
export async function getContentStudyState(req, res) {
  const contentId = assertContentId(req.params.contentId);
  await getPublishedArticle(contentId);
  const state = await ContentStudyState.findOne({ ownerId: req.owner._id, contentId }).lean();
  res.json({
    data: { study: state ? serializeContentStudyState(state) : contentStateDefault(contentId) },
  });
}

/** PUT /api/study/content/:contentId/progress — only `done` is touched. */
export async function setContentProgress(req, res) {
  const contentId = assertContentId(req.params.contentId);
  const done = booleanBody(req.body?.done, 'done', 'done must be true or false.');
  await getPublishedArticle(contentId);
  const state = await upsertState(req.owner._id, contentId, { done });
  res.json({ data: { study: serializeContentStudyState(state) } });
}

/** PUT /api/study/content/:contentId/favorite — only `favorite` is touched. */
export async function setContentFavorite(req, res) {
  const contentId = assertContentId(req.params.contentId);
  const favorite = booleanBody(req.body?.favorite, 'favorite', 'favorite must be true or false.');
  await getPublishedArticle(contentId);
  const state = await upsertState(req.owner._id, contentId, { favorite });
  res.json({ data: { study: serializeContentStudyState(state) } });
}

/** PUT /api/study/content/:contentId/note — only `note` is touched. */
export async function setContentNote(req, res) {
  const contentId = assertContentId(req.params.contentId);
  const { note } = req.body ?? {};
  if (typeof note !== 'string') {
    throw badRequest('VALIDATION_ERROR', 'note must be text.', { note: 'note must be text.' });
  }
  if (note.length > NOTE_MAX_LENGTH) {
    throw badRequest(
      'VALIDATION_ERROR',
      `A note can be at most ${NOTE_MAX_LENGTH} characters.`,
      { note: `A note can be at most ${NOTE_MAX_LENGTH} characters.` },
    );
  }
  await getPublishedArticle(contentId);
  const state = await upsertState(req.owner._id, contentId, { note });
  res.json({ data: { study: serializeContentStudyState(state) } });
}

/** PUT /api/study/content/:contentId/revision — only revision fields are touched. */
export async function setContentRevision(req, res) {
  const contentId = assertContentId(req.params.contentId);
  const { revisionResult } = req.body ?? {};
  if (!REVISION_RESULTS.includes(revisionResult)) {
    throw badRequest(
      'VALIDATION_ERROR',
      'revisionResult must be "got-it", "review" or empty.',
      { revisionResult: 'Use "got-it", "review" or "".' },
    );
  }
  await getPublishedArticle(contentId);
  const state = await upsertState(req.owner._id, contentId, {
    revisionResult,
    lastReviewedAt: revisionResult ? new Date() : null,
  });
  res.json({ data: { study: serializeContentStudyState(state) } });
}
