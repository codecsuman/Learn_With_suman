import { Router } from 'express';
import { loginRateLimit, signupRateLimit } from '../middleware/loginRateLimit.js';
import { requireAccount } from '../middleware/requireAccount.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { login, register, currentAccount, logout } from '../controllers/authController.js';

export const authRouter = Router();

authRouter.post('/login', loginRateLimit, asyncHandler(login));
authRouter.post('/register', signupRateLimit, asyncHandler(register));
authRouter.get('/me', requireAccount, asyncHandler(currentAccount));
authRouter.post('/logout', asyncHandler(logout));
