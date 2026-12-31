import test from 'node:test';
import assert from 'node:assert/strict';
import { ContentRegistry, sortContent } from '../src/content/contentRegistry.js';
import { buildContentTracker } from '../src/content/contentTracker.js';

const partTitles = [
  'Phase 1: HTML Fundamentals',
  'Phase 2: HTML Intermediate',
  'Phase 3: HTML Advanced',
  'Phase 4: Professional HTML Development',
  'Phase 5: Practical HTML Projects',
];

const moduleTitlesByPart = [
  [
    'Start Here: Study Plan & Resources',
    'Chapter 1: Introduction to HTML',
    'Chapter 2: HTML Document Structure',
    'Chapter 3: HTML Text Elements',
    'Chapter 4: HTML Links and Navigation',
    'Chapter 5: HTML Lists',
  ],
  [
    'Chapter 6: HTML Images',
    'Chapter 7: HTML Tables',
    'Chapter 8: HTML Forms',
    'Chapter 9: HTML Semantic Elements',
    'Chapter 10: HTML Multimedia',
  ],
  [
    'Chapter 11: HTML Attributes',
    'Chapter 12: HTML Accessibility (A11Y)',
    'Chapter 13: HTML SEO Optimization',
    'Chapter 14: HTML Head Elements',
    'Chapter 15: HTML Graphics and Advanced Elements',
  ],
  [
    'Chapter 16: HTML Best Practices',
    'Chapter 17: HTML Validation and Debugging',
    'Chapter 18: HTML with Other Technologies',
  ],
  ['Practical HTML Projects'],
];

const projectTitles = [
  'Project 1: Personal Portfolio Website',
  'Project 2: Student Registration Form',
  'Project 3: Employee Management Page',
  'Project 4: Restaurant Website',
  'Project 5: E-commerce Website Structure',
];

test('HTML course has the complete five-phase structure with all chapters and projects published', async () => {
  const registry = new ContentRegistry();
  await registry.refresh(true);
  assert.deepEqual(registry.errors, []);

  const all = registry.list({ owner: true, bodies: true });
  const html = all.filter((entity) => entity.sourcePath.startsWith('courses/html/'));
  const course = html.find((entity) => entity.kind === 'skill');
  assert.ok(course);
  assert.equal(course.id, 'file:html');
  assert.equal(course.slug, 'html');
  assert.equal(course.title, 'Complete HTML: Beginner to Advanced');
  assert.equal(course.published, true);
  assert.equal(course.contentStatus, 'published');

  const parts = html.filter((entity) => entity.parentRef === course.id).sort(sortContent);
  assert.deepEqual(parts.map((entity) => entity.title), partTitles);
  assert.deepEqual(parts.map((entity) => entity.order), [1, 2, 3, 4, 5]);
  assert.ok(parts.every((entity) => entity.topic === 'html' && entity.published === true));

  const modules = [];
  for (const [index, part] of parts.entries()) {
    const partModules = html.filter((entity) => entity.parentRef === part.id).sort(sortContent);
    assert.deepEqual(partModules.map((entity) => entity.title), moduleTitlesByPart[index]);
    assert.deepEqual(partModules.map((entity) => entity.order), partModules.map((_, order) => order + 1));
    assert.ok(partModules.every((entity) => entity.topic === 'html' && entity.published === true));
    modules.push(...partModules);
  }
  assert.equal(modules.length, 20);
  assert.equal(modules.filter((entity) => entity.title.startsWith('Chapter ')).length, 18);
  assert.equal(modules.find((entity) => entity.title === 'Start Here: Study Plan & Resources').type, 'roadmap');

  const articles = html.filter((entity) => entity.kind === 'article');
  assert.equal(articles.length, 26);
  assert.ok(articles.every((entity) => entity.contentStatus === 'published' && entity.published === true));
  assert.ok(articles.every((entity) => entity.role === 'lesson'));
  assert.ok(articles.every((entity) => entity.plainText.trim().length > 800));

  for (const module of modules) {
    const lessons = articles.filter((article) => article.parentRef === module.id).sort(sortContent);
    if (module.title === 'Start Here: Study Plan & Resources') {
      assert.deepEqual(lessons.map((lesson) => lesson.title), [
        'Course Roadmap & 20-Day Study Plan',
        'Recommended HTML Learning Resources',
        'What to Learn After HTML',
      ]);
    } else if (module.title === 'Practical HTML Projects') {
      assert.deepEqual(lessons.map((lesson) => lesson.title), projectTitles);
    } else {
      assert.deepEqual(lessons.map((lesson) => lesson.title), [`${module.title} — Complete Notes`]);
    }
    assert.deepEqual(lessons.map((lesson) => lesson.order), lessons.map((_, index) => index + 1));
  }

  const tracker = buildContentTracker(html);
  assert.equal(tracker.totalModules, 20);
  assert.equal(tracker.totalPlannedTopics, 26);
  assert.equal(tracker.publishedTopics, 26);
  assert.equal(tracker.pendingTopics, 0);
  assert.equal(tracker.draftTopics, 0);
  assert.equal(tracker.preparationPercentage, 100);
});

test('HTML lessons render sanitized tables, code examples and key topic content', async () => {
  const registry = new ContentRegistry();
  await registry.refresh(true);
  const all = registry.list({ owner: true, bodies: true });
  const byId = (id) => all.find((entity) => entity.id === id);

  const forms = byId('file:html-phase-2-intermediate-html-forms-complete-notes');
  assert.ok(forms);
  assert.match(forms.answerHtml, /<table>/);
  assert.match(forms.answerHtml, /class="language-html"/);
  assert.match(forms.plainText, /GET vs POST/);
  assert.match(forms.plainText, /Complete Student Registration Form/);
  assert.match(forms.plainText, /server-side validation is always necessary/i);

  const accessibility = byId('file:html-phase-3-advanced-html-accessibility-complete-notes');
  assert.match(accessibility.plainText, /WCAG/);
  assert.match(accessibility.plainText, /aria-describedby/);
  assert.match(accessibility.plainText, /POUR/);

  const seo = byId('file:html-phase-3-advanced-html-seo-optimization-complete-notes');
  assert.match(seo.plainText, /Open Graph/);
  assert.match(seo.answerHtml, /application\/ld\+json/);

  const integration = byId('file:html-phase-4-professional-html-with-other-technologies-complete-notes');
  assert.match(integration.answerHtml, /class="language-javascript"/);
  assert.match(integration.answerHtml, /class="language-css"/);
  assert.match(integration.plainText, /htmlFor/);
  assert.match(integration.plainText, /event\.preventDefault/);

  const roadmap = byId('file:html-phase-1-fundamentals-course-guide-course-roadmap-and-20-day-study-plan');
  assert.match(roadmap.plainText, /20-Day HTML Study Plan/);
  assert.match(roadmap.plainText, /Chapter 18/);

  const lastProject = byId('file:html-phase-5-projects-practical-html-projects-project-5-e-commerce-website-structure');
  assert.match(lastProject.answerHtml, /<table>/);
  assert.match(lastProject.plainText, /Shopping Cart/);
  assert.match(lastProject.plainText, /Never trust prices/i);
});
