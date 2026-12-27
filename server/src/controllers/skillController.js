import { Skill } from '../models/Skill.js';
import { Module } from '../models/Module.js';
import { Question } from '../models/Question.js';
import { serializeSkill, isPublishedDoc } from '../utils/serialize.js';
import { statsBySkill, questionCountsByModule } from '../utils/counts.js';
import { invalidId, notFound } from '../utils/httpError.js';
import { idOf, isObjectId, normalizeKey } from '../utils/normalize.js';
import {
  applyOrder,
  assertSameSet,
  duplicateError,
  ensureAtLeastOne,
  nextOrder,
  optionalOrder,
  optionalText,
  parseOrderedIds,
  requiredText,
  validationError,
} from '../utils/contentHelpers.js';
import { PUBLISHED_FILTER, isOwnerView } from '../services/publishService.js';
import {
  assertNoLearnerActivity,
  purgePrivateState,
  requireDeleteConfirmation,
  unpublishFirstError,
} from '../services/contentDeletionService.js';

/** GET /api/skills — learners see published projects; the owner also sees drafts. */
export async function listSkills(req, res) {
  const showAll = isOwnerView(req);
  const skills = await Skill.find(showAll ? {} : PUBLISHED_FILTER)
    .sort({ order: 1, _id: 1 })
    .lean();
  const stats = await statsBySkill(skills.map((skill) => skill._id), {
    onlyPublished: !showAll,
  });

  res.json({ data: skills.map((skill) => serializeSkill(skill, stats.get(String(skill._id)))) });
}

/** GET /api/skills/:id */
export async function getSkill(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');
  const showAll = isOwnerView(req);

  const skill = await Skill.findById(id).lean();
  if (!skill || (!showAll && skill.published === false)) throw notFound('That skill does not exist.');

  const moduleFilter = showAll
    ? { skillId: skill._id }
    : { skillId: skill._id, ...PUBLISHED_FILTER };
  const modules = await Module.find(moduleFilter).sort({ order: 1, _id: 1 }).lean();
  const counts = await questionCountsByModule(
    modules.map((module) => module._id),
    { onlyPublished: !showAll },
  );
  const stats = await statsBySkill([skill._id], { onlyPublished: !showAll });

  res.json({
    data: {
      skill: serializeSkill(skill, stats.get(String(skill._id))),
      modules: modules.map((module) => ({
        id: idOf(module._id),
        title: module.title,
        type: module.type ?? 'qa',
        order: module.order ?? 0,
        published: isPublishedDoc(module),
        questionCount: counts.get(String(module._id)) ?? 0,
      })),
    },
  });
}

async function skillPayload(skill) {
  const stats = await statsBySkill([skill._id]);
  return serializeSkill(skill, stats.get(String(skill._id)));
}

function readPublished(value) {
  if (typeof value !== 'boolean') {
    throw validationError({ published: 'Published must be true or false.' });
  }
  return value;
}

/** POST /api/skills (owner only) — a new project starts unpublished. */
export async function createSkill(req, res) {
  const body = req.body ?? {};
  const name = requiredText(body.name, 'name', { label: 'Skill name', max: 120 });
  const description =
    optionalText(body.description, 'description', { label: 'Description', max: 2000 }) ?? '';
  const order = optionalOrder(body.order);

  const duplicate = await Skill.exists({ normalizedName: normalizeKey(name) });
  if (duplicate) throw duplicateError('name', 'A skill with this name already exists.');

  const skill = await Skill.create({
    name,
    description,
    order: order ?? (await nextOrder(Skill, {})),
    published: body.published === undefined ? false : readPublished(body.published),
  });

  res.status(201).json({ data: { skill: await skillPayload(skill) } });
}

/** PATCH /api/skills/:id (owner only) — editing is allowed in every publish state. */
export async function updateSkill(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const skill = await Skill.findById(id);
  if (!skill) throw notFound('That skill does not exist.');

  const body = req.body ?? {};
  ensureAtLeastOne(body, ['name', 'description', 'order', 'published']);

  if (body.name !== undefined) {
    const name = requiredText(body.name, 'name', { label: 'Skill name', max: 120 });
    const duplicate = await Skill.exists({
      normalizedName: normalizeKey(name),
      _id: { $ne: skill._id },
    });
    if (duplicate) throw duplicateError('name', 'A skill with this name already exists.');
    skill.name = name;
  }

  if (body.description !== undefined) {
    skill.description = optionalText(body.description, 'description', {
      label: 'Description',
      max: 2000,
    });
  }

  if (body.order !== undefined) skill.order = optionalOrder(body.order);
  if (body.published !== undefined) skill.published = readPublished(body.published);

  await skill.save();
  res.json({ data: { skill: await skillPayload(skill) } });
}

/**
 * DELETE /api/skills/:id?confirm=DELETE — deletes the whole project (skill,
 * modules, questions). Requires typed DELETE confirmation and unpublished
 * state, and refuses when any learner has notes or marks on the project.
 */
export async function deleteSkill(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const skill = await Skill.findById(id);
  if (!skill) throw notFound('That skill does not exist.');

  requireDeleteConfirmation(req.body?.confirm ?? req.query?.confirm);
  if (isPublishedDoc(skill)) throw unpublishFirstError('project');

  const modules = await Module.find({ skillId: skill._id }).select('_id').lean();
  const moduleIds = modules.map((module) => module._id);
  const questions = moduleIds.length
    ? await Question.find({ moduleId: { $in: moduleIds } }).select('_id').lean()
    : [];
  const questionIds = questions.map((question) => question._id);

  await assertNoLearnerActivity(
    { skillIds: [skill._id], moduleIds, questionIds },
    req.owner?._id ?? null,
  );

  await purgePrivateState({ skillIds: [skill._id], moduleIds, questionIds });
  if (questionIds.length) await Question.deleteMany({ _id: { $in: questionIds } });
  if (moduleIds.length) await Module.deleteMany({ _id: { $in: moduleIds } });
  await skill.deleteOne();
  res.status(204).end();
}

/** PATCH /api/skills/reorder — body { orderedIds } (owner only) */
export async function reorderSkills(req, res) {
  const ids = parseOrderedIds(req.body?.orderedIds);
  const existing = await Skill.find().select('_id').lean();
  assertSameSet(ids, existing.map((skill) => String(skill._id)));

  await applyOrder(Skill, ids);

  const skills = await Skill.find().sort({ order: 1, _id: 1 }).lean();
  const stats = await statsBySkill(skills.map((skill) => skill._id));
  res.json({ data: skills.map((skill) => serializeSkill(skill, stats.get(String(skill._id)))) });
}
