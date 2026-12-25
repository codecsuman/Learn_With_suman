import { authConfigured, env } from '../config/env.js';
import { contentRegistry } from '../content/contentRegistry.js';
import { GuestStudyState } from '../models/GuestStudyState.js';
import { GuestContentStudyState } from '../models/GuestContentStudyState.js';
import { Question } from '../models/Question.js';
import {
  guestSessionCookieOptions,
  signGuestToken,
  verifyGuestToken,
} from '../services/authService.js';
import { articleContext } from '../services/contentStudyService.js';
import { assertGuestId, newGuestId } from '../services/guestService.js';
import { authNotConfigured } from '../utils/httpError.js';
import { iso } from '../utils/normalize.js';

/**
 * POST /api/study/guest/session
 * Issues (or refreshes) the signed HttpOnly guest cookie. No account, email or
 * personal data is required; the random guest id is the only identity.
 */
export async function createGuestSession(req, res) {
  if (!authConfigured) throw authNotConfigured();

  let guestId = null;
  const existing = req.cookies?.[env.guestCookieName];
  if (existing) {
    try {
      guestId = verifyGuestToken(existing).sub;
    } catch {
      guestId = null;
    }
  }

  const created = !guestId;
  if (!guestId) guestId = newGuestId();

  res.cookie(env.guestCookieName, signGuestToken(guestId), guestSessionCookieOptions());
  res.json({ data: { guestId, created } });
}

function laterOf(left, right) {
  if (!left) return right;
  if (!right) return left;
  return new Date(left).getTime() >= new Date(right).getTime() ? left : right;
}

function earlierOf(left, right) {
  if (!left) return right;
  if (!right) return left;
  return new Date(left).getTime() <= new Date(right).getTime() ? left : right;
}

function touchGuest(map, guestId, updatedAt) {
  if (!map.has(guestId)) {
    map.set(guestId, {
      id: guestId,
      createdAt: updatedAt,
      lastActivityAt: updatedAt,
      questions: [],
      contents: [],
    });
  }
  const entry = map.get(guestId);
  entry.createdAt = earlierOf(entry.createdAt, updatedAt);
  entry.lastActivityAt = laterOf(entry.lastActivityAt, updatedAt);
  return entry;
}

/**
 * GET /api/admin/guests — owner-only list of anonymous browsers that have
 * marked at least one question or learning article done.
 */
export async function listGuestProgress(_req, res) {
  const [questionStates, contentStates] = await Promise.all([
    GuestStudyState.find({ done: true })
      .select('guestId questionId updatedAt createdAt')
      .sort({ updatedAt: -1 })
      .lean(),
    GuestContentStudyState.find({ done: true })
      .select('guestId contentId updatedAt createdAt')
      .sort({ updatedAt: -1 })
      .lean(),
  ]);

  const guests = new Map();
  for (const state of questionStates) {
    const entry = touchGuest(guests, state.guestId, state.updatedAt ?? state.createdAt ?? null);
    entry.questions.push(state);
  }
  for (const state of contentStates) {
    const entry = touchGuest(guests, state.guestId, state.updatedAt ?? state.createdAt ?? null);
    entry.contents.push(state);
  }

  const questionIds = [...new Set(questionStates.map((state) => String(state.questionId)))];
  const questions = questionIds.length
    ? await Question.find({ _id: { $in: questionIds } }).select('_id title').lean()
    : [];
  const questionById = new Map(questions.map((question) => [String(question._id), question]));

  await contentRegistry.refresh();
  const entities = contentRegistry.entities;

  const rows = [...guests.values()]
    .map((entry) => {
      const items = [];

      for (const state of entry.questions) {
        const id = String(state.questionId);
        const question = questionById.get(id);
        items.push({
          id,
          kind: 'database',
          title: question?.title ?? 'Deleted question',
          href: question ? `/questions/${id}` : null,
          updatedAt: iso(state.updatedAt ?? state.createdAt),
        });
      }

      for (const state of entry.contents) {
        const article = entities.get(state.contentId);
        const validArticle = article && article.kind === 'article' ? article : null;
        items.push({
          id: state.contentId,
          kind: 'file',
          title: validArticle?.title ?? 'Deleted or unpublished article',
          href: validArticle ? articleContext(validArticle, entities).href : null,
          updatedAt: iso(state.updatedAt ?? state.createdAt),
        });
      }

      items.sort(
        (left, right) =>
          new Date(right.updatedAt ?? 0).getTime() - new Date(left.updatedAt ?? 0).getTime(),
      );

      return {
        id: entry.id,
        createdAt: iso(entry.createdAt),
        lastActivityAt: iso(entry.lastActivityAt),
        doneCount: items.length,
        doneQuestionIds: entry.questions.map((state) => String(state.questionId)),
        doneContentIds: entry.contents.map((state) => state.contentId),
        items,
      };
    })
    .sort(
      (left, right) =>
        new Date(right.lastActivityAt ?? 0).getTime() - new Date(left.lastActivityAt ?? 0).getTime() ||
        left.id.localeCompare(right.id),
    );

  res.json({ data: { total: rows.length, guests: rows } });
}

/**
 * DELETE /api/admin/guests/:guestId/progress — owner-only reset of one guest's
 * checkbox progress across database questions and file articles.
 */
export async function resetGuestProgress(req, res) {
  const guestId = assertGuestId(req.params.guestId);
  const [questions, content] = await Promise.all([
    GuestStudyState.deleteMany({ guestId }),
    GuestContentStudyState.deleteMany({ guestId }),
  ]);
  const deletedQuestions = questions.deletedCount ?? 0;
  const deletedContent = content.deletedCount ?? 0;
  res.json({
    data: {
      guestId,
      deletedQuestions,
      deletedContent,
      deleted: deletedQuestions + deletedContent,
    },
  });
}
