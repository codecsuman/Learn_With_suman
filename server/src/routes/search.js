import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { searchQuestions } from '../controllers/searchController.js';

export const searchRouter = Router();

// Public read: search never returns the answer HTML, only a plain-text snippet.
searchRouter.get('/', asyncHandler(searchQuestions));
