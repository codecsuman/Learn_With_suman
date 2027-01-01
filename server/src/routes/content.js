import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireOwner } from '../middleware/requireOwner.js';
import { contentRegistry, searchTextFor } from '../content/contentRegistry.js';
import { buildContentTracker } from '../content/contentTracker.js';
import { getContent, getContentById } from '../services/unifiedContentService.js';
import { Question } from '../models/Question.js';
import { visibleModuleIds } from '../services/publishService.js';
import { validationError } from '../utils/contentHelpers.js';
import { answerToPlainText, escapeRegExp, evaluateQuestion, searchTerms, SEARCH_QUERY_MAX_LENGTH, SEARCH_PAGE_MAX_LIMIT } from '../services/searchService.js';
export const contentRouter = Router();

// Public content responses can be cached by browsers but must revalidate (ETag)
// so newly published/edited content is visible immediately. Owner endpoints
// contain drafts and are never stored.
const publicContentCache = (_req, res, next) => {
  // `max-age=0, must-revalidate` forces revalidation like `no-cache`, but unlike
  // `no-cache` it still lets Express answer matching ETags with 304 Not Modified.
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  next();
};
const privateContentCache = (_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
};

// Open SSE connections for GET /api/content/changes; closed on server shutdown.
const changeStreams = new Set();

export function closeContentChangeStreams() {
  for (const close of [...changeStreams]) close();
}

/**
 * GET /api/content/changes — Server-Sent Events push refresh.
 * Emits an `init` snapshot on connect and a `change` event whenever the
 * filesystem watcher finishes rescanning the content tree. Clients should treat
 * the payload as a signal to re-fetch; it never contains content bodies.
 */
contentRouter.get('/changes', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const snapshot = (type) => ({
    type,
    scannedAt: contentRegistry.scannedAt,
    count: contentRegistry.entities.size,
    errors: contentRegistry.errors.length,
  });
  const send = (payload) => {
    try { res.write(`data: ${JSON.stringify(payload)}\n\n`); } catch { /* client gone */ }
  };

  send(snapshot('init'));
  const unsubscribe = contentRegistry.onChange((info) => send({ ...snapshot('change'), ...info }));
  const heartbeat = setInterval(() => {
    try { res.write(': ping\n\n'); } catch { /* client gone */ }
  }, 25_000);
  heartbeat.unref?.();

  const close = () => {
    clearInterval(heartbeat);
    unsubscribe();
    changeStreams.delete(close);
    try { res.end(); } catch { /* already ended */ }
  };
  changeStreams.add(close);
  req.on('close', close);
});

contentRouter.get('/', publicContentCache, asyncHandler(async (req,res) => {
  const q = String(req.query.q ?? '').trim();
  if (!q) {
    res.json({ data: await getContent() });
    return;
  }
  if (q.length > SEARCH_QUERY_MAX_LENGTH) {
    throw validationError({ q: `Search text must be ${SEARCH_QUERY_MAX_LENGTH} characters or fewer.` });
  }
  // Ranked search across metadata and full article bodies (file + database),
  // with limit/offset pagination. Response stays `{ data }` plus additive `meta`.
  const limitRaw = String(req.query.limit ?? '');
  const offsetRaw = String(req.query.offset ?? '');
  let limit = SEARCH_PAGE_MAX_LIMIT;
  let offset = 0;
  if (limitRaw) {
    const value = Number(limitRaw);
    if (!Number.isInteger(value) || value < 1 || value > SEARCH_PAGE_MAX_LIMIT) {
      throw validationError({ limit: `limit must be an integer between 1 and ${SEARCH_PAGE_MAX_LIMIT}.` });
    }
    limit = value;
  }
  if (offsetRaw) {
    const value = Number(offsetRaw);
    if (!Number.isInteger(value) || value < 0 || value > 100_000) {
      throw validationError({ offset: 'offset must be an integer between 0 and 100000.' });
    }
    offset = value;
  }

  const terms = searchTerms(q);
  const phrase = q.toLowerCase();
  const candidateRegex = new RegExp(escapeRegExp(terms[0]), 'i');

  await contentRegistry.refresh();
  const fileEntities = contentRegistry.list();
  const allowedModuleIds = await visibleModuleIds();
  const dbQuestions = allowedModuleIds.length
    ? await Question.find({
        $or: [{ title: candidateRegex }, { tags: candidateRegex }, { answer: candidateRegex }],
        published: { $ne: false },
        moduleId: { $in: allowedModuleIds },
      })
        .select('title answer moduleId tags order published')
        .lean()
    : [];

  const matches = [];
  for (const entity of fileEntities) {
    const source = contentRegistry.entities.get(entity.id);
    const evaluation = evaluateQuestion({
      title: entity.title,
      tags: [...(entity.tags ?? []), entity.description ?? ''].filter(Boolean),
      searchText: entity.kind === 'article'
        ? searchTextFor(source)
        : answerToPlainText(entity.description ?? ''),
    }, terms, phrase);
    if (!evaluation) continue;
    matches.push({ kind: 'file', entity, score: evaluation.score });
  }
  for (const question of dbQuestions) {
    const evaluation = evaluateQuestion(question, terms, phrase);
    if (!evaluation) continue;
    matches.push({
      kind: 'database',
      score: evaluation.score,
      entity: {
        id: String(question._id),
        title: question.title,
        description: '',
        order: question.order ?? 0,
        type: undefined,
        topic: null,
        tags: Array.isArray(question.tags) ? question.tags : [],
        kind: 'article',
        parentRef: String(question.moduleId),
        source: 'database',
        published: question.published !== false,
        capabilities: { editContent: true, deleteContent: true },
      },
    });
  }

  matches.sort((left, right) =>
    right.score - left.score ||
    (left.entity.order - right.entity.order) ||
    left.entity.id.localeCompare(right.entity.id));

  const total = matches.length;
  const page = matches.slice(offset, offset + limit);
  res.json({
    data: page.map((match) => match.entity),
    meta: { total, limit, offset, hasMore: offset + page.length < total },
  });
}));
contentRouter.get('/report', privateContentCache, requireOwner, asyncHandler(async (_req,res) => {
  await contentRegistry.refresh(true);
  const entities = contentRegistry.list({ owner: true });
  res.json({ data: { entities, errors: contentRegistry.errors, tracker: buildContentTracker(entities) } });
}));
contentRouter.get('/owner', privateContentCache, requireOwner, asyncHandler(async (_req,res) => {
  res.json({ data: await getContent({ owner: true }) });
}));
contentRouter.get('/owner/:id', privateContentCache, requireOwner, asyncHandler(async (req,res) => {
  res.json({ data: await getContentById(req.params.id, { owner: true }) });
}));
contentRouter.get('/:id', publicContentCache, asyncHandler(async (req,res) => res.json({ data: await getContentById(req.params.id) })));
