import { test, expect } from '@playwright/test';

const courseId = 'file:javascript';
const articleId = (chapter) => `file:javascript-part-1-foundations-${chapter}-complete-notes`;
const projectId = 'file:javascript-part-1-foundations-project-and-practice-shopping-cart-project-and-practice';
const part2Id = (slug) => `file:javascript-part-2-programming-concepts-${slug}-complete-notes`;
const part3Id = (slug) => `file:javascript-part-3-modern-es6-${slug}-complete-notes`;
const part2ProjectId = 'file:javascript-part-2-programming-concepts-project-and-practice-product-management-and-shopping-cart';
const part3ProjectId = 'file:javascript-part-3-modern-es6-project-and-practice-modern-course-management-system';
const courseUrl = `/courses/${encodeURIComponent(courseId)}`;

for (const { theme, width } of [{ theme: 'light', width: 1366 }, { theme: 'dark', width: 390 }]) {
  test(`JavaScript Parts 1-3 read and navigate published lessons at ${width}px in ${theme} mode`, async ({ page, request }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript((value) => localStorage.setItem('lms-theme', value), theme);
    await page.addInitScript(() => {
      window.copiedLessonCode = '';
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: async (text) => { window.copiedLessonCode = text; } },
      });
    });
    const response = await request.get('/api/content');
    expect(response.ok()).toBeTruthy();
    const publicItems = (await response.json()).data;
    expect(publicItems.some((item) => item.id === courseId)).toBe(true);
    expect(publicItems.filter((item) => item.id.startsWith('file:javascript')).length).toBe(119);
    expect(publicItems.some((item) => item.id === 'file:javascript-part-2-programming-concepts')).toBe(true);
    expect(publicItems.some((item) => item.id === 'file:javascript-part-3-modern-es6')).toBe(true);
    expect(publicItems.some((item) => item.id === 'file:javascript-part-4-browser-development')).toBe(true);
    const unpublished = await request.get('/api/content/file%3Ajavascript-part-4-browser-development-dom-manipulation-complete-notes');
    expect(unpublished.status()).toBe(200);

    await page.goto(`${courseUrl}/articles/${encodeURIComponent(articleId('operators-and-expressions'))}`);
    await expect(page.getByRole('heading', { level: 1, name: 'Chapter 4: Operators and Expressions — Complete Notes', exact: true })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'On this page' }).getByRole('link', { name: '4.10 Optional Chaining', exact: true })).toHaveCount(1);
    const navigation = page.getByRole('navigation', { name: 'Article navigation' });
    await expect(navigation.getByRole('link', { name: /Previous topic/ })).toHaveAttribute('href', new RegExp(encodeURIComponent(articleId('variables-and-data-types'))));
    await navigation.getByRole('link', { name: /Next topic/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Chapter 5: Conditional Statements and Loops — Complete Notes', exact: true })).toBeVisible();
    await page.getByRole('navigation', { name: 'Article navigation' }).getByRole('link', { name: /Next topic/ }).click();
    await expect(page).toHaveURL(new RegExp(encodeURIComponent(projectId)));
    await expect(page.getByRole('heading', { level: 1, name: 'Part 1: Shopping Cart Price Calculator, Practice & Best Practices', exact: true })).toBeVisible();
    const projectCode = page.locator('pre code.language-javascript').filter({ hasText: 'const cart' });
    await expect(projectCode).toBeVisible();
    await expect(projectCode).toContainText('subtotal += productTotal;');
    await projectCode.locator('../..').getByRole('button', { name: 'Copy code to clipboard' }).click();
    expect(await page.evaluate(() => window.copiedLessonCode)).toBe(await projectCode.textContent());
    await expect(page.locator('pre code.language-plaintext').filter({ hasText: 'Final Price: ₹45900' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Article navigation' }).getByRole('link', { name: /Next topic/ })).toHaveAttribute('href', new RegExp(encodeURIComponent(part2Id('functions'))));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    const html = await projectCode.evaluate((node) => node.innerHTML);
    expect(html).toContain('hljs-');
    await expect(page.locator('button').filter({ hasText: /Reset progress|Next iteration/ })).toHaveCount(0);

    await page.getByRole('navigation', { name: 'Article navigation' }).getByRole('link', { name: /Next topic/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Chapter 6: Functions — Complete Notes', exact: true })).toBeVisible();
    await page.goto(`${courseUrl}/articles/${encodeURIComponent(part2Id('strings-numbers-and-dates'))}`);
    await expect(page.getByRole('heading', { level: 1, name: 'Chapter 10: Strings, Numbers and Dates — Complete Notes', exact: true })).toBeVisible();
    await page.getByRole('navigation', { name: 'Article navigation' }).getByRole('link', { name: /Next topic/ }).click();
    await expect(page).toHaveURL(new RegExp(encodeURIComponent(part2ProjectId)));
    await expect(page.getByRole('heading', { name: 'Practice exercises (57)', exact: true })).toBeVisible();
    await page.getByRole('navigation', { name: 'Article navigation' }).getByRole('link', { name: /Next topic/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Chapter 11: ES6+ Features — Complete Notes', exact: true })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'On this page' }).getByRole('link', { name: '11.12 Logical Assignment Operators', exact: true })).toHaveCount(1);

    await page.goto(`${courseUrl}/articles/${encodeURIComponent(part3Id('javascript-collections'))}`);
    await expect(page.getByRole('heading', { level: 1, name: 'Chapter 12: JavaScript Collections — Complete Notes', exact: true })).toBeVisible();
    await page.getByRole('navigation', { name: 'Article navigation' }).getByRole('link', { name: /Next topic/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Chapter 13: JavaScript Modules and Code Organization — Complete Notes', exact: true })).toBeVisible();
    await page.getByRole('navigation', { name: 'Article navigation' }).getByRole('link', { name: /Next topic/ }).click();
    await expect(page).toHaveURL(new RegExp(encodeURIComponent(part3ProjectId)));
    const serviceCode = page.locator('pre code.language-javascript').filter({ hasText: 'export function createCourseService' });
    await serviceCode.locator('../..').getByRole('button', { name: 'Copy code to clipboard' }).click();
    expect(await page.evaluate(() => window.copiedLessonCode)).toBe(await serviceCode.textContent());
    await expect(page.getByRole('heading', { name: 'Practice exercises (37)', exact: true })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Article navigation' }).getByRole('link', { name: /Next topic/ })).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  });
}
