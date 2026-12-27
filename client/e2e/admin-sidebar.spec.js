import { test, expect } from '@playwright/test';
test('admin sidebar collapses, persists and leaves mobile navigation available', async ({ page }) => {
  const f = await (await page.request.get('/__test/fixtures')).json();
  await page.request.post('/api/auth/login', { data: { username: f.username, password: f.password } });
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto('/admin');
  await page.locator('.app-sidebar').getByRole('button', { name: 'Close sidebar', exact: true }).click();
  await expect(page.locator('.admin-shell')).toHaveAttribute('data-sidebar', 'collapsed');
  await expect(page.locator('.app-sidebar').getByRole('button', { name: 'Account menu', exact: true })).toBeVisible();
  await expect(page.locator('.app-sidebar').getByRole('button', { name: 'Page background', exact: true })).toBeVisible();
  await expect(page.locator('.app-sidebar').getByRole('link', { name: 'Dashboard', exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator('.admin-shell')).toHaveAttribute('data-sidebar', 'collapsed');
  await page.locator('.app-sidebar').getByRole('button', { name: 'Open sidebar', exact: true }).click();
  await expect(page.locator('.admin-shell')).toHaveAttribute('data-sidebar', 'expanded');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open admin navigation', exact: true }).click();
  await expect(page.getByRole('dialog').getByRole('link', { name: 'Dashboard', exact: true })).toBeVisible();
});
