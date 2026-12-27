import { Question } from '../models/Question.js';
import { Module } from '../models/Module.js';
import { Skill } from '../models/Skill.js';
import { validationError } from '../utils/contentHelpers.js';
import { idOf, iso } from '../utils/normalize.js';
import { PUBLISHED_FILTER, visibleSkillIds } from '../services/publishService.js';
import { normalizeSearchQuery, searchTerms } from '../services/searchService.js';
import {
  PROMPTS_LIMIT,
  PROMPT_QUERY_MAX_LENGTH,
  PROMPT_TAG_MAX_LENGTH,
  answerToCopyText,
  normalizePromptTag,
} from '../services/promptService.js';

const singleParam = (value, field) => {
  if (value === undefined) return undefined;
  if (Array.isArray(value) || typeof value !== 'string') {
    throw validationError({ [field]: 'Provide a single value.' });
  }
  return value;
};

function emptyPayload(query, tag) {
  return {
    query,
    tag,
    tags: [],
    total: 0,
    limit: PROMPTS_LIMIT,
    truncated: false,
    results: [],
  };
}

/**
 * GET /api/prompts?q=&tag= — public read.
 * Every item that lives in a module of type `prompt`, across skills, with
 * module/skill context, tag counts and `plainText` for exact Copy.
 * `q` searches titles only (all whitespace-separated terms, case-insensitive);
 * `tag` narrows to one exact tag. No owner session or study state is read.
 */
export async function listPrompts(req, res) {
  const rawQuery = singleParam(req.query.q, 'q');
  const rawTag = singleParam(req.query.tag, 'tag');

  const query = normalizeSearchQuery(rawQuery ?? '');
  if (query.length > PROMPT_QUERY_MAX_LENGTH) {
    throw validationError({
      q: `Search text must be ${PROMPT_QUERY_MAX_LENGTH} characters or fewer.`,
    });
  }

  const tag = normalizePromptTag(rawTag ?? '');
  if (tag.length > PROMPT_TAG_MAX_LENGTH) {
    throw validationError({
      tag: `A tag filter must be ${PROMPT_TAG_MAX_LENGTH} characters or fewer.`,
    });
  }

  const [promptModules, allowedSkillIds] = await Promise.all([
    Module.find({ type: 'prompt', ...PUBLISHED_FILTER })
      .select('title skillId order')
      .sort({ order: 1, _id: 1 })
      .lean(),
    visibleSkillIds(),
  ]);
  const allowedSkillSet = new Set(allowedSkillIds.map((id) => String(id)));
  const modules = promptModules.filter((module) =>
    allowedSkillSet.has(String(module.skillId)),
  );
  if (modules.length === 0) {
    res.json({ data: emptyPayload(query, tag) });
    return;
  }

  const moduleOrder = new Map(modules.map((module, index) => [String(module._id), index]));
  const [questions, skills] = await Promise.all([
    Question.find({
      moduleId: { $in: modules.map((module) => module._id) },
      ...PUBLISHED_FILTER,
    })
      .select('moduleId title answer tags order updatedAt')
      .sort({ order: 1, _id: 1 })
      .lean(),
    Skill.find({ _id: { $in: [...new Set(modules.map((module) => String(module.skillId)))] } })
      .select('name')
      .lean(),
  ]);

  const moduleMap = new Map(modules.map((module) => [String(module._id), module]));
  const skillMap = new Map(skills.map((skill) => [String(skill._id), skill]));

  const ordered = [...questions].sort((left, right) => {
    const moduleDelta =
      (moduleOrder.get(String(left.moduleId)) ?? 0) - (moduleOrder.get(String(right.moduleId)) ?? 0);
    if (moduleDelta !== 0) return moduleDelta;
    const orderDelta = (left.order ?? 0) - (right.order ?? 0);
    if (orderDelta !== 0) return orderDelta;
    return String(left._id).localeCompare(String(right._id));
  });

  const terms = searchTerms(query);
  const titleMatches =
    terms.length === 0
      ? ordered
      : ordered.filter((question) => {
          const title = String(question.title ?? '').toLowerCase();
          return terms.every((term) => title.includes(term));
        });

  // Tag chips reflect the current title search, ignoring the selected tag so
  // another tag can be picked without clearing the search first.
  const tagCounts = new Map();
  for (const question of titleMatches) {
    for (const entry of Array.isArray(question.tags) ? question.tags : []) {
      tagCounts.set(entry, (tagCounts.get(entry) ?? 0) + 1);
    }
  }
  const tags = [...tagCounts.entries()]
    .map(([name, count]) => ({ tag: name, count }))
    .sort((left, right) => right.count - left.count || left.tag.localeCompare(right.tag));

  const filtered = tag
    ? titleMatches.filter(
        (question) => Array.isArray(question.tags) && question.tags.includes(tag),
      )
    : titleMatches;

  const visible = filtered.slice(0, PROMPTS_LIMIT);

  res.json({
    data: {
      query,
      tag,
      tags,
      total: filtered.length,
      limit: PROMPTS_LIMIT,
      truncated: filtered.length > visible.length,
      results: visible.map((question) => {
        const module = moduleMap.get(String(question.moduleId)) ?? null;
        const skill = module ? skillMap.get(String(module.skillId)) ?? null : null;
        return {
          id: idOf(question._id),
          title: question.title,
          answer: question.answer ?? '',
          plainText: answerToCopyText(question.answer ?? ''),
          tags: Array.isArray(question.tags) ? question.tags : [],
          module: module ? { id: idOf(module._id), title: module.title } : null,
          skill: skill ? { id: idOf(skill._id), name: skill.name } : null,
          updatedAt: iso(question.updatedAt),
        };
      }),
    },
  });
}
