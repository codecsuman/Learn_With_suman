import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAccount } from '../middleware/requireAccount.js';
import { requireLearner } from '../middleware/requireLearner.js';
import { createGuestSession } from '../controllers/guestController.js';
import { getNoteBoard, saveNoteBoard } from '../controllers/noteBoardController.js';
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
// Checkbox progress is available to any learner: owner, registered user or guest.
studyRouter.get('/progress', requireLearner, asyncHandler(getProgress));
studyRouter.put('/progress/bulk', requireLearner, asyncHandler(setProgressBulk));

// Favourites, notes and revision stay private to a registered account
// (owner or learner). Anonymous visitors only get checkbox progress.
studyRouter.get('/favorites', requireAccount, asyncHandler(listFavorites));
studyRouter.get('/revision', requireAccount, asyncHandler(listRevisionCards));

// Sticky / side note boards persist for accounts; viewers keep them in
// sessionStorage and never reach these routes.
studyRouter.get('/boards/:kind/:topicId', requireAccount, asyncHandler(getNoteBoard));
studyRouter.put('/boards/:kind/:topicId', requireAccount, asyncHandler(saveNoteBoard));

// File-based learning articles use their permanent `file:<id>` identity.
// `:contentId` arrives URL-encoded (`file%3Ajava-intro`) and Express decodes it.
studyRouter.get('/content/:contentId', requireLearner, asyncHandler(getContentStudyState));
studyRouter.put('/content/:contentId/progress', requireLearner, asyncHandler(setContentProgress));
studyRouter.put('/content/:contentId/favorite', requireAccount, asyncHandler(setContentFavorite));
studyRouter.put('/content/:contentId/note', requireAccount, asyncHandler(setContentNote));
studyRouter.put('/content/:contentId/revision', requireAccount, asyncHandler(setContentRevision));

// Database questions (24-character ObjectId ids) keep their existing contract.
studyRouter.get('/:questionId', requireLearner, asyncHandler(getStudyState));
studyRouter.put('/:questionId/progress', requireLearner, asyncHandler(setProgress));
studyRouter.put('/:questionId/favorite', requireAccount, asyncHandler(setFavorite));
studyRouter.put('/:questionId/note', requireAccount, asyncHandler(setNote));
studyRouter.put('/:questionId/revision', requireAccount, asyncHandler(setRevision));
