import { Question } from '../models/Question.js';
import { Module } from '../models/Module.js';
import { Skill } from '../models/Skill.js';
import { StudyState } from '../models/StudyState.js';
import { GuestStudyState } from '../models/GuestStudyState.js';
import { NoteBoard } from '../models/NoteBoard.js';
import { serializeQuestion, serializeQuestionSummary } from '../utils/serialize.js';
import { invalidId, notFound } from '../utils/httpError.js';
import { idOf, isObjectId, normalizeTags } from '../utils/normalize.js';
import { ANSWER_MAX_LENGTH, isBlankAnswer, sanitizeAnswerHtml } from '../services/answerSanitizer.js';
import {
  applyOrder,
  assertSameSet,
  ensureAtLeastOne,
  nextOrder,
  optionalOrder,
  parseOrderedIds,
  requiredText,
  validationError,
} from '../utils/contentHelpers.js';

/** GET /api/questions?moduleId=<id> */
export async function listQuestions(req, res) {
  const { moduleId } = req.query;
  const filter = {};

  if (moduleId !== undefined) {
    if (!isObjectId(String(moduleId))) throw invalidId('moduleId');
    filter.moduleId = moduleId;
  }

  const questions = await Question.find(filter)
    .select('moduleId title tags order updatedAt')
    .sort({ order: 1, _id: 1 })
    .lean();

  const moduleIds = [...new Set(questions.map((question) => String(question.moduleId)))];
  const modules = moduleIds.length
    ? await Module.find({ _id: { $in: moduleIds } }).select('title skillId').lean()
    : [];
  const moduleMap = new Map(modules.map((module) => [String(module._id), module]));

  const skillIds = [...new Set(modules.map((module) => String(module.skillId)))];
  const skills = skillIds.length
    ? await Skill.find({ _id: { $in: skillIds } }).select('name').lean()
    : [];
  const skillMap = new Map(skills.map((skill) => [String(skill._id), skill]));

  res.json({
    data: questions.map((question) => {
      const module = moduleMap.get(String(question.moduleId)) ?? null;
      const skill = module ? skillMap.get(String(module.skillId)) ?? null : null;
      return serializeQuestionSummary(question, module, skill);
    }),
  });
}

/** GET /api/questions/:id */
export async function getQuestion(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const question = await Question.findById(id).lean();
  if (!question) throw notFound('That question does not exist.');

  const module = await Module.findById(question.moduleId).lean();
  const skill = module ? await Skill.findById(module.skillId).select('name').lean() : null;

  // Prev/next come from the sibling order, so they survive a refresh or a direct link.
  let previousId = null;
  let nextId = null;
  if (module) {
    const siblings = await Question.find({ moduleId: module._id })
      .select('_id')
      .sort({ order: 1, _id: 1 })
      .lean();
    const index = siblings.findIndex((sibling) => String(sibling._id) === String(question._id));
    if (index > 0) previousId = idOf(siblings[index - 1]._id);
    if (index >= 0 && index < siblings.length - 1) nextId = idOf(siblings[index + 1]._id);
  }

  res.json({
    data: {
      question: serializeQuestion(question),
      module: module
        ? { id: idOf(module._id), title: module.title, type: module.type ?? 'qa' }
        : null,
      skill: skill ? { id: idOf(skill._id), name: skill.name } : null,
      navigation: { previousId, nextId },
    },
  });
}

function readAnswer(value) {
  if (typeof value !== 'string' || !value.trim()) {
    throw validationError({ answer: 'The answer is required.' });
  }
  if (value.length > ANSWER_MAX_LENGTH) {
    throw validationError({
      answer: `The answer must be ${ANSWER_MAX_LENGTH} characters or fewer.`,
    });
  }
  const sanitized = sanitizeAnswerHtml(value);
  if (!sanitized || isBlankAnswer(sanitized)) {
    throw validationError({ answer: 'The answer is empty after removing unsupported HTML.' });
  }
  return sanitized;
}

function readTags(value) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.some((tag) => typeof tag !== 'string')) {
    throw validationError({ tags: 'Tags must be a list of text values.' });
  }
  const tags = normalizeTags(value);
  if (tags.length > 20) {
    throw validationError({ tags: 'A question can have at most 20 tags.' });
  }
  return tags;
}

async function questionContext(moduleId) {
  const module = await Module.findById(moduleId).lean();
  const skill = module ? await Skill.findById(module.skillId).select('name').lean() : null;
  return {
    module: module
      ? { id: idOf(module._id), title: module.title, type: module.type ?? 'qa' }
      : null,
    skill: skill ? { id: idOf(skill._id), name: skill.name } : null,
  };
}

/** POST /api/questions (owner only) — answer is sanitised before it is stored. */
export async function createQuestion(req, res) {
  const body = req.body ?? {};
  if (!isObjectId(String(body.moduleId ?? ''))) throw invalidId('moduleId');

  const module = await Module.findById(body.moduleId).lean();
  if (!module) throw notFound('That module does not exist.');

  const title = requiredText(body.title, 'title', { label: 'Question title', max: 200 });
  const answer = readAnswer(body.answer);
  const tags = readTags(body.tags);
  const order = optionalOrder(body.order);

  const question = await Question.create({
    moduleId: module._id,
    title,
    answer,
    tags,
    order: order ?? (await nextOrder(Question, { moduleId: module._id })),
  });

  res.status(201).json({
    data: {
      question: serializeQuestion(question),
      ...(await questionContext(module._id)),
    },
  });
}

/** PATCH /api/questions/:id (owner only) */
export async function updateQuestion(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const question = await Question.findById(id);
  if (!question) throw notFound('That question does not exist.');

  const body = req.body ?? {};
  ensureAtLeastOne(body, ['title', 'answer', 'tags', 'order']);

  if (body.title !== undefined) {
    question.title = requiredText(body.title, 'title', { label: 'Question title', max: 200 });
  }
  if (body.answer !== undefined) question.answer = readAnswer(body.answer);
  if (body.tags !== undefined) question.tags = readTags(body.tags);
  if (body.order !== undefined) question.order = optionalOrder(body.order);

  await question.save();
  res.json({
    data: {
      question: serializeQuestion(question),
      ...(await questionContext(question.moduleId)),
    },
  });
}

/** DELETE /api/questions/:id — cascades that question's private study state and note boards (owner only) */
export async function deleteQuestion(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const question = await Question.findById(id);
  if (!question) throw notFound('That question does not exist.');

  await Promise.all([
    StudyState.deleteMany({ questionId: question._id }),
    GuestStudyState.deleteMany({ questionId: question._id }),
    NoteBoard.deleteMany({ topicId: idOf(question._id) }),
  ]);
  await question.deleteOne();
  res.status(204).end();
}

/** PATCH /api/questions/reorder — body { moduleId, orderedIds } (owner only) */
export async function reorderQuestions(req, res) {
  const body = req.body ?? {};
  if (!isObjectId(String(body.moduleId ?? ''))) throw invalidId('moduleId');

  const ids = parseOrderedIds(body.orderedIds);
  const siblings = await Question.find({ moduleId: body.moduleId }).select('_id').lean();
  assertSameSet(ids, siblings.map((question) => String(question._id)));

  await applyOrder(Question, ids);

  const [questions, context] = await Promise.all([
    Question.find({ moduleId: body.moduleId })
      .select('moduleId title tags order updatedAt')
      .sort({ order: 1, _id: 1 })
      .lean(),
    questionContext(body.moduleId),
  ]);

  res.json({
    data: {
      questions: questions.map((question) =>
        serializeQuestionSummary(question, context.module, context.skill),
      ),
      ...context,
    },
  });
}
