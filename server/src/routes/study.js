import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireOwner } from '../middleware/requireOwner.js';
import { requireLearner } from '../middleware/requireLearner.js';
import { createGuestSession } from '../controllers/guestController.js';
import {
  getProgress,
  getStudyState,
  listFavorites,
  listRevisionCards,
  setFavorite,
  setNote,
  setProgress,
  setProgressBulk,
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

// Anonymous browsers can start a checkbox-only session without an account.
studyRouter.post('/guest/session', asyncHandler(createGuestSession));

// Fixed paths must be declared before `/:questionId`.
// Checkbox progress is available to both the owner and anonymous guests.
studyRouter.get('/progress', requireLearner, asyncHandler(getProgress));
studyRouter.put('/progress/bulk', requireLearner, asyncHandler(setProgressBulk));

// Favourites, notes and revision stay private to the owner account.
studyRouter.get('/favorites', requireOwner, asyncHandler(listFavorites));
studyRouter.get('/revision', requireOwner, asyncHandler(listRevisionCards));

// File-based learning articles use their permanent `file:<id>` identity.
// `:contentId` arrives URL-encoded (`file%3Ajava-intro`) and Express decodes it.
studyRouter.get('/content/:contentId', requireLearner, asyncHandler(getContentStudyState));
studyRouter.put('/content/:contentId/progress', requireLearner, asyncHandler(setContentProgress));
studyRouter.put('/content/:contentId/favorite', requireOwner, asyncHandler(setContentFavorite));
studyRouter.put('/content/:contentId/note', requireOwner, asyncHandler(setContentNote));
studyRouter.put('/content/:contentId/revision', requireOwner, asyncHandler(setContentRevision));

// Database questions (24-character ObjectId ids) keep their existing contract.
studyRouter.get('/:questionId', requireLearner, asyncHandler(getStudyState));
studyRouter.put('/:questionId/progress', requireLearner, asyncHandler(setProgress));
studyRouter.put('/:questionId/favorite', requireOwner, asyncHandler(setFavorite));
studyRouter.put('/:questionId/note', requireOwner, asyncHandler(setNote));
studyRouter.put('/:questionId/revision', requireOwner, asyncHandler(setRevision));
