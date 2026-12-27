import { Skill } from '../models/Skill.js';
import { Module } from '../models/Module.js';
import { Question } from '../models/Question.js';
import { notFound } from '../utils/httpError.js';

/**
 * Publishing rules for owner-created (database) content.
 *
 * - New skills, modules and questions start unpublished (draft).
 * - A module is public only when it AND its parent skill are published.
 * - A question is public only when it, its module and its skill are published.
 * - Legacy documents without a `published` field count as published.
 * - A valid owner session gets full visibility; learners and guests see public only.
 */
export const PUBLISHED_FILTER = { published: { $ne: false } };

export const isPublished = (doc) => doc?.published !== false;
export const isOwnerView = (req) => Boolean(req?.owner);

/** Published skill ids. */
export async function visibleSkillIds() {
  const rows = await Skill.find(PUBLISHED_FILTER).select('_id').lean();
  return rows.map((row) => row._id);
}

/** Modules whose own flag and parent skill are published. */
export async function visibleModuleIds() {
  const skillIds = await visibleSkillIds();
  if (skillIds.length === 0) return [];
  const rows = await Module.find({ ...PUBLISHED_FILTER, skillId: { $in: skillIds } })
    .select('_id')
    .lean();
  return rows.map((row) => row._id);
}

/** Questions whose own flag, module and skill are all published. */
export async function visibleQuestionIds() {
  const moduleIds = await visibleModuleIds();
  if (moduleIds.length === 0) return [];
  const rows = await Question.find({ ...PUBLISHED_FILTER, moduleId: { $in: moduleIds } })
    .select('_id')
    .lean();
  return rows.map((row) => row._id);
}

export async function isSkillPublic(skillId) {
  return Boolean(await Skill.exists({ _id: skillId, ...PUBLISHED_FILTER }));
}

export async function canAccessSkill(req, skillId) {
  if (req?.owner) return Boolean(await Skill.exists({ _id: skillId }));
  return isSkillPublic(skillId);
}

/** A learner/guest can read a question only when the whole chain is published. */
export async function canAccessQuestion(req, questionId) {
  if (req?.owner) return Boolean(await Question.exists({ _id: questionId }));
  const question = await Question.findById(questionId).select('moduleId published').lean();
  if (!question || question.published === false) return false;
  const module = await Module.findById(question.moduleId).select('skillId published').lean();
  if (!module || module.published === false) return false;
  return isSkillPublic(module.skillId);
}

export async function assertQuestionAccessible(req, questionId) {
  if (await canAccessQuestion(req, questionId)) return;
  throw notFound('That question does not exist.');
}

/** A learner/guest can open a module page only when it and its skill are published. */
export async function canAccessModule(req, moduleId) {
  if (req?.owner) return Boolean(await Module.exists({ _id: moduleId }));
  const module = await Module.findById(moduleId).select('skillId published').lean();
  if (!module || module.published === false) return false;
  return isSkillPublic(module.skillId);
}

/** Note boards are keyed by question id, `module:<id>` or `skill:<id>` for database content. */
export async function canAccessTopic(req, topicId) {
  if (req?.owner) return true;
  if (/^[a-f\d]{24}$/i.test(topicId)) return canAccessQuestion(req, topicId);
  if (topicId.startsWith('module:')) {
    const id = topicId.slice('module:'.length);
    if (/^[a-f\d]{24}$/i.test(id)) return canAccessModule(req, id);
  }
  if (topicId.startsWith('skill:')) {
    const id = topicId.slice('skill:'.length);
    if (/^[a-f\d]{24}$/i.test(id)) return canAccessSkill(req, id);
  }
  // File content ids (`file:...`) and other topic keys keep their own published checks.
  return true;
}
