import { chromium } from '@playwright/test';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const baseURL = process.env.AUDIT_BASE_URL ?? 'http://127.0.0.1:4175';
const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(path => path && existsSync(path));
const browser = await chromium.launch({ ...(executablePath ? { executablePath } : {}) });
try {
  const context = await browser.newContext();
  const response = await context.request.get(`${baseURL}/__test/fixtures`);
  if (!response.ok()) throw new Error('Start the disposable browser-test server before this audit.');
  const fixtures = await response.json();
  const login = await context.request.post(`${baseURL}/api/auth/login`, { data: { username: fixtures.username, password: fixtures.password } });
  if (!login.ok()) throw new Error(`Audit fixture sign-in failed (${login.status()}).`);
  const rows = [];
  for (const width of [390, 1366]) for (const route of ['/', '/courses', `/courses/${encodeURIComponent(fixtures.course)}`, `/courses/${encodeURIComponent(fixtures.course)}/articles/${encodeURIComponent(fixtures.article)}`]) {
    const page = await context.newPage();
    await page.setViewportSize({ width, height: 900 });
    let requests = 0;
    page.on('request', request => { if (request.url().includes('/api/')) requests += 1; });
    await page.addInitScript(() => {
      window.auditVitals = { lcp: null, cls: 0, longTasks: 0, shifts: [] };
      for (const [type, apply] of [
        ['largest-contentful-paint', entry => { window.auditVitals.lcp = entry.startTime; }],
        ['layout-shift', entry => { if (!entry.hadRecentInput) {
          window.auditVitals.cls += entry.value;
          window.auditVitals.shifts.push({ value: entry.value, sources: (entry.sources ?? []).map(source => ({ tag: source.node?.tagName, className: typeof source.node?.className === 'string' ? source.node.className : '', before: source.previousRect.toJSON(), after: source.currentRect.toJSON() })) });
        } }],
        ['longtask', () => { window.auditVitals.longTasks += 1; }],
      ]) {
        try { new PerformanceObserver(list => list.getEntries().forEach(apply)).observe({ type, buffered: true }); } catch { /* Unsupported browser metric. */ }
      }
    });
    const start = Date.now();
    await page.goto(`${baseURL}${route}`);
    await page.locator('h1').first().waitFor({ state: 'visible' });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(100);
    const metrics = await page.evaluate(() => ({ ...window.auditVitals, shifts: window.auditVitals.shifts.sort((a, b) => b.value - a.value).slice(0, 3), domNodes: document.querySelectorAll('*').length, overflow: document.documentElement.scrollWidth > innerWidth + 1 }));
    rows.push({ route, width, requests, settledMs: Date.now() - start, ...metrics });
    await page.close();
  }
  const assets = new URL('../dist/assets/', import.meta.url);
  const bundles = [];
  for (const file of await readdir(assets)) if (/^index-.*\.(js|css)$/.test(file)) {
    const bytes = await readFile(new URL(file, assets));
    bundles.push({ file, bytes: bytes.length, gzipBytes: gzipSync(bytes).length });
  }
  const result = { recordedAt: new Date().toISOString(), environment: 'Local Chromium, unthrottled; timings vary with host load.', bundles, routes: rows };
  const output = new URL(`../test-results/performance-${process.env.AUDIT_LABEL ?? 'latest'}.json`, import.meta.url);
  await mkdir(new URL('../test-results/', import.meta.url), { recursive: true });
  await writeFile(output, JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
} finally {
  await browser.close();
}
