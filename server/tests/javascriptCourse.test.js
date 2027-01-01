import test from 'node:test';
import assert from 'node:assert/strict';
import { ContentRegistry } from '../src/content/contentRegistry.js';
import { buildContentTracker } from '../src/content/contentTracker.js';

test('JavaScript supplied syllabus publishes all chapters and projects with complete Start Here guides', async () => {
 const registry = new ContentRegistry(); await registry.refresh(true);
 assert.deepEqual(registry.errors, []);
 const all = registry.list({owner:true,bodies:true}).filter(e => e.sourcePath.startsWith('courses/javascript/'));
 assert.equal(all.filter(e=>e.kind==='part').length,8);
 assert.equal(all.filter(e=>e.kind==='module').length,43);
 const articles=all.filter(e=>e.kind==='article'); assert.equal(articles.length,67);
 const pending=articles.filter(e=>e.contentStatus==='pending'); assert.equal(pending.length,0);
 assert.ok(pending.every(e=>e.id.includes('course-guide') && e.plainText===''));
 const chapters=all.filter(e=>e.kind==='module' && /^Chapter \d+:/.test(e.title));
 assert.equal(chapters.length,35); assert.ok(chapters.every(e=>e.published));
 const projects=articles.filter(e=>e.slug.startsWith('project-')); assert.equal(projects.length,24);
 assert.ok(projects.every(e=>e.published && e.answerHtml.length>100));
 for(const article of articles.filter(e=>e.published)) {
  assert.ok(article.plainText.length>100,article.id);
  assert.doesNotMatch(article.answerHtml,/<script\b|<iframe\b/i);
 }
 const tracker=buildContentTracker(all);
 assert.equal(tracker.publishedTopics,67); assert.equal(tracker.pendingTopics,0);
 assert.equal(tracker.preparationPercentage,100);
});
