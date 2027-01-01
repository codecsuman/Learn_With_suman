import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { apiRouter } from './routes/index.js';
import { requestId } from './middleware/requestId.js';
import { requireTrustedOrigin } from './middleware/requireTrustedOrigin.js';
import { notFoundHandler } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import { optionalOwner } from './middleware/optionalOwner.js';
import { forbiddenOrigin } from './utils/httpError.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  // Only trust forwarded headers when explicitly deployed behind a proxy.
  app.set('trust proxy', env.trustProxy);

  // Request id first, so even rejected requests carry one.
  app.use(requestId);
  app.use(helmet());
  // Compress text/JSON responses (brotli/gzip) so large content payloads stay small over the network.
  app.use(compression({ threshold: 1024 }));
  app.use(
    cors({
      origin(origin, callback) {
        // Same-origin/non-browser requests (PowerShell, tests) send no Origin header.
        if (!origin) return callback(null, true);
        if (env.allowedOrigins.includes(origin)) return callback(null, true);
        return callback(forbiddenOrigin(origin));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept', 'x-request-id', 'X-LWS-Account'],
      exposedHeaders: ['x-request-id'],
      maxAge: 600,
    }),
  );

  // Second CSRF layer: reject state-changing requests from unknown origins.
  app.use(requireTrustedOrigin);

  app.use(cookieParser());
  // Backup restore bodies can be much larger than normal content writes.
  app.use('/api/backup', express.json({ limit: '25mb' }));
  app.use(express.json({ limit: '2mb' }));

  // Public reads are public, but a valid owner session also sees drafts.
  app.use('/api', optionalOwner);
  app.use('/api', apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
