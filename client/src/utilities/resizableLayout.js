// Shared width persistence for the resizable split panels (course syllabus
// panel / module index panels). One saved width for every page.

export const SPLIT_WIDTH_STORAGE_KEY = 'lws-split-width';
export const MIN_SPLIT_WIDTH = 260;
export const MAX_SPLIT_WIDTH = 480;
export const DEFAULT_SPLIT_WIDTH = 272;

export function clampSplitWidth(width) {
  const numericWidth = Number(width);
  return Number.isFinite(numericWidth)
    ? Math.min(MAX_SPLIT_WIDTH, Math.max(MIN_SPLIT_WIDTH, Math.round(numericWidth)))
    : DEFAULT_SPLIT_WIDTH;
}

export function readSplitWidth() {
  try {
    const raw = window.localStorage.getItem(SPLIT_WIDTH_STORAGE_KEY);
    if (raw !== null) {
      const value = Number(raw);
      if (Number.isFinite(value) && value >= MIN_SPLIT_WIDTH && value <= MAX_SPLIT_WIDTH) {
        return value;
      }
    }
  } catch {
    // localStorage unavailable (private mode etc.) — fall back to default
  }
  return DEFAULT_SPLIT_WIDTH;
}

export function writeSplitWidth(width) {
  const clamped = clampSplitWidth(width);
  try {
    window.localStorage.setItem(SPLIT_WIDTH_STORAGE_KEY, String(clamped));
  } catch {
    // storage unavailable — the in-memory width still applies for this page
  }
  window.dispatchEvent(new Event('lws-split-width-changed'));
  return clamped;
}
