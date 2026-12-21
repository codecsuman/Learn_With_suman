import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.use({ actionTimeout: 15000 });

let fixtures;
test.beforeAll(async ({ request }) => {
  fixtures = await (await request.get('/__test/fixtures')).json();
});

const notesSection = (page) => page.getByRole('region', { name: /^Short sticky note/ });

for (const [width, theme] of [[390, 'light'], [1920, 'dark']]) {
  test(`sticky notes create, organize, export and persist at ${width}px in ${theme}`, async ({ page, context }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.addInitScript(({ topicId, mode }) => {
      localStorage.setItem('lms-theme', mode);
      localStorage.setItem(`lws:topic-note:${topicId}`, 'Legacy compilation reminder');
    }, { topicId: fixtures.questions.qa, mode: theme });
    await page.goto(`/questions/${fixtures.questions.qa}`);
    const section = notesSection(page);
    await expect(section.getByLabel('Your reminder', { exact: true })).toHaveValue('Legacy compilation reminder');
    await section.getByLabel('Note title', { exact: true }).fill('Compile Java');
    await section.getByLabel('Your reminder', { exact: true }).fill('javac Hello.java');
    await section.getByRole('button', { name: 'Add note', exact: true }).click();
    await expect(section.getByLabel('Note title', { exact: true }).last()).toBeFocused();
    await section.getByLabel('Note title', { exact: true }).last().fill('Run Java');
    await section.getByLabel('Your reminder', { exact: true }).last().fill('java Hello');
    const run = section.locator('.sticky-note-card').filter({ has: page.getByRole('button', { name: /^(Pin|Unpin) Run Java$/ }) });
    await run.getByLabel('Color', { exact: true }).selectOption('gold');
    await run.getByRole('button', { name: 'Pin Run Java', exact: true }).click();
    await expect(section.locator('.sticky-note-card').first().getByLabel('Note title')).toHaveValue('Run Java');
    await expect(section.locator('.sticky-note-card').first()).toHaveAttribute('data-note-color', 'gold');
    await run.getByRole('button', { name: 'Copy', exact: true }).click();
    expect((await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n')).toBe('Run Java\n\njava Hello');
    await section.screenshot({ path: testInfo.outputPath('sticky-notes.png') });

    const search = section.getByRole('searchbox');
    await search.fill('Compile');
    await expect(section.locator('.sticky-note-card')).toHaveCount(1);
    const downloadPromise = page.waitForEvent('download');
    await section.getByRole('button', { name: 'Download', exact: true }).click();
    const download = await downloadPromise;
    const exported = await readFile(await download.path(), 'utf8');
    expect(exported).toContain('Compile Java');
    expect(exported).toContain('Run Java [Pinned]');
    expect(download.suggestedFilename()).toMatch(/-notes\.txt$/);

    await section.getByRole('button', { name: 'Delete Compile Java', exact: true }).click();
    // Search must remain available even when deleting a result leaves only one note.
    await expect(search).toBeVisible();
    await section.getByRole('button', { name: 'Undo delete', exact: true }).click();
    await expect(section.locator('.sticky-note-card')).toHaveCount(2);
    await page.reload();
    await expect(section.locator('.sticky-note-card').first().getByLabel('Note title')).toHaveValue('Run Java');
    await expect(section.getByLabel('Your reminder').last()).toHaveValue('javac Hello.java');
    await section.getByRole('button', { name: 'Delete Compile Java', exact: true }).click();
    await section.getByRole('button', { name: 'Delete Run Java', exact: true }).click();
    await page.reload();
    await expect(section.locator('.sticky-note-card')).toHaveCount(0);
    await section.getByRole('button', { name: 'Add note', exact: true }).click();
    await expect(section.getByLabel('Your reminder')).toHaveValue('');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
  });
}

test('module notes stay at the end, retain their own data and remain separate from topic notes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/modules/${fixtures.modules.qa}`);
  const moduleNotes = page.getByRole('region', { name: /^Module notes/ });
  await moduleNotes.getByLabel('Your reminder').fill('Review the whole module');
  await notesSection(page).getByLabel('Your reminder').fill('Review only this topic');
  const positions = await page.evaluate(() => {
    const answer = document.querySelector('.prose-answer').getBoundingClientRect();
    const sections = [...document.querySelectorAll('.topic-sticky-note')].map((element) => element.getBoundingClientRect());
    return { answerBottom: answer.bottom, topicTop: sections[0].top, moduleTop: sections[1].top, topicBottom: sections[0].bottom };
  });
  expect(positions.topicTop).toBeGreaterThanOrEqual(positions.answerBottom);
  expect(positions.moduleTop).toBeGreaterThanOrEqual(positions.topicBottom);
  await page.reload();
  await expect(moduleNotes.getByLabel('Your reminder')).toHaveValue('Review the whole module');
  await expect(notesSection(page).getByLabel('Your reminder')).toHaveValue('Review only this topic');
  await page.goto(`/questions/${fixtures.questions.qa}`);
  await expect(notesSection(page).getByLabel('Your reminder')).toHaveValue('Review only this topic');
});

test('invalid saved notes are preserved and loading can recover', async ({ page }) => {
  await page.goto(`/questions/${fixtures.questions.qa}`);
  await page.evaluate((id) => localStorage.setItem(`lws:topic-notes:${id}`, '{broken'), fixtures.questions.qa);
  await page.reload();
  const section = notesSection(page);
  await expect(section.getByRole('alert')).toContainText('Could not load existing notes');
  await expect(section.getByLabel('Your reminder')).toBeDisabled();
  expect(await page.evaluate((id) => localStorage.getItem(`lws:topic-notes:${id}`), fixtures.questions.qa)).toBe('{broken');
  await page.evaluate((id) => localStorage.removeItem(`lws:topic-notes:${id}`), fixtures.questions.qa);
  await section.getByRole('button', { name: 'Retry loading', exact: true }).click();
  await expect(section.getByLabel('Your reminder')).toBeEnabled();
  await expect(section.getByRole('alert')).toHaveCount(0);
});

test('failed saves retain editable drafts and recover on retry', async ({ page }) => {
  await page.goto(`/questions/${fixtures.questions.qa}`);
  const section = notesSection(page);
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    window.restoreNoteStorage = () => { Storage.prototype.setItem = original; };
    Storage.prototype.setItem = function (key, value) {
      if (key.startsWith('lws:topic-notes:')) throw new DOMException('Quota exceeded', 'QuotaExceededError');
      return original.call(this, key, value);
    };
  });
  await section.getByLabel('Your reminder').fill('Keep my draft after a storage failure');
  await expect(section.getByRole('alert')).toContainText('Could not save notes');
  await expect(section.getByLabel('Your reminder')).toHaveValue('Keep my draft after a storage failure');
  await page.evaluate(() => window.restoreNoteStorage());
  await section.getByRole('button', { name: 'Retry save', exact: true }).click();
  await expect(section.getByRole('alert')).toHaveCount(0);
  await page.reload();
  await expect(section.getByLabel('Your reminder')).toHaveValue('Keep my draft after a storage failure');
});

test('reserved sidebars and note cards fit desktop and ultrawide screens', async ({ page }) => {
  for (const width of [1024, 1920, 2560, 3840, 5120]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/modules/${fixtures.modules.qa}`);
    await expect(page.getByRole('heading', { name: 'Browser qa', exact: true })).toBeVisible();
    const sidebar = await page.locator('.app-sidebar').boundingBox();
    const main = await page.locator('main').boundingBox();
    expect(sidebar.x + sidebar.width).toBeLessThanOrEqual(main.x + 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    const moduleNotes = page.getByRole('region', { name: /^Module notes/ });
    await moduleNotes.getByRole('button', { name: 'Add note', exact: true }).click();
    for (const card of await moduleNotes.locator('.sticky-note-card').all()) {
      const box = await card.boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(main.x);
      expect(box.x + box.width).toBeLessThanOrEqual(main.x + main.width + 1);
    }
  }
});
