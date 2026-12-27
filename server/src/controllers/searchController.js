import { Question } from '../models/Question.js';
import { Module } from '../models/Module.js';
import { Skill } from '../models/Skill.js';
import { contentRegistry, searchTextFor } from '../content/contentRegistry.js';
import { invalidId, notFound } from '../utils/httpError.js';
import { validationError } from '../utils/contentHelpers.js';
import { idOf, isObjectId, iso } from '../utils/normalize.js';
import { PUBLISHED_FILTER, visibleModuleIds } from '../services/publishService.js';
import {
  articleContext,
  flattenPublishedHierarchy,
  isContentId,
  lineageOf,
} from '../services/contentStudyService.js';
import {
  SEARCH_QUERY_MAX_LENGTH,
  SEARCH_RESULT_LIMIT,
  SEARCH_PAGE_MAX_LIMIT,
  buildSnippetRanges,
  escapeRegExp,
  evaluateQuestion,
  normalizeSearchQuery,
  searchTerms,
} from '../services/searchService.js';

const singleParam = (value, field) => {
  if (value === undefined) return undefined;
  if (Array.isArray(value) || typeof value !== 'string') {
    throw validationError({ [field]: 'Provide a single value.' });
  }
  return value;
};

/** `limit` / `offset` pagination for the ranked result list. */
const parsePagination = (query) => {
  const limitRaw = singleParam(query.limit, 'limit');
  const offsetRaw = singleParam(query.offset, 'offset');
  let limit = SEARCH_RESULT_LIMIT;
  let offset = 0;
  if (limitRaw !== undefined && limitRaw !== '') {
    const value = Number(limitRaw);
    if (!Number.isInteger(value) || value < 1 || value > SEARCH_PAGE_MAX_LIMIT) {
      throw validationError({ limit: `limit must be an integer between 1 and ${SEARCH_PAGE_MAX_LIMIT}.` });
    }
    limit = value;
  }
  if (offsetRaw !== undefined && offsetRaw !== '') {
    const value = Number(offsetRaw);
    if (!Number.isInteger(value) || value < 0 || value > 100_000) {
      throw validationError({ offset: 'offset must be an integer between 0 and 100000.' });
    }
    offset = value;
  }
  return { limit, offset };
};

/**
 * GET /api/search?q=&skillId=&moduleId=
 * Public read across MongoDB questions and published file-based articles.
 * `skillId` / `moduleId` accept a MongoDB ObjectId or a permanent `file:` id.
 * No answer HTML is ever returned.
 */
export async function searchQuestions(req, res) {
  const rawQuery = singleParam(req.query.q, 'q');
  const rawSkillId = singleParam(req.query.skillId, 'skillId');
  const rawModuleId = singleParam(req.query.moduleId, 'moduleId');

  const query = normalizeSearchQuery(rawQuery ?? '');
  if (!query) {
    throw validationError({ q: 'Type something to search for.' }, 'A search term is required.');
  }
  if (query.length > SEARCH_QUERY_MAX_LENGTH) {
    throw validationError({
      q: `Search text must be ${SEARCH_QUERY_MAX_LENGTH} characters or fewer.`,
    });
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

  const terms = searchTerms(query);
  const phrase = query.toLowerCase();
  const { limit, offset } = parsePagination(req.query);
  const matches = [];

  if (dbAllowed) {
    // Optional context filters. Valid ids that point nowhere are a 404, not an empty
    // result, so a stale bookmark is obvious instead of looking like "no answers".
    let allowedModuleIds = null;
    let skill = null;
    let contradiction = false;
    const publicModuleIds = await visibleModuleIds();

    if (filters.skillId !== null) {
      skill = await Skill.findById(filters.skillId).select('name published').lean();
      if (!skill || skill.published === false) {
        throw notFound('That skill does not exist.');
      }
    }

    if (filters.moduleId !== null) {
      const module = await Module.findById(filters.moduleId).select('skillId published').lean();
      if (!module || module.published === false) {
        throw notFound('That module does not exist.');
      }
      if (!publicModuleIds.some((id) => String(id) === String(module._id))) {
        throw notFound('That module does not exist.');
      }
      if (skill && String(module.skillId) !== String(skill._id)) {
        // Valid ids, contradictory filters: an honest empty result.
        contradiction = true;
      } else {
        allowedModuleIds = [module._id];
      }
    }

    if (!contradiction) {
      if (allowedModuleIds === null && filters.skillId !== null) {
        const modules = await Module.find({
          skillId: filters.skillId,
          ...PUBLISHED_FILTER,
        })
          .select('_id')
          .lean();
        allowedModuleIds = modules.map((module) => module._id);
      }
      if (allowedModuleIds === null) allowedModuleIds = publicModuleIds;

      if (!(allowedModuleIds !== null && allowedModuleIds.length === 0)) {
        const filter = {};
        if (allowedModuleIds !== null) filter.moduleId = { $in: allowedModuleIds };
        filter.published = { $ne: false };

        // Cheap prefilter on the first term. The regex may match HTML tag/attribute text,
        // so every candidate is verified against the plain-text projection below.
        const candidateRegex = new RegExp(escapeRegExp(terms[0]), 'i');
        filter.$or = [
          { title: candidateRegex },
          { tags: candidateRegex },
          { answer: candidateRegex },
        ];

        const candidates = await Question.find(filter)
          .select('moduleId title tags answer updatedAt')
          .lean()
          .cursor({ batchSize: 100 });

        for await (const question of candidates) {
          const evaluation = evaluateQuestion(question, terms, phrase);
          if (!evaluation) continue;
          matches.push({
            kind: 'database',
            title: question.title,
            score: evaluation.score,
            updatedAt: question.updatedAt,
            question,
            matchedIn: evaluation.matchedIn,
            plainText: evaluation.plainText,
          });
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
      const rows = flattenPublishedHierarchy(entities).filter(({ chain }) => {
        if (filters.skillId !== null && !chain.some((entry) => entry.id === filters.skillId)) {
          return false;
        }
        if (filters.moduleId !== null && !chain.some((entry) => entry.id === filters.moduleId)) {
          return false;
        }
        return true;
      });

      for (const { article } of rows) {
        const evaluation = evaluateQuestion(
          { title: article.title, tags: article.tags ?? [], searchText: searchTextFor(contentRegistry.entities.get(article.id)) },
          terms,
          phrase,
        );
        if (!evaluation) continue;
        const context = articleContext(article, byId);
        matches.push({
          kind: 'content',
          title: article.title,
          score: evaluation.score,
          updatedAt: article.updatedAt ?? null,
          plainText: evaluation.plainText,
          result: {
            id: article.id,
            title: article.title,
            tags: Array.isArray(article.tags) ? article.tags : [],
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
      }
    }
  }

  matches.sort(
    (left, right) =>
      right.score - left.score ||
      String(right.updatedAt ?? '').localeCompare(String(left.updatedAt ?? '')) ||
      left.title.localeCompare(right.title),
  );

  const visible = matches.slice(offset, offset + limit);
  const hasMore = offset + visible.length < matches.length;

  const moduleIds = [
    ...new Set(
      visible
        .filter((match) => match.kind === 'database')
        .map((match) => String(match.question.moduleId)),
    ),
  ];
  const modules = moduleIds.length
    ? await Module.find({ _id: { $in: moduleIds } }).select('title skillId type').lean()
    : [];
  const moduleMap = new Map(modules.map((module) => [String(module._id), module]));

  const skillIds = [...new Set(modules.map((module) => String(module.skillId)))];
  const skills = skillIds.length
    ? await Skill.find({ _id: { $in: skillIds } }).select('name').lean()
    : [];
  const skillMap = new Map(skills.map((entry) => [String(entry._id), entry]));

  // Snippets are built only for the visible page, with safe term ranges.
  const snippetFor = (match) => buildSnippetRanges(match.plainText, terms);

  res.json({
    data: {
      query,
      terms,
      filters,
      total: matches.length,
      limit,
      offset,
      truncated: hasMore,
      hasMore,
      results: visible.map((match) => {
        const snippet = snippetFor(match);
        if (match.kind === 'content') {
          return { ...match.result, snippet: snippet.text, snippetRanges: snippet.ranges };
        }
        const { question, matchedIn } = match;
        const module = moduleMap.get(String(question.moduleId)) ?? null;
        const questionSkill = module ? skillMap.get(String(module.skillId)) ?? null : null;
        return {
          id: idOf(question._id),
          title: question.title,
          tags: Array.isArray(question.tags) ? question.tags : [],
          snippet: snippet.text,
          snippetRanges: snippet.ranges,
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
