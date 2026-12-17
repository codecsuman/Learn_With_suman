import test from 'node:test';
import assert from 'node:assert/strict';
import { buildContentTracker } from '../src/content/contentTracker.js';

const entities = [
  { id: 'file:java', kind: 'skill', title: 'Java', order: 1 },
  { id: 'file:part-a', kind: 'part', parentRef: 'file:java', title: 'Java', order: 1, topic: 'java' },
  { id: 'file:mod-a', kind: 'module', parentRef: 'file:part-a', title: 'Module A', order: 1 },
  { id: 'file:a1', kind: 'article', parentRef: 'file:mod-a', title: 'A1', order: 1, contentStatus: 'published', role: 'lesson' },
  { id: 'file:a2', kind: 'article', parentRef: 'file:mod-a', title: 'A2', order: 2, contentStatus: 'pending', role: 'lesson' },
  { id: 'file:r1', kind: 'article', parentRef: 'file:mod-a', title: 'R1', order: 3, contentStatus: 'published', role: 'reference' },
  { id: 'file:part-b', kind: 'part', parentRef: 'file:java', title: 'DSA', order: 2, topic: 'dsa' },
  { id: 'file:mod-b', kind: 'module', parentRef: 'file:part-b', title: 'Module B', order: 1 },
  { id: 'file:b1', kind: 'article', parentRef: 'file:mod-b', title: 'B1', order: 1, contentStatus: 'published', role: 'lesson' },
];

test('per-topic totals resolve inherited topics and separate references', () => {
  const tracker = buildContentTracker(entities);
  const java = tracker.topics.find(topic => topic.topic === 'java');
  const dsa = tracker.topics.find(topic => topic.topic === 'dsa');
  assert.equal(java.totalPlannedTopics, 2);
  assert.equal(java.publishedTopics, 1);
  assert.equal(java.pendingTopics, 1);
  assert.equal(java.referenceArticles, 1);
  assert.equal(java.preparationPercentage, 50);
  assert.equal(dsa.publishedTopics, 1);
  assert.equal(dsa.referenceArticles, 0);
  assert.equal(tracker.topics.find(topic => topic.topic === 'default'), undefined);
});

test('untagged entities fall into an explicit default bucket', () => {
  const tracker = buildContentTracker([
    { id: 'file:skill', kind: 'skill', title: 'Sample', order: 1 },
    { id: 'file:mod', kind: 'module', parentRef: 'file:skill', title: 'Untagged', order: 1 },
    { id: 'file:x', kind: 'article', parentRef: 'file:mod', title: 'X', order: 1, contentStatus: 'published', role: 'lesson' },
  ]);
  const fallback = tracker.topics.find(topic => topic.topic === 'default');
  assert.ok(fallback);
  assert.equal(fallback.publishedTopics, 1);
  assert.equal(fallback.preparationPercentage, 100);
});
