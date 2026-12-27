import { Module } from '../models/Module.js';
import { Question } from '../models/Question.js';

/** questionId -> question count, for a set of modules. One query, no N+1. */
export async function questionCountsByModule(moduleIds = [], { onlyPublished = false } = {}) {
  const map = new Map();
  if (moduleIds.length === 0) return map;

  const rows = await Question.aggregate([
    {
      $match: {
        moduleId: { $in: moduleIds },
        ...(onlyPublished ? { published: { $ne: false } } : {}),
      },
    },
    { $group: { _id: '$moduleId', count: { $sum: 1 } } },
  ]);

  for (const row of rows) map.set(String(row._id), row.count);
  return map;
}

/** skillId -> { moduleCount, questionCount } for a set of skills. */
export async function statsBySkill(skillIds = [], { onlyPublished = false } = {}) {
  const map = new Map();
  if (skillIds.length === 0) return map;

  const rows = await Module.aggregate([
    {
      $match: {
        skillId: { $in: skillIds },
        ...(onlyPublished ? { published: { $ne: false } } : {}),
      },
    },
    {
      $lookup: {
        from: 'questions',
        let: { moduleId: '$_id' },
        pipeline: [
          {
            $match: {
              $expr: { $eq: ['$moduleId', '$$moduleId'] },
              ...(onlyPublished ? { published: { $ne: false } } : {}),
            },
          },
          { $count: 'count' },
        ],
        as: 'questionCount',
      },
    },
    {
      $project: {
        skillId: 1,
        questionCount: {
          $ifNull: [{ $arrayElemAt: ['$questionCount.count', 0] }, 0],
        },
      },
    },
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
