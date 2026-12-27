import { test, expect } from '@playwright/test';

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
}

async function expectDone(page, key, id, done) {
  await expect
    .poll(async () => {
      const response = await page.request.get('/api/study/progress');
      const progress = (await response.json()).data;
      return progress[key].includes(id);
    })
    .toBe(done);
}

async function openGuestPage(browser) {
  const context = await browser.newContext({ baseURL: 'http://127.0.0.1:4175' });
  const page = await context.newPage();
  return { context, page };
}

const qaCheckbox = (page) =>
  page.getByRole('checkbox', { name: /Mark Browser qa example as (?:not )?done/ });

test('guest can click the large checkbox block and progress persists after reload', async ({ page }) => {
  await page.goto(`/courses/${fixtures.skill}`);
  await page.waitForLoadState('networkidle');

  const checkbox = qaCheckbox(page);
  await expect(checkbox).toBeEnabled();
  await expect(checkbox).not.toBeChecked();
  const block = checkbox.locator('xpath=..');
  const box = await block.boundingBox();
  expect(box.width).toBeGreaterThanOrEqual(36);
  expect(box.height).toBeGreaterThanOrEqual(36);

  // Click the wrapper padding, not the 20px input itself.
  await block.click({ position: { x: 4, y: 4 } });
  await expect(checkbox).toBeChecked();
  await expectDone(page, 'doneQuestionIds', fixtures.questions.qa, true);

  await page.reload();
  await page.waitForLoadState('networkidle');
  const reloaded = qaCheckbox(page);
  await expect(reloaded).toBeEnabled();
  await expect(reloaded).toBeChecked();

  await reloaded.locator('xpath=..').click({ position: { x: 4, y: 4 } });
  await expect(reloaded).not.toBeChecked();
  await expectDone(page, 'doneQuestionIds', fixtures.questions.qa, false);

  // Anonymous guests can also use file-article checkboxes in MongoDB.
  await page.goto('/courses/file%3Ajava');
  await page.waitForLoadState('networkidle');
  const row = page.locator('main li:has(> label.study-check)').first();
  await expect(row).toBeVisible();
  const fileBlock = row.locator(':scope > label.study-check');
  const fileCheckbox = fileBlock.locator('input[type="checkbox"]');
  await expect(fileCheckbox).toBeEnabled();
  await expect(fileCheckbox).not.toBeChecked();
  const href = await row.locator('a[href*="/articles/"]').first().getAttribute('href');
  const articleId = decodeURIComponent(href.split('/articles/')[1]);

  await fileBlock.click({ position: { x: 4, y: 4 } });
  await expect(fileCheckbox).toBeChecked();
  await expectDone(page, 'doneContentIds', articleId, true);

  await page.reload();
  await page.waitForLoadState('networkidle');
  const reloadedFile = page
    .locator(`main a[href*="/articles/${encodeURIComponent(articleId)}"]`)
    .locator('xpath=ancestor::li[1]')
    .locator(':scope > label.study-check input[type="checkbox"]');
  await expect(reloadedFile).toBeEnabled();
  await expect(reloadedFile).toBeChecked();

  await reloadedFile.locator('xpath=..').click({ position: { x: 4, y: 4 } });
  await expect(reloadedFile).not.toBeChecked();
  await expectDone(page, 'doneContentIds', articleId, false);
});

test('owner can click the large checkbox block and progress persists after reload', async ({ page }) => {
  await login(page);
  await page.goto(`/courses/${fixtures.skill}`);
  await page.waitForLoadState('networkidle');

  const checkbox = qaCheckbox(page);
  await expect(checkbox).not.toBeChecked();
  const block = checkbox.locator('xpath=..');
  const box = await block.boundingBox();
  expect(box.width).toBeGreaterThanOrEqual(36);
  expect(box.height).toBeGreaterThanOrEqual(36);

  // Click the wrapper padding, not the 20px input itself.
  await block.click({ position: { x: 4, y: 4 } });
  await expect(checkbox).toBeChecked();
  await expectDone(page, 'doneQuestionIds', fixtures.questions.qa, true);

  await page.reload();
  await page.waitForLoadState('networkidle');
  await expect(checkbox).toBeChecked();
  await expect(
    page.getByRole('checkbox', { name: /Mark Browser qa as not done/ }).first(),
  ).toBeChecked();

  await block.click({ position: { x: 4, y: 4 } });
  await expect(checkbox).not.toBeChecked();
  await expectDone(page, 'doneQuestionIds', fixtures.questions.qa, false);

  const moduleCheckbox = page.getByRole('checkbox', {
    name: /Mark Browser qa as (?:not )?done/,
  }).last();
  const moduleBlock = moduleCheckbox.locator('xpath=..');
  await moduleBlock.click({ position: { x: 4, y: 4 } });
  await expect(checkbox).toBeChecked();
  await expectDone(page, 'doneQuestionIds', fixtures.questions.qa, true);
  await moduleBlock.click({ position: { x: 4, y: 4 } });
  await expect(checkbox).not.toBeChecked();
  await expectDone(page, 'doneQuestionIds', fixtures.questions.qa, false);
});

test('failed save rolls back the optimistic checkbox and shows an error', async ({ page }) => {
  await login(page);
  await page.goto(`/courses/${fixtures.skill}`);
  await page.waitForLoadState('networkidle');

  const checkbox = qaCheckbox(page);
  await expect(checkbox).not.toBeChecked();
  const block = checkbox.locator('xpath=..');

  await page.route('**/api/study/*/progress', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({ error: { code: 'SAVE_FAILED', message: 'Could not save progress.' } }),
    });
  });

  await block.click({ position: { x: 4, y: 4 } });
  await expect(checkbox).toBeChecked();
  await expect(checkbox).not.toBeChecked();
  await expect(block.getByRole('alert')).toHaveAttribute('title', /Could not save progress\./);
});

test('file article checkbox persists in the database and survives reload', async ({ page }) => {
  await login(page);
  await page.goto('/courses/file%3Ajava');
  await page.waitForLoadState('networkidle');

  const row = page.locator('main li:has(> label.study-check)').first();
  await expect(row).toBeVisible();
  const block = row.locator(':scope > label.study-check');
  const checkbox = block.locator('input[type="checkbox"]');
  // Other workflow tests may already have completed this shared owner's article.
  // Verify both transitions without assuming a pristine account.
  const initiallyDone = await checkbox.isChecked();
  const href = await row.locator('a[href*="/articles/"]').first().getAttribute('href');
  const articleId = decodeURIComponent(href.split('/articles/')[1]);

  await block.click({ position: { x: 4, y: 4 } });
  await expect(checkbox).toBeChecked({ checked: !initiallyDone });
  await expectDone(page, 'doneContentIds', articleId, !initiallyDone);

  await page.reload();
  await page.waitForLoadState('networkidle');
  const reloaded = page.locator(`main a[href*="/articles/${encodeURIComponent(articleId)}"]`)
    .locator('xpath=ancestor::li[1]')
    .locator(':scope > label.study-check input[type="checkbox"]');
  await expect(reloaded).toBeChecked({ checked: !initiallyDone });

  await reloaded.locator('xpath=..').click({ position: { x: 4, y: 4 } });
  await expect(reloaded).toBeChecked({ checked: initiallyDone });
  await expectDone(page, 'doneContentIds', articleId, initiallyDone);
});

test('guest progress is isolated to one browser and from the owner account', async ({ browser, page }) => {
  const guest = await openGuestPage(browser);
  const otherGuest = await openGuestPage(browser);

  try {
    await guest.page.goto(`/courses/${fixtures.skill}`);
    await guest.page.waitForLoadState('networkidle');
    const guestCheckbox = qaCheckbox(guest.page);
    await expect(guestCheckbox).toBeEnabled();
    await expect(guestCheckbox).not.toBeChecked();
    await guestCheckbox.locator('xpath=..').click({ position: { x: 4, y: 4 } });
    await expect(guestCheckbox).toBeChecked();
    await expectDone(guest.page, 'doneQuestionIds', fixtures.questions.qa, true);

    // A different anonymous browser starts empty.
    await otherGuest.page.goto(`/courses/${fixtures.skill}`);
    await otherGuest.page.waitForLoadState('networkidle');
    const otherCheckbox = qaCheckbox(otherGuest.page);
    await expect(otherCheckbox).toBeEnabled();
    await expect(otherCheckbox).not.toBeChecked();

    // The owner session is a separate identity and does not inherit guest progress.
    await login(page);
    await page.goto(`/courses/${fixtures.skill}`);
    await page.waitForLoadState('networkidle');
    const ownerCheckbox = qaCheckbox(page);
    await expect(ownerCheckbox).toBeEnabled();
    await expect(ownerCheckbox).not.toBeChecked();
    const ownerProgress = await (await page.request.get('/api/study/progress')).json();
    expect(ownerProgress.data.doneQuestionIds).not.toContain(fixtures.questions.qa);

    // Clean up guest A through the UI so later admin tests start empty.
    await guest.page.goto(`/courses/${fixtures.skill}`);
    await guest.page.waitForLoadState('networkidle');
    const cleanupCheckbox = qaCheckbox(guest.page);
    await expect(cleanupCheckbox).toBeChecked();
    await cleanupCheckbox.locator('xpath=..').click({ position: { x: 4, y: 4 } });
    await expect(cleanupCheckbox).not.toBeChecked();
    await expectDone(guest.page, 'doneQuestionIds', fixtures.questions.qa, false);
  } finally {
    await guest.context.close();
    await otherGuest.context.close();
  }
});

test('guest progress is visible to the owner in admin and can be reset', async ({ browser, page }) => {
  await login(page);
  await page.goto('/admin/learners');
  const adminHeading = page.getByRole('heading', { name: 'Learner progress' });
  await expect(adminHeading).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Overview navigation' }).getByRole('link', { name: 'Learner progress' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Your owner progress' })).toBeVisible();

  // Remember guests that existed before this test so the assertion targets the
  // browser created below even if an earlier test left progress behind.
  const beforeResponse = await page.request.get('/api/admin/guests');
  expect(beforeResponse.ok()).toBeTruthy();
  const beforeIds = new Set(
    (await beforeResponse.json()).data.guests.map((guest) => guest.id),
  );

  const guest = await openGuestPage(browser);
  try {
    await guest.page.goto(`/courses/${fixtures.skill}`);
    await guest.page.waitForLoadState('networkidle');
    const checkbox = qaCheckbox(guest.page);
    await expect(checkbox).toBeEnabled();
    await checkbox.locator('xpath=..').click({ position: { x: 4, y: 4 } });
    await expect(checkbox).toBeChecked();
    await expectDone(guest.page, 'doneQuestionIds', fixtures.questions.qa, true);

    let guestId = null;
    await expect
      .poll(async () => {
        const response = await page.request.get('/api/admin/guests');
        if (!response.ok()) return null;
        const data = (await response.json()).data;
        const found = data.guests.find(
          (entry) =>
            !beforeIds.has(entry.id) &&
            entry.doneQuestionIds.includes(fixtures.questions.qa),
        );
        guestId = found?.id ?? null;
        return guestId;
      })
      .not.toBeNull();

    await page.reload();
    await expect(adminHeading).toBeVisible();
    const card = page.locator(`article[data-guest-id="${guestId}"]`);
    await expect(card).toBeVisible();
    await expect(card).toContainText('Browser qa example');
    await expect(card).toContainText('1 checklist item marked done');

    await page.getByRole('button', { name: `Reset progress for ${guestId}` }).click();
    await expect(card).toContainText(/Reset 1 checklist item for this guest\?/);
    await page.getByRole('button', { name: `Confirm reset progress for ${guestId}` }).click();
    await expect(card).toHaveCount(0);
    await expect(page.getByRole('status')).toContainText(/Reset 1 checklist item/);

    await expect
      .poll(async () => {
        const response = await page.request.get('/api/admin/guests');
        const data = (await response.json()).data;
        return data.guests.some((entry) => entry.id === guestId);
      })
      .toBe(false);

    // The guest sees the reset on their next visit in the same browser.
    await guest.page.reload();
    await guest.page.waitForLoadState('networkidle');
    const afterReset = qaCheckbox(guest.page);
    await expect(afterReset).toBeEnabled();
    await expect(afterReset).not.toBeChecked();
  } finally {
    await guest.context.close();
  }
});

test('guest checkboxes stay usable while owner-only admin and study tools stay locked', async ({ page }) => {
  await page.goto(`/courses/${fixtures.skill}`);
  await page.waitForLoadState('networkidle');
  await expect(qaCheckbox(page)).toBeEnabled();

  // The guest session only grants checkbox progress, not owner tools.
  expect((await page.request.get('/api/study/favorites')).status()).toBe(401);
  expect((await page.request.get('/api/study/revision')).status()).toBe(401);
  expect((await page.request.get('/api/admin/stats')).status()).toBe(401);
  expect((await page.request.get('/api/admin/guests')).status()).toBe(401);
  const favoriteAttempt = await page.request.put(
    `/api/study/${fixtures.questions.qa}/favorite`,
    { data: { favorite: true } },
  );
  expect(favoriteAttempt.status()).toBe(401);

  await page.goto('/admin/learners');
  await expect(page).toHaveURL(/\/admin\/login$/);
});
