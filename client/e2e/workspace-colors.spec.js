import { test, expect } from '@playwright/test';
import { presetColors } from '../../shared/workspaceColors.js';
import { defaultPreferences } from '../../shared/preferences.js';

async function saved(page) {
  await expect(page.getByText('Preferences saved to your account.', { exact: true })).toBeVisible();
}
async function setColor(page, label, color) {
  await page.getByLabel(label, { exact: true }).fill(color);
  await saved(page);
}

test('learner palettes render each panel, persist, switch modes and reset independently', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  const fixtures = await (await page.request.get('/__test/fixtures')).json();
  const response = await page.request.post('/api/auth/login', { data: { username: fixtures.colorLearner, password: fixtures.password } });
  expect(response.ok()).toBeTruthy();
  await page.goto('/settings/appearance'); await saved(page);
  await page.getByLabel('Light', { exact: true }).check(); await saved(page);
  await page.getByRole('button', { name: /Ocean & teal/ }).click(); await saved(page);
  await expect(page.getByLabel('Sidebar color', { exact: true })).toHaveValue(presetColors('ocean', 'light').sidebar);
  await setColor(page, 'Course and module cards color', '#182030');
  await page.goto('/');
  await expect(page.locator('.page-header')).toHaveCSS('background-color', 'rgb(230, 244, 243)');
  await expect(page.locator('.workspace-stat').first()).toHaveCSS('background-color', 'rgb(240, 248, 250)');
  await expect(page.locator('.surface-card').first()).toHaveCSS('background-color', 'rgb(24, 32, 48)');
  await expect(page.locator('.surface-card h3').first()).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(page.getByRole('link', { name: 'Browse courses', exact: true })).toHaveCSS('background-color', 'rgb(15, 118, 110)');
  await page.screenshot({ path: 'test-results/learner-workspace-colors.png', fullPage: true });
  await page.reload();
  await expect(page.locator('.surface-card').first()).toHaveCSS('background-color', 'rgb(24, 32, 48)');
  await page.goto(`/skills/${fixtures.skill}`);
  await expect(page.locator('.surface-card').first()).toHaveCSS('background-color', 'rgb(24, 32, 48)');
  await page.goto('/settings/appearance'); await saved(page);
  await page.getByLabel('Dark', { exact: true }).check(); await saved(page);
  await expect(page.locator('.app-shell')).toHaveAttribute('data-color-cards', 'false');
  await page.getByRole('button', { name: /Sage & forest/ }).click(); await saved(page);
  await page.getByLabel('Light', { exact: true }).check(); await saved(page);
  await expect(page.getByLabel('Course and module cards color', { exact: true })).toHaveValue('#182030');
  await page.getByRole('button', { name: 'Reset workspace colors', exact: true }).click(); await saved(page);
  await expect(page.locator('.app-shell')).toHaveAttribute('data-color-cards', 'false');
  await page.getByLabel('Dark', { exact: true }).check(); await saved(page);
  await expect(page.getByRole('button', { name: /Sage & forest/ })).toHaveAttribute('aria-pressed', 'true');
});

test('admin colors stay separate from the learner workspace', async ({ page }) => {
  const fixtures = await (await page.request.get('/__test/fixtures')).json();
  expect((await page.request.post('/api/auth/login', { data: { username: fixtures.username, password: fixtures.password } })).ok()).toBeTruthy();
  await page.goto('/admin/settings/appearance'); await saved(page);
  await page.getByLabel('Light', { exact: true }).check(); await saved(page);
  await page.getByRole('button', { name: /Slate & indigo/ }).click(); await saved(page);
  await setColor(page, 'Page banner color', '#000000');
  await page.goto('/admin');
  await expect(page.locator('.page-header')).toHaveCSS('background-color', 'rgb(0, 0, 0)');
  await expect(page.locator('.page-header h1')).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.screenshot({ path: 'test-results/admin-workspace-colors.png', fullPage: true });
  await page.goto('/');
  await expect(page.locator('.app-shell')).toHaveAttribute('data-color-header', 'false');
  await page.goto('/admin/settings/appearance'); await saved(page);
  await expect(page.getByLabel('Page banner color', { exact: true })).toHaveValue('#000000');
});

test('page color studio edits progress, filters, inputs and empty states directly in dark mode', async ({ page }) => {
  const fixtures = await (await page.request.get('/__test/fixtures')).json();
  expect((await page.request.post('/api/auth/login', { data: { username: fixtures.colorLearner, password: fixtures.password } })).ok()).toBeTruthy();
  const current = (await (await page.request.get('/api/account/preferences')).json()).data;
  const preferences = defaultPreferences();
  preferences.appearance.theme = 'dark';
  preferences.workspaceColors.learner.dark = { cards: '#8aafca', sidebar: '#35b3d0' };
  expect((await page.request.patch('/api/account/preferences', { data: { preferences, revision: current.revision } })).ok()).toBeTruthy();
  await page.goto('/courses');
  await page.getByRole('button', { name: 'Page background', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Courses colors' });
  await expect(dialog).toHaveCSS('background-color', 'rgb(30, 32, 34)');
  await dialog.getByRole('button', { name: 'Section colors', exact: true }).click();
  await expect(dialog.locator('.workspace-color-settings .preset-grid > button')).toHaveCount(8);
  for (const [label, color] of [
    ['Progress panels color', '#20354c'], ['Progress bar color', '#fbbf24'],
    ['Search and filter panels color', '#402b55'], ['Search fields and dropdowns color', '#f4eafe'], ['Empty-state panels color', '#1c3940'],
  ]) await dialog.getByLabel(label, { exact: true }).fill(color);
  await expect.poll(async () => (await (await page.request.get('/api/account/preferences')).json()).data.preferences.workspaceColors.learner.dark.empty).toBe('#1c3940');
  await page.screenshot({ path: 'test-results/section-color-studio.png' });
  await dialog.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(page.locator('.workspace-progress')).toHaveCSS('background-color', 'rgb(32, 53, 76)');
  await expect(page.locator('.workspace-progress-fill').first()).toHaveCSS('background-color', 'rgb(251, 191, 36)');
  await expect(page.getByPlaceholder('Find a course…')).toHaveCSS('background-color', 'rgb(244, 234, 254)');
  await page.goto('/revision');
  await expect(page.locator('.workspace-filters')).toHaveCSS('background-color', 'rgb(64, 43, 85)');
  await expect(page.locator('#revision-skill')).toHaveCSS('color', 'rgb(0, 0, 0)');
  await expect(page.locator('#revision-module')).toHaveCSS('background-color', 'rgb(244, 234, 254)');
  await page.goto('/favorites');
  await expect(page.locator('.workspace-empty')).toHaveCSS('background-color', 'rgb(28, 57, 64)');
  await expect(page.locator('.workspace-empty h2')).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.goto('/prompts');
  await expect(page.locator('.workspace-filters')).toHaveCSS('background-color', 'rgb(64, 43, 85)');
  await expect(page.locator('#prompts-search')).toHaveCSS('background-color', 'rgb(244, 234, 254)');
  await page.reload();
  await expect(page.locator('#prompts-search')).toHaveCSS('color', 'rgb(0, 0, 0)');
  await page.getByRole('button', { name: 'Page background', exact: true }).click();
  await page.getByRole('button', { name: 'Section colors', exact: true }).click();
  await page.getByRole('button', { name: 'Reset search fields and dropdowns color', exact: true }).click();
  await expect(page.locator('.app-shell')).toHaveAttribute('data-color-inputs', 'false');
  await page.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(page.locator('#prompts-search')).toHaveCSS('background-color', 'rgb(64, 43, 85)');
});

test('color studio fits a small phone in both themes', async ({ page }) => {
  const fixtures = await (await page.request.get('/__test/fixtures')).json();
  expect((await page.request.post('/api/auth/login', { data: { username: fixtures.colorLearner, password: fixtures.password } })).ok()).toBeTruthy();
  await page.setViewportSize({ width: 390, height: 844 });
  for (const theme of ['light', 'dark']) {
    const current = (await (await page.request.get('/api/account/preferences')).json()).data;
    current.preferences.appearance.theme = theme;
    expect((await page.request.patch('/api/account/preferences', { data: { preferences: current.preferences, revision: current.revision } })).ok()).toBeTruthy();
    await page.goto('/courses');
    await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
    await page.getByRole('button', { name: 'Page background', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Courses colors' });
    await dialog.getByRole('button', { name: 'Section colors', exact: true }).click();
    await expect(dialog).toHaveCSS('background-color', theme === 'dark' ? 'rgb(30, 32, 34)' : 'rgb(252, 254, 255)');
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBeTruthy();
    await expect(dialog.getByLabel('Empty-state panels color', { exact: true })).toBeAttached();
    await dialog.getByRole('button', { name: 'Done', exact: true }).click();
  }
});
