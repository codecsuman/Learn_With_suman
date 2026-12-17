import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireOwner } from '../middleware/requireOwner.js';
import {
  createSkill,
  deleteSkill,
  getSkill,
  listSkills,
  reorderSkills,
  updateSkill,
} from '../controllers/skillController.js';

export const skillsRouter = Router();

// Public reads.
skillsRouter.get('/', asyncHandler(listSkills));
skillsRouter.get('/:id', asyncHandler(getSkill));

// Owner-only writes. `reorder` is declared before `/:id` so it is not read as an id.
skillsRouter.patch('/reorder', requireOwner, asyncHandler(reorderSkills));
skillsRouter.post('/', requireOwner, asyncHandler(createSkill));
skillsRouter.patch('/:id', requireOwner, asyncHandler(updateSkill));
skillsRouter.delete('/:id', requireOwner, asyncHandler(deleteSkill));
