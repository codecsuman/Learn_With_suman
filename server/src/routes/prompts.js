import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { listPrompts } from '../controllers/promptController.js';

export const promptsRouter = Router();

// Public read: prompt modules are learner content, like every other read route.
promptsRouter.get('/', asyncHandler(listPrompts));
