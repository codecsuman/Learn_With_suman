import test from 'node:test';
import assert from 'node:assert/strict';
import { ContentRegistry, sortContent } from '../src/content/contentRegistry.js';
import { buildContentTracker } from '../src/content/contentTracker.js';

const partTitles = [
  'Phase 1: CSS Fundamentals',
  'Phase 2: CSS Styling & Typography',
  'Phase 3: CSS Layout Mastery',
  'Phase 4: Responsive Web Design',
  'Phase 5: CSS Effects & Animations',
  'Phase 6: Advanced CSS',
  'Phase 7: Professional CSS Development',
  'Phase 8: Practical Projects',
];

const moduleCounts = [7, 4, 4, 4, 4, 5, 4, 2];

const projectTitles = [
  'Project 1: Personal Portfolio Website',
  'Project 2: Login & Registration UI',
  'Project 3: E-commerce Product Page',
  'Project 4: Admin Dashboard',
  'Project 5: Food Delivery Website UI',
];

const newArticleIds = [
  'file:css-phase-5-effects-animations-css-transitions-complete-notes',
  'file:css-phase-5-effects-animations-css-transforms-complete-notes',
  'file:css-phase-5-effects-animations-css-animations-complete-notes',
  'file:css-phase-5-effects-animations-advanced-visual-effects-complete-notes',
  'file:css-phase-6-advanced-specificity-and-cascade-complete-notes',
  'file:css-phase-6-advanced-css-variables-complete-notes',
  'file:css-phase-6-advanced-advanced-css-functions-complete-notes',
  'file:css-phase-6-advanced-modern-css-features-complete-notes',
  'file:css-phase-6-advanced-css-architecture-and-organization-complete-notes',
  'file:css-phase-7-professional-css-accessibility-complete-notes',
  'file:css-phase-7-professional-css-performance-and-optimization-complete-notes',
  'file:css-phase-7-professional-css-preprocessors-complete-notes',
  'file:css-phase-7-professional-css-frameworks-complete-notes',
  'file:css-phase-8-projects-practical-css-projects-project-1-personal-portfolio-website',
  'file:css-phase-8-projects-practical-css-projects-project-2-login-and-registration-ui',
  'file:css-phase-8-projects-practical-css-projects-project-3-e-commerce-product-page',
  'file:css-phase-8-projects-practical-css-projects-project-4-admin-dashboard',
  'file:css-phase-8-projects-practical-css-projects-project-5-food-delivery-website-ui',
  'file:css-phase-8-projects-project-and-practice-course-wrapup-and-practice',
];

test('CSS course publishes all eight phases with no pending lessons', async () => {
  const registry = new ContentRegistry();
  await registry.refresh(true);
  assert.deepEqual(registry.errors, []);

  const all = registry.list({ owner: true, bodies: true });
  const css = all.filter((entity) => entity.sourcePath.startsWith('courses/css/'));
  const cssIds = new Set(css.map((entity) => entity.id));
  const publicCss = registry.list().filter((entity) => cssIds.has(entity.id));

  const course = css.find((entity) => entity.kind === 'skill');
  assert.ok(course);
  assert.equal(course.id, 'file:css');
  assert.equal(course.slug, 'css');
  assert.equal(course.title, 'Complete CSS: Beginner to Advanced');
  assert.equal(course.category, 'frontend-development');
  assert.equal(course.order, 3);
  assert.equal(course.published, true);
  assert.equal(course.contentStatus, 'published');

  const parts = css.filter((entity) => entity.parentRef === course.id).sort(sortContent);
  assert.deepEqual(parts.map((entity) => entity.title), partTitles);
  assert.deepEqual(parts.map((entity) => entity.order), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.ok(parts.every((entity) => entity.topic === 'css'));
  assert.ok(parts.every((entity) => entity.published === true));

  const modules = [];
  for (const [index, part] of parts.entries()) {
    const partModules = css.filter((entity) => entity.parentRef === part.id).sort(sortContent);
    assert.equal(partModules.length, moduleCounts[index], `${part.title} module count`);
    assert.deepEqual(partModules.map((entity) => entity.order), partModules.map((_, order) => order + 1));
    assert.ok(partModules.every((entity) => entity.topic === 'css'));
    assert.ok(partModules.every((entity) => entity.published === true), `${part.title} published state`);
    modules.push(...partModules);
  }
  assert.equal(modules.length, 34);

  const guide = modules.find((module) => module.title === 'Start Here: CSS Roadmap & Study Plan');
  assert.ok(guide);
  assert.equal(guide.type, 'roadmap');
  assert.equal(guide.published, true);
  const guideLessons = css.filter((entity) => entity.parentRef === guide.id).sort(sortContent);
  assert.deepEqual(guideLessons.map((lesson) => lesson.title), [
    'CSS Course Roadmap & 39-Day Study Plan',
    'CSS Progress Tracker (30 Chapters)',
    'How to Study Each CSS Chapter',
  ]);
  assert.ok(guideLessons.every((lesson) => lesson.contentStatus === 'published' && lesson.published === true));
  assert.ok(guideLessons.every((lesson) => lesson.plainText.length > 200));

  const chapterModules = modules.filter((module) => /^Chapter \d+:/.test(module.title));
  assert.equal(chapterModules.length, 29);
  assert.deepEqual(chapterModules.map((module) => Number(/^Chapter (\d+):/.exec(module.title)[1])), Array.from({ length: 29 }, (_, index) => index + 1));
  for (const module of chapterModules) {
    const lessons = css.filter((entity) => entity.parentRef === module.id);
    assert.equal(lessons.length, 1);
    assert.equal(lessons[0].title, `${module.title} — Complete Notes`);
    assert.equal(lessons[0].slug, 'complete-notes');
    assert.equal(lessons[0].id, `${module.id}-complete-notes`);
    assert.equal(module.published, true, `${module.title} module published`);
    assert.equal(lessons[0].contentStatus, 'published');
    assert.equal(lessons[0].published, true);
    assert.ok(lessons[0].plainText.length > 200, `${module.title} lesson content`);
    assert.ok(lessons[0].plainText.includes('Key Points to Remember'));
    assert.ok(lessons[0].plainText.includes('Common Mistakes'));
    assert.ok(lessons[0].plainText.includes('Interview Questions'));
    assert.ok(lessons[0].plainText.includes('Quick Revision Checklist'));
  }

  const practice = modules.find((module) => module.title === 'Phase 1: Mini Project & Practice');
  assert.ok(practice);
  assert.equal(practice.slug, 'project-and-practice');
  assert.equal(practice.color, 'emerald');
  assert.equal(practice.published, true);
  const practiceLessons = css.filter((entity) => entity.parentRef === practice.id).sort(sortContent);
  assert.equal(practiceLessons.length, 1);
  assert.equal(practiceLessons[0].title, 'Phase 1: Mini Project, Interview Questions & Practice Exercises');
  assert.equal(practiceLessons[0].contentStatus, 'published');
  assert.equal(practiceLessons[0].published, true);
  assert.ok(practiceLessons[0].plainText.includes('Modern Profile Card'));
  assert.ok(practiceLessons[0].plainText.includes('Phase 1 Practice Exercises'));

  const responsivePractice = modules.find((module) => module.title === 'Phase 2–4: Course Dashboard Project & Practice');
  assert.ok(responsivePractice);
  assert.equal(responsivePractice.slug, 'project-and-practice');
  assert.equal(responsivePractice.color, 'emerald');
  assert.equal(responsivePractice.published, true);
  const responsivePracticeLessons = css.filter((entity) => entity.parentRef === responsivePractice.id).sort(sortContent);
  assert.equal(responsivePracticeLessons.length, 1);
  assert.equal(responsivePracticeLessons[0].title, 'Phase 2–4: Complete Responsive Course Dashboard & Practice');
  assert.equal(responsivePracticeLessons[0].contentStatus, 'published');
  assert.equal(responsivePracticeLessons[0].published, true);
  assert.ok(responsivePracticeLessons[0].plainText.includes('Complete Responsive Course Dashboard'));
  assert.ok(responsivePracticeLessons[0].plainText.includes('Phase 2–4 Practice Exercises'));

  const projects = modules.find((module) => module.title === 'Practical CSS Projects');
  assert.ok(projects);
  assert.equal(projects.published, true);
  const projectLessons = css.filter((entity) => entity.parentRef === projects.id).sort(sortContent);
  assert.deepEqual(projectLessons.map((lesson) => lesson.title), projectTitles);
  assert.deepEqual(projectLessons.map((lesson) => lesson.order), [1, 2, 3, 4, 5]);
  assert.deepEqual(projectLessons.map((lesson) => lesson.difficulty), ['beginner', 'beginner', 'intermediate', 'intermediate', 'advanced']);
  assert.ok(projectLessons.every((lesson) => lesson.published === true && lesson.contentStatus === 'published'));
  assert.ok(projectLessons.every((lesson) => lesson.plainText.includes('Objective')));

  const finalWrapup = modules.find((module) => module.title === 'Phase 5–8: Interview Questions, Exercises & Course Wrap-Up');
  assert.ok(finalWrapup);
  assert.equal(finalWrapup.id, 'file:css-phase-8-projects-project-and-practice');
  assert.equal(finalWrapup.slug, 'project-and-practice');
  assert.equal(finalWrapup.order, 2);
  assert.equal(finalWrapup.color, 'emerald');
  assert.equal(finalWrapup.published, true);
  const finalWrapupLessons = css.filter((entity) => entity.parentRef === finalWrapup.id).sort(sortContent);
  assert.equal(finalWrapupLessons.length, 1);
  assert.equal(finalWrapupLessons[0].id, 'file:css-phase-8-projects-project-and-practice-course-wrapup-and-practice');
  assert.equal(finalWrapupLessons[0].title, 'Phase 5–8: Interview Questions, Exercises & Complete Course Wrap-Up');
  assert.equal(finalWrapupLessons[0].contentStatus, 'published');
  assert.equal(finalWrapupLessons[0].published, true);
  assert.ok(finalWrapupLessons[0].plainText.includes('Important CSS Interview Questions — Phase 5 to Phase 8'));
  assert.ok(finalWrapupLessons[0].plainText.includes('Practical Exercises — Phase 5 to Phase 8'));
  assert.ok(finalWrapupLessons[0].plainText.includes('Complete CSS Study Schedule'));
  assert.ok(finalWrapupLessons[0].plainText.includes('Syllabus Coverage'));

  const articles = css.filter((entity) => entity.kind === 'article');
  const publishedArticles = articles.filter((entity) => entity.published);
  const pendingArticles = articles.filter((entity) => !entity.published);
  assert.equal(articles.length, 40);
  assert.equal(publishedArticles.length, 40);
  assert.equal(pendingArticles.length, 0);
  assert.ok(articles.every((entity) => entity.role === 'lesson'));
  assert.ok(publishedArticles.every((entity) => entity.contentStatus === 'published' && entity.plainText.length > 200));
  assert.ok(publishedArticles.every((entity) => entity.readingTimeMinutes >= 1));
  assert.equal(new Set(articles.map((entity) => entity.id)).size, 40);

  assert.equal(publicCss.length, 83);
  assert.equal(publicCss.length, css.length);
  assert.ok(publicCss.every((entity) => entity.published === true));
  const publicIds = new Set(publicCss.map((entity) => entity.id));
  assert.ok(publicIds.has('file:css'));
  for (const part of parts) assert.ok(publicIds.has(part.id));
  for (const module of modules) assert.ok(publicIds.has(module.id));
  for (const article of articles) assert.ok(publicIds.has(article.id));

  const tracker = buildContentTracker(css);
  assert.equal(tracker.totalParts, 8);
  assert.equal(tracker.totalModules, 34);
  assert.equal(tracker.totalPlannedTopics, 40);
  assert.equal(tracker.publishedTopics, 40);
  assert.equal(tracker.pendingTopics, 0);
  assert.equal(tracker.draftTopics, 0);
  assert.equal(tracker.preparationPercentage, 100);
  for (const [phaseId, totalModules, totalPlannedTopics] of [
    ['file:css-phase-1-fundamentals', 7, 9],
    ['file:css-phase-2-styling-typography', 4, 4],
    ['file:css-phase-3-layout-mastery', 4, 4],
    ['file:css-phase-4-responsive-design', 4, 4],
    ['file:css-phase-5-effects-animations', 4, 4],
    ['file:css-phase-6-advanced', 5, 5],
    ['file:css-phase-7-professional', 4, 4],
    ['file:css-phase-8-projects', 2, 6],
  ]) {
    const scope = tracker.scopes.find((candidate) => candidate.id === phaseId);
    assert.ok(scope, `missing tracker scope ${phaseId}`);
    assert.equal(scope.totalModules, totalModules);
    assert.equal(scope.totalPlannedTopics, totalPlannedTopics);
    assert.equal(scope.publishedTopics, totalPlannedTopics);
    assert.equal(scope.pendingTopics, 0);
    assert.equal(scope.draftTopics, 0);
    assert.equal(scope.preparationPercentage, 100);
  }
});

test('CSS chapter modules carry the expected slugs, colors and published metadata', async () => {
  const registry = new ContentRegistry();
  await registry.refresh(true);
  const css = registry.list({ owner: true, bodies: true }).filter((entity) => entity.sourcePath.startsWith('courses/css/'));
  const bySlug = (slug) => css.find((entity) => entity.kind === 'module' && entity.slug === slug);

  const expected = [
    ['introduction-to-css', 'orange', 'beginner'],
    ['ways-to-add-css', 'violet', 'beginner'],
    ['css-selectors', 'blue', 'beginner'],
    ['colors-and-units', 'fuchsia', 'beginner'],
    ['backgrounds', 'cyan', 'beginner'],
    ['text-and-typography', 'rose', 'beginner'],
    ['css-box-model', 'gold', 'beginner'],
    ['display-and-visibility', 'emerald', 'beginner'],
    ['borders-and-shadows', 'indigo', 'beginner'],
    ['positioning', 'lime', 'intermediate'],
    ['flexbox-layout', 'sky', 'intermediate'],
    ['css-grid', 'orange', 'intermediate'],
    ['float-and-clear', 'violet', 'intermediate'],
    ['media-queries', 'blue', 'intermediate'],
    ['responsive-components', 'fuchsia', 'intermediate'],
    ['modern-responsive-css', 'cyan', 'intermediate'],
    ['css-transitions', 'rose', 'intermediate'],
    ['css-transforms', 'gold', 'intermediate'],
    ['css-animations', 'emerald', 'intermediate'],
    ['advanced-visual-effects', 'indigo', 'intermediate'],
    ['specificity-and-cascade', 'lime', 'advanced'],
    ['css-variables', 'sky', 'advanced'],
    ['advanced-css-functions', 'orange', 'advanced'],
    ['modern-css-features', 'violet', 'advanced'],
    ['css-architecture-and-organization', 'blue', 'advanced'],
    ['css-accessibility', 'fuchsia', 'advanced'],
    ['css-performance-and-optimization', 'cyan', 'advanced'],
    ['css-preprocessors', 'rose', 'advanced'],
    ['css-frameworks', 'gold', 'advanced'],
  ];
  for (const [index, [slug, color, difficulty]] of expected.entries()) {
    const module = bySlug(slug);
    assert.ok(module, `missing module ${slug}`);
    assert.equal(module.color, color);
    const article = css.find((entity) => entity.parentRef === module.id && entity.kind === 'article');
    assert.ok(article, `missing article for ${slug}`);
    assert.equal(article.difficulty, difficulty);
    assert.equal(module.published, true, `${slug} module published stage`);
    assert.equal(article.contentStatus, 'published');
    assert.equal(article.published, true);
    if (index >= 16) {
      assert.ok(article.plainText.includes('Mini-Project:'), `${slug} has a mini project`);
    }
  }
});

test('CSS lessons render sanitized tables, code examples and key topic content', async () => {
  const registry = new ContentRegistry();
  await registry.refresh(true);
  const all = registry.list({ owner: true, bodies: true });
  const byId = (id) => all.find((entity) => entity.id === id);

  for (const id of newArticleIds) {
    const article = byId(id);
    assert.ok(article, `missing new article ${id}`);
    assert.ok(article.plainText.length > 500, `${id} has substantial content`);
    assert.match(article.answerHtml, /<(h2|table|pre)/, `${id} renders structured HTML`);
    assert.doesNotMatch(article.answerHtml, /<(script|style|iframe)\b/i, `${id} has no executable markup`);
  }

  const typography = byId('file:css-phase-2-styling-typography-text-and-typography-complete-notes');
  assert.ok(typography);
  assert.match(typography.answerHtml, /<table>/);
  assert.match(typography.answerHtml, /class="language-css"/);
  assert.match(typography.answerHtml, /class="language-html"/);
  assert.match(typography.plainText, /font-family/);
  assert.match(typography.plainText, /Google Fonts/);
  assert.match(typography.plainText, /Editorial Article Header/);

  const positioning = byId('file:css-phase-3-layout-mastery-positioning-complete-notes');
  assert.ok(positioning);
  assert.match(positioning.answerHtml, /class="language-css"/);
  assert.match(positioning.plainText, /stacking context/i);
  assert.match(positioning.plainText, /z-index/);
  assert.match(positioning.plainText, /Sticky Course Header/);

  const flexbox = byId('file:css-phase-3-layout-mastery-flexbox-layout-complete-notes');
  assert.ok(flexbox);
  assert.match(flexbox.answerHtml, /class="language-html"/);
  assert.match(flexbox.plainText, /justify-content/);
  assert.match(flexbox.plainText, /align-content/);
  assert.match(flexbox.plainText, /Flexbox Navbar/);

  const grid = byId('file:css-phase-3-layout-mastery-css-grid-complete-notes');
  assert.ok(grid);
  assert.match(grid.answerHtml, /class="language-css"/);
  assert.match(grid.plainText, /auto-fit/);
  assert.match(grid.plainText, /grid-template-areas/);
  assert.match(grid.plainText, /Course Dashboard Grid/);

  const media = byId('file:css-phase-4-responsive-design-media-queries-complete-notes');
  assert.ok(media);
  assert.match(media.answerHtml, /<table>/);
  assert.match(media.plainText, /mobile-first/i);
  assert.match(media.plainText, /@media print/);
  assert.match(media.plainText, /Mobile-First Course Landing Page/);

  const modern = byId('file:css-phase-4-responsive-design-modern-responsive-css-complete-notes');
  assert.ok(modern);
  assert.match(modern.answerHtml, /class="language-css"/);
  assert.match(modern.plainText, /@container/);
  assert.match(modern.plainText, /object-fit/);
  assert.match(modern.plainText, /Reusable Responsive Media Card/);

  const dashboard = byId('file:css-phase-4-responsive-design-project-and-practice-dashboard-project-and-practice');
  assert.ok(dashboard);
  assert.match(dashboard.answerHtml, /<table>/);
  assert.match(dashboard.answerHtml, /class="language-html"/);
  assert.match(dashboard.answerHtml, /class="language-css"/);
  assert.match(dashboard.plainText, /Complete Responsive Course Dashboard/);
  assert.match(dashboard.plainText, /grid-template-areas/);
  assert.match(dashboard.plainText, /Phase 2–4 Practice Exercises/);
  assert.match(dashboard.plainText, /Important Interview Questions/);
  assert.match(dashboard.plainText, /How do you create a responsive website without a CSS framework\?/);
  assert.match(dashboard.plainText, /53\.3%/);
  assert.doesNotMatch(dashboard.answerHtml, /<script|<style/i);

  const transitions = byId('file:css-phase-5-effects-animations-css-transitions-complete-notes');
  assert.match(transitions.answerHtml, /class="language-css"/);
  assert.match(transitions.plainText, /transition-timing-function/);
  assert.match(transitions.plainText, /cubic-bezier/);
  assert.match(transitions.plainText, /Motion-Safe Interactive Button Set/);

  const transforms = byId('file:css-phase-5-effects-animations-css-transforms-complete-notes');
  assert.match(transforms.answerHtml, /<table>/);
  assert.match(transforms.plainText, /transform-origin/);
  assert.match(transforms.plainText, /perspective/);
  assert.match(transforms.plainText, /3D Flip Course Card/);

  const animations = byId('file:css-phase-5-effects-animations-css-animations-complete-notes');
  assert.match(animations.answerHtml, /class="language-css"/);
  assert.match(animations.plainText, /@keyframes/);
  assert.match(animations.plainText, /animation-fill-mode/);
  assert.match(animations.plainText, /Accessible Loading & Entrance Card/);

  const visualEffects = byId('file:css-phase-5-effects-animations-advanced-visual-effects-complete-notes');
  assert.match(visualEffects.answerHtml, /<table>/);
  assert.match(visualEffects.plainText, /backdrop-filter/);
  assert.match(visualEffects.plainText, /clip-path/);
  assert.match(visualEffects.plainText, /Visual Effects Showcase/);

  const specificity = byId('file:css-phase-6-advanced-specificity-and-cascade-complete-notes');
  assert.match(specificity.answerHtml, /<table>/);
  assert.match(specificity.plainText, /Specificity/);
  assert.match(specificity.plainText, /@layer/);
  assert.match(specificity.plainText, /Layered Component Theme/);

  const variables = byId('file:css-phase-6-advanced-css-variables-complete-notes');
  assert.match(variables.answerHtml, /class="language-css"/);
  assert.match(variables.answerHtml, /class="language-javascript"/);
  assert.match(variables.plainText, /color-scheme/);
  assert.match(variables.plainText, /setProperty/);
  assert.match(variables.plainText, /Themeable Course Progress Cards/);

  const functions = byId('file:css-phase-6-advanced-advanced-css-functions-complete-notes');
  assert.match(functions.answerHtml, /<table>/);
  assert.match(functions.plainText, /clamp\(/);
  assert.match(functions.plainText, /minmax\(/);
  assert.match(functions.plainText, /Fluid Course Grid & Pricing Cards/);

  const modernFeatures = byId('file:css-phase-6-advanced-modern-css-features-complete-notes');
  assert.match(modernFeatures.answerHtml, /<table>/);
  assert.match(modernFeatures.plainText, /:has\(\)/);
  assert.match(modernFeatures.plainText, /scroll-snap-type/);
  assert.match(modernFeatures.plainText, /subgrid/);
  assert.match(modernFeatures.plainText, /View Transitions/);
  assert.match(modernFeatures.plainText, /Modern Selectors & Scroll Snap Carousel/);

  const architecture = byId('file:css-phase-6-advanced-css-architecture-and-organization-complete-notes');
  assert.match(architecture.answerHtml, /<table>/);
  assert.match(architecture.plainText, /BEM/);
  assert.match(architecture.plainText, /CSS Modules/);
  assert.match(architecture.plainText, /BEM \+ Tokens Course Catalog/);

  const accessibility = byId('file:css-phase-7-professional-css-accessibility-complete-notes');
  assert.match(accessibility.answerHtml, /<table>/);
  assert.match(accessibility.plainText, /4\.76:1/);
  assert.match(accessibility.plainText, /prefers-reduced-motion/);
  assert.match(accessibility.plainText, /\.sr-only/);
  assert.match(accessibility.plainText, /Accessible Sign-Up Form/);

  const performance = byId('file:css-phase-7-professional-css-performance-and-optimization-complete-notes');
  assert.match(performance.answerHtml, /<table>/);
  assert.match(performance.plainText, /Reflow/);
  assert.match(performance.plainText, /will-change/);
  assert.match(performance.plainText, /critical CSS/i);
  assert.match(performance.plainText, /Performance-Friendly Animated Course Card/);

  const preprocessors = byId('file:css-phase-7-professional-css-preprocessors-complete-notes');
  assert.match(preprocessors.answerHtml, /<table>/);
  assert.match(preprocessors.plainText, /Sass/);
  assert.match(preprocessors.plainText, /@use/);
  assert.match(preprocessors.plainText, /@mixin/);
  assert.match(preprocessors.plainText, /SCSS Design System Starter/);

  const frameworks = byId('file:css-phase-7-professional-css-frameworks-complete-notes');
  assert.match(frameworks.answerHtml, /<table>/);
  assert.match(frameworks.plainText, /Bootstrap/);
  assert.match(frameworks.plainText, /Tailwind/);
  assert.match(frameworks.plainText, /@theme/);
  assert.match(frameworks.plainText, /Course Card in Vanilla CSS and Tailwind/);

  for (const [id, topic] of [
    ['file:css-phase-8-projects-practical-css-projects-project-1-personal-portfolio-website', 'SUMAN.DEV'],
    ['file:css-phase-8-projects-practical-css-projects-project-2-login-and-registration-ui', 'Welcome back'],
    ['file:css-phase-8-projects-practical-css-projects-project-3-e-commerce-product-page', 'Wireless Headphones'],
    ['file:css-phase-8-projects-practical-css-projects-project-4-admin-dashboard', 'Admin Dashboard'],
    ['file:css-phase-8-projects-practical-css-projects-project-5-food-delivery-website-ui', 'Add to Cart'],
  ]) {
    const project = byId(id);
    assert.match(project.answerHtml, /class="language-html"/);
    assert.match(project.answerHtml, /class="language-css"/);
    assert.match(project.plainText, new RegExp(topic));
    assert.match(project.plainText, /Accessibility Checklist/);
    assert.match(project.plainText, /Extension Challenge/);
  }

  const wrapup = byId('file:css-phase-8-projects-project-and-practice-course-wrapup-and-practice');
  assert.match(wrapup.answerHtml, /<table>/);
  assert.match(wrapup.plainText, /Important CSS Interview Questions — Phase 5 to Phase 8/);
  assert.match(wrapup.plainText, /Practical Exercises — Phase 5 to Phase 8/);
  assert.match(wrapup.plainText, /Complete CSS Study Schedule/);
  assert.match(wrapup.plainText, /Syllabus Coverage/);
  assert.match(wrapup.plainText, /35\. How do you implement dark mode\?/);
  assert.match(wrapup.plainText, /Complete personal portfolio website\./);
  assert.match(wrapup.plainText, /Complete food delivery website\./);
  assert.ok(wrapup.plainText.includes('Target: 23 of 23 completed.'));
  assert.match(wrapup.plainText, /100%/);
  assert.match(wrapup.plainText, /39 days/);
  assert.doesNotMatch(wrapup.answerHtml, /<script|<style|<iframe/i);
});
