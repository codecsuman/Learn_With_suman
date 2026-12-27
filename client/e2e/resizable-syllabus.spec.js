import { test, expect } from '@playwright/test';

let fixtures;
test.beforeAll(async ({ request }) => {
  fixtures = await (await request.get('/__test/fixtures')).json();
});

async function expectNoHorizontalOverflow(page) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth,
  }));
  expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport);
}

async function openSplit(page, route) {
  await page.goto(route);
  const handle = page.getByRole('separator', { name: 'Resize syllabus panel' });
  await expect(handle).toBeVisible();
  return handle;
}

test('course overview and article reader share the visible, persistent resizable syllabus', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 900 });
  const courseRoute = `/courses/${encodeURIComponent(fixtures.course)}`;
  const handle = await openSplit(page, courseRoute);
  await expect(handle).toHaveAttribute('aria-valuenow', '272');

  const box = await handle.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + 180);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 70, box.y + 180);
  await page.mouse.up();
  await expect(handle).toHaveAttribute('aria-valuenow', '342');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('lws-split-width'))).toBe('342');
  await page.reload();
  const reloaded = page.getByRole('separator', { name: 'Resize syllabus panel' });
  await expect(reloaded).toHaveAttribute('aria-valuenow', '342');

  await reloaded.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(reloaded).toHaveAttribute('aria-valuenow', '318');
  await reloaded.dblclick();
  await expect(reloaded).toHaveAttribute('aria-valuenow', '272');

  await page.goto(`${courseRoute}/articles/${encodeURIComponent(fixtures.article)}`);
  await expect(page).toHaveURL(/\/articles\//);
  const articleHandle = page.getByRole('separator', { name: 'Resize syllabus panel' });
  await expect(articleHandle).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 700));
  await expect.poll(() => articleHandle.evaluate((node) => Math.round(node.getBoundingClientRect().top))).toBe(16);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expectNoHorizontalOverflow(page);

  for (const width of [390, 768, 1024, 1366, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expectNoHorizontalOverflow(page);
    const mobileHandle = page.getByRole('separator', { name: 'Resize syllabus panel' });
    const available = await page.locator('.split-panel-shell').evaluate((node) => node.clientWidth);
    if (available <= 768) {
      await expect(mobileHandle).toBeHidden();
      const syllabus = await page.locator('.split-panel-left').boundingBox();
      const reader = await page.locator('.split-panel-right').boundingBox();
      expect(reader.y, `${width}px stacks syllabus above reader`).toBeGreaterThanOrEqual(syllabus.y + syllabus.height - 1);
    } else {
      await expect(mobileHandle).toBeVisible();
    }
    if (width === 1920) {
      const body = await page.locator('.topic-body').boundingBox();
      const tools = await page.locator('.topic-tools').boundingBox();
      expect(tools.x).toBeGreaterThanOrEqual(body.x + body.width - 1);
    }
    if (width !== 1920) {
      const body = await page.locator('.topic-body').boundingBox();
      const tools = await page.locator('.topic-tools').boundingBox();
      expect(tools.y).toBeGreaterThanOrEqual(body.y + body.height - 1);
    }
    if (width === 1024) {
      const sidebarToggle = page.getByRole('button', { name: 'Close sidebar' });
      await expect(sidebarToggle).toBeVisible();
      await sidebarToggle.click();
      await expectNoHorizontalOverflow(page);
      await page.getByRole('button', { name: 'Open sidebar' }).click();
      await expectNoHorizontalOverflow(page);
    }
  }

  await page.setViewportSize({ width: 1920, height: 900 });
  const desktopHandle = page.getByRole('separator', { name: 'Resize syllabus panel' });
  for (const [value, file] of [['260', 'syllabus-min.png'], ['272', 'syllabus-default.png'], ['480', 'syllabus-max.png']]) {
    await desktopHandle.focus();
    if (value === '260') await page.keyboard.press('Home');
    if (value === '272') await desktopHandle.dblclick();
    if (value === '480') await page.keyboard.press('End');
    await expect(desktopHandle).toHaveAttribute('aria-valuenow', value);
    await page.screenshot({ path: `test-results/${file}`, fullPage: true });
  }
});

test('module question index uses the shared split handle and keeps the page in bounds', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  const handle = await openSplit(page, `/modules/${fixtures.modules.qa}`);
  await expect(handle).toHaveAttribute('aria-valuenow', '272');
  await handle.focus();
  await page.keyboard.press('Home');
  await expect(handle).toHaveAttribute('aria-valuenow', '260');
  await expectNoHorizontalOverflow(page);
  await page.reload();
  await expect(page.getByRole('separator', { name: 'Resize syllabus panel' })).toHaveAttribute('aria-valuenow', '260');
});

test('syllabus search reveals a matching module subtree and preserves nested topic branches', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(`/courses/${encodeURIComponent(fixtures.course)}`);
  const search = page.getByPlaceholder('Find a topic, group or LC number…');
  await expect(search).toBeVisible();

  await search.fill('Java Fundamentals');
  const moduleTitle = page
    .locator('.syllabus-module-title', { hasText: /^Java Fundamentals$/ })
    .first();
  await expect(moduleTitle).toBeVisible();
  const moduleRow = moduleTitle.locator('xpath=ancestor::li[@data-module][1]');
  await expect(moduleRow.getByRole('link', { name: /Introduction to Java/ })).toBeVisible();
  await expect(moduleRow.locator('.syllabus-module-meta > span').first()).not.toHaveText('0');

  await search.fill('Introduction to Java');
  await expect(moduleTitle).toBeVisible();
  await expect(moduleRow.getByRole('link', { name: /Introduction to Java/ })).toBeVisible();
});

test('a saved wide syllabus leaves readable content space on tablets', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('lws-split-width', '480'));
  for (const width of [640, 768, 820, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/courses/${encodeURIComponent(fixtures.course)}/articles/${encodeURIComponent(fixtures.article)}`);
    await expect(page.locator('.split-panel-right')).toBeVisible();
    await expectNoHorizontalOverflow(page);
    const readingPane = await page.locator('.split-panel-right').boundingBox();
    expect(readingPane.width, `${width}px reading pane`).toBeGreaterThanOrEqual(width === 820 ? 360 : 240);
  }
});

test('article tables keep native layout and syllabus rows keep titles readable', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto(`/courses/${encodeURIComponent(fixtures.tableCourse)}/articles/${encodeURIComponent(fixtures.tableArticle)}`);
  await expect(page.locator('.split-panel-right .prose-answer')).toBeVisible();

  const table = page.locator('.split-panel-right .prose-answer table').first();
  await expect(table).toBeVisible();
  const tableState = await table.evaluate((node) => ({
    display: getComputedStyle(node).display,
    tableLayout: getComputedStyle(node).tableLayout,
    wrapperClass: node.parentElement?.className ?? '',
    wrapperOverflowX: node.parentElement ? getComputedStyle(node.parentElement).overflowX : '',
  }));
  expect(tableState.display).toBe('table');
  expect(tableState.tableLayout).toBe('auto');
  expect(tableState.wrapperClass).toContain('table-scroll');
  expect(tableState.wrapperOverflowX).toBe('auto');

  const columns = await table.evaluate((node) => {
    const head = [...node.querySelectorAll('thead th')];
    const body = [...node.querySelectorAll('tbody tr:first-child td')];
    if (!head.length || head.length !== body.length) return null;
    return head.map((cell, index) => {
      const headRect = cell.getBoundingClientRect();
      const bodyRect = body[index].getBoundingClientRect();
      return {
        leftDelta: Math.abs(headRect.left - bodyRect.left),
        widthDelta: Math.abs(headRect.width - bodyRect.width),
      };
    });
  });
  expect(columns).not.toBeNull();
  for (const column of columns) {
    expect(column.leftDelta).toBeLessThanOrEqual(1);
    expect(column.widthDelta).toBeLessThanOrEqual(1);
  }

  const moduleRow = page.locator('.split-panel-left li[data-module]').first();
  await expect(moduleRow).toBeVisible();
  const moduleLayout = await moduleRow.evaluate((node) => {
    const title = node.querySelector('.syllabus-module-title');
    const meta = node.querySelector('.syllabus-module-meta');
    if (!title || !meta) return null;
    const titleRect = title.getBoundingClientRect();
    const metaRect = meta.getBoundingClientRect();
    return {
      titleHeight: titleRect.height,
      titleWidth: titleRect.width,
      gap: metaRect.top - titleRect.bottom,
      overflow: title.scrollWidth - title.clientWidth,
    };
  });
  expect(moduleLayout).not.toBeNull();
  expect(moduleLayout.titleWidth).toBeGreaterThan(80);
  expect(moduleLayout.gap).toBeGreaterThanOrEqual(0);
  expect(moduleLayout.overflow).toBeLessThanOrEqual(1);
});

test('dragging ignores other pointers and restores text selection after cancellation or navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  const handle = await openSplit(page, `/modules/${fixtures.modules.qa}`);
  await page.evaluate(() => { document.body.style.userSelect = 'text'; });
  await handle.dispatchEvent('pointerdown', { button: 0, pointerId: 1, isPrimary: true, clientX: 300 });
  await expect.poll(() => page.evaluate(() => document.body.style.userSelect)).toBe('none');
  await page.evaluate(() => {
    window.dispatchEvent(new PointerEvent('pointermove', { pointerId: 2, clientX: 400 }));
    window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 2 }));
  });
  await expect(handle).toHaveAttribute('aria-valuenow', '272');
  await page.evaluate(() => {
    window.dispatchEvent(new PointerEvent('pointermove', { pointerId: 1, clientX: 350 }));
    window.dispatchEvent(new PointerEvent('pointercancel', { pointerId: 1 }));
  });
  await expect(handle).toHaveAttribute('aria-valuenow', '322');
  await expect.poll(() => page.evaluate(() => document.body.style.userSelect)).toBe('text');

  await handle.dispatchEvent('pointerdown', { button: 0, pointerId: 3, isPrimary: true, clientX: 350 });
  await page.locator('.app-sidebar').getByRole('link', { name: 'Home', exact: true }).click();
  await expect(handle).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => document.body.style.userSelect)).toBe('text');
  await page.evaluate(() => window.dispatchEvent(new PointerEvent('pointermove', { pointerId: 3, clientX: 450 })));
  await expect.poll(() => page.evaluate(() => localStorage.getItem('lws-split-width'))).toBe('322');
});
