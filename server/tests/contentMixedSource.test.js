import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ContentRegistry, setDbParentResolver } from '../src/content/contentRegistry.js';
import { buildContentTracker } from '../src/content/contentTracker.js';

const run = promisify(execFile);
const scriptsDir = fileURLToPath(new URL('../scripts/', import.meta.url));
const HEX = '64b0f0a1c2d3e4f567890123';

const meta = (id, title, extra = {}) =>
  JSON.stringify({ schemaVersion: 1, id, slug: id, title, order: 1, published: true, ...extra });
const article = (id, extra = {}, body = '## Hello\n\nExample material') =>
  `---\n${meta(id, 'Article', extra)}\n---\n${body}`;

async function fixture(run) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'lws-mixed-'));
  const moduleDir = path.join(root, 'courses', 'example', 'module');
  await mkdir(moduleDir, { recursive: true });
  await writeFile(path.join(root, 'courses', 'example', 'skill.json'), meta('example', 'Example'));
  await writeFile(path.join(moduleDir, 'module.json'), meta('example-module', 'Module', { type: 'notes' }));
  try {
    await run(root, moduleDir);
  } finally {
    setDbParentResolver(null);
    await rm(root, { recursive: true, force: true });
  }
}

test('database parent references are verified only when a resolver is installed', () => fixture(async (root, moduleDir) => {
  await writeFile(path.join(moduleDir, 'db-child.md'), article('db-child', { parentRef: HEX }));
  setDbParentResolver(() => false);
  const registry = new ContentRegistry(root);
  await registry.refresh(true);
  assert.equal(registry.entities.has('file:db-child'), false);
  assert.ok(registry.errors.some(e => e.message === 'Missing MongoDB parent reference or incorrect parent type.'));

  setDbParentResolver((id, expectedKinds) => id === HEX && expectedKinds.includes('module'));
  await registry.refresh(true);
  assert.equal(registry.entities.has('file:db-child'), true);
  assert.equal(registry.errors.length, 0);

  // No resolver (the standalone validator) keeps syntax-only validation.
  setDbParentResolver(null);
  const offline = new ContentRegistry(root);
  await offline.refresh(true);
  assert.equal(offline.entities.has('file:db-child'), true);
  assert.equal(offline.errors.length, 0);
}));

test('incorrect database parent types are rejected through the resolver', () => fixture(async (root) => {
  const partDir = path.join(root, 'courses', 'example', 'part-x');
  await mkdir(partDir, { recursive: true });
  await writeFile(path.join(partDir, 'part.json'), meta('part-x', 'Part X', { parentRef: HEX }));
  // Resolver only accepts the hex id as a module; a part needs a skill parent.
  setDbParentResolver((id, expectedKinds) => id === HEX && expectedKinds.includes('module'));
  const registry = new ContentRegistry(root);
  await registry.refresh(true);
  assert.equal(registry.entities.has('file:part-x'), false);
  assert.ok(registry.errors.some(e => e.message === 'Missing MongoDB parent reference or incorrect parent type.'));
}));

test('topic-group entities nest between module and article', () => fixture(async (root, moduleDir) => {
  const groupDir = path.join(moduleDir, 'group-a');
  await mkdir(groupDir, { recursive: true });
  await writeFile(path.join(groupDir, 'group.json'), meta('group-a', 'Group A'));
  await writeFile(path.join(groupDir, 'grouped.md'), article('grouped-article'));
  await writeFile(path.join(moduleDir, 'plain.md'), article('plain-article'));

  const registry = new ContentRegistry(root);
  await registry.refresh(true);
  assert.equal(registry.errors.length, 0);
  const group = registry.entities.get('file:group-a');
  const grouped = registry.entities.get('file:grouped-article');
  assert.equal(group.kind, 'group');
  assert.equal(group.parentRef, 'file:example-module');
  assert.equal(grouped.parentRef, 'file:group-a');

  const tracker = buildContentTracker(registry.list({ owner: true }));
  assert.equal(tracker.totalTopicGroups, 1);
  assert.ok(tracker.scopes.some(s => s.kind === 'group' && s.id === 'file:group-a'));

  // An article directly under a skill is still invalid.
  await writeFile(path.join(root, 'courses', 'example', 'stray.md'), article('stray-article'));
  await registry.refresh(true);
  assert.equal(registry.entities.has('file:stray-article'), false);
  assert.ok(registry.errors.some(e => e.path.endsWith('stray.md')));
}));

test('body cache respects the byte budget and re-materialises on demand', () => fixture(async (root, moduleDir) => {
  const body = 'word '.repeat(400);
  await writeFile(path.join(moduleDir, 'one.md'), article('one-article', {}, body));
  await writeFile(path.join(moduleDir, 'two.md'), article('two-article', {}, body));
  await writeFile(path.join(moduleDir, 'three.md'), article('three-article', {}, body));
  process.env.CONTENT_BODY_CACHE_BYTES = '2500';
  try {
    const registry = new ContentRegistry(root);
    await registry.refresh(true);
    assert.equal(registry.errors.length, 0);

    // Only the newest payloads fit the budget; the oldest was evicted.
    let resident = 0;
    for (const entry of registry.cache.values()) if (entry.bytes) resident += 1;
    assert.ok(resident < 3, `expected eviction, ${resident} bodies resident`);

    // Evicted bodies re-materialise from disk with identical output.
    const first = registry.entities.get('file:one-article');
    assert.match(first.answerHtml, /word word word/);
    assert.equal(first.plainText.trim().split(/\s+/).length, 400);

    // List copies never carry bodies unless explicitly requested.
    const plain = registry.list().find(e => e.id === 'file:one-article');
    assert.equal(plain.answerHtml, undefined);
    assert.equal(plain.plainText, undefined);
    const withBodies = registry.list({ bodies: true }).find(e => e.id === 'file:one-article');
    assert.match(withBodies.answerHtml, /word word word/);
    assert.ok(withBodies.readingTimeMinutes >= 2);
  } finally {
    delete process.env.CONTENT_BODY_CACHE_BYTES;
  }
}));

test('change listeners receive watcher refresh notifications', () => fixture(async (root) => {
  const registry = new ContentRegistry(root);
  await registry.refresh(true);
  const seen = [];
  const unsubscribe = registry.onChange(info => seen.push(info));
  registry.emitChange({ scannedAt: registry.scannedAt, count: registry.entities.size });
  assert.equal(seen.length, 1);
  assert.equal(seen[0].count, registry.entities.size);
  unsubscribe();
  registry.emitChange({ scannedAt: registry.scannedAt, count: registry.entities.size });
  assert.equal(seen.length, 1);
}));

test('content CLI reassigns the parent of an orphaned entity', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'lws-cli-'));
  try {
    const moduleDir = path.join(root, 'courses', 'example', 'module');
    const otherDir = path.join(root, 'courses', 'example', 'module-other');
    await mkdir(moduleDir, { recursive: true });
    await mkdir(otherDir, { recursive: true });
    await writeFile(path.join(root, 'courses', 'example', 'skill.json'), meta('example', 'Example'));
    await writeFile(path.join(moduleDir, 'module.json'), meta('example-module', 'Module', { type: 'notes' }));
    await writeFile(path.join(otherDir, 'module.json'), meta('module-other', 'Other', { type: 'notes' }));
    // Orphan: parentRef points at a file id that does not exist.
    await writeFile(path.join(moduleDir, 'orphan.md'), article('orphan-article', { parentRef: 'file:does-not-exist' }));

    const env = { ...process.env, CONTENT_ROOT: root };
    await run(process.execPath, ['content.js', 'reassign-parent', '--id', 'orphan-article', '--parentRef', 'module-other'], { cwd: scriptsDir, env });

    const text = await import('node:fs/promises').then(fs => fs.readFile(path.join(moduleDir, 'orphan.md'), 'utf8'));
    assert.match(text, /"parentRef": "file:module-other"/);

    const registry = new ContentRegistry(root);
    await registry.refresh(true);
    assert.equal(registry.errors.length, 0);
    assert.equal(registry.entities.get('file:orphan-article').parentRef, 'file:module-other');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
