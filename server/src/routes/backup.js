import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireOwner } from '../middleware/requireOwner.js';
import {
  exportBackup,
  restoreBackupFile,
  validateBackupFile,
} from '../controllers/backupController.js';

export const backupRouter = Router();

// Backups contain private notes and study history: owner only, including reads.
backupRouter.use(requireOwner);

backupRouter.get('/export', asyncHandler(exportBackup));
backupRouter.post('/validate', asyncHandler(validateBackupFile));
backupRouter.post('/restore', asyncHandler(restoreBackupFile));
