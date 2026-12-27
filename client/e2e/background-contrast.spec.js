import { test, expect } from '@playwright/test';
import { DARK_PRESETS, LIGHT_PRESETS, LEGACY_PRESETS } from '../../shared/backgrounds.js';

const luminance = channels => channels.map(value => value / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4).reduce((total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index], 0);
function contrast(a, b) { const x = luminance(a); const y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
test('all background presets preserve semantic colours and readable text over rendered gradients', async ({ page }) => {
  test.setTimeout(180000);
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto('/login');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  for (const theme of ['light', 'dark']) {
    await page.evaluate(mode => {
      document.documentElement.classList.toggle('dark', mode === 'dark');
      document.documentElement.dataset.decorations = 'on';
      const root = document.querySelector('.auth-page');
      // Hide content while retaining geometry to sample the actual composited background.
      for (const child of root.children) child.style.visibility = 'hidden';
    }, theme);
    let semantics;
    for (const preset of [...(theme === 'dark' ? DARK_PRESETS : LIGHT_PRESETS), ...LEGACY_PRESETS]) {
      const colours = await page.evaluate(value => {
        const root = document.querySelector('.auth-page');
        root.dataset.bg = value; root.dataset.bgDefault = 'false'; root.dataset.bgEffect = 'aurora';
        root.dataset.bgLegacy = ['mint','sky','lavender','rose','peach','lemon','sage','slate'].includes(value) ? 'true' : 'false';
        root.style.setProperty('--bg-intensity', '1'); root.style.setProperty('--bg-glow-intensity', '1');
        const style = getComputedStyle(root);
        return Object.fromEntries(['--text', '--muted', '--accent', '--danger', '--success', '--favorite', '--surface', '--pg-sidebar-bg'].map(token => [token, style.getPropertyValue(token).trim()]));
      }, preset);
      if (!semantics) semantics = colours;
      expect(colours, `${theme} ${preset} component tokens`).toEqual(semantics);
      const png = (await page.screenshot()).toString('base64');
      const samples = await page.evaluate(async encoded => {
        const img = new Image(); img.src = `data:image/png;base64,${encoded}`; await img.decode();
        const canvas = document.createElement('canvas'); canvas.width = img.width; canvas.height = img.height;
        const context = canvas.getContext('2d'); context.drawImage(img, 0, 0);
        const pixels = [];
        for (const x of [0.03, 0.25, 0.5, 0.75, 0.97]) for (const y of [0.03, 0.25, 0.5, 0.75, 0.97]) pixels.push([...context.getImageData(Math.floor(x * img.width), Math.floor(y * img.height), 1, 1).data].slice(0, 3));
        return pixels;
      }, png);
      for (const token of ['--text', '--muted']) {
        const text = colours[token].split(/\s+/).map(Number);
        expect(Math.min(...samples.map(pixel => contrast(text, pixel))), `${theme} ${preset} ${token} composited contrast`).toBeGreaterThanOrEqual(4.5);
      }
    }
  }
});
