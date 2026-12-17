/**
 * Create or update the single owner account.
 *
 * Reads credentials from server/.env:
 *   OWNER_USERNAME=...
 *   OWNER_PASSWORD=...
 *   OWNER_DISPLAY_NAME=... (optional)
 *
 * Usage:
 *   npm --prefix server run owner:create            # create; refuses to overwrite
 *   npm --prefix server run owner:create -- --force # reset the password
 *
 * The password is hashed with bcrypt (cost 12) and is never printed or stored in
 * plain text outside your local .env file.
 */
import { env } from '../src/config/env.js';
import { connectToDatabase, disconnectFromDatabase } from '../src/config/db.js';
import { Owner } from '../src/models/Owner.js';
import { PASSWORD_MIN_LENGTH, hashPassword } from '../src/services/passwordService.js';
import { normalizeKey } from '../src/utils/normalize.js';
import { logger } from '../src/utils/logger.js';

const force = process.argv.includes('--force');

async function main() {
  const username = normalizeKey(env.ownerUsername);
  const password = env.ownerPassword;

  if (!username || !password) {
    console.error(
      [
        'Missing credentials.',
        'Add these lines to server/.env, then run the command again:',
        '  OWNER_USERNAME=your-name',
        '  OWNER_PASSWORD=a-strong-local-password',
        '  OWNER_DISPLAY_NAME=Your Name',
      ].join('\n'),
    );
    process.exit(1);
  }

  if (password.length < PASSWORD_MIN_LENGTH) {
    console.error(`OWNER_PASSWORD must be at least ${PASSWORD_MIN_LENGTH} characters.`);
    process.exit(1);
  }

  await connectToDatabase(env.mongoUri);

  const existing = await Owner.findOne({ username });

  if (existing && !force) {
    logger.info(`Owner "${username}" already exists. Nothing changed. Re-run with -- --force to reset the password.`);
    await disconnectFromDatabase();
    return;
  }

  if (existing) {
    existing.passwordHash = await hashPassword(password);
    if (env.ownerDisplayName) existing.displayName = env.ownerDisplayName;
    await existing.save();
    logger.info(`Password updated for owner "${username}".`);
  } else {
    await Owner.create({
      username,
      passwordHash: await hashPassword(password),
      displayName: env.ownerDisplayName || 'Owner',
    });
    logger.info(`Owner "${username}" created.`);
  }

  await disconnectFromDatabase();
}

main().catch(async (error) => {
  logger.error('Owner setup failed', error.message);
  await disconnectFromDatabase().catch(() => {});
  process.exit(1);
});
