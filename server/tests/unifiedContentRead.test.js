import './helpers/testEnv.js';
import { before, after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { getContent, getContentById } from '../src/services/unifiedContentService.js';
import { evaluateQuestion } from '../src/services/searchService.js';
import { searchTextFor } from '../src/content/contentRegistry.js';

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
