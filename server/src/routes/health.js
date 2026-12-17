import { Router } from 'express';
import { databaseInfo } from '../config/db.js';
import { env } from '../config/env.js';

export const healthRouter = Router();

/**
 * GET /api/health
 * Never requires auth: it is the first thing the UI checks and the quickest way
 * to distinguish "API is down" from "MongoDB is down".
 */
healthRouter.get('/health', (_req, res) => {
  const db = databaseInfo();
  const connected = db.state === 'connected';

  if (!connected) {
    return res.status(503).json({
      error: {
        code: 'DB_UNAVAILABLE',
        message: 'The API is running but MongoDB is not connected. Start MongoDB and retry.',
        details: { db },
      },
    });
  }

  return res.json({
    data: {
      status: 'ok',
      uptimeSeconds: Math.round(process.uptime()),
      db,
      version: env.version,
      timestamp: new Date().toISOString(),
    },
  });
});
