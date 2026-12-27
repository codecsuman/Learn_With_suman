import axios from 'axios';
import { resolveApiBaseUrl } from '../utilities/apiBase.js';

const configured = (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/+$/, '');

/** Single place the API base URL is resolved. Documented in docs/integration.md. */
export const apiBaseUrl = resolveApiBaseUrl(configured, typeof window === 'undefined' ? '' : window.location.href);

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
    if (payload?.code === 'ACCOUNT_CHANGED' && typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('lms:account-changed'));

    // A 401 on a protected call means the session ended. Tell the app to drop the
    // owner state, but never for the two auth probes themselves.
    if (status === 401 && typeof window !== 'undefined') {
      const url = error.config?.url ?? '';
      if (!/\/(auth\/login|auth\/me|study\/guest\/session)$/.test(url)) {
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
