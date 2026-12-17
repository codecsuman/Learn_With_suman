import axios from 'axios';

const configured = (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/+$/, '');
const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1']);

/**
 * The session cookie is host-only and SameSite=Lax. If the UI is opened on
 * `localhost` while VITE_API_URL uses `127.0.0.1` (or the other way round),
 * the browser treats them as different sites and never sends the cookie on
 * XHR/fetch. Align loopback API URLs with the page host so the cookie stays
 * same-site whichever loopback spelling the browser is using.
 */
function alignLoopbackHost(url) {
  if (typeof window === 'undefined') return url;
  try {
    const pageHost = window.location.hostname;
    const parsed = new URL(url, window.location.origin);
    if (
      LOOPBACK_HOSTS.has(pageHost) &&
      LOOPBACK_HOSTS.has(parsed.hostname) &&
      parsed.hostname !== pageHost
    ) {
      parsed.hostname = pageHost;
      return parsed.toString().replace(/\/+$/, '');
    }
  } catch {
    // Keep the configured value if it cannot be parsed here.
  }
  return url;
}

/** Single place the API base URL is resolved. Documented in docs/integration.md. */
export const apiBaseUrl = alignLoopbackHost(configured || 'http://127.0.0.1:5000/api');

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'UNKNOWN', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 15000,
  // Required for the Phase 2 session cookie. Harmless for public reads.
  withCredentials: true,
  headers: { Accept: 'application/json' },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error) || error?.code === 'ERR_CANCELED') return Promise.reject(error);

    const status = error.response?.status ?? 0;
    const payload = error.response?.data?.error;

    // A 401 on a protected call means the session ended. Tell the app to drop the
    // owner state, but never for the two auth probes themselves.
    if (status === 401 && typeof window !== 'undefined') {
      const url = error.config?.url ?? '';
      if (!/\/(auth\/login|auth\/me)$/.test(url)) {
        window.dispatchEvent(new CustomEvent('lms:unauthorized'));
      }
    }

    if (payload?.message) {
      return Promise.reject(
        new ApiError(payload.message, { status, code: payload.code ?? 'UNKNOWN', details: payload.details }),
      );
    }

    if (error.code === 'ECONNABORTED') {
      return Promise.reject(
        new ApiError(`The API did not respond within 15 seconds (${apiBaseUrl}).`, {
          status,
          code: 'TIMEOUT',
        }),
      );
    }

    if (!error.response) {
      return Promise.reject(
        new ApiError(`Could not reach the API at ${apiBaseUrl}. Is the server running?`, {
          status: 0,
          code: 'ERR_NETWORK',
        }),
      );
    }

    return Promise.reject(new ApiError(error.message || 'The request failed.', { status, code: 'UNKNOWN' }));
  },
);
