import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { answerToCopyText } from '../src/services/promptService.js';

const app = createApp();

let skill;
let promptModule;
let secondPromptModule;
let notesModule;

const PROMPT_HTML =
  '<h2>Code review</h2><p>Review <strong>{{language}}</strong> code about {{topic}} &amp; edge cases.</p>' +
  '<pre><code class="language-python">def check(items):\n    for item in items:\n        if item &lt; 0:\n            print("```")\n\n    return items</code></pre>' +
  '<ul><li><p>Point one</p></li><li><p>Point two</p></li></ul><p>End</p>';

const PROMPT_COPY_TEXT =
  'Code review\n\n' +
  'Review {{language}} code about {{topic}} & edge cases.\n\n' +
  'def check(items):\n    for item in items:\n        if item < 0:\n            print("```")\n\n    return items\n\n' +
  '- Point one\n' +
  '- Point two\n\n' +
  'End';

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();
  skill = await Skill.create({ name: 'Writing', order: 0, published: true });
  promptModule = await Module.create({
    skillId: skill._id,
    title: 'Blog prompts',
    type: 'prompt',
    order: 1,
    published: true,
  });
  secondPromptModule = await Module.create({
    skillId: skill._id,
    title: 'Interview prompts',
    type: 'prompt',
    order: 2,
    published: true,
  });
  notesModule = await Module.create({
    skillId: skill._id,
    title: 'Notes',
    type: 'notes',
    order: 3,
    published: true,
  });

  await Question.create([
    {
      moduleId: promptModule._id,
      title: 'Explain {{topic}} simply',
      answer: PROMPT_HTML,
      tags: ['writing', 'code'],
      order: 2,
      published: true,
    },
    {
      moduleId: promptModule._id,
      title: 'Outline a blog post',
      answer: '<p>Write an outline about {{topic}} for beginners.</p>',
      tags: ['writing'],
      order: 1,
      published: true,
    },
    {
      moduleId: secondPromptModule._id,
      title: 'Mock interview questions',
      answer: '<p>Ask three questions about {{subject}}.</p>',
      tags: ['interview', 'writing'],
      order: 1,
      published: true,
    },
    {
      moduleId: notesModule._id,
      title: 'Not a prompt',
      answer: '<p>This lives in a notes module and must not be listed.</p>',
      tags: ['writing'],
      order: 1,
      published: true,
    },
  ]);
});

describe('Prompt library API', () => {
  test('lists prompts from prompt modules only, in module then item order, with context and plain text', async () => {
    const response = await request(app).get('/api/prompts').expect(200);
    const { data } = response.body;

    assert.equal(data.query, '');
    assert.equal(data.tag, '');
    assert.equal(data.total, 3);
    assert.equal(data.limit, 200);
    assert.equal(data.truncated, false);

    assert.deepEqual(
      data.results.map((entry) => entry.title),
      ['Outline a blog post', 'Explain {{topic}} simply', 'Mock interview questions'],
    );

    const first = data.results[0];
    assert.equal(first.module.title, 'Blog prompts');
    assert.equal(first.skill.name, 'Writing');
    assert.deepEqual(first.tags, ['writing']);
    assert.equal(first.plainText, 'Write an outline about {{topic}} for beginners.');
    assert.match(first.answer, /<p>/);
    assert.ok(first.updatedAt);

    assert.deepEqual(
      data.tags,
      [
        { tag: 'writing', count: 3 },
        { tag: 'code', count: 1 },
        { tag: 'interview', count: 1 },
      ],
    );
    assert.ok(!data.results.some((entry) => entry.title === 'Not a prompt'));
  });

  test('plainText keeps placeholders and code-block whitespace byte-for-byte', async () => {
    const response = await request(app).get('/api/prompts?q=Explain').expect(200);
    const [entry] = response.body.data.results;

    assert.equal(entry.plainText, PROMPT_COPY_TEXT);
    assert.equal(answerToCopyText(PROMPT_HTML), PROMPT_COPY_TEXT);

    // Blank lines, indentation and fences INSIDE a code block are untouched.
    const code = '<pre><code>line 1\n\n\n    indented {{x}}\n```\nfence stays</code></pre>';
    assert.equal(answerToCopyText(code), 'line 1\n\n\n    indented {{x}}\n```\nfence stays');
  });

  test('title search is case-insensitive, requires every term and ignores answer/tag-only words', async () => {
    const single = await request(app).get('/api/prompts?q=OUTLINE').expect(200);
    assert.equal(single.body.data.total, 1);
    assert.equal(single.body.data.results[0].title, 'Outline a blog post');

    const multi = await request(app).get('/api/prompts?q=explain%20topic').expect(200);
    assert.equal(multi.body.data.total, 1);
    assert.equal(multi.body.data.results[0].title, 'Explain {{topic}} simply');

    const partial = await request(app).get('/api/prompts?q=explain%20outline').expect(200);
    assert.equal(partial.body.data.total, 0);
    assert.deepEqual(partial.body.data.results, []);

    // Words that exist only in an answer or a tag must not match a title search.
    const answerOnly = await request(app).get('/api/prompts?q=beginners').expect(200);
    assert.equal(answerOnly.body.data.total, 0);
    // "code" is a tag and appears in an answer, but in no prompt title.
    const tagOnly = await request(app).get('/api/prompts?q=code').expect(200);
    assert.equal(tagOnly.body.data.total, 0);
  });

  test('tag filter narrows to one tag, combines with title search and normalises the tag input', async () => {
    const writing = await request(app).get('/api/prompts?tag=writing').expect(200);
    assert.equal(writing.body.data.tag, 'writing');
    assert.equal(writing.body.data.total, 3);

    const code = await request(app).get('/api/prompts?tag=%20%20CODE%20').expect(200);
    assert.equal(code.body.data.tag, 'code');
    assert.equal(code.body.data.total, 1);
    assert.equal(code.body.data.results[0].title, 'Explain {{topic}} simply');
    // Tag chips still list every tag from the title-filtered set.
    assert.deepEqual(
      code.body.data.tags.map((entry) => entry.tag).sort(),
      ['code', 'interview', 'writing'],
    );

    const combined = await request(app).get('/api/prompts?q=blog&tag=writing').expect(200);
    assert.equal(combined.body.data.total, 1);
    assert.equal(combined.body.data.results[0].title, 'Outline a blog post');

    const none = await request(app).get('/api/prompts?tag=missing').expect(200);
    assert.equal(none.body.data.total, 0);
    assert.deepEqual(none.body.data.results, []);
  });

  test('clearing q and tag restores the full library', async () => {
    const filtered = await request(app).get('/api/prompts?q=blog&tag=code').expect(200);
    assert.equal(filtered.body.data.total, 0);

    const cleared = await request(app).get('/api/prompts?q=&tag=').expect(200);
    assert.equal(cleared.body.data.query, '');
    assert.equal(cleared.body.data.tag, '');
    assert.equal(cleared.body.data.total, 3);
  });

  test('an empty prompt library returns an honest empty payload', async () => {
    await Module.deleteMany({ type: 'prompt' });

    const response = await request(app).get('/api/prompts').expect(200);
    assert.deepEqual(response.body.data, {
      query: '',
      tag: '',
      tags: [],
      total: 0,
      limit: 200,
      truncated: false,
      results: [],
    });

    // A prompt module with no items is also empty.
    await Module.create({ skillId: skill._id, title: 'Empty prompts', type: 'prompt', order: 4 });
    const emptyModule = await request(app).get('/api/prompts').expect(200);
    assert.equal(emptyModule.body.data.total, 0);
    assert.deepEqual(emptyModule.body.data.results, []);
  });

  test('validates q and tag: repeated or overlong values are rejected', async () => {
    const repeatedQ = await request(app).get('/api/prompts?q=a&q=b').expect(400);
    assert.equal(repeatedQ.body.error.code, 'VALIDATION_ERROR');
    assert.ok(repeatedQ.body.error.details.fields.q);

    const repeatedTag = await request(app).get('/api/prompts?tag=a&tag=b').expect(400);
    assert.equal(repeatedTag.body.error.code, 'VALIDATION_ERROR');
    assert.ok(repeatedTag.body.error.details.fields.tag);

    const longQ = await request(app).get(`/api/prompts?q=${'x'.repeat(201)}`).expect(400);
    assert.equal(longQ.body.error.code, 'VALIDATION_ERROR');
    assert.ok(longQ.body.error.details.fields.q);

    const longTag = await request(app).get(`/api/prompts?tag=${'x'.repeat(61)}`).expect(400);
    assert.equal(longTag.body.error.code, 'VALIDATION_ERROR');
    assert.ok(longTag.body.error.details.fields.tag);
  });

  test('caps the response at 200 items but reports the real total', async () => {
    const many = Array.from({ length: 205 }, (_, index) => ({
      moduleId: promptModule._id,
      title: `Bulk prompt ${String(index + 1).padStart(3, '0')}`,
      answer: `<p>Prompt ${index + 1} about {{topic}}</p>`,
      tags: ['bulk'],
      order: 10 + index,
      published: true,
    }));
    await Question.insertMany(many);

    const response = await request(app).get('/api/prompts?tag=bulk').expect(200);
    assert.equal(response.body.data.total, 205);
    assert.equal(response.body.data.results.length, 200);
    assert.equal(response.body.data.truncated, true);
    assert.equal(response.body.data.tags.find((entry) => entry.tag === 'bulk').count, 205);
  });

  test('module content also exposes plainText for prompt cards', async () => {
    const response = await request(app)
      .get(`/api/modules/${promptModule._id}/content`)
      .expect(200);
    const explain = response.body.data.questions.find(
      (question) => question.title === 'Explain {{topic}} simply',
    );
    assert.equal(explain.plainText, PROMPT_COPY_TEXT);
    assert.equal(response.body.data.module.type, 'prompt');
  });
});
