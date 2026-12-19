import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && existsSync(p));
export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 120000,
  expect: { timeout: 15000 },
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  use: { baseURL: 'http://127.0.0.1:4175', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: (process.env.E2E_ENGINES ?? 'chromium').split(',').map(browserName => ({ name: browserName, use: { browserName, ...(browserName === 'chromium' && executablePath ? { launchOptions: { executablePath } } : {}) } })),
  webServer: { command: 'node ../server/scripts/browser-test-server.js', url: 'http://127.0.0.1:4175/__test/fixtures', timeout: 60000, reuseExistingServer: false },
});
