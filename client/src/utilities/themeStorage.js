export const THEME_STORAGE_KEY = 'lms-theme';
export const THEMES = ['light', 'dark', 'system'];

export function isValidTheme(value) {
  return value === 'light' || value === 'dark' || value === 'system';
}

/** Safe browser storage access (private mode / SSR returns null). */
export function browserStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function readStoredTheme(storage = browserStorage()) {
  try {
    const stored = storage?.getItem(THEME_STORAGE_KEY);
    return isValidTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

/**
 * Stored user choice wins; otherwise follow the OS preference, then light.
 * Invalid stored values are ignored so they never lock the UI to one theme.
 */
export function resolveInitialTheme({ storage = browserStorage(), prefersDark = false } = {}) {
  const stored = readStoredTheme(storage);
  return stored && stored !== 'system' ? stored : (prefersDark ? 'dark' : 'light');
}

export function persistTheme(theme, storage = browserStorage()) {
  if (!isValidTheme(theme)) return false;
  try {
    storage?.setItem(THEME_STORAGE_KEY, theme);
    return Boolean(storage);
  } catch {
    return false;
  }
}

export function nextTheme(theme) {
  return theme === 'dark' ? 'light' : 'dark';
}
