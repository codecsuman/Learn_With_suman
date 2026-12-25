import { browserStorage } from './themeStorage.js';

export const SIDEBAR_STORAGE_KEY = 'lms-sidebar-collapsed';

/** Persisted desktop sidebar preference; missing or invalid values keep it open. */
export function readSidebarCollapsed(storage = browserStorage()) {
  try {
    return storage?.getItem(SIDEBAR_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function persistSidebarCollapsed(collapsed, storage = browserStorage()) {
  try {
    if (!storage) return false;
    storage.setItem(SIDEBAR_STORAGE_KEY, collapsed ? 'true' : 'false');
    return true;
  } catch {
    return false;
  }
}
