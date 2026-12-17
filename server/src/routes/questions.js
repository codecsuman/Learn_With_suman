import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireOwner } from '../middleware/requireOwner.js';
import {
  createQuestion,
  deleteQuestion,
  getQuestion,
  listQuestions,
  reorderQuestions,
  updateQuestion,
} from '../controllers/questionController.js';

export const questionsRouter = Router();

questionsRouter.get('/', asyncHandler(listQuestions));
questionsRouter.get('/:id', asyncHandler(getQuestion));

questionsRouter.patch('/reorder', requireOwner, asyncHandler(reorderQuestions));
questionsRouter.post('/', requireOwner, asyncHandler(createQuestion));
questionsRouter.patch('/:id', requireOwner, asyncHandler(updateQuestion));
questionsRouter.delete('/:id', requireOwner, asyncHandler(deleteQuestion));
