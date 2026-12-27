import { test, expect } from '@playwright/test';
import { defaultPreferences } from '../../shared/preferences.js';
import { backgroundTint } from '../src/utilities/customBackground.js';

test('custom colors, gradients and modern presets save independently in light and dark modes', async ({ page }) => {
  const fixtures = await (await page.request.get('/__test/fixtures')).json();
  expect((await page.request.post('/api/auth/login', { data: { username: fixtures.colorLearner, password: fixtures.password } })).ok()).toBeTruthy();
  const remote = (await (await page.request.get('/api/account/preferences')).json()).data;
  const preferences = defaultPreferences(); preferences.appearance.theme = 'light';
  expect((await page.request.patch('/api/account/preferences', { data: { preferences, revision: remote.revision } })).ok()).toBeTruthy();
  for (const theme of ['light', 'dark']) {
    await page.goto('/settings/appearance');
    await page.getByLabel(theme === 'dark' ? 'Dark' : 'Light', { exact: true }).check();
    await expect(page.getByText('Preferences saved to your account.', { exact: true })).toBeVisible();
    await page.goto('/courses');
    await page.getByRole('button', { name: 'Page background', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Courses colors' });
    const color = theme === 'dark' ? '#00cc88' : '#cc33aa';
    await dialog.getByLabel('Custom page background color', { exact: true }).fill(color);
    await dialog.getByLabel('Use a two-color gradient', { exact: true }).check();
    await dialog.getByLabel('Custom background gradient end color', { exact: true }).fill('#3366ff');
    await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', 'custom');
    expect(await page.locator('.app-shell').evaluate(node => getComputedStyle(node).getPropertyValue('--page-bg-primary').trim())).toBe(backgroundTint(color, theme));
    await dialog.getByRole('button', { name: theme === 'dark' ? 'Emerald Night' : 'Mint Paper', exact: true }).click();
    await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', theme === 'dark' ? 'emerald-night' : 'mint-paper');
    await dialog.getByRole('button', { name: 'Use custom background', exact: true }).click();
    await expect.poll(async () => (await (await page.request.get('/api/account/preferences')).json()).data.preferences.backgrounds[theme].courses?.preset).toBe('custom');
    await dialog.getByRole('button', { name: 'Done', exact: true }).click();
    await page.reload();
    await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', 'custom');
  }
  const stored = (await (await page.request.get('/api/account/preferences')).json()).data.preferences.backgrounds;
  expect(stored.light.courses.customColor).toBe('#cc33aa');
  expect(stored.dark.courses.customColor).toBe('#00cc88');
  await page.getByRole('button', { name: 'Page background', exact: true }).click();
  await page.getByRole('button', { name: 'Reset background color', exact: true }).click();
  await expect(page.locator('.app-shell')).toHaveAttribute('data-bg-default', 'true');
});

test('admin advanced backgrounds preview and apply custom gradients', async ({ page }) => {
  const fixtures = await (await page.request.get('/__test/fixtures')).json();
  expect((await page.request.post('/api/auth/login', { data: { username: fixtures.username, password: fixtures.password } })).ok()).toBeTruthy();
  await page.goto('/admin/settings/backgrounds');
  await expect(page.getByText('Preferences saved to your account.', { exact: true })).toBeVisible();
  await page.getByLabel('Custom page background color', { exact: true }).fill('#6644cc');
  await expect(page.locator('.theme-preview')).toHaveAttribute('data-bg', 'custom');
  await expect(page.locator('.app-shell')).not.toHaveAttribute('data-bg', 'custom');
  await page.getByRole('button', { name: 'Apply to this page', exact: true }).click();
  await expect(page.getByText('Preferences saved to your account.', { exact: true })).toBeVisible();
  await page.goto('/admin');
  await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', 'custom');
  await page.reload();
  await expect(page.locator('.app-shell')).toHaveAttribute('data-bg', 'custom');
});
