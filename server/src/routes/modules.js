import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireOwner } from '../middleware/requireOwner.js';
import {
  createModule,
  deleteModule,
  getModule,
  getModuleContent,
  listModules,
  reorderModules,
  updateModule,
} from '../controllers/moduleController.js';

export const modulesRouter = Router();

modulesRouter.get('/', asyncHandler(listModules));
modulesRouter.get('/:id/content', asyncHandler(getModuleContent));
modulesRouter.get('/:id', asyncHandler(getModule));

modulesRouter.patch('/reorder', requireOwner, asyncHandler(reorderModules));
modulesRouter.post('/', requireOwner, asyncHandler(createModule));
modulesRouter.patch('/:id', requireOwner, asyncHandler(updateModule));
modulesRouter.delete('/:id', requireOwner, asyncHandler(deleteModule));
