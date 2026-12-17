import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { exportContent } from '../controllers/exportController.js';

export const exportsRouter = Router();

// Public read: exports contain learner content only, never notes or study state.
exportsRouter.get('/:scope/:id', asyncHandler(exportContent));
