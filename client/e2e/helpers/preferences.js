import { expect } from '@playwright/test';
export async function setTestTheme(request, theme) {
  const response = await request.get('/api/account/preferences');
  const row = (await response.json()).data;
  row.preferences.appearance.theme = theme;
  const saved = await request.patch('/api/account/preferences', { data: { revision: row.revision, preferences: row.preferences } });
  expect(saved.ok()).toBeTruthy();
}
