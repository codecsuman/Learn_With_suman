import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { setTestTheme } from './helpers/preferences.js';

const widths = process.env.E2E_WIDTHS
  ? process.env.E2E_WIDTHS.split(',').map(Number)
  : [320, 360, 375, 390, 414, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920, 2560, 3840];
const evidence = new URL('../test-results/responsive/', import.meta.url);
let fixtures;
test.beforeAll(async ({ request }) => { fixtures = await (await request.get('/__test/fixtures')).json(); await mkdir(evidence, { recursive: true }); });

async function signIn(page, request) {
  const response = await request.post('/api/auth/login', { data: { username: fixtures.username, password: fixtures.password } });
  expect(response.ok()).toBeTruthy();
  await page.context().addCookies((await request.storageState()).cookies);
}

function routes() {
  const course = encodeURIComponent(fixtures.course);
  return ['/', '/courses', `/courses/${course}`, `/courses/${course}/articles/${encodeURIComponent(fixtures.article)}`, `/skills/${fixtures.skill}`, `/modules/${fixtures.modules.qa}`, `/questions/${fixtures.questions.qa}`, '/search?q=java', '/prompts', '/favorites', '/revision', '/profile', '/settings/appearance', '/settings/backgrounds', '/missing', '/admin', '/admin/content', '/admin/api', '/admin/skills', '/admin/modules', '/admin/questions', '/admin/learners', '/admin/profile', '/admin/settings/appearance', '/admin/settings/backgrounds', '/admin/import', '/admin/backup', '/admin/questions/new', `/admin/questions/${fixtures.questions.qa}/edit`, '/admin/missing'];
}

async function visit(page, route) {
  await page.goto(route);
  await expect(page.locator('h1').first()).toBeVisible();
  await page.waitForLoadState('networkidle');
  await expect(page.getByRole('alert')).toHaveCount(0);
}

for (const theme of ['light', 'dark']) for (const width of widths) {
  test(`all routes ${theme} ${width}px`, async ({ page, request }) => {
    await signIn(page, request);
    await setTestTheme(request, theme);
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    await page.addInitScript(t => localStorage.setItem('lms-theme', t), theme);
    const errors = [];
    let currentRoute = '';
    page.on('pageerror', e => errors.push({ route: currentRoute, text: String(e) }));
    page.on('console', message => { if (message.type() === 'error') errors.push({ route: currentRoute, text: message.text() }); });
    page.on('requestfailed', r => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') errors.push({ route: currentRoute, text: `${r.url()} ${r.failure()?.errorText}` }); });
    const measurements = [];
    for (const [index, route] of routes().entries()) {
      currentRoute = route;
      let requests = 0;
      const count = r => { if (r.url().includes('/api/')) requests += 1; };
      page.on('request', count);
      await visit(page, route);
      page.off('request', count);
      const size = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }));
      expect(size.document, route).toBeLessThanOrEqual(size.viewport + 1);
      measurements.push({ route, requests, ...size });
      if ([320,390,768,1024,1366,1440,1920].includes(width) && [0,2,3,7,12,13,20].includes(index)) await page.screenshot({ path: fileURLToPath(new URL(`${theme}-${width}-${index}.png`, evidence)), fullPage: false });
    }
    await page.context().clearCookies();
    currentRoute = '/admin/login';
    await visit(page, '/admin/login');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    // The signed-out auth probe legitimately answers 401 on the login page; any other error is a failure.
    expect(errors.filter(e => !(e.route === '/admin/login' && /401/.test(e.text)))).toEqual([]);
    await writeFile(new URL(`${theme}-${width}.json`, evidence), JSON.stringify(measurements, null, 2));
  });
}

test('drawers contain focus, close on Escape, restore focus and unlock scrolling after resize', async ({ page, request }) => {
  await signIn(page, request);
  for (const route of ['/', '/admin']) {
    await page.setViewportSize({ width: 390, height: 700 });
    await visit(page, route);
    const trigger = page.getByRole('button', { name: route === '/' ? 'Open navigation' : 'Open admin navigation', exact: true });
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press('Tab');
      expect(await dialog.evaluate(d => d.contains(document.activeElement))).toBeTruthy();
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await trigger.click();
    await page.setViewportSize({ width: 1280, height: 720 });
    await expect(dialog).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('');
  }
});

test('Markdown dialog fits short landscape viewports and returns focus without losing editor text', async ({ page, request }) => {
  await signIn(page, request);
  await page.setViewportSize({ width: 568, height: 320 });
  await visit(page, '/admin/questions/new');
  const trigger = page.getByRole('button', { name: 'Paste Markdown', exact: true });
  await trigger.click();
  const dialog = page.getByRole('dialog');
  const box = await dialog.boundingBox();
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(320);
  await dialog.getByRole('textbox', { name: 'Markdown content' }).fill('## Preserved heading\n\n```java\nclass A {}\n```');
  await dialog.getByRole('button', { name: 'Convert and insert' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole('textbox', { name: 'Answer content' })).toContainText('Preserved heading');
  await trigger.click();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('wide tables and code scroll locally; long headings reflow and copy preserves source', async ({ page, request, context }) => {
  await signIn(page, request);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.addInitScript(() => {
    const write = navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText = text => { window.copiedCodeForTest = text; return write(text); };
  });
  await page.setViewportSize({ width: 320, height: 700 });
  await visit(page, `/questions/${fixtures.questions.qa}`);
  const table = page.getByRole('region', { name: /Learning table/ }).first();
  await expect(table).toHaveAttribute('tabindex', '0');
  const stars = page.locator('td.rating-stars').first();
  await expect(stars).toBeVisible();
  expect(await stars.evaluate((node) => getComputedStyle(node).whiteSpace)).toBe('nowrap');
  expect(await stars.evaluate((node) => getComputedStyle(node).overflowWrap)).toBe('normal');
  const code = page.locator('.code-shell pre').first();
  expect(await code.evaluate(e => e.scrollWidth > e.clientWidth)).toBeTruthy();
  await page.locator('.code-copy').first().click();
  expect(await page.evaluate(() => window.copiedCodeForTest)).toBe(fixtures.code);
  // Windows converts LF to CRLF when reading the OS clipboard; the write payload above stays exact.
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(process.platform === 'win32' ? fixtures.code.replace(/\n/g, '\r\n') : fixtures.code);
  await page.locator('h1').evaluate(e => { e.textContent = 'LongTitle'.repeat(24); });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
});

test('accessibility scans cover learner, admin, editor, login and open modal', async ({ page, request }) => {
  await signIn(page, request);
  for (const theme of ['light', 'dark']) {
    await setTestTheme(request, theme);
    await page.addInitScript(t => localStorage.setItem('lms-theme', t), theme);
    for (const route of ['/', '/search', `/questions/${fixtures.questions.qa}`, '/admin', '/admin/content', '/admin/questions/new']) {
      await visit(page, route);
      const result = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
      expect(result.violations, `${theme} ${route}`).toEqual([]);
    }
  }
  await page.getByRole('button', { name: 'Paste Markdown', exact: true }).click();
  expect((await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
  await page.keyboard.press('Escape');
  await page.context().clearCookies();
  await visit(page, '/admin/login');
  expect((await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
});
