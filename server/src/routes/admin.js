import { Router } from 'express';
import { requireOwner } from '../middleware/requireOwner.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { getAdminStats, getSystemStatus } from '../controllers/adminController.js';

export const adminRouter = Router();

// Every admin route is owner-only. Nothing here is reachable without a session.
adminRouter.use(requireOwner);

adminRouter.get('/stats', asyncHandler(getAdminStats));
adminRouter.get('/system', asyncHandler(getSystemStatus));
