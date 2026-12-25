import { Router } from 'express';
import { requireOwner } from '../middleware/requireOwner.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { getAdminStats, getSystemStatus } from '../controllers/adminController.js';
import { listGuestProgress, resetGuestProgress } from '../controllers/guestController.js';

export const adminRouter = Router();

// Every admin route is owner-only. Nothing here is reachable without a session.
adminRouter.use(requireOwner);

adminRouter.get('/stats', asyncHandler(getAdminStats));
adminRouter.get('/system', asyncHandler(getSystemStatus));
adminRouter.get('/guests', asyncHandler(listGuestProgress));
adminRouter.delete('/guests/:guestId/progress', asyncHandler(resetGuestProgress));
