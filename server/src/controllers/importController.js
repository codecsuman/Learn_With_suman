import { Question } from '../models/Question.js';
import { Module } from '../models/Module.js';
import { Skill } from '../models/Skill.js';
import { invalidId, notFound } from '../utils/httpError.js';
import { nextOrder, validationError } from '../utils/contentHelpers.js';
import { isObjectId, normalizeKey } from '../utils/normalize.js';
import { buildImportPlan, readImportInput } from '../services/importService.js';

async function resolveImportRequest(body = {}) {
  const { format, content } = readImportInput(body);

  if (typeof body.skillId !== 'string' || !isObjectId(body.skillId)) throw invalidId('skillId');
  if (typeof body.moduleId !== 'string' || !isObjectId(body.moduleId)) throw invalidId('moduleId');

  const [skill, module] = await Promise.all([
    Skill.findById(body.skillId).select('name').lean(),
    Module.findById(body.moduleId).select('title type skillId').lean(),
  ]);
  if (!skill) throw notFound('That skill does not exist.');
  if (!module) throw notFound('That module does not exist.');
  if (String(module.skillId) !== String(skill._id)) {
    throw validationError({ moduleId: 'That module does not belong to the selected skill.' });
  }

  const plan = await buildImportPlan({ format, content, moduleId: module._id });

  const destination = {
    skill: { id: String(skill._id), name: skill.name },
    module: {
      id: String(module._id),
      skillId: String(module.skillId),
      title: module.title,
      type: module.type ?? 'qa',
    },
  };

  return { format, skill, module, destination, plan };
}

/** POST /api/import/preview (owner only) — dry run, never writes. */
export async function previewImport(req, res) {
  const { format, destination, plan } = await resolveImportRequest(req.body);

  res.json({
    data: {
      format,
      destination,
      summary: plan.summary,
      rows: plan.rows.map((row) => ({
        row: row.row,
        title: row.title,
        tags: row.tags,
        preview: row.preview,
        status: row.status,
        duplicate: row.duplicate,
        errors: row.errors,
      })),
    },
  });
}

/** POST /api/import/commit (owner only) — revalidates and skips duplicates. */
export async function commitImport(req, res) {
  const body = req.body ?? {};
  if (body.confirm !== true) {
    throw validationError({ confirm: 'Review the preview, then send confirm: true to import.' });
  }

  const { format, module, destination, plan } = await resolveImportRequest(body);

  const toCreate = plan.rows.filter((row) => row.status === 'new');
  const skipped = plan.rows
    .filter((row) => row.status === 'duplicate')
    .map((row) => ({ row: row.row, title: row.title, duplicate: row.duplicate }));
  const failed = plan.rows
    .filter((row) => row.status === 'error')
    .map((row) => ({ row: row.row, title: row.title, errors: row.errors }));

  let created = [];
  if (toCreate.length > 0) {
    const firstOrder = await nextOrder(Question, { moduleId: module._id });
    const docs = toCreate.map((row, index) => ({
      moduleId: module._id,
      title: row.title,
      normalizedTitle: normalizeKey(row.title),
      answer: row.answer,
      tags: row.tags,
      order: firstOrder + index,
    }));
    const inserted = await Question.insertMany(docs, { ordered: true });
    created = inserted.map((doc, index) => ({
      row: toCreate[index].row,
      id: String(doc._id),
      title: doc.title,
    }));
  }

  res.json({
    data: {
      format,
      destination,
      summary: {
        total: plan.rows.length,
        created: created.length,
        skipped: skipped.length,
        failed: failed.length,
      },
      created,
      skipped,
      failed,
    },
  });
}
