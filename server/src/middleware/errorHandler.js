import mongoose from 'mongoose';
import { HttpError, dbUnavailable } from '../utils/httpError.js';
import { logger } from '../utils/logger.js';

const fieldErrors = (error) =>
  Object.fromEntries(
    Object.entries(error.errors ?? {}).map(([field, detail]) => [field, detail.message]),
  );

// eslint-disable-next-line no-unused-vars -- Express identifies error handlers by arity.
export function errorHandler(error, req, res, _next) {
  const requestId = req.id ?? null;

  if (error instanceof HttpError) {
    if (error.status >= 500) logger.error('request failed', { requestId, code: error.code, message: error.message });
    return res.status(error.status).json({
      error: {
        code: error.code,
        message: error.message,
        ...(error.details ? { details: error.details } : {}),
        requestId,
      },
    });
  }

  // Malformed ObjectId that reached Mongoose.
  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      error: { code: 'INVALID_ID', message: `"${error.path}" is not a valid id.`, requestId },
    });
  }

  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Some fields are invalid.',
        details: { fields: fieldErrors(error) },
        requestId,
      },
    });
  }

  // Unique index violations (duplicate skill name / module title).
  if (error?.code === 11000) {
    const fields = Object.keys(error.keyPattern ?? {});
    return res.status(409).json({
      error: {
        code: 'DUPLICATE',
        message: 'A record with the same name already exists here.',
        details: { fields },
        requestId,
      },
    });
  }

  if (error?.type === 'entity.too.large') {
    return res.status(413).json({
      error: { code: 'PAYLOAD_TOO_LARGE', message: 'The request body is too large.', requestId },
    });
  }

  if (error?.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { code: 'VALIDATION_ERROR', message: 'The request body is not valid JSON.', requestId },
    });
  }

  // Anything that smells like a lost database connection becomes a clear 503.
  const dbDown =
    error?.name === 'MongooseServerSelectionError' ||
    error?.name === 'MongoNetworkError' ||
    error?.name === 'MongooseError' ||
    error?.message?.includes('buffering timed out');

  if (dbDown && mongoose.connection.readyState !== 1) {
    const unavailable = dbUnavailable();
    logger.error('database unavailable', { requestId, message: error.message });
    return res.status(503).json({
      error: { code: unavailable.code, message: unavailable.message, requestId },
    });
  }

  logger.error('unhandled error', {
    requestId,
    message: error?.message,
    stack: process.env.NODE_ENV === 'production' ? undefined : error?.stack,
  });

  return res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Something went wrong on the server. Check the API terminal for details.',
      requestId,
    },
  });
}
