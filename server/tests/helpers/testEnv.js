import { fileURLToPath } from 'node:url';

/**
 * Must be imported BEFORE anything that reads `config/env.js`.
 * Sets a deterministic test-only secret so auth tests never depend on the
 * developer's local .env file.
 */
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-only-secret-do-not-use-outside-tests-0001';
process.env.SESSION_TTL_HOURS = process.env.SESSION_TTL_HOURS || '12';
process.env.ALLOWED_ORIGINS =
  process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173';
// Keep API tests isolated from the real Markdown courses under server/content.
process.env.CONTENT_ROOT =
  process.env.CONTENT_ROOT || fileURLToPath(new URL('../fixtures/empty-content', import.meta.url));
