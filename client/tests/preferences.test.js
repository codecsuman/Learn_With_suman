import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { defaultPreferences, validatePreferences } from '../../shared/preferences.js';
import { DARK_PRESETS, LIGHT_PRESETS, PAGE_KEYS, presetsFor } from '../../shared/backgrounds.js';
import { PAGES, pageForPath } from '../src/config/pages.js';
import { cacheKey, readPreferenceCache, writePreferenceCache } from '../src/utilities/preferencesStorage.js';
import { persistTheme, resolveInitialTheme } from '../src/utilities/themeStorage.js';

function storage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) };
}
test('background and page registries agree, including protected account routes', () => {
  assert.deepEqual(PAGE_KEYS.sort(), Object.keys(PAGES).sort());
  for (const [path, key] of [['/profile', 'profile'], ['/settings/backgrounds', 'settings'], ['/admin/profile', 'admin-profile'], ['/admin/settings/security', 'admin-settings'], ['/admin/learners', 'admin-dashboard']]) assert.equal(pageForPath(path).key, key);
});
test('background presets remain theme-specific and reject CSS injection or unknown fields', () => {
  assert.ok(presetsFor('dark').includes('neutral-dark'));
  assert.ok(presetsFor('light').includes('classic-light'));
  assert.equal(DARK_PRESETS.filter(key => LIGHT_PRESETS.includes(key)).length, 0);
  for (const background of [{ preset: 'bad' }, { effect: 'url(bad)' }, { intensity: NaN }, { style: 'bad' }, { position: 'top; color:bad' }]) {
    const value = defaultPreferences(); value.backgrounds.dark.home = background;
    assert.throws(() => validatePreferences(value));
  }
  const value = defaultPreferences(); value.backgrounds.light.home = { preset: 'purple-nebula' };
  assert.throws(() => validatePreferences(value));
});
test('preferences clamp finite numeric input and preserve independent theme selections', () => {
  const value = defaultPreferences();
  value.backgrounds.dark.home = { preset: 'purple-nebula', intensity: -9, glowIntensity: 999 };
  value.backgrounds.light.home = { preset: 'ocean-mist' };
  const checked = validatePreferences(value);
  assert.equal(checked.backgrounds.dark.home.intensity, 0);
  assert.equal(checked.backgrounds.dark.home.glowIntensity, 100);
  delete checked.backgrounds.dark.home;
  assert.equal(checked.backgrounds.light.home.preset, 'ocean-mist');
  assert.throws(() => validatePreferences({ ...value, role: 'owner' }));
});
test('preference caches isolate accounts and migrate legacy device settings without deleting them', () => {
  const legacy = JSON.stringify({ light: { home: 'mint' }, dark: { home: 'lavender' } });
  const memory = storage({ 'lws-page-colors': legacy, 'lms-theme': 'dark' });
  const device = readPreferenceCache(null, memory);
  assert.equal(device.preferences.backgrounds.light.home.preset, 'mint');
  assert.equal(device.preferences.appearance.theme, 'dark');
  assert.equal(memory.getItem('lws-page-colors'), legacy);
  writePreferenceCache('user:a', device, memory);
  assert.equal(readPreferenceCache('user:a', memory).preferences.backgrounds.dark.home.preset, 'lavender');
  assert.deepEqual(readPreferenceCache('user:b', memory).preferences.backgrounds.dark, {});
  assert.notEqual(cacheKey('owner:a'), cacheKey('user:a'));
});
test('malformed and blocked storage retain safe defaults without erasing stored input', () => {
  const memory = storage({ [cacheKey('user:a')]: 'broken' });
  assert.deepEqual(readPreferenceCache('user:a', memory).preferences, defaultPreferences());
  assert.equal(memory.getItem(cacheKey('user:a')), 'broken');
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  assert.deepEqual(readPreferenceCache('user:a', blocked).preferences, defaultPreferences());
  assert.equal(writePreferenceCache('user:a', {}, blocked), false);
});
test('System preference persists while the resolved theme follows the OS', () => {
  const memory = storage();
  assert.equal(persistTheme('system', memory), true);
  assert.equal(memory.getItem('lms-theme'), 'system');
  assert.equal(resolveInitialTheme({ storage: memory, prefersDark: true }), 'dark');
  assert.equal(resolveInitialTheme({ storage: memory, prefersDark: false }), 'light');
});
test('unsynced account drafts stay in the current tab; only confirmed preferences are shared', () => {
  const local = storage(); const firstTab = storage(); const secondTab = storage();
  const draft = { preferences: defaultPreferences(), revision: 1, dirty: true };
  draft.preferences.appearance.fontSize = 'large';
  assert.equal(writePreferenceCache('user:a', draft, local, firstTab), true);
  assert.equal(readPreferenceCache('user:a', local, firstTab).preferences.appearance.fontSize, 'large');
  assert.equal(readPreferenceCache('user:a', local, secondTab).preferences.appearance.fontSize, 'default');
  writePreferenceCache('user:a', { ...draft, dirty: false, revision: 2 }, local, firstTab);
  assert.equal(firstTab.getItem(cacheKey('user:a')), null);
  assert.equal(readPreferenceCache('user:a', local, secondTab).preferences.appearance.fontSize, 'large');
});
test('background styles never redefine semantic tokens and use a single lightweight renderer', () => {
  for (const file of ['themes/background-palette.css', 'pages/background-presets.css', 'layouts/background-effects.css']) {
    const css = readFileSync(new URL(`../src/styles/${file}`, import.meta.url), 'utf8');
    assert.doesNotMatch(css, /--(?:accent|success|danger|warning|info|favorite|module-[\w-]+)\s*:/);
    assert.doesNotMatch(css, /!important|backdrop-filter|filter:\s*blur|background-attachment:\s*fixed|transition:\s*all/);
  }
});
