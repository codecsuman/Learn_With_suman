import { User } from '../models/User.js';
import { StudyState } from '../models/StudyState.js';
import { ContentStudyState } from '../models/ContentStudyState.js';
import { NoteBoard } from '../models/NoteBoard.js';
import { Question } from '../models/Question.js';
import { contentRegistry } from '../content/contentRegistry.js';
import { serializeUser } from '../utils/serialize.js';
import { idOf, isObjectId, iso } from '../utils/normalize.js';
import { invalidId, notFound } from '../utils/httpError.js';

/**
 * Owner-only review of registered learners: everything a learner stores on
 * the server — checkbox progress, favourites, private notes, revision results
 * and sticky/side note boards — is visible here. Anonymous visitors never
 * write to the database, so their notes stay in the browser by design.
 */

const statsByOwner = (rows) =>
  new Map(rows.map((row) => [String(row._id), row]));

const later = (a, b) => {
  if (!a) return b ?? null;
  if (!b) return a;
  return new Date(a) > new Date(b) ? a : b;
};

const studyStatsPipeline = (ids) => [
  { $match: { ownerId: { $in: ids } } },
  {
    $group: {
      _id: '$ownerId',
      states: { $sum: 1 },
      done: { $sum: { $cond: ['$done', 1, 0] } },
      favorites: { $sum: { $cond: ['$favorite', 1, 0] } },
      notes: {
        $sum: { $cond: [{ $gt: [{ $strLenCP: { $ifNull: ['$note', ''] } }, 0] }, 1, 0] },
      },
      reviewed: {
        $sum: { $cond: [{ $ne: [{ $ifNull: ['$revisionResult', ''] }, ''] }, 1, 0] },
      },
      lastActivityAt: { $max: '$updatedAt' },
    },
  },
];

const boardStatsPipeline = (ids) => [
  { $match: { ownerId: { $in: ids } } },
  {
    $group: {
      _id: '$ownerId',
      boards: { $sum: 1 },
      lastActivityAt: { $max: '$updatedAt' },
    },
  },
];

/** GET /api/admin/users — every registered learner with roll-up counts. */
export async function listUsers(_req, res) {
  const users = await User.find({}).sort({ createdAt: -1 }).lean();
  const ids = users.map((user) => user._id);

  const [questionRows, contentRows, boardRows] = ids.length
    ? await Promise.all([
        StudyState.aggregate(studyStatsPipeline(ids)),
        ContentStudyState.aggregate(studyStatsPipeline(ids)),
        NoteBoard.aggregate(boardStatsPipeline(ids)),
      ])
    : [[], [], []];

  const questionStats = statsByOwner(questionRows);
  const contentStats = statsByOwner(contentRows);
  const boardStats = statsByOwner(boardRows);

  res.json({
    data: {
      total: users.length,
      users: users.map((user) => {
        const key = String(user._id);
        const question = questionStats.get(key);
        const content = contentStats.get(key);
        const board = boardStats.get(key);
        const merge = (pick) => (pick(question) ?? 0) + (pick(content) ?? 0);
        const lastActivityAt = later(
          later(question?.lastActivityAt ?? null, content?.lastActivityAt ?? null),
          board?.lastActivityAt ?? null,
        );

        return {
          id: idOf(user._id),
          username: user.username,
          displayName: user.displayName ?? '',
          createdAt: iso(user.createdAt),
          lastLoginAt: iso(user.lastLoginAt),
          lastActivityAt: iso(lastActivityAt),
          counts: {
            states: merge((row) => row?.states),
            done: merge((row) => row?.done),
            favorites: merge((row) => row?.favorites),
            notes: merge((row) => row?.notes),
            reviewed: merge((row) => row?.reviewed),
            boards: board?.boards ?? 0,
          },
        };
      }),
    },
  });
}

/** GET /api/admin/users/:userId/study — the learner's full stored study data. */
export async function getUserStudy(req, res) {
  const rawId = req.params.userId;
  if (!isObjectId(rawId)) throw invalidId('userId');

  const user = await User.findById(rawId).lean();
  if (!user) throw notFound('That registered user does not exist.');

  const [states, contentStates, boards] = await Promise.all([
    StudyState.find({ ownerId: user._id }).sort({ updatedAt: -1 }).lean(),
    ContentStudyState.find({ ownerId: user._id }).sort({ updatedAt: -1 }).lean(),
    NoteBoard.find({ ownerId: user._id }).sort({ kind: 1, topicId: 1 }).lean(),
  ]);

  const questionIds = states.map((state) => state.questionId);
  const questions = questionIds.length
    ? await Question.find({ _id: { $in: questionIds } }).select('title moduleId').lean()
    : [];
  const questionTitles = new Map(questions.map((question) => [String(question._id), question.title]));

  await contentRegistry.refresh();
  const contentById = new Map(contentRegistry.list().map((entity) => [entity.id, entity]));

  res.json({
    data: {
      user: serializeUser(user),
      questions: states.map((state) => ({
        id: idOf(state.questionId),
        title: questionTitles.get(String(state.questionId)) ?? '(deleted question)',
        done: Boolean(state.done),
        favorite: Boolean(state.favorite),
        note: state.note ?? '',
        revisionResult: state.revisionResult ?? '',
        lastReviewedAt: iso(state.lastReviewedAt),
        updatedAt: iso(state.updatedAt),
      })),
      content: contentStates.map((state) => {
        const article = contentById.get(state.contentId);
        return {
          id: state.contentId,
          title: article?.title ?? state.contentId,
          kind: article?.kind ?? 'article',
          done: Boolean(state.done),
          favorite: Boolean(state.favorite),
          note: state.note ?? '',
          revisionResult: state.revisionResult ?? '',
          lastReviewedAt: iso(state.lastReviewedAt),
          updatedAt: iso(state.updatedAt),
        };
      }),
      boards: boards.map((board) => ({
        kind: board.kind,
        topicId: board.topicId,
        notes: board.notes ?? [],
        updatedAt: iso(board.updatedAt),
      })),
    },
  });
}
