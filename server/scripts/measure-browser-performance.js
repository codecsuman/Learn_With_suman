// Compare the pre-change tracked frontend and the current build against the same local test API.
import { mkdtemp, mkdir, writeFile, symlink, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync, spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import express from 'express';
import puppeteer from 'puppeteer-core';
import { findBrowser } from '../src/services/export/pdfRenderer.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const clientRequire = createRequire(new URL('../../client/package.json', import.meta.url));
const { default: lighthouse } = await import(pathToFileURL(clientRequire.resolve('lighthouse')));
const { build } = await import(pathToFileURL(path.join(root, 'client/node_modules/vite/dist/node/index.js')));
const out = path.join(root, 'artifacts', 'performance');
await mkdir(out, { recursive: true });
const temp = await mkdtemp(path.join(tmpdir(), 'lws-before-build-'));
const beforeRoot = path.join(temp, 'client');
const files = execFileSync('git', ['ls-tree', '-r', '--name-only', 'HEAD', 'client'], { cwd: root, encoding: 'utf8' }).trim().split('\n');
for (const file of files) {
  const target = path.join(temp, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, execFileSync('git', ['show', `HEAD:${file}`], { cwd: root, maxBuffer: 20 * 1024 * 1024 }));
}
await symlink(path.join(root, 'client/node_modules'), path.join(beforeRoot, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir');
process.env.VITE_API_URL = '/api';
const cwd = process.cwd();
process.chdir(beforeRoot);
try {
  await build({ root: beforeRoot, configFile: path.join(root, 'client/vite.config.js'), logLevel: 'warn', build: { outDir: path.join(beforeRoot, 'dist') } });
} finally { process.chdir(cwd); }
const api = spawn(process.execPath, [path.join(root, 'server/scripts/browser-test-server.js')], { cwd: root, stdio: 'ignore', windowsHide: true });
const proxy = express();
proxy.use('/api', async (req, res) => {
  try {
    const upstream = await fetch(`http://127.0.0.1:4175/api${req.url}`);
    res.status(upstream.status).type('application/json').send(await upstream.text());
  } catch { res.status(503).json({ error: { message: 'Test API unavailable' } }); }
});
proxy.use(express.static(path.join(beforeRoot, 'dist')));
proxy.get('*', (_req, res) => res.sendFile(path.join(beforeRoot, 'dist/index.html')));
const server = proxy.listen(4176, '127.0.0.1');
let browser;
try {
  for (let i = 0; i < 100; i++) {
    try { if ((await fetch('http://127.0.0.1:4175/__test/fixtures')).ok) break; } catch { /* Wait for isolated fixture startup. */ }
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  browser = await puppeteer.launch({ executablePath: findBrowser(), headless: true });
  const port = Number(new URL(browser.wsEndpoint()).port);
  const runs = [];
  for (const [name, url] of [['before', 'http://127.0.0.1:4176/'], ['after', 'http://127.0.0.1:4175/']]) {
    for (let run = 1; run <= 3; run++) {
      const result = await lighthouse(url, { port, output: ['json', 'html'], logLevel: 'error', onlyCategories: ['performance', 'accessibility'], formFactor: 'mobile', screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 1, disabled: false } });
      const lhr = result.lhr;
      await writeFile(path.join(out, `${name}-${run}.json`), result.report[0]);
      await writeFile(path.join(out, `${name}-${run}.html`), result.report[1]);
      const metric = id => lhr.audits[id]?.numericValue ?? null;
      const row = { name, run, performance: lhr.categories.performance.score * 100, accessibility: lhr.categories.accessibility.score * 100, lcpMs: metric('largest-contentful-paint'), cls: metric('cumulative-layout-shift'), fcpMs: metric('first-contentful-paint'), tbtMs: metric('total-blocking-time'), speedIndexMs: metric('speed-index'), transferBytes: metric('total-byte-weight') };
      runs.push(row);
      process.stdout.write(`${JSON.stringify(row)}\n`);
    }
  }
  const summary = { conditions: { browser: await browser.version(), lighthouse: JSON.parse(await readFile(clientRequire.resolve('lighthouse/package.json'), 'utf8')).version, viewport: '390x844', throttling: 'Lighthouse default simulated mobile', signedIn: false, frontendBefore: 'tracked HEAD client files', api: 'same current API and isolated local fixtures for both frontends', physicalDevice: false, note: 'Three lab runs per version; these are frontend comparisons, not full historical backend or real-user INP measurements.' }, runs };
  await writeFile(path.join(out, 'summary.json'), JSON.stringify(summary, null, 2));
} finally {
  if (browser) await browser.close();
  server.close();
  api.kill();
}
