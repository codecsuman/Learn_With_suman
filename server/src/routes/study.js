import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireOwner } from '../middleware/requireOwner.js';
import {
  getProgress,
  getStudyState,
  listFavorites,
  listRevisionCards,
  setFavorite,
  setNote,
  setProgress,
  setRevision,
} from '../controllers/studyController.js';
import {
  getContentStudyState,
  setContentFavorite,
  setContentNote,
  setContentProgress,
  setContentRevision,
} from '../controllers/contentStudyController.js';

export const studyRouter = Router();

// Progress is private owner state, so every study route needs the session.
studyRouter.use(requireOwner);

// Fixed paths must be declared before `/:questionId`.
studyRouter.get('/progress', asyncHandler(getProgress));
studyRouter.get('/favorites', asyncHandler(listFavorites));
studyRouter.get('/revision', asyncHandler(listRevisionCards));

// File-based learning articles use their permanent `file:<id>` identity.
// `:contentId` arrives URL-encoded (`file%3Ajava-intro`) and Express decodes it.
studyRouter.get('/content/:contentId', asyncHandler(getContentStudyState));
studyRouter.put('/content/:contentId/progress', asyncHandler(setContentProgress));
studyRouter.put('/content/:contentId/favorite', asyncHandler(setContentFavorite));
studyRouter.put('/content/:contentId/note', asyncHandler(setContentNote));
studyRouter.put('/content/:contentId/revision', asyncHandler(setContentRevision));

// Database questions (24-character ObjectId ids) keep their existing contract.
studyRouter.get('/:questionId', asyncHandler(getStudyState));
studyRouter.put('/:questionId/progress', asyncHandler(setProgress));
studyRouter.put('/:questionId/favorite', asyncHandler(setFavorite));
studyRouter.put('/:questionId/note', asyncHandler(setNote));
studyRouter.put('/:questionId/revision', asyncHandler(setRevision));
