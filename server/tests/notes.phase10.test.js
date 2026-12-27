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
import { StudyState } from '../src/models/StudyState.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const credentials = { username: 'owner', password: 'correct-horse-battery-9' };
let agent;
let owner;
let skill;
let moduleDoc;
let question;

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();
  resetLoginAttempts();
  owner = await Owner.create({
    username: credentials.username,
    passwordHash: await hashPassword(credentials.password),
    displayName: 'Suman',
  });
  skill = await Skill.create({ name: 'Java', order: 0, published: true });
  moduleDoc = await Module.create({ skillId: skill._id, title: 'Collections', order: 0, published: true });
  question = await Question.create({
    moduleId: moduleDoc._id,
    title: 'HashMap',
    answer: '<p>HashMap stores key/value pairs.</p>',
    tags: ['map'],
    order: 0,
    published: true,
  });

  agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
});

const saveNote = (note) => agent.put(`/api/study/${question._id}/note`).send({ note });

describe('Private notes', () => {
  test('requires the owner session', async () => {
    await request(app).put(`/api/study/${question._id}/note`).send({ note: 'x' }).expect(401);
  });

  test('saves, updates and clears a note without touching other study fields', async () => {
    await StudyState.create({
      ownerId: owner._id,
      questionId: question._id,
      done: true,
      favorite: true,
      revisionResult: 'review',
      lastReviewedAt: new Date('2026-04-05T06:07:08.000Z'),
    });

    const saved = await saveNote('  Remember the load factor.\nResize at 0.75.  ').expect(200);
    assert.equal(saved.body.data.study.note, '  Remember the load factor.\nResize at 0.75.  ');
    assert.equal(saved.body.data.study.done, true);
    assert.equal(saved.body.data.study.favorite, true);
    assert.equal(saved.body.data.study.revisionResult, 'review');
    assert.equal(await StudyState.countDocuments(), 1);

    const fetched = await agent.get(`/api/study/${question._id}`).expect(200);
    assert.equal(fetched.body.data.study.note, '  Remember the load factor.\nResize at 0.75.  ');

    const cleared = await saveNote('').expect(200);
    assert.equal(cleared.body.data.study.note, '');
    assert.equal(cleared.body.data.study.done, true);
    assert.equal(cleared.body.data.study.favorite, true);
  });

  test('accepts 20000 characters and rejects longer or non-text values', async () => {
    const limit = 'a'.repeat(20_000);
    const accepted = await saveNote(limit).expect(200);
    assert.equal(accepted.body.data.study.note.length, 20_000);

    const tooLong = await saveNote(limit + 'b').expect(400);
    assert.equal(tooLong.body.error.code, 'VALIDATION_ERROR');

    const nonText = await saveNote(['not', 'text']).expect(400);
    assert.equal(nonText.body.error.code, 'VALIDATION_ERROR');

    const existing = await StudyState.findOne().lean();
    assert.equal(existing.note.length, 20_000);
  });

  test('rejects malformed ids and missing questions', async () => {
    const malformed = await agent.put('/api/study/nope/note').send({ note: 'x' }).expect(400);
    assert.equal(malformed.body.error.code, 'INVALID_ID');

    const missing = await agent
      .put('/api/study/000000000000000000000000/note')
      .send({ note: 'x' })
      .expect(404);
    assert.equal(missing.body.error.code, 'NOT_FOUND');
  });

  test('never leaks notes into public reads, search/favorites snippets or module content', async () => {
    const secret = 'zebra-private-memory-hook';
    await saveNote(`My private reminder ${secret}`);
    await agent.put(`/api/study/${question._id}/favorite`).send({ favorite: true }).expect(200);

    const questionResponse = await request(app).get(`/api/questions/${question._id}`).expect(200);
    assert.ok(!JSON.stringify(questionResponse.body).includes(secret));
    assert.equal(questionResponse.body.data.study, undefined);

    const search = await request(app).get(`/api/search?q=${secret}`).expect(200);
    assert.equal(search.body.data.total, 0);

    const favorites = await agent.get(`/api/study/favorites?q=${secret}`).expect(200);
    assert.equal(favorites.body.data.total, 0);
    const allFavorites = await agent.get('/api/study/favorites').expect(200);
    assert.ok(!JSON.stringify(allFavorites.body).includes(secret));

    const content = await request(app).get(`/api/modules/${moduleDoc._id}/content`).expect(200);
    assert.ok(!JSON.stringify(content.body).includes(secret));
    assert.ok(!JSON.stringify(content.body).includes('study'));
  });
});
