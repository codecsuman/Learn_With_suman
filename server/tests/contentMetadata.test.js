import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { ContentRegistry } from '../src/content/contentRegistry.js';
import { validateOptionalMetadata } from '../src/content/contentSchema.js';

const meta = (id, extra = {}) => ({ schemaVersion: 1, id, slug: id, title: id, order: 1, published: true, ...extra });

async function withCourse(run) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'lws-meta-'));
  try {
    const dir = path.join(root, 'courses', 'sample');
    await mkdir(dir, { recursive: true });
    const write = async (relative, data) => {
      const full = path.join(dir, relative);
      await mkdir(path.dirname(full), { recursive: true });
      await writeFile(full, typeof data === 'string' ? data : `${JSON.stringify(data, null, 2)}\n`);
    };
    await run({ root, write });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

test('optional metadata is accepted and topic inheritance follows the parent chain', () => withCourse(async ({ root, write }) => {
  await write('skill.json', meta('sample'));
  await write('part/part.json', meta('part', { topic: 'java' }));
  await write('part/module/module.json', meta('module', { type: 'notes', topic: 'dsa', color: 'rose' }));
  await write('part/module/article.md', `---\n${JSON.stringify(meta('article', { difficulty: 'easy', leetcodeNumber: 1, estimatedMinutes: 7 }))}\n---\nInherited topic lesson.`);
  const registry = new ContentRegistry(root);
  await registry.refresh(true);
  assert.deepEqual(registry.errors, []);
  const part = registry.entities.get('file:part');
  const module = registry.entities.get('file:module');
  const article = registry.entities.get('file:article');
  assert.equal(part.topic, 'java');
  assert.equal(module.topic, 'dsa');
  assert.equal(module.color, 'rose');
  assert.equal(article.difficulty, 'easy');
  assert.equal(article.leetcodeNumber, 1);
  assert.equal(article.estimatedMinutes, 7);
  // The module override wins over the part topic.
  assert.equal(registry.topicOf(article), 'dsa');
  assert.equal(registry.topicOf(part), 'java');
  // File-backed content is never editable or deletable from the admin UI/API.
  assert.deepEqual(article.capabilities, { editContent: false, deleteContent: false });
  assert.deepEqual(module.capabilities, { editContent: false, deleteContent: false });
  assert.deepEqual(part.capabilities, { editContent: false, deleteContent: false });
}));

test('unknown topic and colour values fail with a clear message', () => withCourse(async ({ root, write }) => {
  await write('skill.json', meta('sample'));
  await write('part/part.json', meta('part'));
  await write('part/bad-topic/module.json', meta('bad-topic', { type: 'notes', topic: 'ruby' }));
  await write('part/bad-color/module.json', meta('bad-color', { type: 'notes', color: 'pink' }));
  const registry = new ContentRegistry(root);
  await registry.refresh(true);
  const messages = registry.errors.map(error => error.message).join(' | ');
  assert.match(messages, /Unknown topic "ruby"/);
  assert.match(messages, /Unknown color "pink"/);
  assert.ok(!registry.entities.has('file:bad-topic'));
  assert.ok(!registry.entities.has('file:bad-color'));
}));

test('validateOptionalMetadata enforces kinds, values and numeric ranges', () => {
  assert.equal(validateOptionalMetadata({}, 'article'), null);
  assert.match(validateOptionalMetadata({ color: 'rose' }, 'article'), /only supported on modules/);
  assert.match(validateOptionalMetadata({ difficulty: 'impossible' }, 'article'), /Unknown difficulty/);
  assert.match(validateOptionalMetadata({ leetcodeNumber: 0 }, 'article'), /positive integer/);
  assert.match(validateOptionalMetadata({ estimatedMinutes: 1.5 }, 'article'), /positive integer/);
  assert.equal(validateOptionalMetadata({ topic: 'placement', difficulty: 'beginner' }, 'article'), null);
});
