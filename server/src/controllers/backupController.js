import fs from 'node:fs/promises';
import path from 'node:path';
import {
  BACKUP_CONFIRMATION,
  buildBackup,
  destinationCounts,
  restoreBackup,
  validateBackup,
} from '../services/backupService.js';
import { HttpError } from '../utils/httpError.js';

function backupDirectory() {
  const configured = process.env.BACKUP_DIR?.trim();
  return path.resolve(process.cwd(), configured || 'backups');
}

async function writeSafetySnapshot(backup) {
  const directory = backupDirectory();
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `pre-restore-${stamp}.json`;
  const file = path.join(directory, filename);

  try {
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(file, JSON.stringify(backup, null, 2), 'utf8');
  } catch (error) {
    throw new HttpError(
      500,
      'SAFETY_BACKUP_FAILED',
      `Could not write the pre-restore snapshot: ${error.message}`,
    );
  }

  return file;
}

/** GET /api/backup/export — owner only. */
export async function exportBackup(req, res) {
  const backup = await buildBackup(req.owner._id);
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="learn-with-suman-backup-${stamp}.json"`,
  );
  res.setHeader('Cache-Control', 'no-store');
  res.send(JSON.stringify(backup, null, 2));
}

/** POST /api/backup/validate — dry run; never writes. */
export async function validateBackupFile(req, res) {
  const validation = validateBackup(req.body?.backup);
  const destination = await destinationCounts(req.owner._id);

  res.json({
    data: {
      valid: validation.valid,
      errors: validation.errors,
      counts: validation.counts,
      destination,
      replaceRequired: destination.skills + destination.modules + destination.questions > 0,
    },
  });
}

/** POST /api/backup/restore — explicit REPLACE confirmation, safety snapshot first. */
export async function restoreBackupFile(req, res) {
  const { backup, confirm } = req.body ?? {};
  const validation = validateBackup(backup);

  if (!validation.valid) {
    throw new HttpError(
      400,
      'INVALID_BACKUP',
      'The backup file has errors. Fix them or choose another file.',
      { errors: validation.errors },
    );
  }

  if (confirm !== BACKUP_CONFIRMATION) {
    throw new HttpError(
      400,
      'CONFIRMATION_REQUIRED',
      `Type ${BACKUP_CONFIRMATION} to confirm replacing all current content.`,
    );
  }

  const safety = await buildBackup(req.owner._id);
  const safetyFile = await writeSafetySnapshot(safety);
  const restored = await restoreBackup(req.owner._id, validation.normalized);

  res.json({
    data: {
      restored,
      safetyBackup: safetyFile,
    },
  });
}
