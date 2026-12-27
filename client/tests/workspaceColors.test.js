import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultPreferences, validatePreferences } from '../../shared/preferences.js';
import { COLOR_PARTS, COLOR_PRESETS, presetColors } from '../../shared/workspaceColors.js';
import { readableInk, workspaceColorStyle } from '../src/utilities/workspaceColors.js';

test('workspace palettes cover every component in each mode and persist independently', () => {
  const input = defaultPreferences();
  for (const key of Object.keys(COLOR_PRESETS)) for (const theme of ['light', 'dark']) {
    const colors = presetColors(key, theme);
    assert.deepEqual(Object.keys(colors), Object.keys(COLOR_PARTS));
    input.workspaceColors.learner[theme] = colors;
    assert.deepEqual(validatePreferences(input).workspaceColors.learner[theme], colors);
  }
  const saved = validatePreferences(input);
  assert.deepEqual(saved.workspaceColors.admin, { light: {}, dark: {} });
  assert.notDeepEqual(saved.workspaceColors.learner.light, saved.workspaceColors.learner.dark);
  assert.deepEqual(validatePreferences({ version: 1 }).workspaceColors, defaultPreferences().workspaceColors);
});

test('component colors reject invalid fields, CSS input and malformed color values', () => {
  for (const color of ['red', '#fff', '#abcdef00', 'url(test)', null, 123, '#12345g']) {
    assert.throws(() => validatePreferences({ workspaceColors: { learner: { light: { cards: color } } } }));
  }
  assert.throws(() => validatePreferences({ workspaceColors: { learner: { light: { unknown: '#ffffff' } } } }));
  assert.throws(() => validatePreferences({ workspaceColors: { unknown: {} } }));
  assert.throws(() => validatePreferences({ appearance: { customColor: '999 0 0' } }));
  assert.throws(() => validatePreferences({ appearance: { accentColor: '0 256 0' } }));
});

test('custom panel and button labels retain AA contrast across the RGB range', () => {
  const luminance = channels => channels.map(value => value / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4).reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
  for (let r = 0; r <= 255; r += 17) for (let g = 0; g <= 255; g += 17) for (let b = 0; b <= 255; b += 17) {
    const color = `#${[r, g, b].map(channel => channel.toString(16).padStart(2, '0')).join('')}`;
    const ink = luminance(readableInk(color).split(' ').map(Number));
    const surface = luminance([r, g, b]);
    assert.ok((Math.max(ink, surface) + 0.05) / (Math.min(ink, surface) + 0.05) >= 4.5, color);
  }
  assert.deepEqual(workspaceColorStyle({}), {});
  const style = workspaceColorStyle({ cards: '#000000', accent: '#ffffff' });
  assert.equal(style['--wc-cards-ink'], '255 255 255');
  assert.equal(style['--on-accent'], '0 0 0');
});
