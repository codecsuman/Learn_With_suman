import { Router } from 'express';
import { loginRateLimit } from '../middleware/loginRateLimit.js';
import { requireOwner } from '../middleware/requireOwner.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { login, currentOwner, logout } from '../controllers/authController.js';

export const authRouter = Router();

authRouter.post('/login', loginRateLimit, asyncHandler(login));
authRouter.get('/me', requireOwner, asyncHandler(currentOwner));
authRouter.post('/logout', asyncHandler(logout));
