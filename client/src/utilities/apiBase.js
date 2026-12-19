const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1']);
const LOCAL_API = 'http://127.0.0.1:5000/api';

/**
 * Resolve the API base URL for the page that is running.
 *
 * - Loopback pages talk to the local Express server. The hostname is aligned
 *   with the address bar so the host-only session cookie stays same-site
 *   whichever loopback spelling the browser uses.
 * - HTTPS pages use the same-origin `/api` proxy (see `client/vercel.json`).
 *   The session cookie is HttpOnly + SameSite=Lax: a cross-site API origin
 *   (for example vercel.app calling onrender.com) never receives it on XHR,
 *   so login would appear to succeed and then be forgotten.
 * - Plain-HTTP non-loopback pages (for example a phone on the LAN during
 *   development) keep an explicit absolute URL.
 */
export function resolveApiBaseUrl(configured = '', pageHref = '') {
  const trimmed = String(configured ?? '').trim().replace(/\/+$/, '');
  let page;
  try {
    page = new URL(pageHref);
  } catch {
    return trimmed || LOCAL_API;
  }

  if (LOOPBACK_HOSTS.has(page.hostname)) {
    const base = trimmed || LOCAL_API;
    try {
      const parsed = new URL(base, page.origin);
      if (LOOPBACK_HOSTS.has(parsed.hostname) && parsed.hostname !== page.hostname) {
        parsed.hostname = page.hostname;
        return parsed.toString().replace(/\/+$/, '');
      }
    } catch {
      // Keep the configured value if it cannot be parsed here.
    }
    return base;
  }

  if (page.protocol !== 'https:') return trimmed || LOCAL_API;

  // Same-origin values (including the proxy path) are already safe.
  if (trimmed) {
    try {
      if (new URL(trimmed, page.origin).origin === page.origin) return trimmed;
    } catch {
      // Fall through to the same-origin proxy.
    }
  }
  return '/api';
}
