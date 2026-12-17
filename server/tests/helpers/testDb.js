import mongoose from 'mongoose';
import { env, databaseNameFromUri } from '../../src/config/env.js';
import { configureMongoose } from '../../src/config/db.js';

/**
 * Test database guard.
 * Tests must never touch the real database, so we refuse to start unless the
 * configured URI points at a database whose name ends with "_test".
 */
function assertTestDatabase() {
  const name = databaseNameFromUri(env.mongoUriTest);
  if (!name || !name.endsWith('_test')) {
    throw new Error(
      `Refusing to run tests against database "${name ?? '(none)'}". MONGODB_URI_TEST must end with "_test".`,
    );
  }
  return name;
}

export async function connectTestDatabase() {
  assertTestDatabase();
  configureMongoose();
  await mongoose.connect(env.mongoUriTest, { serverSelectionTimeoutMS: 5000 });
  return mongoose.connection;
}

/** Removes documents but keeps indexes, so unique/compound index behaviour stays testable. */
export async function clearTestDatabase() {
  assertTestDatabase();
  const collections = await mongoose.connection.db.collections();
  await Promise.all(collections.map((collection) => collection.deleteMany({})));
}

export async function disconnectTestDatabase() {
  await mongoose.disconnect();
}
