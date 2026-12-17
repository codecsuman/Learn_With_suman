import { Skill } from '../models/Skill.js';
import { Module } from '../models/Module.js';
import { serializeSkill } from '../utils/serialize.js';
import { statsBySkill, questionCountsByModule } from '../utils/counts.js';
import { invalidId, notFound } from '../utils/httpError.js';
import { idOf, isObjectId, normalizeKey } from '../utils/normalize.js';
import {
  applyOrder,
  assertSameSet,
  duplicateError,
  ensureAtLeastOne,
  hasChildrenError,
  nextOrder,
  optionalOrder,
  optionalText,
  parseOrderedIds,
  requiredText,
} from '../utils/contentHelpers.js';

/** GET /api/skills */
export async function listSkills(_req, res) {
  const skills = await Skill.find().sort({ order: 1, _id: 1 }).lean();
  const stats = await statsBySkill(skills.map((skill) => skill._id));

  res.json({ data: skills.map((skill) => serializeSkill(skill, stats.get(String(skill._id)))) });
}

/** GET /api/skills/:id */
export async function getSkill(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const skill = await Skill.findById(id).lean();
  if (!skill) throw notFound('That skill does not exist.');

  const modules = await Module.find({ skillId: skill._id }).sort({ order: 1, _id: 1 }).lean();
  const counts = await questionCountsByModule(modules.map((module) => module._id));
  const stats = await statsBySkill([skill._id]);

  res.json({
    data: {
      skill: serializeSkill(skill, stats.get(String(skill._id))),
      modules: modules.map((module) => ({
        id: idOf(module._id),
        title: module.title,
        type: module.type ?? 'qa',
        order: module.order ?? 0,
        questionCount: counts.get(String(module._id)) ?? 0,
      })),
    },
  });
}

async function skillPayload(skill) {
  const stats = await statsBySkill([skill._id]);
  return serializeSkill(skill, stats.get(String(skill._id)));
}

/** POST /api/skills (owner only) */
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
  });

  res.status(201).json({ data: { skill: await skillPayload(skill) } });
}

/** PATCH /api/skills/:id (owner only) */
export async function updateSkill(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const skill = await Skill.findById(id);
  if (!skill) throw notFound('That skill does not exist.');

  const body = req.body ?? {};
  ensureAtLeastOne(body, ['name', 'description', 'order']);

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

  await skill.save();
  res.json({ data: { skill: await skillPayload(skill) } });
}

/** DELETE /api/skills/:id — refuses while modules exist (owner only) */
export async function deleteSkill(req, res) {
  const { id } = req.params;
  if (!isObjectId(id)) throw invalidId('id');

  const skill = await Skill.findById(id);
  if (!skill) throw notFound('That skill does not exist.');

  const moduleCount = await Module.countDocuments({ skillId: skill._id });
  if (moduleCount > 0) throw hasChildrenError('skill', 'module', moduleCount);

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
