import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { setTestTheme } from './helpers/preferences.js';

let fixtures;
test.beforeAll(async ({ request }) => { fixtures = await (await request.get('/__test/fixtures')).json(); });
async function login(page) {
  await page.goto('/admin/login');
  await page.getByLabel('Username', { exact: true }).fill(fixtures.username);
  await page.getByLabel('Password', { exact: true }).fill(fixtures.password);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page).toHaveURL(/\/admin$/);
  await setTestTheme(page.request, 'light');
  await page.reload();
}
async function ready(page, route) {
  await page.goto(route);
  await page.waitForLoadState('networkidle');
  await expect(page.getByRole('alert')).toHaveCount(0);
}

test('owner creates and edits content, learner study persists, then delete confirmation is safe', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await login(page);
  await ready(page, '/admin/skills');
  const seededDelete = page.getByRole('button', { name: 'Delete Browser Java', exact: true });
  await expect(seededDelete).toBeDisabled();
  await expect(seededDelete).toHaveAttribute('title', /Delete unavailable.*unpublish this project/i);
  await expect(page.getByRole('button', { name: 'Unpublish Browser Java', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'New skill', exact: true }).click();
  const skillName = 'Workflow skill';
  await page.locator('#skill-name').fill('  browser   JAVA ');
  await expect(page.getByRole('alert')).toContainText('A skill with this name already exists.');
  await expect(page.getByRole('button', { name: 'Create skill', exact: true })).toBeDisabled();
  await page.locator('#skill-name').fill(skillName);
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.getByRole('button', { name: 'Create skill', exact: true }).click();
  await expect(page.getByRole('button', { name: `Edit ${skillName}`, exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: `Delete ${skillName}`, exact: true })).toBeEnabled();
  const skills = await (await page.request.get('/api/skills')).json();
  const skill = skills.data.find(s => s.name === skillName);
  await ready(page, `/admin/modules?skillId=${skill.id}`);
  await page.getByRole('button', { name: 'New module', exact: true }).first().click();
  await page.locator('#module-title').fill('Workflow module');
  await page.getByRole('button', { name: 'Create module', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Edit Workflow module', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'New module', exact: true }).first().click();
  await page.locator('#module-title').fill('  WORKFLOW   module  ');
  await expect(page.getByRole('alert')).toContainText('A module with this title already exists in this skill.');
  await expect(page.getByRole('button', { name: 'Create module', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Close new module form', exact: true }).click();
  const modules = await (await page.request.get(`/api/modules?skillId=${skill.id}`)).json();
  const module = modules.data.find(m => m.title === 'Workflow module');
  await ready(page, `/admin/questions/new?moduleId=${module.id}&skillId=${skill.id}`);
  await page.getByLabel('Title', { exact: false }).fill('Workflow question');
  await page.getByRole('textbox', { name: 'Answer content', exact: true }).fill('A persistent browser-authored answer.');
  await page.getByRole('button', { name: 'Preview', exact: true }).click();
  await expect(page.locator('.prose-answer')).toContainText('persistent browser-authored answer');
  await page.getByRole('button', { name: 'Save question', exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/questions\/[^/]+\/edit$/);
  const id = page.url().split('/').at(-2);
  await expect(page.getByRole('link', { name: 'Back to questions', exact: true })).toHaveAttribute(
    'href',
    `/admin/questions?skillId=${skill.id}&moduleId=${module.id}`,
  );
  await page.reload();
  await page.getByLabel('Title', { exact: false }).fill('Workflow question updated');
  await page.getByRole('button', { name: 'Save question', exact: true }).click();
  await expect(page.getByText('Saved to MongoDB.')).toBeVisible();
  await ready(page, `/questions/${id}`);
  await page.getByRole('button', { name: 'Mark as done', exact: true }).click();
  await page.getByRole('button', { name: 'Favorite', exact: true }).click();
  await page.getByLabel('Private note for this question').fill('Private workflow note');
  await expect(page.getByText('Saved', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Done', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Favorited', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByLabel('Private note for this question')).toHaveValue('Private workflow note');
  await ready(page, '/favorites');
  await expect(page.getByRole('link', { name: /Workflow question updated/ })).toBeVisible();
  await ready(page, '/revision');
  await page.locator('#revision-skill').selectOption(skill.id);
  await page.locator('#revision-module').selectOption(module.id);
  await page.getByRole('button', { name: 'Start all cards', exact: true }).click();
  await page.getByRole('button', { name: 'Show answer', exact: true }).click();
  await page.getByRole('button', { name: 'Got it', exact: true }).click();
  // Recording the final result advances the existing revision session automatically.
  await expect(page.getByRole('heading', { name: 'Session complete' })).toBeVisible();
  await ready(page, `/admin/questions?skillId=${skill.id}&moduleId=${module.id}`);
  const remove = page.getByRole('button', { name: 'Delete Workflow question updated', exact: true });
  await remove.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('button', { name: 'Delete', exact: true })).toBeDisabled();
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(remove).toBeVisible();
  await remove.click();
  await dialog.getByRole('textbox').fill('Workflow question updated');
  await dialog.getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(remove).toHaveCount(0);
  await ready(page, `/admin/modules?skillId=${skill.id}`);
  await expect(page.getByRole('button', { name: 'Delete Workflow module', exact: true })).toBeEnabled();
  await ready(page, '/admin');
  await page.getByRole('button', { name: 'Open admin navigation', exact: true }).click();
  await page.getByRole('dialog').getByLabel('Account menu', { exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Sign out', exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/login$/);
});

test('all module types, theme persistence, search navigation, prompts and export downloads', async ({ page, context }) => {
  await login(page);
  for (const type of Object.keys(fixtures.modules)) {
    await ready(page, `/modules/${fixtures.modules[type]}`);
    await expect(page.locator('main')).toContainText(`Browser ${type} example`);
    if (type === 'prompt') await page.getByRole('button', { name: 'Show full prompt', exact: true }).click();
    await expect(page.locator('.prose-answer').first()).toBeVisible();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Switch to dark theme', exact: true }).first().click();
  await expect.poll(async () => (await (await page.request.get('/api/account/preferences')).json()).data.preferences.appearance.theme).toBe('dark');
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await ready(page, '/search?q=Browser');
  await expect(page.locator('main')).toContainText('Browser qa example');
  await page.getByRole('link', { name: /Browser qa example/ }).first().click();
  await page.goBack();
  await expect(page).toHaveURL(/search\?q=Browser/);
  await ready(page, '/prompts');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy prompt', exact: true }).first().click();
  await expect(page.getByText('Copied', { exact: true }).first()).toBeVisible();
  await ready(page, `/questions/${fixtures.questions.qa}`);
  await page.getByLabel('Export question', { exact: true }).click();
  const download = page.waitForEvent('download');
  await page.getByRole('link', { name: /Word Editable/ }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/\.docx$/);
  expect((await readFile(await file.path())).length).toBeGreaterThan(1000);
});

test('bulk import preview and backup restore round trip use only the isolated browser database', async ({ page }) => {
  await login(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await ready(page, '/admin/import');
  await page.locator('#import-skill').selectOption(fixtures.skill);
  await page.locator('#import-module').selectOption(fixtures.modules.qa);
  await page.locator('#import-format').selectOption('markdown');
  await page.locator('#import-content').fill('## Browser imported question\n\nA **formatted** imported answer.');
  await page.getByRole('button', { name: 'Preview import', exact: true }).click();
  await page.getByRole('button', { name: /Import 1 new question into/ }).click();
  await expect(page.getByRole('heading', { name: 'Import report' })).toBeVisible();
  await ready(page, '/admin/backup');
  const event = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download JSON backup', exact: true }).click();
  const download = await event;
  const backupPath = await download.path();
  const snapshot = JSON.parse(await readFile(backupPath, 'utf8'));
  expect(snapshot.data.questions.some(q => q.title === 'Browser imported question')).toBeTruthy();
  await page.locator('#backup-file').setInputFiles(backupPath);
  await expect(page.getByText('File is valid', { exact: true })).toBeVisible();
  const restore = page.getByRole('button', { name: 'Replace library from backup', exact: true });
  await expect(restore).toBeDisabled();
  await page.locator('#backup-confirm').fill('REPLACE');
  await restore.click();
  await expect(page.getByText('Restore complete', { exact: true })).toBeVisible();
});

test('slow and failed API reads expose retry, empty results remain usable and study reads deduplicate', async ({ page }) => {
  await login(page);
  await page.route('**/api/content/owner', async route => {
    await new Promise(resolve => setTimeout(resolve, 300));
    await route.fulfill({ status: 503, json: { error: { code: 'TEST_OFFLINE', message: 'Temporary test failure' } } });
  });
  await page.goto('/courses');
  await expect(page.getByRole('alert')).toContainText('Temporary test failure');
  await page.unroute('**/api/content/owner');
  await page.getByRole('button', { name: 'Retry', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'All courses', exact: true })).toBeVisible();
  let reads = 0;
  page.on('request', request => { if (request.url().endsWith(`/api/study/${fixtures.questions.qa}`)) reads += 1; });
  await ready(page, `/questions/${fixtures.questions.qa}`);
  expect(reads).toBe(1);
  await ready(page, '/search?q=no-match-unique-browser-fixture');
  await expect(page.locator('main')).toContainText(/No .*found|No .*match/i);
});
