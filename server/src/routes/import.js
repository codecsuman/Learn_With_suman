import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireOwner } from '../middleware/requireOwner.js';
import { commitImport, previewImport } from '../controllers/importController.js';

export const importRouter = Router();

// Bulk import writes content, so both preview and commit are owner-only.
importRouter.use(requireOwner);
importRouter.post('/preview', asyncHandler(previewImport));
importRouter.post('/commit', asyncHandler(commitImport));
