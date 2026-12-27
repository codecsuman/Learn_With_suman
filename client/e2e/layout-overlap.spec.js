import { test, expect } from '@playwright/test';
import { setTestTheme } from './helpers/preferences.js';

test.use({ actionTimeout: 15000 });
let fixtures;
test.beforeAll(async ({ request }) => {
  fixtures = await (await request.get('/__test/fixtures')).json();
});

const screens = [
  { name: 'small phone', width: 320, height: 568, touch: true },
  { name: 'short landscape', width: 568, height: 320, touch: true },
  { name: 'tablet', width: 820, height: 1180, touch: true },
  { name: 'laptop', width: 1280, height: 720 },
  { name: 'large monitor', width: 3840, height: 2160 },
  { name: 'ultrawide', width: 5120, height: 1440 },
];

async function assertLayout(page) {
  const issues = await page.evaluate(() => {
    const problems = [];
    const visible = (element) => {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility !== 'hidden';
    };
    if (document.documentElement.scrollWidth > innerWidth + 1) problems.push('Page overflows horizontally');
    const sidebar = document.querySelector('.app-sidebar');
    const main = document.querySelector('main');
    if (sidebar && main && visible(sidebar) && sidebar.getBoundingClientRect().right > main.getBoundingClientRect().left + 1) {
      problems.push('Global sidebar overlaps main content');
    }
    const clusters = document.querySelectorAll([
      '.app-mobile-header', '.app-mobile-nav', '.sidebar-content', '.admin-row',
      '.topic-sticky-note > div:first-child', '.sticky-note-card > div:first-child',
    ].join(','));
    for (const cluster of clusters) {
      const controls = [...cluster.querySelectorAll('button, a, input, select, textarea, summary')].filter(visible);
      for (let i = 0; i < controls.length; i += 1) {
        for (let j = i + 1; j < controls.length; j += 1) {
          const first = controls[i];
          const second = controls[j];
          if (first.contains(second) || second.contains(first)) continue;
          const a = first.getBoundingClientRect();
          const b = second.getBoundingClientRect();
          if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1
            && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) {
            problems.push(`Overlapping controls: ${first.getAttribute('aria-label') || first.textContent.trim()} / ${second.getAttribute('aria-label') || second.textContent.trim()}`);
          }
        }
      }
    }
    return problems;
  });
  expect(issues).toEqual([]);
}

async function assertReachable(control) {
  await control.scrollIntoViewIfNeeded();
  await expect.poll(() => control.evaluate((element) => {
    const box = element.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const top = document.elementFromPoint(x, y);
    return x >= 0 && x < innerWidth && y >= 0 && y < innerHeight && (element === top || element.contains(top));
  })).toBe(true);
}

for (const screen of screens) for (const theme of ['light', 'dark']) {
  test(`${screen.name} ${theme}: controls, menus and navigation never overlap`, async ({ browser }, testInfo) => {
    const context = await browser.newContext({
      viewport: { width: screen.width, height: screen.height }, hasTouch: Boolean(screen.touch),
      baseURL: 'http://127.0.0.1:4175',
    });
    try {
      const login = await context.request.post('/api/auth/login', { data: { username: fixtures.username, password: fixtures.password } });
      expect(login.ok()).toBeTruthy();
      await setTestTheme(context.request, theme);
      await context.addInitScript(({ mode, id }) => {
        localStorage.setItem('lms-theme', mode);
        localStorage.setItem(`lws:topic-notes:${id}`, JSON.stringify({ version: 1, notes: Array.from({ length: 25 }, (_, index) => ({
          id: `layout-note-${index}`, title: `Reminder ${index}: ${'Long title '.repeat(6)}`,
          text: 'An explanation with a long example. '.repeat(30), color: ['default', 'gold', 'green', 'blue', 'rose'][index % 5],
          pinned: index === 0, updatedAt: null,
        })) }));
      }, { mode: theme, id: fixtures.questions.qa });
      const page = await context.newPage();
      for (const route of [
        `/modules/${fixtures.modules.qa}`, `/questions/${fixtures.questions.qa}`,
        '/admin/skills', `/admin/modules?skillId=${fixtures.skill}`,
        `/admin/questions?skillId=${fixtures.skill}&moduleId=${fixtures.modules.qa}`,
      ]) {
        await page.goto(route);
        await expect(page.locator('h1').first()).toBeVisible();
        await page.waitForLoadState('networkidle');
        await assertLayout(page);
        if (route.startsWith('/questions/')) {
          const notes = page.getByRole('region', { name: /^Short sticky note/ });
          await expect(notes.getByRole('button', { name: 'Add note', exact: true })).toBeDisabled();
          await notes.getByRole('searchbox').fill('Reminder 24:');
          await expect(notes.locator('.sticky-note-card')).toHaveCount(1);
          await assertReachable(notes.getByLabel('Your reminder'));
          await assertReachable(notes.getByRole('button', { name: 'Download', exact: true }));
          await assertLayout(page);
          const summary = page.getByLabel('Export question', { exact: true });
          await summary.click();
          const menu = page.locator('.export-options');
          await expect(menu).toBeVisible();
          await assertReachable(menu.getByRole('link').first());
          await assertReachable(menu.getByRole('link').last());
          await summary.click();
          await notes.screenshot({ path: testInfo.outputPath('notes-layout.png'), style: '.app-mobile-header, .app-mobile-nav { visibility: hidden; }' });
        }
      }
      if (screen.width < 1024) {
        await page.getByRole('button', { name: 'Open admin navigation', exact: true }).click();
        const drawer = page.getByRole('dialog');
        await expect(drawer).toBeVisible();
        await assertReachable(drawer.getByRole('button', { name: /^Switch to .* theme$/ }));
        await page.keyboard.press('Escape');
        await expect(drawer).toHaveCount(0);
      }
    } finally {
      await context.close();
    }
  });
}
