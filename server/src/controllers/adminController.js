import { Skill } from '../models/Skill.js';
import { Module } from '../models/Module.js';
import { Question } from '../models/Question.js';
import { StudyState } from '../models/StudyState.js';
import { idOf, iso } from '../utils/normalize.js';
import { databaseInfo } from '../config/db.js';
import { env } from '../config/env.js';
import { contentRegistry } from '../content/contentRegistry.js';
import { buildContentTracker } from '../content/contentTracker.js';

/** GET /api/admin/stats — real counts from MongoDB, never mocked. */
export async function getAdminStats(_req, res) {
  const [skills, modules, questions, done, favorites, notes, recentQuestions] = await Promise.all([
    Skill.countDocuments(),
    Module.countDocuments(),
    Question.countDocuments(),
    StudyState.countDocuments({ done: true }),
    StudyState.countDocuments({ favorite: true }),
    StudyState.countDocuments({ note: { $ne: '' } }),
    Question.find().select('title moduleId updatedAt').sort({ updatedAt: -1 }).limit(5).lean(),
  ]);

  const moduleIds = [...new Set(recentQuestions.map((question) => String(question.moduleId)))];
  const relatedModules = moduleIds.length
    ? await Module.find({ _id: { $in: moduleIds } }).select('title skillId').lean()
    : [];
  const moduleMap = new Map(relatedModules.map((module) => [String(module._id), module]));

  const skillIds = [...new Set(relatedModules.map((module) => String(module.skillId)))];
  const relatedSkills = skillIds.length
    ? await Skill.find({ _id: { $in: skillIds } }).select('name').lean()
    : [];
  const skillMap = new Map(relatedSkills.map((skill) => [String(skill._id), skill]));

  res.json({
    data: {
      counts: { skills, modules, questions, done, favorites, notes },
      recentQuestions: recentQuestions.map((question) => {
        const module = moduleMap.get(String(question.moduleId)) ?? null;
        const skill = module ? skillMap.get(String(module.skillId)) ?? null : null;
        return {
          id: idOf(question._id),
          title: question.title,
          moduleId: idOf(question.moduleId),
          moduleTitle: module?.title ?? null,
          skillName: skill?.name ?? null,
          updatedAt: iso(question.updatedAt),
        };
      }),
      generatedAt: new Date().toISOString(),
    },
  });
}

/**
 * GET /api/admin/system — owner-only, read-only status for the API status view.
 * Never returns secrets, tokens or password hashes.
 */
export async function getSystemStatus(_req, res) {
  await contentRegistry.refresh();
  const db = databaseInfo();
  const tracker = buildContentTracker([...contentRegistry.entities.values()]);
  res.json({
    data: {
      api: {
        status: db.state === 'connected' ? 'ok' : 'degraded',
        version: env.version,
        uptimeSeconds: Math.round(process.uptime()),
      },
      database: {
        state: db.state,
        name: db.name,
      },
      content: {
        entities: contentRegistry.entities.size,
        errors: contentRegistry.errors.length,
        scannedAt: contentRegistry.scannedAt ? new Date(contentRegistry.scannedAt).toISOString() : null,
        plannedTopics: tracker.totalPlannedTopics,
        publishedTopics: tracker.publishedTopics,
        pendingTopics: tracker.pendingTopics,
      },
      // Reaching this handler already proves a valid owner session.
      auth: { ownerSession: true },
      generatedAt: new Date().toISOString(),
    },
  });
}
