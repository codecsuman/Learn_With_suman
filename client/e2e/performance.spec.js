import { test, expect } from '@playwright/test';
import { defaultPreferences } from '../../shared/preferences.js';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

test('large course overview defers note requests and keeps all topics reachable', async ({ page }) => {
  const fixtures = await (await page.request.get('/__test/fixtures')).json();
  expect((await page.request.post('/api/auth/login', { data: { username: fixtures.colorLearner, password: fixtures.password } })).ok()).toBeTruthy();
  const current = (await (await page.request.get('/api/account/preferences')).json()).data;
  expect((await page.request.patch('/api/account/preferences', { data: { preferences: defaultPreferences(), revision: current.revision } })).ok()).toBeTruthy();
  const boardReads = [];
  page.on('request', request => {
    if (request.method() === 'GET' && request.url().includes('/api/study/boards/')) boardReads.push(request.url());
  });
  await page.goto(`/courses/${encodeURIComponent(fixtures.course)}`);
  await expect(page.locator('h1')).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(boardReads).toHaveLength(0);
  expect(await page.locator('*').count()).toBeLessThan(8000);
  const card = page.locator('li.surface-card').filter({
    has: page.getByRole('button', { name: /^Show (?:all|fewer) topics in / }),
  }).first();
  const expand = card.getByRole('button', { name: /^Show all topics in / });
  const previewCount = await card.locator('a[href*="/articles/"]').count();
  expect(previewCount).toBe(3);
  await expand.click();
  await expect(card.getByRole('button', { name: /^Show fewer topics in / })).toHaveAttribute('aria-expanded', 'true');
  expect(await card.locator('a[href*="/articles/"]').count()).toBeGreaterThan(previewCount);
  const notes = page.locator('details.deferred-notes').first();
  await notes.locator('summary').click();
  await expect(notes.getByRole('region')).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(boardReads).toHaveLength(1);
  await notes.locator('summary').click();
  await notes.locator('summary').click();
  await page.waitForLoadState('networkidle');
  expect(boardReads).toHaveLength(1);
});

test('home and course loading stay stable on phone and desktop', async ({ page }, testInfo) => {
  const fixtures = await (await page.request.get('/__test/fixtures')).json();
  expect((await page.request.post('/api/auth/login', { data: { username: fixtures.colorLearner, password: fixtures.password } })).ok()).toBeTruthy();
  await page.addInitScript(() => {
    window.pageLayoutShift = 0;
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.pageLayoutShift += entry.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
  const course = `/courses/${encodeURIComponent(fixtures.course)}`;
  const measurements = [];
  for (const width of [390, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', course, `${course}/articles/${encodeURIComponent(fixtures.article)}`]) {
      await page.goto(route);
      await expect(page.locator('h1').first()).toBeVisible();
      await page.waitForLoadState('networkidle');
      const cls = await page.evaluate(() => window.pageLayoutShift);
      measurements.push({ route, width, cls });
      expect(cls, `${width}px ${route}`).toBeLessThan(0.1);
    }
  }
  const report = testInfo.outputPath('layout-stability.json');
  await mkdir(dirname(report), { recursive: true });
  await writeFile(report, JSON.stringify(measurements, null, 2));
  await testInfo.attach('layout-stability', { path: report, contentType: 'application/json' });
});
