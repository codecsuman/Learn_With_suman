import { ContentStudyState } from '../models/ContentStudyState.js';
import { badRequest } from '../utils/httpError.js';
import { serializeContentStudyState } from '../utils/serialize.js';
import { studyScope } from '../services/studyScope.js';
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

function upsertOwnerState(ownerId, contentId, update) {
  return ContentStudyState.findOneAndUpdate(
    { ownerId, contentId },
    { $set: update, $setOnInsert: { ownerId, contentId } },
    { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true },
  ).lean();
}

/** GET /api/study/content/:contentId — learner's (owner or guest) state for a file article. */
export async function getContentStudyState(req, res) {
  const contentId = assertContentId(req.params.contentId);
  await getPublishedArticle(contentId);
  const scope = studyScope(req);
  const state = await scope.contentModel.findOne(scope.query({ contentId })).lean();
  res.json({
    data: { study: state ? serializeContentStudyState(state) : contentStateDefault(contentId) },
  });
}

/** PUT /api/study/content/:contentId/progress — only `done` is touched. */
export async function setContentProgress(req, res) {
  const contentId = assertContentId(req.params.contentId);
  const done = booleanBody(req.body?.done, 'done', 'done must be true or false.');
  await getPublishedArticle(contentId);
  const scope = studyScope(req);

  if (scope.kind === 'guest') {
    if (!done) {
      await scope.contentModel.deleteOne(scope.query({ contentId }));
      res.json({ data: { study: contentStateDefault(contentId) } });
      return;
    }
    const state = await scope.contentModel.findOneAndUpdate(
      scope.query({ contentId }),
      { $set: { done: true }, $setOnInsert: scope.insert({ contentId }) },
      { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true },
    ).lean();
    res.json({ data: { study: serializeContentStudyState(state) } });
    return;
  }

  const state = await upsertOwnerState(req.account.id, contentId, { done });
  res.json({ data: { study: serializeContentStudyState(state) } });
}

/** PUT /api/study/content/:contentId/favorite — owner only; only `favorite` is touched. */
export async function setContentFavorite(req, res) {
  const contentId = assertContentId(req.params.contentId);
  const favorite = booleanBody(req.body?.favorite, 'favorite', 'favorite must be true or false.');
  await getPublishedArticle(contentId);
  const state = await upsertOwnerState(req.account.id, contentId, { favorite });
  res.json({ data: { study: serializeContentStudyState(state) } });
}

/** PUT /api/study/content/:contentId/note — owner only; only `note` is touched. */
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
  const state = await upsertOwnerState(req.account.id, contentId, { note });
  res.json({ data: { study: serializeContentStudyState(state) } });
}

/** PUT /api/study/content/:contentId/revision — owner only; only revision fields are touched. */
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
  const state = await upsertOwnerState(req.account.id, contentId, {
    revisionResult,
    lastReviewedAt: revisionResult ? new Date() : null,
  });
  res.json({ data: { study: serializeContentStudyState(state) } });
}
