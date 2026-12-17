import mongoose from 'mongoose';

/**
 * Settings shared by the dev server and the test suite, so a difference in
 * configuration can never make tests pass while the real server fails.
 */
export function configureMongoose() {
  mongoose.set('strictQuery', true);
  // NOTE: do not enable `sanitizeFilter` here. Filters in this codebase are built
  // explicitly from validated values; sanitizeFilter rewrites legitimate operators
  // such as `$in` into `$eq` and breaks parent-filtered lists.
}

/**
 * Connect to MongoDB once at boot.
 * The app never falls back to an in-memory store: a failed connection must be visible,
 * not silently swallowed, otherwise saved answers could appear to vanish.
 */
export async function connectToDatabase(uri) {
  configureMongoose();

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
    maxPoolSize: 10,
  });

  return mongoose.connection;
}

export function databaseInfo() {
  const connection = mongoose.connection;
  return {
    state: mongoose.STATES[connection.readyState] ?? 'unknown',
    name: connection.name ?? null,
    readyState: connection.readyState,
  };
}

export function isDatabaseReady() {
  return mongoose.connection.readyState === 1;
}

export async function disconnectFromDatabase() {
  await mongoose.disconnect();
}

/** Register one-time connection listeners. Called from index.js only. */
export function watchDatabase(connection, logger) {
  connection.on('disconnected', () => logger.warn('MongoDB disconnected'));
  connection.on('reconnected', () => logger.info('MongoDB reconnected'));
  connection.on('error', (error) => logger.error('MongoDB error', error.message));
}
