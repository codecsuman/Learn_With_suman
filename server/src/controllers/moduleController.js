import { Module, MODULE_TYPES } from '../models/Module.js';
import { Skill } from '../models/Skill.js';
import { Question } from '../models/Question.js';
import { serializeModule, serializeQuestion } from '../utils/serialize.js';
import { questionCountsByModule } from '../utils/counts.js';
import { invalidId, notFound } from '../utils/httpError.js';
import { idOf, iso, isObjectId, normalizeKey } from '../utils/normalize.js';
import { answerToCopyText } from '../services/promptService.js';
import {
  applyOrder,
  assertSameSet,
  duplicateError,
  ensureAtLeastOne,
  hasChildrenError,
  nextOrder,
  optionalOrder,
  parseOrderedIds,
  requiredText,
  validationError,
} from '../utils/contentHelpers.js';

/** GET /api/modules?skillId=<id> */
export async function listModules(req, res) {
  const { skillId } = req.query;
  const filter = {};

  if (skillId !== undefined) {
    if (!isObjectId(String(skillId))) throw invalidId('skillId');
    filter.skillId = skillId;
  }

  const modules = await Module.find(filter).sort({ order: 1, _id: 1 }).lean();
  const counts = await questionCountsByModule(modules.map((module) => module._id));

  const skillIds = [...new Set(modules.map((module) => String(module.skillId)))];
  const skills = skillIds.length
    ? await Skill.find({ _id: { $in: skillIds } }).select('name').lean()
    : [];
  const skillMap = new Map(skills.map((skill) => [String(skill._id), skill]));

  res.json({
    data: modules.map((module) =>
      serializeModule(module, { questionCount: counts.get(String(module._id)) ?? 0 }, skillMap.get(String(module.skillId))),
    ),
  });
}

/** GET /api/modules/:id/content — full ordered answers for notes/cheat sheet/roadmap/prompt readers. */
export async function getModuleContent(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const module = await Module.findById(id).lean();
  if (!module) throw notFound('That module does not exist.');

  const [skill, questions] = await Promise.all([
    Skill.findById(module.skillId).select('name').lean(),
    Question.find({ moduleId: module._id })
      .select('title answer tags order createdAt updatedAt')
      .sort({ order: 1, _id: 1 })
      .lean(),
  ]);

  res.json({
    data: {
      module: serializeModule(module, { questionCount: questions.length }, skill),
      skill: skill ? { id: idOf(skill._id), name: skill.name } : null,
      questions: questions.map((question) => ({
        ...serializeQuestion(question),
        moduleId: idOf(question.moduleId),
        // Exact text for prompt cards' Copy button (no viewer chrome; code whitespace kept).
        plainText: answerToCopyText(question.answer ?? ''),
      })),
    },
  });
}

/** GET /api/modules/:id */
export async function getModule(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const module = await Module.findById(id).lean();
  if (!module) throw notFound('That module does not exist.');

  const [skill, questions] = await Promise.all([
    Skill.findById(module.skillId).select('name').lean(),
    Question.find({ moduleId: module._id })
      .select('title tags order updatedAt')
      .sort({ order: 1, _id: 1 })
      .lean(),
  ]);

  res.json({
    data: {
      module: serializeModule(module, { questionCount: questions.length }, skill),
      skill: skill ? { id: idOf(skill._id), name: skill.name } : null,
      questions: questions.map((question) => ({
        id: idOf(question._id),
        title: question.title,
        tags: Array.isArray(question.tags) ? question.tags : [],
        order: question.order ?? 0,
        updatedAt: iso(question.updatedAt),
      })),
    },
  });
}

function readModuleType(value) {
  if (typeof value !== 'string' || !MODULE_TYPES.includes(value)) {
    throw validationError({ type: `Type must be one of: ${MODULE_TYPES.join(', ')}.` });
  }
  return value;
}

async function modulePayload(module) {
  const [skill, questionCount] = await Promise.all([
    Skill.findById(module.skillId).select('name').lean(),
    Question.countDocuments({ moduleId: module._id }),
  ]);
  return serializeModule(module, { questionCount }, skill);
}

/** POST /api/modules (owner only) */
export async function createModule(req, res) {
  const body = req.body ?? {};
  if (!isObjectId(String(body.skillId ?? ''))) throw invalidId('skillId');

  const skill = await Skill.findById(body.skillId).select('name').lean();
  if (!skill) throw notFound('That skill does not exist.');

  const title = requiredText(body.title, 'title', { label: 'Module title', max: 160 });
  const type = body.type === undefined ? 'qa' : readModuleType(body.type);
  const order = optionalOrder(body.order);

  const duplicate = await Module.exists({
    skillId: skill._id,
    normalizedTitle: normalizeKey(title),
  });
  if (duplicate) {
    throw duplicateError('title', 'A module with this title already exists in this skill.');
  }

  const module = await Module.create({
    skillId: skill._id,
    title,
    type,
    order: order ?? (await nextOrder(Module, { skillId: skill._id })),
  });

  res.status(201).json({
    data: { module: serializeModule(module, { questionCount: 0 }, skill) },
  });
}

/** PATCH /api/modules/:id (owner only) */
export async function updateModule(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const module = await Module.findById(id);
  if (!module) throw notFound('That module does not exist.');

  const body = req.body ?? {};
  ensureAtLeastOne(body, ['title', 'type', 'order']);

  if (body.title !== undefined) {
    const title = requiredText(body.title, 'title', { label: 'Module title', max: 160 });
    const duplicate = await Module.exists({
      skillId: module.skillId,
      normalizedTitle: normalizeKey(title),
      _id: { $ne: module._id },
    });
    if (duplicate) {
      throw duplicateError('title', 'A module with this title already exists in this skill.');
    }
    module.title = title;
  }

  if (body.type !== undefined) module.type = readModuleType(body.type);
  if (body.order !== undefined) module.order = optionalOrder(body.order);

  await module.save();
  res.json({ data: { module: await modulePayload(module) } });
}

/** DELETE /api/modules/:id — refuses while questions exist (owner only) */
export async function deleteModule(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const module = await Module.findById(id);
  if (!module) throw notFound('That module does not exist.');

  const questionCount = await Question.countDocuments({ moduleId: module._id });
  if (questionCount > 0) throw hasChildrenError('module', 'question', questionCount);

  await module.deleteOne();
  res.status(204).end();
}

/** PATCH /api/modules/reorder — body { skillId, orderedIds } (owner only) */
export async function reorderModules(req, res) {
  const body = req.body ?? {};
  if (!isObjectId(String(body.skillId ?? ''))) throw invalidId('skillId');

  const ids = parseOrderedIds(body.orderedIds);
  const siblings = await Module.find({ skillId: body.skillId }).select('_id').lean();
  assertSameSet(ids, siblings.map((module) => String(module._id)));

  await applyOrder(Module, ids);

  const [modules, skill] = await Promise.all([
    Module.find({ skillId: body.skillId }).sort({ order: 1, _id: 1 }).lean(),
    Skill.findById(body.skillId).select('name').lean(),
  ]);
  const counts = await questionCountsByModule(modules.map((module) => module._id));

  res.json({
    data: modules.map((module) =>
      serializeModule(module, { questionCount: counts.get(String(module._id)) ?? 0 }, skill),
    ),
  });
}
