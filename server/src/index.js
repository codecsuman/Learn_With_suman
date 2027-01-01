import { env, authConfigured } from './config/env.js';
import { connectToDatabase, watchDatabase, isDatabaseReady } from './config/db.js';
import { createApp } from './app.js';
import { logger } from './utils/logger.js';
import { contentRegistry, setDbParentResolver, startContentWatcher } from './content/contentRegistry.js';
import { closeContentChangeStreams } from './routes/content.js';
import { Skill } from './models/Skill.js';
import { Module } from './models/Module.js';

/**
 * File content may point at database parents through a 24-hex `parentRef`.
 * Verify those references against the live collections so missing parents are
 * reported (and their children excluded) instead of rendering orphaned trees.
 * Returns null (skip) whenever the connection is not ready, which keeps the
 * standalone `content:validate` CLI behaviour unchanged.
 */
function installDbParentResolver() {
  setDbParentResolver(async (id, expectedKinds) => {
    if (!isDatabaseReady()) return null;
    try {
      const [skill, module] = await Promise.all([
        Skill.exists({ _id: id }),
        Module.exists({ _id: id }),
      ]);
      const foundKind = skill ? 'skill' : module ? 'module' : null;
      if (!foundKind) return false;
      return expectedKinds.includes(foundKind);
    } catch {
      return null;
    }
  });
}

function redactUri(uri) {
  return uri.replace(/\/\/([^:@/]+):([^@/]+)@/, '//***:***@');
}

function probeHost() {
  return !env.host || env.host === '0.0.0.0' || env.host === '::' ? '127.0.0.1' : env.host;
}

function isOurHealthPayload(body) {
  const data = body?.data;
  if (data && data.db && typeof data.version === 'string' && typeof data.status === 'string') return true;
  return body?.error?.code === 'DB_UNAVAILABLE' && Boolean(body?.error?.details?.db);
}

/**
 * Ask whatever is listening on the configured port whether it is this API.
 * Returns 'ours' if /api/health identifies a Learn With Suman API (even one
 * reporting DB_UNAVAILABLE), 'other' if something else answered, or 'none'
 * when nothing is listening / the probe timed out.
 */
async function probeExistingApi() {
  try {
    const response = await fetch(`http://${probeHost()}:${env.port}/api/health`, {
      signal: AbortSignal.timeout(800),
    });
    const body = await response.json().catch(() => null);
    return isOurHealthPayload(body) ? 'ours' : 'other';
  } catch (error) {
    return error?.name === 'TimeoutError' || error?.name === 'AbortError' ? 'other' : 'none';
  }
}

async function closeConnectionQuietly(connection) {
  try {
    await connection?.close();
  } catch {
    // Already closed or never opened; nothing else to clean up.
  }
}

async function main() {
  const existing = await probeExistingApi();
  if (existing === 'ours') {
    logger.info(
      `[api] A Learn With Suman API is already running on http://${env.host}:${env.port}. Not starting a second instance.`,
    );
    logger.info(
      `[api] To restart it, stop the existing process first: Get-NetTCPConnection -LocalPort ${env.port} -State Listen | Select-Object OwningProcess`,
    );
    return;
  }

  const connection = await connectToDatabase(env.mongoUri);
  watchDatabase(connection, logger);
  logger.info(`[db] connected to ${redactUri(env.mongoUri)}`);

  installDbParentResolver();
  const stopContentWatcher = startContentWatcher();
  logger.info('[content] watching server/content for changes (push refresh enabled)');

  // Warm the registry immediately after the watcher starts (and in parallel
  // with HTTP startup) so the first content request does not pay for the full
  // cold scan and render of every Markdown course file.
  const warmStartedAt = Date.now();
  contentRegistry
    .refresh(true)
    .then(() => {
      const issues = contentRegistry.errors.length;
      logger.info(
        `[content] preloaded ${contentRegistry.entities.size} file entities in ${Date.now() - warmStartedAt} ms` +
          (issues ? ` (${issues} validation issue${issues === 1 ? '' : 's'} recorded)` : ''),
      );
    })
    .catch((error) => logger.warn('[content] initial scan failed', error.message));

  const app = createApp();
  const server = app.listen(env.port, env.host, () => {
    logger.info(`[api] listening on http://${env.host}:${env.port} (api: http://${env.host}:${env.port}/api)`);
    logger.info(`[api] allowed origins: ${env.allowedOrigins.join(', ')}`);

    if (authConfigured) {
      logger.info(`[auth] owner sessions enabled, ${env.sessionTtlHours}h expiry`);
    } else {
      logger.warn(
        '[auth] JWT_SECRET is missing or shorter than 32 characters. Admin sign-in is disabled until you add it to server/.env and restart.',
      );
    }
  });

  server.on('error', async (error) => {
    if (error.code === 'EADDRINUSE') {
      const owner = await probeExistingApi();
      if (owner === 'ours') {
        logger.info(
          `[api] A Learn With Suman API is already running on http://${env.host}:${env.port}. Not starting a second instance.`,
        );
        await closeConnectionQuietly(connection);
        process.exitCode = 0;
        return;
      }

      logger.error(`Port ${env.port} is already in use by another process (not this Learn With Suman API).`);
      logger.error(
        `Find the listener with: Get-NetTCPConnection -LocalPort ${env.port} -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess`,
      );
      logger.error('Confirm the process is yours before stopping it: Get-Process -Id <PID>');
      await closeConnectionQuietly(connection);
      process.exitCode = 1;
      return;
    }

    logger.error('HTTP server error', error.message);
    await closeConnectionQuietly(connection);
    process.exitCode = 1;
  });

  let shuttingDown = false;

  const shutdown = (signal) => {
    if (shuttingDown) return;
    shuttingDown = true;
    logger.info(`[api] ${signal} received, shutting down gracefully`);
    stopContentWatcher?.();
    closeContentChangeStreams();

    const forceExit = setTimeout(() => {
      logger.warn('[api] shutdown timed out after 8s, forcing exit');
      server.closeAllConnections?.();
      process.exit(1);
    }, 8000);
    forceExit.unref();

    server.close(async (closeError) => {
      clearTimeout(forceExit);
      if (closeError) logger.warn('[api] HTTP server close error', closeError.message);
      await closeConnectionQuietly(connection);
      logger.info('[api] stopped');
      process.exitCode = 0;
    });
    // Idle keep-alive sockets must not hold the process open during shutdown.
    server.closeIdleConnections?.();
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGBREAK', () => shutdown('SIGBREAK'));
}

main().catch((error) => {
  logger.error('Failed to start the API', error.message);
  if (error.message?.includes('ECONNREFUSED')) {
    logger.error('Is MongoDB running? Start it with: Start-Service MongoDB');
  }
  process.exitCode = 1;
});
