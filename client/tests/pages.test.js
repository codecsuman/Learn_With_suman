import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FALLBACK_PAGE,
  PAGES,
  ROUTE_PAGES,
  pageForPath,
} from '../src/config/pages.js';

const LIGHT_FAMILIES = ['L1', 'L2', 'L3', 'L4'];

const EXPECTED_ROUTES = new Map([
  ['/', 'home'],
  ['/courses', 'courses'],
  ['/courses/java', 'courses'],
  ['/courses/java/', 'courses'],
  ['/courses/java/articles/spring-di', 'lesson-reader'],
  ['/skills/java', 'skill'],
  ['/modules/spring-core', 'module'],
  ['/questions/q-1', 'question'],
  ['/search', 'search'],
  ['/prompts', 'prompts'],
  ['/favorites', 'favorites'],
  ['/revision', 'revision'],
  ['/login', 'sign-in'],
  ['/admin/login', 'sign-in'],
  ['/admin/content', 'admin-content'],
  ['/admin/skills', 'admin-skills'],
  ['/admin/modules', 'admin-modules'],
  ['/admin/questions', 'admin-questions'],
  ['/admin/questions/new', 'question-editor'],
  ['/admin/questions/q-1/edit', 'question-editor'],
  ['/admin/import', 'admin-import'],
  ['/admin/backup', 'admin-backup'],
  ['/admin/api', 'admin-api'],
  ['/admin/learners', 'admin-dashboard'],
  ['/admin', 'admin-dashboard'],
]);

test('every page identity has valid light/dark palette intent metadata', () => {
  const keys = Object.keys(PAGES);
  assert.ok(keys.length >= 20, 'all learner, admin and fallback screens should be configured');

  for (const [key, page] of Object.entries(PAGES)) {
    assert.equal(page.key, key, `${key}: key field must match its config key`);
    assert.equal(typeof page.label, 'string');
    assert.ok(page.label.length > 0, `${key}: label required`);
    assert.equal(typeof page.icon, 'object', `${key}: lucide icon component required`);

    const theme = page.theme;
    assert.ok(theme, `${key}: theme metadata required`);
    assert.ok(LIGHT_FAMILIES.includes(theme.light.primary), `${key}: invalid light primary`);
    assert.ok(LIGHT_FAMILIES.includes(theme.light.secondary), `${key}: invalid light secondary`);
    assert.equal(typeof theme.light.intensity, 'string');
    assert.ok(theme.light.intensity.length > 0);
    assert.equal(theme.dark.foundation, 'charcoal', `${key}: charcoal is the dark foundation`);
    assert.equal(theme.dark.elevation, 'layered', `${key}: layered elevation model`);
    assert.equal(typeof theme.dark.depth, 'string');
    assert.ok(theme.dark.depth.length > 0);
    assert.doesNotMatch(theme.dark.depth, /navy/i, `${key}: stale navy metadata`);
  }
});

test('pageForPath maps every real route to its centralized page identity', () => {
  for (const [pathname, key] of EXPECTED_ROUTES) {
    assert.equal(pageForPath(pathname).key, key, `${pathname} should resolve to ${key}`);
  }

  // Trailing slashes and query/hash fragments do not change identity.
  assert.equal(pageForPath('/search/?q=spring#results').key, 'search');
  assert.equal(pageForPath('/prompts?tag=java').key, 'prompts');
  assert.equal(pageForPath('/admin/').key, 'admin-dashboard');
  assert.equal(pageForPath('/admin/questions/new/').key, 'question-editor');
});

test('dynamic learner routes never get confused with static routes or detail pages', () => {
  assert.equal(pageForPath('/courses/abc').key, 'courses');
  assert.equal(pageForPath('/courses/abc/').key, 'courses');
  assert.equal(pageForPath('/courses/abc/articles/xyz').key, 'lesson-reader');
  assert.equal(pageForPath('/courses/a/b').key, FALLBACK_PAGE);
  assert.equal(pageForPath('/skills/sql').key, 'skill');
  assert.equal(pageForPath('/modules/node').key, 'module');
  assert.equal(pageForPath('/questions/42').key, 'question');
  assert.equal(pageForPath('/questions/42/edit').key, FALLBACK_PAGE);
  assert.equal(pageForPath('/skills').key, FALLBACK_PAGE);
  assert.equal(pageForPath('/modules').key, FALLBACK_PAGE);
  assert.equal(pageForPath('/questions').key, FALLBACK_PAGE);
});

test('question editor routes take precedence over the admin questions list', () => {
  const editorIndex = ROUTE_PAGES.findIndex(([, key]) => key === 'question-editor');
  const listIndex = ROUTE_PAGES.findIndex(([, key]) => key === 'admin-questions');
  assert.ok(editorIndex >= 0 && listIndex >= 0);
  assert.ok(editorIndex < listIndex, 'question-editor must be matched before admin-questions');

  assert.equal(pageForPath('/admin/questions').key, 'admin-questions');
  assert.equal(pageForPath('/admin/questions/new').key, 'question-editor');
  assert.equal(pageForPath('/admin/questions/abc/edit').key, 'question-editor');
});

test('unknown routes and unknown admin sub-pages fall back to not-found', () => {
  for (const pathname of [
    '/does-not-exist',
    '/skills/java/extra',
    '/admin/nope',
    '/admin/questions/abc/edit/extra',
    '/admin/login/extra',
    '///',
    '',
    undefined,
    null,
  ]) {
    assert.equal(pageForPath(pathname).key, FALLBACK_PAGE, `${String(pathname)} should fall back`);
  }
});

test('the page map covers every route identity and no stale legacy identity', () => {
  const routeKeys = new Set(ROUTE_PAGES.map(([, key]) => key));
  for (const key of Object.keys(PAGES)) {
    if (key === FALLBACK_PAGE) continue;
    assert.ok(routeKeys.has(key), `${key} has no route rule`);
  }
  for (const key of routeKeys) assert.ok(PAGES[key], `route rule points to missing page ${key}`);
  assert.equal(PAGES.progress, undefined);
  assert.equal(PAGES.practice, undefined);
  assert.equal(PAGES.teal, undefined);
});
