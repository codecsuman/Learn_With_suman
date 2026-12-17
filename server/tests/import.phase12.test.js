import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Owner } from '../src/models/Owner.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const credentials = { username: 'owner', password: 'correct-horse-battery-9' };
let agent;
let skill;
let otherSkill;
let moduleDoc;
let secondModule;
let existing;

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();
  resetLoginAttempts();
  await Owner.create({
    username: credentials.username,
    passwordHash: await hashPassword(credentials.password),
    displayName: 'Suman',
  });
  skill = await Skill.create({ name: 'Java', order: 0 });
  otherSkill = await Skill.create({ name: 'JavaScript', order: 1 });
  moduleDoc = await Module.create({ skillId: skill._id, title: 'Collections', order: 0 });
  secondModule = await Module.create({ skillId: skill._id, title: 'Concurrency', order: 1 });
  existing = await Question.create({
    moduleId: moduleDoc._id,
    title: 'Existing Question',
    answer: '<p>Already here</p>',
    order: 0,
  });

  agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
});

const preview = (body = {}) =>
  agent.post('/api/import/preview').send({
    skillId: String(skill._id),
    moduleId: String(moduleDoc._id),
    ...body,
  });

const commit = (body = {}) =>
  agent.post('/api/import/commit').send({
    skillId: String(skill._id),
    moduleId: String(moduleDoc._id),
    confirm: true,
    ...body,
  });

describe('Bulk import API', () => {
  test('requires the owner session for preview and commit', async () => {
    const body = {
      skillId: String(skill._id),
      moduleId: String(moduleDoc._id),
      format: 'json',
      content: JSON.stringify([{ title: 'Blocked', answer: 'Nope' }]),
      confirm: true,
    };
    await request(app).post('/api/import/preview').send(body).expect(401);
    await request(app).post('/api/import/commit').send(body).expect(401);
    assert.equal(await Question.countDocuments(), 1);
  });

  test('validates destination, format, content shape and row limit', async () => {
    const missingFormat = await agent
      .post('/api/import/preview')
      .send({ skillId: String(skill._id), moduleId: String(moduleDoc._id), content: '[]' })
      .expect(400);
    assert.equal(missingFormat.body.error.code, 'VALIDATION_ERROR');

    const badFormat = await preview({ format: 'xml', content: '<x/>' }).expect(400);
    assert.equal(badFormat.body.error.code, 'VALIDATION_ERROR');

    const emptyContent = await preview({ format: 'text', content: '   ' }).expect(400);
    assert.equal(emptyContent.body.error.code, 'VALIDATION_ERROR');

    const badSkill = await preview({ skillId: 'nope', format: 'json', content: '[]' }).expect(400);
    assert.equal(badSkill.body.error.code, 'INVALID_ID');

    const missingModule = await preview({ moduleId: [], format: 'json', content: '[]' }).expect(400);
    assert.equal(missingModule.body.error.code, 'INVALID_ID');

    const unknownSkill = await agent
      .post('/api/import/preview')
      .send({
        skillId: '000000000000000000000000',
        moduleId: String(moduleDoc._id),
        format: 'json',
        content: '[]',
      })
      .expect(404);
    assert.equal(unknownSkill.body.error.code, 'NOT_FOUND');

    const mismatch = await agent
      .post('/api/import/preview')
      .send({
        skillId: String(otherSkill._id),
        moduleId: String(moduleDoc._id),
        format: 'json',
        content: JSON.stringify([{ title: 'A', answer: 'B' }]),
      })
      .expect(400);
    assert.equal(mismatch.body.error.code, 'VALIDATION_ERROR');

    const invalidJson = await preview({ format: 'json', content: '[{oops' }).expect(400);
    assert.equal(invalidJson.body.error.code, 'VALIDATION_ERROR');

    const wrongJsonShape = await preview({ format: 'json', content: '{"items":[]}' }).expect(400);
    assert.equal(wrongJsonShape.body.error.code, 'VALIDATION_ERROR');

    const emptyJson = await preview({ format: 'json', content: '[]' }).expect(400);
    assert.equal(emptyJson.body.error.code, 'VALIDATION_ERROR');

    const tooMany = Array.from({ length: 501 }, (_, index) => ({
      title: `Question ${index}`,
      answer: 'Body',
    }));
    const tooManyResponse = await preview({ format: 'json', content: JSON.stringify(tooMany) }).expect(400);
    assert.equal(tooManyResponse.body.error.code, 'VALIDATION_ERROR');

    const tooLongContent = await preview({
      format: 'text',
      content: 'a'.repeat(500_001),
    }).expect(400);
    assert.equal(tooLongContent.body.error.code, 'VALIDATION_ERROR');

    const noConfirm = await agent
      .post('/api/import/commit')
      .send({
        skillId: String(skill._id),
        moduleId: String(moduleDoc._id),
        format: 'json',
        content: JSON.stringify([{ title: 'No confirm', answer: 'Body' }]),
      })
      .expect(400);
    assert.equal(noConfirm.body.error.code, 'VALIDATION_ERROR');

    const stringConfirm = await agent
      .post('/api/import/commit')
      .send({
        skillId: String(skill._id),
        moduleId: String(moduleDoc._id),
        format: 'json',
        content: JSON.stringify([{ title: 'No confirm', answer: 'Body' }]),
        confirm: 'true',
      })
      .expect(400);
    assert.equal(stringConfirm.body.error.code, 'VALIDATION_ERROR');
    assert.equal(await Question.countDocuments(), 1);
  });

  test('Markdown: only ## outside fences splits items, deeper headings stay in the answer', async () => {
    const markdown = [
      '# Loose title',
      'Intro text before any question.',
      '',
      '## First Question ##',
      'Intro paragraph.',
      '',
      '### Deeper heading',
      '',
      '```md',
      '## Not a heading',
      'const x = 1 < 2;',
      '```',
      '',
      'Tail text.',
      '',
      '## Second Question',
      'Second body.',
      '',
    ].join('\n');

    const previewResponse = await preview({ format: 'markdown', content: markdown }).expect(200);
    const data = previewResponse.body.data;
    assert.equal(data.format, 'markdown');
    assert.equal(data.summary.total, 3);
    assert.equal(data.summary.error, 1);
    assert.equal(data.summary.ready, 2);
    assert.deepEqual(data.rows.map((row) => row.status), ['error', 'new', 'new']);
    assert.match(data.rows[0].errors[0], /before the first "## " heading/);
    assert.equal(data.rows[1].title, 'First Question');
    assert.equal(data.rows[2].title, 'Second Question');
    assert.match(data.rows[1].preview, /Not a heading/);
    assert.ok(!data.rows[1].preview.includes('<h3'));
    assert.ok(!data.rows[1].preview.includes('<code'));
    assert.equal(data.rows[1].answer, undefined);

    const commitResponse = await commit({ format: 'markdown', content: markdown }).expect(200);
    const report = commitResponse.body.data;
    assert.deepEqual(report.summary, { total: 3, created: 2, skipped: 0, failed: 1 });
    assert.equal(report.created.length, 2);

    const first = await Question.findById(report.created[0].id).lean();
    assert.equal(first.title, 'First Question');
    assert.match(first.answer, /<h3>Deeper heading<\/h3>/);
    assert.match(first.answer, /<code class="language-md">## Not a heading/);
    assert.match(first.answer, /<p>Tail text\.<\/p>/);
    assert.equal(first.order, 1);
    assert.equal(report.created[1].row, 3);
  });

  test('Markdown without a heading returns a clear row error and writes nothing', async () => {
    const response = await preview({ format: 'markdown', content: 'Just a plain paragraph.' }).expect(200);
    assert.equal(response.body.data.summary.total, 1);
    assert.equal(response.body.data.summary.error, 1);
    assert.match(response.body.data.rows[0].errors[0], /No "## " heading/);

    const commitResponse = await commit({ format: 'markdown', content: 'Just a plain paragraph.' }).expect(200);
    assert.deepEqual(commitResponse.body.data.summary, { total: 1, created: 0, skipped: 0, failed: 1 });
    assert.equal(await Question.countDocuments(), 1);
  });

  test('JSON: supports arrays/objects, reports row errors and accepts Markdown answers + tags', async () => {
    const content = JSON.stringify({
      questions: [
        {
          title: 'Valid JSON item',
          answer: '## Answer heading\n\nSome **bold** text.\n\n```js\nconst a = 1;\n```',
          tags: [' Node ', 'NODE', '', 'JS'],
        },
        'not an object',
        { title: '', answer: 'Missing title' },
        { title: 'Missing answer', answer: '   ' },
        { title: 'Bad tags', answer: 'Body', tags: 'node' },
        {
          title: 'Too many tags',
          answer: 'Body',
          tags: Array.from({ length: 21 }, (_, index) => `tag-${index}`),
        },
        { title: 'x'.repeat(201), answer: 'Body' },
        { title: 'Script only', answer: '<script>alert(1)</script>' },
      ],
    });

    const response = await preview({ format: 'json', content }).expect(200);
    const rows = response.body.data.rows;
    assert.equal(rows.length, 8);
    assert.equal(rows[0].status, 'new');
    assert.deepEqual(rows[0].tags, ['node', 'js']);
    assert.equal(rows[0].preview, 'Answer heading Some bold text. const a = 1;');
    assert.deepEqual(
      rows.slice(1).map((row) => row.status),
      ['error', 'error', 'error', 'error', 'error', 'error', 'error'],
    );
    assert.match(rows[1].errors[0], /object with "title" and "answer"/);
    assert.ok(rows[2].errors.includes('Title is required.'));
    assert.ok(rows[3].errors.includes('Answer is required.'));
    assert.ok(rows[4].errors.some((error) => error.includes('Tags must be a list')));
    assert.ok(rows[5].errors.some((error) => error.includes('at most 20 tags')));
    assert.ok(rows[6].errors.some((error) => error.includes('200 characters')));
    assert.ok(rows[7].errors.some((error) => error.includes('empty after converting')));

    const bareArray = await preview({
      format: 'json',
      content: JSON.stringify([{ title: 'Bare array item', answer: 'Body' }]),
    }).expect(200);
    assert.equal(bareArray.body.data.rows[0].status, 'new');
  });

  test('Plain text: --- separates items, first line is the title and line breaks survive', async () => {
    const content = [
      '---',
      'First title',
      'Line one',
      'Line two',
      '',
      'Final paragraph',
      '---',
      'Second title',
      'Only answer text',
      '---',
      '',
    ].join('\n');

    const response = await preview({ format: 'text', content }).expect(200);
    const rows = response.body.data.rows;
    assert.equal(rows.length, 2);
    assert.equal(rows[0].title, 'First title');
    assert.equal(rows[1].title, 'Second title');
    assert.equal(rows[0].status, 'new');

    const commitResponse = await commit({ format: 'text', content }).expect(200);
    assert.equal(commitResponse.body.data.summary.created, 2);
    const stored = await Question.findById(commitResponse.body.data.created[0].id).lean();
    assert.match(stored.answer, /Line one/);
    assert.match(stored.answer, /Line two/);
    assert.match(stored.answer, /<br\s*\/?>/);
  });

  test('detects existing and in-file duplicates using normalised titles', async () => {
    const content = JSON.stringify([
      { title: '  existing   QUESTION ', answer: 'Duplicate of the database row' },
      { title: 'Fresh Topic', answer: 'First copy' },
      { title: 'fresh topic', answer: 'Second copy inside the file' },
      { title: 'FRESH   TOPIC', answer: 'Third copy' },
    ]);

    const response = await preview({ format: 'json', content }).expect(200);
    const data = response.body.data;
    assert.deepEqual(data.summary, { total: 4, ready: 1, duplicate: 3, error: 0 });
    assert.deepEqual(data.rows.map((row) => row.status), ['duplicate', 'new', 'duplicate', 'duplicate']);
    assert.deepEqual(data.rows[0].duplicate, {
      type: 'existing',
      questionId: String(existing._id),
    });
    assert.deepEqual(data.rows[2].duplicate, { type: 'in-file', row: 2 });
    assert.deepEqual(data.rows[3].duplicate, { type: 'in-file', row: 2 });

    // Duplicate detection is scoped to the destination module.
    const otherModule = await preview({
      moduleId: String(secondModule._id),
      format: 'json',
      content: JSON.stringify([{ title: 'Existing Question', answer: 'Allowed elsewhere' }]),
    }).expect(200);
    assert.equal(otherModule.body.data.rows[0].status, 'new');
  });

  test('commit creates only new rows, sanitises answers, appends order and is idempotent on retry', async () => {
    const content = JSON.stringify([
      {
        title: 'New One',
        answer:
          '<p>Hello</p><script>alert(1)</script><a href="javascript:alert(2)">bad</a><a href="https://example.com">good</a>',
        tags: [' Node ', 'NODE', '', 'JS'],
      },
      { title: 'existing question', answer: 'Duplicate row' },
      { title: 'Broken row' },
      { title: 'New Two', answer: 'Second **new** answer' },
    ]);

    const previewResponse = await preview({ format: 'json', content }).expect(200);
    assert.deepEqual(previewResponse.body.data.summary, {
      total: 4,
      ready: 2,
      duplicate: 1,
      error: 1,
    });
    assert.equal(await Question.countDocuments(), 1);

    const first = await commit({ format: 'json', content }).expect(200);
    const report = first.body.data;
    assert.deepEqual(report.summary, { total: 4, created: 2, skipped: 1, failed: 1 });
    assert.deepEqual(report.created.map((row) => row.row), [1, 4]);
    assert.deepEqual(report.skipped, [
      {
        row: 2,
        title: 'existing question',
        duplicate: { type: 'existing', questionId: String(existing._id) },
      },
    ]);
    assert.equal(report.failed.length, 1);
    assert.equal(report.failed[0].row, 3);
    assert.ok(report.failed[0].errors.includes('Answer is required.'));

    const stored = await Question.findById(report.created[0].id).select('+normalizedTitle').lean();
    assert.equal(stored.title, 'New One');
    assert.equal(stored.normalizedTitle, 'new one');
    assert.equal(stored.order, 1);
    assert.deepEqual(stored.tags, ['node', 'js']);
    assert.ok(!stored.answer.includes('<script'));
    assert.ok(!stored.answer.includes('alert(1)'));
    assert.ok(!stored.answer.includes('javascript:'));
    assert.match(stored.answer, /target="_blank"/);
    assert.match(stored.answer, /rel="noopener noreferrer nofollow"/);

    const storedSecond = await Question.findById(report.created[1].id).lean();
    assert.equal(storedSecond.order, 2);
    assert.match(storedSecond.answer, /<strong>new<\/strong>/);
    assert.equal(await Question.countDocuments({ moduleId: moduleDoc._id }), 3);

    const retry = await commit({ format: 'json', content }).expect(200);
    assert.deepEqual(retry.body.data.summary, { total: 4, created: 0, skipped: 3, failed: 1 });
    assert.deepEqual(retry.body.data.created, []);
    assert.equal(await Question.countDocuments({ moduleId: moduleDoc._id }), 3);
    assert.equal(await Question.countDocuments(), 3);
  });
});
