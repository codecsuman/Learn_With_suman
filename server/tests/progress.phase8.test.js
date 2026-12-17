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
let java;
let js;
let javaModule;
let jsModule;
let q1;
let q2;
let q3;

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
  java = await Skill.create({ name: 'Java', order: 0 });
  js = await Skill.create({ name: 'JavaScript', order: 1 });
  javaModule = await Module.create({ skillId: java._id, title: 'Collections', order: 0 });
  jsModule = await Module.create({ skillId: js._id, title: 'Async', order: 0 });
  q1 = await Question.create({ moduleId: javaModule._id, title: 'HashMap', answer: '<p>A</p>', order: 0 });
  q2 = await Question.create({ moduleId: javaModule._id, title: 'ArrayList', answer: '<p>B</p>', order: 1 });
  q3 = await Question.create({ moduleId: jsModule._id, title: 'Promises', answer: '<p>C</p>', order: 0 });

  agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
});

describe('Study progress', () => {
  test('requires the owner session', async () => {
    await request(app).get(`/api/study/${q1._id}`).expect(401);
    await request(app).get('/api/study/progress').expect(401);
    await request(app).put(`/api/study/${q1._id}/progress`).send({ done: true }).expect(401);
  });

  test('returns an honest default state before anything is marked', async () => {
    const response = await agent.get(`/api/study/${q1._id}`).expect(200);
    assert.deepEqual(response.body.data.study, {
      questionId: String(q1._id),
      done: false,
      favorite: false,
      note: '',
      revisionResult: '',
      lastReviewedAt: null,
      updatedAt: null,
    });
  });

  test('marks done and undone without touching favourite, note or revision fields', async () => {
    await StudyState.create({
      ownerId: owner._id,
      questionId: q1._id,
      favorite: true,
      note: 'Private note',
      revisionResult: 'review',
      lastReviewedAt: new Date('2026-02-03T04:05:06.000Z'),
    });

    const done = await agent.put(`/api/study/${q1._id}/progress`).send({ done: true }).expect(200);
    assert.equal(done.body.data.study.done, true);
    assert.equal(done.body.data.study.favorite, true);
    assert.equal(done.body.data.study.note, 'Private note');
    assert.equal(done.body.data.study.revisionResult, 'review');
    assert.equal(done.body.data.study.lastReviewedAt, '2026-02-03T04:05:06.000Z');

    await agent.put(`/api/study/${q1._id}/progress`).send({ done: true }).expect(200);
    assert.equal(await StudyState.countDocuments({ questionId: q1._id }), 1);

    const undone = await agent.put(`/api/study/${q1._id}/progress`).send({ done: false }).expect(200);
    assert.equal(undone.body.data.study.done, false);
    assert.equal(undone.body.data.study.note, 'Private note');
  });

  test('rejects a non-boolean, a malformed id and an unknown question', async () => {
    const invalid = await agent.put(`/api/study/${q1._id}/progress`).send({ done: 'yes' }).expect(400);
    assert.equal(invalid.body.error.code, 'VALIDATION_ERROR');

    const malformed = await agent.put('/api/study/nope/progress').send({ done: true }).expect(400);
    assert.equal(malformed.body.error.code, 'INVALID_ID');

    const missing = await agent
      .put('/api/study/000000000000000000000000/progress')
      .send({ done: true })
      .expect(404);
    assert.equal(missing.body.error.code, 'NOT_FOUND');
  });

  test('aggregates overall, skill and module progress with real counts', async () => {
    await agent.put(`/api/study/${q1._id}/progress`).send({ done: true }).expect(200);
    await agent.put(`/api/study/${q3._id}/progress`).send({ done: true }).expect(200);
    await agent.put(`/api/study/${q2._id}/favorite`).send({ favorite: true }).expect(200);

    const response = await agent.get('/api/study/progress').expect(200);
    const data = response.body.data;

    assert.deepEqual(data.overall, { done: 2, total: 3, percent: 67 });
    assert.deepEqual(data.doneQuestionIds.sort(), [String(q1._id), String(q3._id)].sort());
    assert.deepEqual(data.favoriteQuestionIds, [String(q2._id)]);

    const javaProgress = data.skills.find((skill) => skill.id === String(java._id));
    assert.deepEqual(javaProgress, {
      id: String(java._id),
      name: 'Java',
      done: 1,
      total: 2,
      percent: 50,
    });

    const jsProgress = data.skills.find((skill) => skill.id === String(js._id));
    assert.deepEqual(jsProgress, {
      id: String(js._id),
      name: 'JavaScript',
      done: 1,
      total: 1,
      percent: 100,
    });

    const collections = data.modules.find((module) => module.id === String(javaModule._id));
    assert.deepEqual(collections, {
      id: String(javaModule._id),
      skillId: String(java._id),
      title: 'Collections',
      done: 1,
      total: 2,
      percent: 50,
    });

    const asyncModule = data.modules.find((module) => module.id === String(jsModule._id));
    assert.equal(asyncModule.percent, 100);
  });

  test('never counts another owner’s study state', async () => {
    const other = await Owner.create({
      username: 'other',
      passwordHash: await hashPassword('another-password-123'),
      displayName: 'Other',
    });
    await StudyState.create({ ownerId: other._id, questionId: q2._id, done: true });
    await agent.put(`/api/study/${q1._id}/progress`).send({ done: true }).expect(200);

    const response = await agent.get('/api/study/progress').expect(200);
    assert.deepEqual(response.body.data.overall, { done: 1, total: 3, percent: 33 });
    assert.deepEqual(response.body.data.doneQuestionIds, [String(q1._id)]);
  });

  test('reports zero percent when the library has no questions', async () => {
    await Question.deleteMany({});
    const response = await agent.get('/api/study/progress').expect(200);
    assert.deepEqual(response.body.data.overall, { done: 0, total: 0, percent: 0 });
    assert.deepEqual(response.body.data.doneQuestionIds, []);
    assert.ok(response.body.data.skills.every((skill) => skill.percent === 0));
  });
});
