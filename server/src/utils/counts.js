import { Module } from '../models/Module.js';
import { Question } from '../models/Question.js';

/** questionId -> question count, for a set of modules. One query, no N+1. */
export async function questionCountsByModule(moduleIds = []) {
  const map = new Map();
  if (moduleIds.length === 0) return map;

  const rows = await Question.aggregate([
    { $match: { moduleId: { $in: moduleIds } } },
    { $group: { _id: '$moduleId', count: { $sum: 1 } } },
  ]);

  for (const row of rows) map.set(String(row._id), row.count);
  return map;
}

/** skillId -> { moduleCount, questionCount } for a set of skills. */
export async function statsBySkill(skillIds = []) {
  const map = new Map();
  if (skillIds.length === 0) return map;

  const rows = await Module.aggregate([
    { $match: { skillId: { $in: skillIds } } },
    {
      $lookup: {
        from: 'questions',
        localField: '_id',
        foreignField: 'moduleId',
        as: 'questions',
      },
    },
    { $project: { skillId: 1, questionCount: { $size: '$questions' } } },
  ]);

  for (const id of skillIds) map.set(String(id), { moduleCount: 0, questionCount: 0 });

  for (const row of rows) {
    const entry = map.get(String(row.skillId));
    if (!entry) continue;
    entry.moduleCount += 1;
    entry.questionCount += row.questionCount;
  }

  return map;
}
