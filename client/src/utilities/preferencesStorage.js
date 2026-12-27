import { defaultPreferences, validatePreferences } from '../../../shared/preferences.js';
import { browserStorage, readStoredTheme } from './themeStorage.js';

export const cacheKey = identity => `lws-preferences:v1:${identity ?? 'device'}`;
function sessionStorage() {
  try { return typeof window === 'undefined' ? null : window.sessionStorage; } catch { return null; }
}
export function readPreferenceCache(identity, storage = browserStorage(), session = sessionStorage()) {
  try {
    const raw = (identity && session?.getItem(cacheKey(identity))) || storage?.getItem(cacheKey(identity));
    if (raw) {
      const row = JSON.parse(raw);
      return { preferences: validatePreferences(row.preferences), dirty: row.dirty === true, revision: Number.isSafeInteger(row.revision) && row.revision >= 0 ? row.revision : 0 };
    }
  } catch { /* Keep malformed legacy data intact; defaults remain usable. */ }
  const preferences = defaultPreferences();
  if (!identity) {
    preferences.appearance.theme = readStoredTheme(storage) ?? 'system';
    // Legacy keys are read without deleting or modifying the originals.
    for (const [key, effect] of [['lws-page-colors', false], ['lws-page-background-effects', true]]) {
      try {
        const legacy = JSON.parse(storage?.getItem(key) ?? '{}');
        for (const theme of ['light', 'dark']) for (const [page, value] of Object.entries(legacy[theme] ?? {})) {
          const candidate = structuredClone(preferences);
          candidate.backgrounds[theme][page] = { ...candidate.backgrounds[theme][page], ...(effect ? value : { preset: value }) };
          try { preferences.backgrounds[theme] = validatePreferences(candidate).backgrounds[theme]; } catch { /* Ignore only the invalid entry. */ }
        }
      } catch { /* A blocked or malformed legacy key does not block rendering. */ }
    }
  }
  return { preferences, revision: 0, dirty: false };
}
export function writePreferenceCache(identity, row, storage = browserStorage(), session = sessionStorage()) {
  try {
    if (identity && row.dirty) {
      session?.setItem(cacheKey(identity), JSON.stringify(row));
      return Boolean(session);
    }
    storage?.setItem(cacheKey(identity), JSON.stringify(row));
    if (identity) session?.removeItem(cacheKey(identity));
    return Boolean(storage);
  } catch { return false; }
}
export function clearAccountCache(identity, storage = browserStorage()) {
  if (!identity) return;
  try { storage?.removeItem(cacheKey(identity)); } catch { /* Memory is still cleared by the provider. */ }
  try { sessionStorage()?.removeItem(cacheKey(identity)); } catch { /* Current tab no longer displays the account. */ }
}
