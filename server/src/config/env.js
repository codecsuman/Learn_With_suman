import 'dotenv/config';

const toInt = (value, fallback) => {
  const parsed = Number.parseInt(value ?? '', 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const toList = (value, fallback) =>
  (value ?? fallback)
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);

const mongoUri = process.env.MONGODB_URI?.trim() || 'mongodb://127.0.0.1:27017/lms';

// Reverse-proxy hops to trust (Express `trust proxy`). Empty/false keeps the
// direct-connection behaviour used in development and tests.
const trustProxyRaw = process.env.TRUST_PROXY?.trim().toLowerCase() ?? '';
const trustProxy = trustProxyRaw === ''
  ? false
  : /^\d+$/.test(trustProxyRaw)
    ? Number(trustProxyRaw)
    : ['true', 'yes', '1'].includes(trustProxyRaw);

// Secure cookies are automatic in production; COOKIE_SECURE overrides that for
// plain-HTTP staging or a TLS-terminating proxy.
const cookieSecureRaw = process.env.COOKIE_SECURE?.trim().toLowerCase() ?? '';
const cookieSecure = cookieSecureRaw === '' ? null : ['true', 'yes', '1'].includes(cookieSecureRaw);

export const env = {
  nodeEnv: process.env.NODE_ENV?.trim() || 'development',
  host: process.env.HOST?.trim() || '127.0.0.1',
  port: toInt(process.env.PORT, 5000),
  mongoUri,
  mongoUriTest: process.env.MONGODB_URI_TEST?.trim() || 'mongodb://127.0.0.1:27017/lms_test',
  allowedOrigins: toList(process.env.ALLOWED_ORIGINS, 'http://localhost:5173,http://127.0.0.1:5173'),
  // Phase 2+: session signing. Never exposed to the client.
  jwtSecret: process.env.JWT_SECRET?.trim() || '',
  sessionTtlHours: toInt(process.env.SESSION_TTL_HOURS, 12),
  ownerUsername: process.env.OWNER_USERNAME?.trim() || '',
  ownerPassword: process.env.OWNER_PASSWORD ?? '',
  ownerDisplayName: process.env.OWNER_DISPLAY_NAME?.trim() || '',
  cookieName: 'lms_session',
  // Anonymous browser identity for study checkboxes (no account required).
  guestCookieName: 'lms_guest',
  guestSessionDays: toInt(process.env.GUEST_SESSION_DAYS, 365),
  trustProxy,
  cookieSecure,
  version: '0.15.0',
};

export const isProduction = env.nodeEnv === 'production';

/** A secret shorter than 32 characters is treated as missing. */
export const authConfigured = env.jwtSecret.length >= 32;

/** Database name from a mongodb:// URI, without the query string. */
export function databaseNameFromUri(uri = env.mongoUri) {
  const withoutProtocol = uri.replace(/^mongodb(\+srv)?:\/\//i, '');
  const withoutQuery = withoutProtocol.split('?')[0];
  const slashIndex = withoutQuery.indexOf('/');
  if (slashIndex === -1) return null;
  const name = withoutQuery.slice(slashIndex + 1).split('/')[0];
  return name || null;
}
