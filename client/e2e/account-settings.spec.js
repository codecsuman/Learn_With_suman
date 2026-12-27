import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { defaultPreferences } from '../../shared/preferences.js';
test.use({ actionTimeout: 15000 });

let fixtures;
test.beforeAll(async ({ request }) => { fixtures = await (await request.get('/__test/fixtures')).json(); });
async function learner(page) {
  const username = `settings-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const response = await page.request.post('/api/auth/register', { data: { username, password: 'settings-test-password', displayName: 'Settings Student' } });
  expect(response.status()).toBe(201);
  return username;
}
async function saved(page) { await expect(page.getByText('Preferences saved to your account.', { exact: true })).toBeVisible(); }
async function setServerTheme(request, theme) {
  const current = (await (await request.get('/api/account/preferences')).json()).data;
  current.preferences.appearance.theme = theme;
  expect((await request.patch('/api/account/preferences', { data: { preferences: current.preferences, revision: current.revision } })).ok()).toBeTruthy();
}
test('private account routes require login; profile edits and photo changes persist', async ({ page }) => {
  await page.goto('/profile'); await expect(page).toHaveURL(/\/login$/);
  await learner(page); await page.goto('/profile');
  await page.getByRole('button', { name: 'Edit Profile', exact: true }).click();
  await page.getByLabel('Display name', { exact: true }).fill('A saved profile');
  await page.getByLabel('Bio', { exact: true }).fill('Studying Java and data structures.');
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6G2kAAAAASUVORK5CYII=', 'base64');
  // Browser canvas emits a valid PNG for the actual upload/decode path.
  const bytes = await page.evaluate(() => {
    const canvas = document.createElement('canvas'); canvas.width = 4; canvas.height = 4;
    return Array.from(atob(canvas.toDataURL('image/png').split(',')[1]), char => char.charCodeAt(0));
  });
  expect(png.length).toBeGreaterThan(0);
  await page.getByLabel(/Profile photo \(/).setInputFiles({ name: 'photo.png', mimeType: 'image/png', buffer: Buffer.from(bytes) });
  await page.getByRole('button', { name: 'Save Changes', exact: true }).click();
  await expect(page.getByText('Profile saved.', { exact: true })).toBeVisible();
  await page.reload(); await expect(page.getByRole('heading', { level: 1 })).toHaveText('A saved profile');
  await expect(page.getByAltText('Your profile')).toBeVisible();
  await page.getByRole('button', { name: 'Edit Profile', exact: true }).click();
  await page.getByLabel('Bio', { exact: true }).fill('Unsaved text');
  page.once('dialog', dialog => dialog.dismiss());
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(page.getByLabel('Bio', { exact: true })).toHaveValue('Unsaved text');
  page.once('dialog', dialog => dialog.accept()); await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  await page.getByRole('button', { name: 'Edit Profile', exact: true }).click();
  page.once('dialog', dialog => dialog.accept()); await page.getByRole('button', { name: 'Remove profile photo' }).click();
  await expect(page.getByAltText('Your profile')).toHaveCount(0);
});
test('System mode reacts to OS changes and interface preferences survive reload', async ({ page }) => {
  await learner(page); await page.emulateMedia({ colorScheme: 'light' }); await page.goto('/settings/appearance'); await saved(page);
  await page.getByLabel('Dark', { exact: true }).check(); await saved(page);
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.getByLabel('System', { exact: true }).check(); await saved(page);
  await page.emulateMedia({ colorScheme: 'dark' }); await expect(page.locator('html')).toHaveClass(/dark/);
  await page.emulateMedia({ colorScheme: 'light' }); await expect(page.locator('html')).not.toHaveClass(/dark/);
  await page.getByLabel('Interface font size', { exact: true }).selectOption('large');
  await page.getByLabel('Interface density', { exact: true }).selectOption('compact'); await saved(page);
  await page.reload(); await saved(page);
  await expect(page.getByLabel('System', { exact: true })).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-font-size', 'large');
  await expect(page.locator('html')).toHaveAttribute('data-density', 'compact');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await page.locator('.app-shell').evaluate(node => getComputedStyle(node).transitionDuration)).toBe('1e-05s');
});
test('background preview, apply, reload, theme independence and page resets work', async ({ page }) => {
  await learner(page); await page.goto('/settings/appearance'); await saved(page);
  await page.getByLabel('Dark', { exact: true }).check(); await saved(page);
  await page.goto('/settings/backgrounds'); await saved(page);
  await page.getByRole('button', { name: 'Purple Nebula', exact: true }).click();
  await expect(page.locator('.theme-preview')).toHaveAttribute('data-bg', 'purple-nebula');
  await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', 'slate-atmosphere');
  await page.getByLabel('Background effect', { exact: true }).selectOption('mesh');
  await page.getByRole('button', { name: 'Apply to this page', exact: true }).click(); await saved(page);
  await page.goto('/'); await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', 'purple-nebula');
  await page.reload(); await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', 'purple-nebula');
  await page.goto('/settings/appearance'); await page.getByLabel('Light', { exact: true }).check(); await saved(page);
  await page.goto('/settings/backgrounds'); await page.getByRole('button', { name: 'Lavender Dream', exact: true }).click();
  await page.getByRole('button', { name: 'Apply to this page', exact: true }).click(); await saved(page);
  await page.goto('/'); await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', 'lavender-dream');
  await page.goto('/settings/appearance'); await page.getByLabel('Dark', { exact: true }).check(); await saved(page);
  await page.goto('/'); await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', 'purple-nebula');
  await page.goto('/settings/backgrounds'); await page.getByRole('button', { name: 'Reset this page', exact: true }).click(); await saved(page);
  await page.goto('/'); await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', 'ocean-blue');
});
test('synchronization failures retain the local draft and explicit conflict resolution works', async ({ page }) => {
  await learner(page); await page.goto('/settings/appearance'); await saved(page);
  await page.route('**/api/account/preferences', route => route.request().method() === 'PATCH' ? route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ error: { message: 'Offline preference test' } }) }) : route.continue());
  await page.getByLabel('Interface density', { exact: true }).selectOption('spacious');
  await expect(page.getByRole('alert')).toContainText('Offline preference test');
  await expect(page.locator('html')).toHaveAttribute('data-density', 'spacious');
  await page.unroute('**/api/account/preferences');
  await page.getByRole('button', { name: 'Keep my current choices' }).click(); await saved(page);
  const remote = (await (await page.request.get('/api/account/preferences')).json()).data;
  expect(remote.preferences.appearance.density).toBe('spacious');
  const changed = structuredClone(remote.preferences); changed.appearance.density = 'compact';
  await page.request.patch('/api/account/preferences', { data: { preferences: changed, revision: remote.revision } });
  await page.getByLabel('Interface font size', { exact: true }).selectOption('large');
  await expect(page.getByRole('alert')).toContainText('another tab or device');
  await page.getByRole('button', { name: 'Load server version' }).click(); await saved(page);
  await expect(page.locator('html')).toHaveAttribute('data-density', 'compact');
});
test('account preferences remain isolated and learners cannot access owner settings', async ({ page }) => {
  await learner(page); await page.goto('/settings/appearance'); await saved(page);
  await page.getByLabel('Interface font size', { exact: true }).selectOption('extra-large'); await saved(page);
  await page.request.post('/api/auth/logout');
  await page.goto('/');
  await learner(page); await page.goto('/settings/appearance'); await saved(page);
  await expect(page.getByLabel('Interface font size', { exact: true })).toHaveValue('default');
  await page.goto('/admin/settings'); await expect(page).not.toHaveURL(/\/admin\/settings/);
  expect((await page.request.get('/api/admin/system')).status()).toBe(401);
});
test('profile and settings fit both workspaces and pass accessibility at required widths and themes', async ({ page }, testInfo) => {
  test.setTimeout(300000);
  const response = await page.request.post('/api/auth/login', { data: { username: fixtures.username, password: fixtures.password } }); expect(response.ok()).toBeTruthy();
  try {
    for (const theme of ['light', 'dark']) {
      await setServerTheme(page.request, theme);
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        for (const route of ['/profile', '/settings/appearance', '/settings/backgrounds', '/admin/profile', '/admin/settings/appearance', '/admin/settings/backgrounds']) {
          await page.goto(route); await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
          await page.waitForLoadState('networkidle');
          expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
          if (width === 390 || width === 1440) {
            const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
            expect(result.violations, `${route} ${theme} ${width}`).toEqual([]);
          }
        }
      }
      await page.screenshot({ path: testInfo.outputPath(`settings-${theme}.png`), fullPage: true });
    }
  } finally {
    const row = (await (await page.request.get('/api/account/preferences')).json()).data;
    await page.request.patch('/api/account/preferences', { data: { revision: row.revision, preferences: defaultPreferences() } });
  }
});
test('password change works and personal export contains only safe account data', async ({ page }) => {
  const username = await learner(page); await page.goto('/settings/security'); await saved(page);
  await page.getByLabel('Current password', { exact: true }).fill('settings-test-password');
  await page.getByLabel('New password', { exact: true }).fill('new-settings-password');
  await page.getByLabel('Confirm new password', { exact: true }).fill('new-settings-password');
  await page.getByRole('button', { name: 'Save password', exact: true }).click();
  await expect(page.getByText('Password changed. Other sessions have been signed out.')).toBeVisible();
  const exported = await (await page.request.get('/api/account/export')).json();
  expect(exported.data.profile.username).toBe(username); expect(JSON.stringify(exported)).not.toContain('passwordHash');
  await page.goto('/settings/privacy');
  const download = page.waitForEvent('download'); await page.getByRole('button', { name: 'Export my profile, preferences and study data' }).click();
  expect((await download).suggestedFilename()).toBe('learn-with-suman-personal-data.json');
});
test('collapsed and mobile account menus remain reachable and contain keyboard focus', async ({ page }) => {
  await learner(page); await page.setViewportSize({ width: 1280, height: 900 }); await page.goto('/settings/appearance'); await saved(page);
  await page.getByRole('button', { name: 'Close sidebar', exact: true }).click();
  const trigger = page.locator('.app-sidebar').getByRole('button', { name: 'Account menu', exact: true });
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('link', { name: 'My Profile', exact: true })).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
  await page.keyboard.press('Escape'); await expect(trigger).toBeFocused();
  await page.setViewportSize({ width: 320, height: 844 });
  await page.locator('.app-mobile-header').getByRole('button', { name: 'Account menu', exact: true }).click();
  await dialog.getByRole('link', { name: 'My Profile', exact: true }).click();
  await expect(page).toHaveURL(/\/profile$/);
});
test('two tabs preserve independent drafts and reject writes after an account switch', async ({ page, context }) => {
  await learner(page); await page.goto('/settings/appearance'); await saved(page);
  const other = await context.newPage(); await other.goto('/settings/appearance'); await saved(other);
  await page.getByLabel('Interface font size', { exact: true }).selectOption('large'); await saved(page);
  await expect(other.getByLabel('Interface font size', { exact: true })).toHaveValue('large');
  await other.route('**/api/account/preferences', route => route.request().method() === 'PATCH' ? route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ error: { message: 'Tab offline' } }) }) : route.continue());
  await other.getByLabel('Interface density', { exact: true }).selectOption('spacious');
  await expect(other.getByRole('alert')).toContainText('Tab offline');
  await page.getByLabel('Interface density', { exact: true }).selectOption('compact'); await saved(page);
  await expect(other.getByLabel('Interface density', { exact: true })).toHaveValue('spacious');
  await other.unroute('**/api/account/preferences');
  other.once('dialog', dialog => dialog.accept()); await other.reload();
  await expect(other.getByRole('alert')).toContainText('Unsaved local preferences');
  await expect(other.getByLabel('Interface density', { exact: true })).toHaveValue('spacious');
  await other.getByRole('button', { name: 'Keep my current choices' }).click(); await saved(other);
  await expect(page.getByLabel('Interface density', { exact: true })).toHaveValue('spacious');
  await learner(other); // Change the shared cookie without updating this tab's React identity.
  await page.getByLabel('Interface font size', { exact: true }).selectOption('extra-large');
  await expect(page.getByLabel('Interface font size', { exact: true })).toHaveValue('default');
  await saved(page);
  const remote = (await (await page.request.get('/api/account/preferences')).json()).data;
  expect(remote.revision).toBe(0);
  expect(remote.preferences.appearance.fontSize).toBe('default');
});
