import { test, expect } from '@playwright/test';

test('desktop sidebar collapses, expands and persists the choice', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');

  const aside = page.locator('.app-sidebar');
  const main = page.locator('main');
  const collapse = page.getByRole('button', { name: 'Close sidebar', exact: true });

  await expect(collapse).toBeVisible();
  await expect(aside.getByRole('link', { name: 'Courses', exact: true })).toContainText('Courses');
  await expect(aside.getByText('Question skills', { exact: true })).toBeVisible();

  const openWidth = await aside.evaluate((element) => element.getBoundingClientRect().width);
  const openMainWidth = await main.evaluate((element) => element.getBoundingClientRect().width);
  expect(openWidth).toBeGreaterThan(220);
  const transition = await page.locator('.app-shell').evaluate((element) => {
    const style = getComputedStyle(element);
    return { property: style.transitionProperty, duration: style.transitionDuration };
  });
  expect(transition.property).toContain('grid-template-columns');
  expect(transition.duration).toContain('0.2s');

  await collapse.click();
  const expand = page.getByRole('button', { name: 'Open sidebar', exact: true });
  await expect(expand).toBeVisible();
  await expect(expand).toHaveAttribute('aria-expanded', 'false');
  await expect(expand.locator('svg')).toHaveClass(/lucide-panel-left-open/);
  await expect.poll(async () => Math.round(await aside.evaluate((element) => element.getBoundingClientRect().width))).toBe(72);

  await expect(aside.getByText('Question skills', { exact: true })).toHaveCount(0);
  await expect(aside.getByText('Learn', { exact: true })).toHaveCount(0);
  const courses = aside.getByRole('link', { name: 'Courses', exact: true });
  await expect(courses).toHaveAttribute('title', 'Courses');
  await expect(courses).not.toContainText('Courses');
  expect(await page.evaluate(() => localStorage.getItem('lms-sidebar-collapsed'))).toBe('true');

  const collapsedMain = await main.evaluate((element) => {
    const box = element.getBoundingClientRect();
    return { left: box.left, width: box.width };
  });
  expect(collapsedMain.left).toBeCloseTo(72, 0);
  expect(collapsedMain.width).toBeGreaterThan(openMainWidth + 120);

  await page.reload();
  await expect(page.getByRole('button', { name: 'Open sidebar', exact: true })).toBeVisible();
  expect(Math.round(await aside.evaluate((element) => element.getBoundingClientRect().width))).toBe(72);

  await page.getByRole('button', { name: 'Open sidebar', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Close sidebar', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close sidebar', exact: true }).locator('svg')).toHaveClass(/lucide-panel-left-close/);
  await expect.poll(async () => Math.round(await aside.evaluate((element) => element.getBoundingClientRect().width))).toBeGreaterThan(220);
  await expect(aside.getByText('Question skills', { exact: true })).toBeVisible();
  await expect(aside.getByRole('link', { name: 'Courses', exact: true })).toContainText('Courses');
  expect(await page.evaluate(() => localStorage.getItem('lms-sidebar-collapsed'))).toBe('false');
});

test('collapsed icon rail works in dark theme without overflow or overlapping controls', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 420 });
  await page.addInitScript(() => localStorage.setItem('lms-theme', 'dark'));
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/dark/);

  await page.getByRole('button', { name: 'Close sidebar', exact: true }).click();
  const aside = page.locator('.app-sidebar');
  await expect.poll(async () => Math.round(await aside.evaluate((element) => element.getBoundingClientRect().width))).toBe(72);

  const issues = await page.evaluate(() => {
    const problems = [];
    if (document.documentElement.scrollWidth > innerWidth + 1) problems.push('Page overflows horizontally');
    const sidebar = document.querySelector('.app-sidebar');
    const content = document.querySelector('.sidebar-content');
    if (!sidebar || !content) return ['Missing sidebar'];
    const sidebarBox = sidebar.getBoundingClientRect();
    const controls = [...content.querySelectorAll('button, a')].filter((element) => {
      const box = element.getBoundingClientRect();
      return box.width > 0 && box.height > 0;
    });
    for (const control of controls) {
      const box = control.getBoundingClientRect();
      if (box.left < sidebarBox.left - 1 || box.right > sidebarBox.right + 1) {
        problems.push(`Control outside sidebar: ${control.getAttribute('aria-label') || control.textContent.trim()}`);
      }
    }
    for (let i = 0; i < controls.length; i += 1) {
      for (let j = i + 1; j < controls.length; j += 1) {
        if (controls[i].contains(controls[j]) || controls[j].contains(controls[i])) continue;
        const a = controls[i].getBoundingClientRect();
        const b = controls[j].getBoundingClientRect();
        if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1
          && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) {
          problems.push(`Overlapping sidebar controls: ${controls[i].getAttribute('aria-label') || controls[i].textContent.trim()} / ${controls[j].getAttribute('aria-label') || controls[j].textContent.trim()}`);
        }
      }
    }
    return problems;
  });
  expect(issues).toEqual([]);
  await expect(aside.getByRole('button', { name: 'Open sidebar', exact: true })).toBeVisible();
  await expect(aside.getByTitle('API connected', { exact: false })).toBeVisible();
  await expect(aside.getByRole('button', { name: /^Switch to light theme$/ })).toBeVisible();

  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(page.getByRole('button', { name: 'Open sidebar', exact: true })).toBeVisible();
  expect(Math.round(await aside.evaluate((element) => element.getBoundingClientRect().width))).toBe(72);
});

test('mobile hides the desktop sidebar and opens navigation from the menu button', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem('lms-sidebar-collapsed', 'true'));
  await page.goto('/');

  await expect(page.locator('.app-sidebar')).toBeHidden();
  await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
  const drawer = page.getByRole('dialog');
  await expect(drawer).toBeVisible();
  await expect(drawer.getByRole('link', { name: /Learn With Suman/ })).toBeVisible();
  await expect(drawer.getByRole('link', { name: 'Courses', exact: true })).toContainText('Courses');
  await expect(drawer.getByText('Question skills', { exact: true })).toBeVisible();
  await expect(drawer.getByRole('button', { name: /sidebar/i })).toHaveCount(0);

  await drawer.getByRole('link', { name: 'Courses', exact: true }).click();
  await expect(page).toHaveURL(/\/courses$/);
  await expect(drawer).toHaveCount(0);
});
