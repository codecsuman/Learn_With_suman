import './helpers/testEnv.js';
import { before, after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { getContent, getContentById } from '../src/services/unifiedContentService.js';
import { evaluateQuestion } from '../src/services/searchService.js';
import { ContentRegistry, contentRegistry, searchTextFor } from '../src/content/contentRegistry.js';

before(connectTestDatabase);
beforeEach(clearTestDatabase);
after(disconnectTestDatabase);

test('unified detail reads preserve body, metadata and sibling navigation without leaking list bodies', async () => {
  const skill = await Skill.create({ name: 'Content read fixture', published: true });
  const module = await Module.create({ skillId: skill._id, title: 'Examples', published: true });
  const rows = await Question.create([
    {moduleId:module._id,title:'First',answer:'<p>First answer</p>',order:0,published:true},
    {moduleId:module._id,title:'Selected',answer:'<pre><code>  exact\n</code></pre>',tags:['java'],order:1,published:true},
    {moduleId:module._id,title:'Last',answer:'<p>Last answer</p>',order:2,published:true},
  ]);
  const detail = await getContentById(String(rows[1]._id));
  assert.equal(detail.answerHtml, rows[1].answer);
  assert.deepEqual(detail.tags, ['java']);
  assert.equal(detail.previousId, String(rows[0]._id));
  assert.equal(detail.nextId, String(rows[2]._id));
  assert.equal(detail.parentRef, String(module._id));
  assert.equal(detail.source, 'database');
  assert.ok((await getContent()).every(e => !Object.hasOwn(e, 'answerHtml')));
  assert.equal((await getContentById(String(skill._id))).kind, 'skill');
});

test('cached file search projection preserves plain-text ranking and snippets across entity replacement', () => {
  const entity = { answerHtml:'<p>Java &amp; collections</p><pre>HashMap\nexample</pre>' };
  const terms = ['java','hashmap'];
  assert.deepEqual(evaluateQuestion({title:'Java',answer:entity.answerHtml},terms,'java hashmap'), evaluateQuestion({title:'Java',searchText:searchTextFor(entity)},terms,'java hashmap'));
  const changed = { answerHtml:'<p>Updated SQL text</p>' };
  assert.equal(searchTextFor(changed), 'Updated SQL text');
  assert.equal(Object.hasOwn(entity, 'searchText'), false);
});

test('learning article navigation follows the whole course reading order across modules', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'lws-reading-order-'));
  const previousRoot = contentRegistry.root;
  const meta = (id, extra = {}) => ({ schemaVersion: 1, id, slug: id, title: id, order: 1, published: true, ...extra });
  const writeJson = async (file, value) => { await mkdir(path.dirname(file), { recursive: true }); await writeFile(file, JSON.stringify(value)); };
  const writeArticle = async (dir, id, extra, body) => writeFile(path.join(dir, `${id}.md`), `---\n${JSON.stringify(meta(id, { contentStatus: 'published', ...extra }))}\n---\n${body}`);
  try {
    const courseDir = path.join(root, 'courses', 'sample');
    await writeJson(path.join(courseDir, 'skill.json'), meta('sample'));
    const partDir = path.join(courseDir, 'part-a');
    await writeJson(path.join(partDir, 'part.json'), meta('part-a'));
    const modADir = path.join(partDir, 'mod-a');
    await writeJson(path.join(modADir, 'module.json'), meta('mod-a', { type: 'notes', order: 1 }));
    await writeArticle(modADir, 'one', { order: 1 }, 'One lesson body.');
    await writeArticle(modADir, 'two', { order: 2 }, 'Two lesson body.');
    const modBDir = path.join(partDir, 'mod-b');
    await writeJson(path.join(modBDir, 'module.json'), meta('mod-b', { type: 'notes', order: 2 }));
    await writeArticle(modBDir, 'three', { order: 1 }, 'Three lesson body.');
    await writeArticle(modBDir, 'pending', { order: 2, contentStatus: 'pending', published: false }, '');
    await writeArticle(modBDir, 'ref', { order: 3, role: 'reference' }, 'Source reference extract.');

    const fixtureRegistry = new ContentRegistry(root);
    await fixtureRegistry.refresh(true);
    assert.deepEqual(fixtureRegistry.errors, []);
    contentRegistry.root = root;
    contentRegistry.entities.clear();
    contentRegistry.cache.clear();
    await contentRegistry.refresh(true);

    const one = await getContentById('file:one');
    assert.equal(one.nextId, 'file:two');
    assert.equal(one.previousId, null);
    const two = await getContentById('file:two');
    assert.equal(two.parentRef, 'file:mod-a');
    assert.equal(two.previousId, 'file:one');
    assert.equal(two.nextId, 'file:three');
    const three = await getContentById('file:three');
    assert.equal(three.parentRef, 'file:mod-b');
    assert.equal(three.previousId, 'file:two');
    assert.equal(three.nextId, null);
    const pending = await getContentById('file:pending', { owner: true });
    assert.equal(pending.previousId, null);
    assert.equal(pending.nextId, null);
  } finally {
    contentRegistry.root = previousRoot;
    contentRegistry.entities.clear();
    contentRegistry.cache.clear();
    contentRegistry.scannedAt = 0;
    await rm(root, { recursive: true, force: true });
  }
});
