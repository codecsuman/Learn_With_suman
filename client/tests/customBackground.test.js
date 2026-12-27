import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBackground } from '../../shared/preferences.js';
import { DARK_PRESETS, LIGHT_PRESETS } from '../../shared/backgrounds.js';
import { backgroundTint, customBackgroundStyle } from '../src/utilities/customBackground.js';

test('custom backgrounds validate both colors and preserve preset compatibility', () => {
  for (const theme of ['light', 'dark']) {
    const input = { preset: 'custom', customColor: '#123abc', customEndColor: '#abcdef' };
    assert.deepEqual(validateBackground(input, theme), input);
    for (const color of ['red', '#123', '#abcdef00', 'url(test)', null, 123]) {
      assert.throws(() => validateBackground({ preset: 'custom', customColor: color }, theme));
      assert.throws(() => validateBackground({ customEndColor: color }, theme));
    }
    assert.throws(() => validateBackground({ preset: 'custom' }, theme));
  }
  for (const preset of DARK_PRESETS) assert.equal(validateBackground({ preset }, 'dark').preset, preset);
  for (const preset of LIGHT_PRESETS) assert.equal(validateBackground({ preset }, 'light').preset, preset);
  assert.throws(() => validateBackground({ preset: 'emerald-night' }, 'light'));
  assert.deepEqual(customBackgroundStyle({ preset: 'ocean-blue', customColor: '#ffffff' }, 'dark'), {});
});

test('custom tint extremes keep existing page text readable in both modes', () => {
  const luminance = channels => channels.map(value => value / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4).reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
  for (const theme of ['light', 'dark']) for (let r = 0; r <= 255; r += 51) for (let g = 0; g <= 255; g += 51) for (let b = 0; b <= 255; b += 51) {
    const color = `#${[r, g, b].map(channel => channel.toString(16).padStart(2, '0')).join('')}`;
    const background = luminance(backgroundTint(color, theme).split(' ').map(Number));
    const ink = luminance(theme === 'dark' ? [179, 184, 194] : [78, 93, 112]);
    assert.ok((Math.max(background, ink) + 0.05) / (Math.min(background, ink) + 0.05) >= 4.5, `${theme} ${color}`);
  }
  const style = customBackgroundStyle({ preset: 'custom', customColor: '#ff0000', customEndColor: '#0000ff' }, 'light');
  assert.notEqual(style['--page-bg-primary'], style['--page-bg-secondary']);
});
