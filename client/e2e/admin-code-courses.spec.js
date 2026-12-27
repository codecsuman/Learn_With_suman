import { test, expect } from '@playwright/test';
import { setTestTheme } from './helpers/preferences.js';

let fixtures;
test.beforeAll(async ({ request }) => {
  fixtures = await (await request.get('/__test/fixtures')).json();
});

async function login(page) {
  await page.goto('/admin/login');
  await page.getByLabel('Username', { exact: true }).fill(fixtures.username);
  await page.getByLabel('Password', { exact: true }).fill(fixtures.password);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page).toHaveURL(/\/admin$/);
  await setTestTheme(page.request, 'light');
  await page.reload();
}

test('admin sees file-based code courses as read-only and can study them like a learner', async ({ page }) => {
  await login(page);
  const panel = page.getByRole('region', { name: 'Code courses', exact: true });
  await expect(panel).toBeVisible();
  await expect(panel.getByText('Read-only in Admin', { exact: true })).toBeVisible();
  await expect(panel.getByRole('heading', { name: 'Java + DSA + Placement Preparation' })).toBeVisible();
  await expect(panel.getByRole('button', { name: /edit|delete/i })).toHaveCount(0);

  const courseLink = panel.getByRole('link', { name: /Java \+ DSA \+ Placement Preparation/ });
  await courseLink.click();
  await expect(page).toHaveURL(/\/courses\/file(:|%3A)java$/);
  await expect(page.getByRole('heading', { name: 'Java + DSA + Placement Preparation', exact: true })).toBeVisible();

  await page.getByRole('link', { name: /^(Start|Continue) learning$/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const done = page.getByRole('button', { name: 'Mark as done', exact: true });
  if (await done.count()) {
    await done.click();
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toHaveAttribute('aria-pressed', 'true');
  }
});
