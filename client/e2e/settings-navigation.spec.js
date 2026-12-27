import { test, expect } from '@playwright/test';
import { setTestTheme } from './helpers/preferences.js';

for (const admin of [false, true]) test(`every ${admin ? 'admin' : 'learner'} settings section opens on phone and desktop`, async ({ page }) => {
  const fixtures = await (await page.request.get('/__test/fixtures')).json();
  expect((await page.request.post('/api/auth/login', { data: { username: admin ? fixtures.username : fixtures.colorLearner, password: fixtures.password } })).ok()).toBeTruthy();
  const base = admin ? '/admin/settings' : '/settings';
  for (const theme of ['light', 'dark']) {
    await setTestTheme(page.request, theme);
    for (const width of [390, 1366]) {
      await page.setViewportSize({ width, height: 900 });
      for (const section of ['account', 'appearance', 'backgrounds', admin ? 'dashboard' : 'learning', 'security', 'accessibility', 'notifications', 'privacy']) {
        await page.goto(`${base}/${section}`);
        await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible();
        await page.waitForLoadState('networkidle');
        await expect(page.locator('.settings-section > h2')).not.toHaveText('Settings category not found');
        await expect(page.getByRole('alert')).toHaveCount(0);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      }
    }
  }
});
