import { Question } from '../models/Question.js';
import { Module } from '../models/Module.js';
import { Skill } from '../models/Skill.js';
import { StudyState } from '../models/StudyState.js';
import { ContentStudyState } from '../models/ContentStudyState.js';
import { contentRegistry } from '../content/contentRegistry.js';
import { studyScope } from '../services/studyScope.js';
import { badRequest, invalidId, notFound } from '../utils/httpError.js';
import { validationError } from '../utils/contentHelpers.js';
import { idOf, isObjectId, iso } from '../utils/normalize.js';
import { serializeStudyState } from '../utils/serialize.js';
import {
  PUBLISHED_FILTER,
  assertQuestionAccessible,
  canAccessModule,
  isOwnerView,
  visibleModuleIds,
  visibleQuestionIds,
  visibleSkillIds,
} from '../services/publishService.js';
import {
  articleContext,
  flattenPublishedHierarchy,
  isContentId,
  lineageOf,
  loadContentProgress,
} from '../services/contentStudyService.js';
import {
  SEARCH_QUERY_MAX_LENGTH,
  answerToPlainText,
  buildSnippet,
  evaluateQuestion,
  normalizeSearchQuery,
  searchTerms,
} from '../services/searchService.js';

const FAVORITES_LIMIT = 100;
const NOTE_MAX_LENGTH = 20_000;
const BULK_PROGRESS_MAX = 2000;

function defaultState(questionId) {
  return {
    questionId,
    done: false,
    favorite: false,
    note: '',
    revisionResult: '',
    lastReviewedAt: null,
    updatedAt: null,
  };
}

function assertQuestionId(value) {
  if (!isObjectId(value)) throw invalidId('questionId');
  return value;
}

/** Unpublished questions are hidden from learners/guests; the owner keeps access. */
async function assertQuestionExists(req, questionId) {
  await assertQuestionAccessible(req, questionId);
}

/** Owner sees every question; learners/guests only questions with a published chain. */
async function accessibleQuestionFilter(req) {
  if (isOwnerView(req)) return {};
  const moduleIds = await visibleModuleIds();
  return { published: { $ne: false }, moduleId: { $in: moduleIds } };
}

async function allowedQuestionIdSet(req, questionIds) {
  if (isOwnerView(req)) {
    const rows = await Question.find({ _id: { $in: questionIds } }).select('_id').lean();
    return new Set(rows.map((row) => String(row._id)));
  }
  const moduleIds = await visibleModuleIds();
  if (moduleIds.length === 0) return new Set();
  const rows = await Question.find({
    _id: { $in: questionIds },
    published: { $ne: false },
    moduleId: { $in: moduleIds },
  })
    .select('_id')
    .lean();
  return new Set(rows.map((row) => String(row._id)));
}

/** GET /api/study/:questionId — current learner's (owner or guest) progress state. */
export async function getStudyState(req, res) {
  const questionId = assertQuestionId(req.params.questionId);
  await assertQuestionExists(req, questionId);

  const scope = studyScope(req);
  const state = await scope.questionModel.findOne(scope.query({ questionId })).lean();
  res.json({ data: { study: state ? serializeStudyState(state) : defaultState(questionId) } });
}

/** PUT /api/study/:questionId/progress — only `done` is touched. */
export async function setProgress(req, res) {
  const questionId = assertQuestionId(req.params.questionId);
  const { done } = req.body ?? {};

  if (typeof done !== 'boolean') {
    throw badRequest('VALIDATION_ERROR', 'done must be true or false.', {
      done: 'done must be true or false.',
    });
  }

  await assertQuestionExists(req, questionId);
  const scope = studyScope(req);

  if (scope.kind === 'guest') {
    if (!done) {
      await scope.questionModel.deleteOne(scope.query({ questionId }));
      res.json({ data: { study: defaultState(questionId) } });
      return;
    }
    const state = await scope.questionModel.findOneAndUpdate(
      scope.query({ questionId }),
      { $set: { done: true }, $setOnInsert: scope.insert({ questionId }) },
      { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true },
    ).lean();
    res.json({ data: { study: serializeStudyState(state) } });
    return;
  }

  const state = await StudyState.findOneAndUpdate(
    { ownerId: req.account.id, questionId },
    {
      $set: { done },
      $setOnInsert: { ownerId: req.account.id, questionId },
    },
    { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true },
  ).lean();

  res.json({ data: { study: serializeStudyState(state) } });
}

/**
 * PUT /api/study/progress/bulk — mark many questions and/or file articles
 * done (or not done) in one owner-only request. Used by module/submodule
 * checkboxes in the course syllabus so a whole section can be ticked at once.
 * Every id is validated before any state is changed; other fields (favorite,
 * note, revision) stay untouched.
 */
export async function setProgressBulk(req, res) {
  const { ids, done } = req.body ?? {};

  if (typeof done !== 'boolean') {
    throw badRequest('VALIDATION_ERROR', 'done must be true or false.', {
      done: 'done must be true or false.',
    });
  }
  if (!Array.isArray(ids) || ids.length === 0) {
    throw badRequest('VALIDATION_ERROR', 'ids must be a non-empty list.', {
      ids: 'Provide at least one question or article id.',
    });
  }
  if (ids.length > BULK_PROGRESS_MAX) {
    throw badRequest(
      'VALIDATION_ERROR',
      `At most ${BULK_PROGRESS_MAX} ids can be updated at once.`,
      { ids: `At most ${BULK_PROGRESS_MAX} ids can be updated at once.` },
    );
  }

  const seen = new Set();
  const contentIds = [];
  const questionIds = [];
  for (const raw of ids) {
    if (typeof raw !== 'string' || !raw.trim()) {
      throw badRequest('VALIDATION_ERROR', 'Every id must be a non-empty string.', {
        ids: 'Every id must be a non-empty string.',
      });
    }
    const id = raw.trim();
    if (seen.has(id)) continue;
    seen.add(id);
    if (isContentId(id)) contentIds.push(id);
    else if (isObjectId(id)) questionIds.push(id);
    else throw invalidId('ids');
  }

  if (questionIds.length > 0) {
    const allowedIds = await allowedQuestionIdSet(req, questionIds);
    if (questionIds.some((id) => !allowedIds.has(id))) {
      throw notFound('One or more questions do not exist.');
    }
  }

  if (contentIds.length > 0) {
    await contentRegistry.refresh();
    for (const id of contentIds) {
      const entity = contentRegistry.entities.get(id);
      if (!entity || entity.kind !== 'article' || !contentRegistry.published(entity)) {
        throw notFound('One or more learning articles do not exist.');
      }
    }
  }

  const scope = studyScope(req);

  if (scope.kind === 'guest') {
    // Guests only have `done` progress, so unchecked items are removed instead
    // of keeping empty rows that would clutter the admin learner list.
    if (contentIds.length > 0) {
      if (done) {
        await scope.contentModel.bulkWrite(
          contentIds.map((contentId) => ({
            updateOne: {
              filter: scope.query({ contentId }),
              update: {
                $set: { done: true },
                $setOnInsert: scope.insert({ contentId }),
              },
              upsert: true,
            },
          })),
          { ordered: false },
        );
      } else {
        await scope.contentModel.deleteMany(
          scope.query({ contentId: { $in: contentIds } }),
        );
      }
    }

    if (questionIds.length > 0) {
      if (done) {
        await scope.questionModel.bulkWrite(
          questionIds.map((questionId) => ({
            updateOne: {
              filter: scope.query({ questionId }),
              update: {
                $set: { done: true },
                $setOnInsert: scope.insert({ questionId }),
              },
              upsert: true,
            },
          })),
          { ordered: false },
        );
      } else {
        await scope.questionModel.deleteMany(
          scope.query({ questionId: { $in: questionIds } }),
        );
      }
    }

    res.json({ data: { ids: [...seen], updated: seen.size, done } });
    return;
  }

  // Explicit setOnInsert keeps the "only touch this field" contract for other fields.
  const contentInsert = {
    favorite: false,
    note: '',
    revisionResult: '',
    lastReviewedAt: null,
  };
  if (contentIds.length > 0) {
    await ContentStudyState.bulkWrite(
      contentIds.map((contentId) => ({
        updateOne: {
          filter: { ownerId: req.account.id, contentId },
          update: {
            $set: { done },
            $setOnInsert: { ownerId: req.account.id, contentId, ...contentInsert },
          },
          upsert: true,
        },
      })),
      { ordered: false },
    );
  }

  if (questionIds.length > 0) {
    await StudyState.bulkWrite(
      questionIds.map((questionId) => ({
        updateOne: {
          filter: { ownerId: req.account.id, questionId },
          update: {
            $set: { done },
            $setOnInsert: { ownerId: req.account.id, questionId, ...contentInsert },
          },
          upsert: true,
        },
      })),
      { ordered: false },
    );
  }

  res.json({ data: { ids: [...seen], updated: seen.size, done } });
}

/** PUT /api/study/:questionId/favorite — only `favorite` is touched. */
export async function setFavorite(req, res) {
  const questionId = assertQuestionId(req.params.questionId);
  const { favorite } = req.body ?? {};

  if (typeof favorite !== 'boolean') {
    throw badRequest('VALIDATION_ERROR', 'favorite must be true or false.', {
      favorite: 'favorite must be true or false.',
    });
  }

  await assertQuestionExists(req, questionId);

  const state = await StudyState.findOneAndUpdate(
    { ownerId: req.account.id, questionId },
    {
      $set: { favorite },
      $setOnInsert: { ownerId: req.account.id, questionId },
    },
    { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true },
  ).lean();

  res.json({ data: { study: serializeStudyState(state) } });
}

/** PUT /api/study/:questionId/note — only `note` is touched. */
export async function setNote(req, res) {
  const questionId = assertQuestionId(req.params.questionId);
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

  await assertQuestionExists(req, questionId);

  const state = await StudyState.findOneAndUpdate(
    { ownerId: req.account.id, questionId },
    {
      $set: { note },
      $setOnInsert: { ownerId: req.account.id, questionId },
    },
    { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true },
  ).lean();

  res.json({ data: { study: serializeStudyState(state) } });
}

/**
 * GET /api/study/favorites?q= — owner-only favourites list across MongoDB
 * questions and file-based articles, with plain-text snippets.
 */
export async function listFavorites(req, res) {
  const rawQuery = req.query.q;
  if (rawQuery !== undefined && (Array.isArray(rawQuery) || typeof rawQuery !== 'string')) {
    throw validationError({ q: 'Provide a single search value.' });
  }

  const query = normalizeSearchQuery(rawQuery ?? '');
  if (query.length > SEARCH_QUERY_MAX_LENGTH) {
    throw validationError({
      q: `Search text must be ${SEARCH_QUERY_MAX_LENGTH} characters or fewer.`,
    });
  }

  const terms = query ? searchTerms(query) : [];
  const [states, contentStates] = await Promise.all([
    StudyState.find({ ownerId: req.account.id, favorite: true })
      .select('questionId updatedAt')
      .sort({ updatedAt: -1 })
      .lean(),
    ContentStudyState.find({ ownerId: req.account.id, favorite: true })
      .select('contentId updatedAt')
      .sort({ updatedAt: -1 })
      .lean(),
  ]);

  if (states.length === 0 && contentStates.length === 0) {
    res.json({
      data: { query, terms, total: 0, limit: FAVORITES_LIMIT, truncated: false, results: [] },
    });
    return;
  }

  const favoriteOrder = new Map(
    states.map((state, index) => [String(state.questionId), index]),
  );
  const favoriteQuestionFilter = await accessibleQuestionFilter(req);
  const questions = states.length
    ? await Question.find({
        _id: { $in: states.map((state) => state.questionId) },
        ...favoriteQuestionFilter,
      })
        .select('moduleId title tags answer updatedAt')
        .lean()
    : [];

  const phrase = query.toLowerCase();
  const matches = [];

  for (const question of questions) {
    let evaluation;
    if (terms.length === 0) {
      evaluation = {
        plainText: answerToPlainText(question.answer ?? ''),
        score: 0,
        matchedIn: null,
      };
    } else {
      evaluation = evaluateQuestion(question, terms, phrase);
      if (!evaluation) continue;
    }

    matches.push({
      kind: 'database',
      title: question.title,
      score: evaluation.score,
      order: favoriteOrder.get(String(question._id)) ?? 0,
      updatedAt: question.updatedAt,
      matchedIn: evaluation.matchedIn,
      snippet: buildSnippet(evaluation.plainText, terms),
      question,
    });
  }

  if (contentStates.length > 0) {
    await contentRegistry.refresh();
    const all = contentRegistry.list({ bodies: true });
    const byId = new Map(all.map((entity) => [entity.id, entity]));

    contentStates.forEach((state, index) => {
      const article = byId.get(state.contentId);
      if (!article || article.kind !== 'article') return;

      let evaluation;
      if (terms.length === 0) {
        evaluation = {
          plainText: article.plainText ?? answerToPlainText(article.answerHtml ?? ''),
          score: 0,
          matchedIn: null,
        };
      } else {
        evaluation = evaluateQuestion(
          { title: article.title, tags: article.tags ?? [], answer: article.answerHtml ?? '' },
          terms,
          phrase,
        );
        if (!evaluation) return;
      }

      const context = articleContext(article, byId);
      const snippet = buildSnippet(evaluation.plainText, terms);
      matches.push({
        kind: 'content',
        title: article.title,
        score: evaluation.score,
        order: index,
        updatedAt: state.updatedAt ?? article.updatedAt ?? null,
        result: {
          id: article.id,
          title: article.title,
          tags: Array.isArray(article.tags) ? article.tags : [],
          snippet,
          matchedIn: evaluation.matchedIn,
          source: 'file',
          href: context.href,
          module: context.module
            ? {
                id: context.module.id,
                title: context.module.title,
                type: context.module.type ?? 'notes',
              }
            : null,
          skill: context.course ? { id: context.course.id, name: context.course.title } : null,
          updatedAt: iso(article.updatedAt),
        },
      });
    });
  }

  matches.sort(
    (left, right) =>
      right.score - left.score ||
      left.order - right.order ||
      left.title.localeCompare(right.title),
  );

  const visible = matches.slice(0, FAVORITES_LIMIT);
  const visibleQuestions = visible
    .filter((match) => match.kind === 'database')
    .map((match) => match.question);
  const moduleIds = [...new Set(visibleQuestions.map((question) => String(question.moduleId)))];
  const modules = moduleIds.length
    ? await Module.find({ _id: { $in: moduleIds } }).select('title skillId type').lean()
    : [];
  const moduleMap = new Map(modules.map((module) => [String(module._id), module]));

  const skillIds = [...new Set(modules.map((module) => String(module.skillId)))];
  const skills = skillIds.length
    ? await Skill.find({ _id: { $in: skillIds } }).select('name').lean()
    : [];
  const skillMap = new Map(skills.map((entry) => [String(entry._id), entry]));

  res.json({
    data: {
      query,
      terms,
      total: matches.length,
      limit: FAVORITES_LIMIT,
      truncated: matches.length > visible.length,
      results: visible.map((match) => {
        if (match.kind === 'content') return match.result;
        const { question, matchedIn, snippet } = match;
        const module = moduleMap.get(String(question.moduleId)) ?? null;
        const questionSkill = module ? skillMap.get(String(module.skillId)) ?? null : null;
        return {
          id: idOf(question._id),
          title: question.title,
          tags: Array.isArray(question.tags) ? question.tags : [],
          snippet,
          matchedIn,
          source: 'database',
          href: `/questions/${idOf(question._id)}`,
          module: module
            ? { id: idOf(module._id), title: module.title, type: module.type ?? 'qa' }
            : null,
          skill: questionSkill
            ? { id: idOf(questionSkill._id), name: questionSkill.name }
            : null,
          updatedAt: iso(question.updatedAt),
        };
      }),
    },
  });
}

const REVISION_RESULTS = ['', 'got-it', 'review'];

function singleQuery(value, field) {
  if (value === undefined) return undefined;
  if (Array.isArray(value) || typeof value !== 'string') {
    throw validationError({ [field]: 'Provide a single value.' });
  }
  return value;
}

/** PUT /api/study/:questionId/revision — only revision fields are touched. */
export async function setRevision(req, res) {
  const questionId = assertQuestionId(req.params.questionId);
  const { revisionResult } = req.body ?? {};

  if (!REVISION_RESULTS.includes(revisionResult)) {
    throw badRequest(
      'VALIDATION_ERROR',
      'revisionResult must be "got-it", "review" or empty.',
      { revisionResult: 'Use "got-it", "review" or "".' },
    );
  }

  await assertQuestionExists(req, questionId);

  const state = await StudyState.findOneAndUpdate(
    { ownerId: req.account.id, questionId },
    {
      $set: {
        revisionResult,
        lastReviewedAt: revisionResult ? new Date() : null,
      },
      $setOnInsert: { ownerId: req.account.id, questionId },
    },
    { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true },
  ).lean();

  res.json({ data: { study: serializeStudyState(state) } });
}

/**
 * GET /api/study/revision?skillId=&moduleId=&scope=review|all
 * Works across MongoDB questions and file-based learning articles.
 * `skillId` / `moduleId` accept a MongoDB ObjectId or a permanent `file:` id.
 */
export async function listRevisionCards(req, res) {
  const rawSkillId = singleQuery(req.query.skillId, 'skillId');
  const rawModuleId = singleQuery(req.query.moduleId, 'moduleId');
  const rawScope = singleQuery(req.query.scope, 'scope');

  const scope = (rawScope ?? 'review').trim().toLowerCase();
  if (!['review', 'all'].includes(scope)) {
    throw validationError({ scope: 'scope must be "review" or "all".' });
  }

  const filters = {
    skillId: rawSkillId === undefined || rawSkillId === '' ? null : String(rawSkillId),
    moduleId: rawModuleId === undefined || rawModuleId === '' ? null : String(rawModuleId),
  };

  const skillIsObjectId = filters.skillId !== null && isObjectId(filters.skillId);
  const moduleIsObjectId = filters.moduleId !== null && isObjectId(filters.moduleId);
  const skillIsFile = filters.skillId !== null && isContentId(filters.skillId);
  const moduleIsFile = filters.moduleId !== null && isContentId(filters.moduleId);

  if (filters.skillId !== null && !skillIsObjectId && !skillIsFile) throw invalidId('skillId');
  if (filters.moduleId !== null && !moduleIsObjectId && !moduleIsFile) throw invalidId('moduleId');

  const dbAllowed =
    (filters.skillId === null || skillIsObjectId) &&
    (filters.moduleId === null || moduleIsObjectId);
  const contentAllowed =
    (filters.skillId === null || skillIsFile) && (filters.moduleId === null || moduleIsFile);

  const cards = [];
  let missedCount = 0;
  const pushCard = (card) => {
    if (card.revisionResult === 'review') missedCount += 1;
    cards.push(card);
  };

  if (dbAllowed) {
    const owner = isOwnerView(req);
    let skill = null;
    let module = null;
    let contradiction = false;

    if (filters.skillId !== null) {
      skill = await Skill.findOne({
        _id: filters.skillId,
        ...(owner ? {} : PUBLISHED_FILTER),
      })
        .select('name')
        .lean();
      if (!skill) throw notFound('That skill does not exist.');
    }
    if (filters.moduleId !== null) {
      module = await Module.findOne({
        _id: filters.moduleId,
        ...(owner ? {} : PUBLISHED_FILTER),
      })
        .select('title skillId type order')
        .lean();
      if (!module) throw notFound('That module does not exist.');
      if (!owner && !(await canAccessModule(req, module._id))) {
        throw notFound('That module does not exist.');
      }
      if (skill && String(module.skillId) !== String(skill._id)) contradiction = true;
    }

    if (!contradiction) {
      let modules;
      if (module) {
        modules = [module];
      } else {
        const allowedSkillIds = owner ? null : await visibleSkillIds();
        const moduleFilter = skill
          ? { skillId: skill._id, ...(owner ? {} : { published: { $ne: false } }) }
          : owner
            ? {}
            : { skillId: { $in: allowedSkillIds }, published: { $ne: false } };
        modules = await Module.find(moduleFilter)
          .select('title skillId type order')
          .sort({ order: 1, _id: 1 })
          .lean();
      }

      if (modules.length > 0) {
        const moduleIds = modules.map((entry) => entry._id);
        const questions = await Question.find({
          moduleId: { $in: moduleIds },
          ...(owner ? {} : PUBLISHED_FILTER),
        })
          .select('moduleId title answer tags order updatedAt')
          .sort({ order: 1, _id: 1 })
          .lean();

        if (questions.length > 0) {
          const [states, skills] = await Promise.all([
            StudyState.find({
              ownerId: req.account.id,
              questionId: { $in: questions.map((question) => question._id) },
            })
              .select('questionId revisionResult lastReviewedAt')
              .lean(),
            Skill.find({
              _id: { $in: [...new Set(modules.map((entry) => String(entry.skillId)))] },
            })
              .select('name')
              .lean(),
          ]);

          const stateMap = new Map(states.map((state) => [String(state.questionId), state]));
          const skillMap = new Map(skills.map((entry) => [String(entry._id), entry]));
          const questionsByModule = new Map();
          for (const question of questions) {
            const key = String(question.moduleId);
            if (!questionsByModule.has(key)) questionsByModule.set(key, []);
            questionsByModule.get(key).push(question);
          }

          for (const moduleEntry of modules) {
            const moduleSkill = skillMap.get(String(moduleEntry.skillId)) ?? null;
            for (const question of questionsByModule.get(String(moduleEntry._id)) ?? []) {
              const state = stateMap.get(String(question._id));
              pushCard({
                id: idOf(question._id),
                title: question.title,
                answer: question.answer ?? '',
                tags: Array.isArray(question.tags) ? question.tags : [],
                source: 'database',
                href: `/questions/${idOf(question._id)}`,
                module: {
                  id: idOf(moduleEntry._id),
                  title: moduleEntry.title,
                  type: moduleEntry.type ?? 'qa',
                },
                skill: moduleSkill
                  ? { id: idOf(moduleSkill._id), name: moduleSkill.name }
                  : null,
                revisionResult: state?.revisionResult ?? '',
                lastReviewedAt: iso(state?.lastReviewedAt),
                updatedAt: iso(question.updatedAt),
              });
            }
          }
        }
      }
    }
  }

  if (contentAllowed) {
    await contentRegistry.refresh();
    const entities = contentRegistry.list({ bodies: true });
    const byId = new Map(entities.map((entity) => [entity.id, entity]));

    let mismatch = false;
    if (filters.skillId !== null) {
      const course = byId.get(filters.skillId);
      if (!course || course.kind !== 'skill') throw notFound('That skill does not exist.');
    }
    if (filters.moduleId !== null) {
      const container = byId.get(filters.moduleId);
      if (!container || !['module', 'part'].includes(container.kind)) {
        throw notFound('That module does not exist.');
      }
      if (filters.skillId !== null) {
        const chain = lineageOf(container.id, byId);
        if (!chain.some((entry) => entry.id === filters.skillId)) mismatch = true;
      }
    }

    if (!mismatch) {
      const rows = flattenPublishedHierarchy(entities).filter(({ article, chain }) => {
        if (article.role === 'reference') return false;
        if (filters.skillId !== null && !chain.some((entry) => entry.id === filters.skillId)) {
          return false;
        }
        if (filters.moduleId !== null && !chain.some((entry) => entry.id === filters.moduleId)) {
          return false;
        }
        return true;
      });

      const states = rows.length
        ? await ContentStudyState.find({
            ownerId: req.account.id,
            contentId: { $in: rows.map(({ article }) => article.id) },
          })
            .select('contentId revisionResult lastReviewedAt')
            .lean()
        : [];
      const stateMap = new Map(states.map((state) => [state.contentId, state]));

      for (const { article, chain } of rows) {
        const state = stateMap.get(article.id);
        const course = chain.find((entry) => entry.kind === 'skill') ?? null;
        const moduleEntry = chain.find((entry) => entry.kind === 'module') ?? null;
        pushCard({
          id: article.id,
          title: article.title,
          answer: article.answerHtml ?? '',
          tags: Array.isArray(article.tags) ? article.tags : [],
          source: 'file',
          href: `/courses/${encodeURIComponent(course?.id ?? '')}/articles/${encodeURIComponent(article.id)}`,
          module: moduleEntry
            ? {
                id: moduleEntry.id,
                title: moduleEntry.title,
                type: moduleEntry.type ?? 'notes',
              }
            : null,
          skill: course ? { id: course.id, name: course.title } : null,
          revisionResult: state?.revisionResult ?? '',
          lastReviewedAt: iso(state?.lastReviewedAt),
          updatedAt: iso(article.updatedAt),
        });
      }
    }
  }

  const visible = scope === 'review' ? cards.filter((card) => card.revisionResult === 'review') : cards;

  res.json({
    data: {
      scope,
      filters,
      total: visible.length,
      missedCount: scope === 'review' ? visible.length : missedCount,
      cards: visible,
    },
  });
}

/** GET /api/study/progress — real aggregate counts for the current learner. */
export async function getProgress(req, res) {
  const scope = studyScope(req);
  const owner = isOwnerView(req);
  const [allSkills, allModules, allQuestions, doneStates, favoriteStates, contentProgress, allowedSkillIds, allowedModuleIds, allowedQuestionIds] = await Promise.all([
    Skill.find().select('name order').sort({ order: 1, _id: 1 }).lean(),
    Module.find().select('skillId title order').sort({ order: 1, _id: 1 }).lean(),
    Question.find().select('moduleId').lean(),
    scope.questionModel.find(scope.query({ done: true })).select('questionId').lean(),
    scope.kind !== 'guest'
      ? StudyState.find({ ownerId: req.account.id, favorite: true }).select('questionId').lean()
      : Promise.resolve([]),
    loadContentProgress(scope),
    owner ? Promise.resolve(null) : visibleSkillIds(),
    owner ? Promise.resolve(null) : visibleModuleIds(),
    owner ? Promise.resolve(null) : visibleQuestionIds(),
  ]);

  const skillSet = owner ? null : new Set(allowedSkillIds.map(String));
  const moduleSet = owner ? null : new Set(allowedModuleIds.map(String));
  const questionSet = owner ? null : new Set(allowedQuestionIds.map(String));
  const skills = skillSet ? allSkills.filter((skill) => skillSet.has(String(skill._id))) : allSkills;
  const modules = moduleSet ? allModules.filter((module) => moduleSet.has(String(module._id))) : allModules;
  const questions = questionSet
    ? allQuestions.filter((question) => questionSet.has(String(question._id)))
    : allQuestions;

  const doneIds = new Set(doneStates.map((state) => String(state.questionId)));
  const doneQuestionIds = questions
    .map((question) => idOf(question._id))
    .filter((id) => doneIds.has(id));
  const favoriteIds = new Set(favoriteStates.map((state) => String(state.questionId)));
  const favoriteQuestionIds = questions
    .map((question) => idOf(question._id))
    .filter((id) => favoriteIds.has(id));

  const totalByModule = new Map();
  const doneByModule = new Map();
  for (const question of questions) {
    const moduleId = String(question.moduleId);
    totalByModule.set(moduleId, (totalByModule.get(moduleId) ?? 0) + 1);
    if (doneIds.has(String(question._id))) {
      doneByModule.set(moduleId, (doneByModule.get(moduleId) ?? 0) + 1);
    }
  }

  const totalBySkill = new Map();
  const doneBySkill = new Map();
  for (const module of modules) {
    const moduleId = String(module._id);
    const skillId = String(module.skillId);
    totalBySkill.set(skillId, (totalBySkill.get(skillId) ?? 0) + (totalByModule.get(moduleId) ?? 0));
    doneBySkill.set(skillId, (doneBySkill.get(skillId) ?? 0) + (doneByModule.get(moduleId) ?? 0));
  }

  const total = questions.length;
  const done = doneQuestionIds.length;

  res.json({
    data: {
      overall: {
        done,
        total,
        percent: total ? Math.round((done / total) * 100) : 0,
      },
      doneQuestionIds,
      favoriteQuestionIds,
      skills: skills.map((skill) => {
        const skillTotal = totalBySkill.get(String(skill._id)) ?? 0;
        const skillDone = doneBySkill.get(String(skill._id)) ?? 0;
        return {
          id: idOf(skill._id),
          name: skill.name,
          done: skillDone,
          total: skillTotal,
          percent: skillTotal ? Math.round((skillDone / skillTotal) * 100) : 0,
        };
      }),
      modules: modules.map((module) => {
        const moduleTotal = totalByModule.get(String(module._id)) ?? 0;
        const moduleDone = doneByModule.get(String(module._id)) ?? 0;
        return {
          id: idOf(module._id),
          skillId: idOf(module.skillId),
          title: module.title,
          done: moduleDone,
          total: moduleTotal,
          percent: moduleTotal ? Math.round((moduleDone / moduleTotal) * 100) : 0,
        };
      }),
      // File-based learning content (published topics; references excluded).
      ...contentProgress,
    },
  });
}
