import { Router } from 'express';
import { requireOwner } from '../middleware/requireOwner.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { getAdminStats, getSystemStatus } from '../controllers/adminController.js';
import { listGuestProgress, resetGuestProgress } from '../controllers/guestController.js';
import { getUserStudy, listUsers } from '../controllers/adminUsersController.js';

export const adminRouter = Router();

// Every admin route is owner-only. Nothing here is reachable without a session.
adminRouter.use(requireOwner);

adminRouter.get('/stats', asyncHandler(getAdminStats));
adminRouter.get('/system', asyncHandler(getSystemStatus));
adminRouter.get('/guests', asyncHandler(listGuestProgress));
adminRouter.delete('/guests/:guestId/progress', asyncHandler(resetGuestProgress));

// Registered learners: what each account stored on the server, so the owner
// can review every user's notes and progress.
adminRouter.get('/users', asyncHandler(listUsers));
adminRouter.get('/users/:userId/study', asyncHandler(getUserStudy));
