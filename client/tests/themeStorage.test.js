import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  THEME_STORAGE_KEY,
  THEMES,
  browserStorage,
  isValidTheme,
  nextTheme,
  persistTheme,
  readStoredTheme,
  resolveInitialTheme,
} from '../src/utilities/themeStorage.js';

function memoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    removeItem(key) {
      map.delete(key);
    },
    snapshot() {
      return Object.fromEntries(map.entries());
    },
  };
}

test('theme storage key and accepted values stay compatible with index.html', () => {
  assert.equal(THEME_STORAGE_KEY, 'lms-theme');
  assert.deepEqual(THEMES, ['light', 'dark', 'system']);
  assert.equal(isValidTheme('light'), true);
  assert.equal(isValidTheme('dark'), true);
  assert.equal(isValidTheme('system'), true);
  assert.equal(isValidTheme(null), false);
  assert.equal(isValidTheme(''), false);

  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /lms-theme/);
  assert.match(html, /classList\.toggle\('dark'/);
  assert.match(html, /prefers-color-scheme:\s*dark/);
  assert.match(html, /stored === 'light' \|\| stored === 'dark'/);
});

test('initial theme follows preference order: stored choice → system → light', () => {
  assert.equal(resolveInitialTheme({ storage: memoryStorage(), prefersDark: false }), 'light');
  assert.equal(resolveInitialTheme({ storage: memoryStorage(), prefersDark: true }), 'dark');
  assert.equal(
    resolveInitialTheme({ storage: memoryStorage({ 'lms-theme': 'dark' }), prefersDark: false }),
    'dark',
  );
  assert.equal(
    resolveInitialTheme({ storage: memoryStorage({ 'lms-theme': 'light' }), prefersDark: true }),
    'light',
  );
});

test('invalid or unavailable storage falls back to system preference without throwing', () => {
  assert.equal(
    resolveInitialTheme({ storage: memoryStorage({ 'lms-theme': 'neon' }), prefersDark: true }),
    'dark',
  );
  assert.equal(resolveInitialTheme({ storage: null, prefersDark: true }), 'dark');
  assert.equal(resolveInitialTheme({ storage: null, prefersDark: false }), 'light');

  const throwing = {
    getItem() {
      throw new Error('storage disabled');
    },
    setItem() {
      throw new Error('storage disabled');
    },
  };
  assert.equal(readStoredTheme(throwing), null);
  assert.equal(resolveInitialTheme({ storage: throwing, prefersDark: false }), 'light');
  assert.equal(persistTheme('dark', throwing), false);
});

test('persistTheme stores only valid values under the shared key', () => {
  const storage = memoryStorage();
  assert.equal(persistTheme('dark', storage), true);
  assert.equal(storage.getItem('lms-theme'), 'dark');
  assert.equal(persistTheme('light', storage), true);
  assert.equal(storage.getItem('lms-theme'), 'light');

  assert.equal(persistTheme('auto', storage), false);
  assert.equal(storage.getItem('lms-theme'), 'light');
  assert.equal(persistTheme('dark', null), false);
  assert.equal(storage.snapshot()['lms-theme'], 'light');
});

test('toggle cycle and browserStorage remain safe in the node test environment', () => {
  assert.equal(nextTheme('light'), 'dark');
  assert.equal(nextTheme('dark'), 'light');
  assert.equal(browserStorage(), null);
});
