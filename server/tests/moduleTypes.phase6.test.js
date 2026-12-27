import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';

const app = createApp();

let skill;
let moduleDoc;

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();
  skill = await Skill.create({ name: 'Java', order: 0, published: true });
  moduleDoc = await Module.create({ skillId: skill._id, title: 'Notes', type: 'notes', order: 0, published: true });
  await Question.create([
    {
      moduleId: moduleDoc._id,
      title: 'Second in order',
      answer: '<p>Second answer</p>',
      tags: ['b'],
      order: 2,
      published: true,
    },
    {
      moduleId: moduleDoc._id,
      title: 'First in order',
      answer: '<h2>First answer</h2><p>Details</p>',
      tags: ['a'],
      order: 1,
      published: true,
    },
  ]);
});

describe('Module type content', () => {
  test('returns every answer in stored order for non-Q&A readers', async () => {
    const response = await request(app).get(`/api/modules/${moduleDoc._id}/content`).expect(200);
    const { data } = response.body;

    assert.equal(data.module.type, 'notes');
    assert.equal(data.skill.name, 'Java');
    assert.deepEqual(
      data.questions.map((question) => question.title),
      ['First in order', 'Second in order'],
    );
    assert.equal(data.questions[0].answer, '<h2>First answer</h2><p>Details</p>');
    assert.deepEqual(data.questions[0].tags, ['a']);
  });

  test('keeps the summary endpoint free of answers', async () => {
    const response = await request(app).get(`/api/modules/${moduleDoc._id}`).expect(200);
    assert.ok(response.body.data.questions.length === 2);
    assert.equal(response.body.data.questions[0].answer, undefined);
  });

  test('accepts all five types and rejects an unknown one', async () => {
    for (const type of ['qa', 'notes', 'cheatsheet', 'roadmap', 'prompt']) {
      const updated = await Module.findByIdAndUpdate(
        moduleDoc._id,
        { type },
        { new: true, runValidators: true },
      );
      assert.equal(updated.type, type);
    }

    await assert.rejects(() =>
      Module.findByIdAndUpdate(moduleDoc._id, { type: 'slides' }, { new: true, runValidators: true }),
    );
  });

  test('404s an unknown module and 400s a malformed id', async () => {
    const missing = await request(app)
      .get('/api/modules/000000000000000000000000/content')
      .expect(404);
    assert.equal(missing.body.error.code, 'NOT_FOUND');

    const malformed = await request(app).get('/api/modules/nope/content').expect(400);
    assert.equal(malformed.body.error.code, 'INVALID_ID');
  });

  test('works for an empty module', async () => {
    const empty = await Module.create({ skillId: skill._id, title: 'Empty', type: 'prompt', order: 9, published: true });
    const response = await request(app).get(`/api/modules/${empty._id}/content`).expect(200);
    assert.deepEqual(response.body.data.questions, []);
    assert.equal(response.body.data.module.type, 'prompt');
  });
});
