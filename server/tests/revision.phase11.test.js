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
let collections;
let asyncModule;
let jsBasics;
let q1;
let q2;
let q3;
let q4;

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
  collections = await Module.create({ skillId: java._id, title: 'Collections', order: 0 });
  jsBasics = await Module.create({ skillId: js._id, title: 'Basics', order: 0 });
  asyncModule = await Module.create({ skillId: js._id, title: 'Async', order: 1 });
  q1 = await Question.create({
    moduleId: collections._id,
    title: 'HashMap',
    answer: '<p>HashMap answer</p>',
    tags: ['map'],
    order: 0,
  });
  q2 = await Question.create({
    moduleId: collections._id,
    title: 'ArrayList',
    answer: '<p>ArrayList answer</p>',
    tags: ['list'],
    order: 1,
  });
  q3 = await Question.create({
    moduleId: jsBasics._id,
    title: 'Closures',
    answer: '<p>Closures answer</p>',
    tags: ['scope'],
    order: 0,
  });
  q4 = await Question.create({
    moduleId: asyncModule._id,
    title: 'Promises',
    answer: '<p>Promises answer</p>',
    tags: ['async'],
    order: 0,
  });

  agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
});

const setRevision = (questionId, revisionResult) =>
  agent.put(`/api/study/${questionId}/revision`).send({ revisionResult });

describe('Revision mode API', () => {
  test('requires the owner session', async () => {
    await request(app).get('/api/study/revision').expect(401);
    await request(app)
      .put(`/api/study/${q1._id}/revision`)
      .send({ revisionResult: 'got-it' })
      .expect(401);
  });

  test('persists got-it/review and preserves done, favorite and note', async () => {
    await StudyState.create({
      ownerId: owner._id,
      questionId: q1._id,
      done: true,
      favorite: true,
      note: 'Private note',
    });

    const first = await setRevision(q1._id, 'review').expect(200);
    assert.equal(first.body.data.study.revisionResult, 'review');
    assert.equal(first.body.data.study.done, true);
    assert.equal(first.body.data.study.favorite, true);
    assert.equal(first.body.data.study.note, 'Private note');
    assert.ok(!Number.isNaN(Date.parse(first.body.data.study.lastReviewedAt)));
    assert.equal(await StudyState.countDocuments({ questionId: q1._id }), 1);

    const second = await setRevision(q1._id, 'got-it').expect(200);
    assert.equal(second.body.data.study.revisionResult, 'got-it');
    assert.equal(second.body.data.study.note, 'Private note');
    assert.equal(second.body.data.study.done, true);
    assert.equal(second.body.data.study.favorite, true);

    const reset = await setRevision(q1._id, '').expect(200);
    assert.equal(reset.body.data.study.revisionResult, '');
    assert.equal(reset.body.data.study.lastReviewedAt, null);
    assert.equal(reset.body.data.study.note, 'Private note');
  });

  test('rejects bad results, malformed ids and unknown questions', async () => {
    const bad = await setRevision(q1._id, 'maybe').expect(400);
    assert.equal(bad.body.error.code, 'VALIDATION_ERROR');

    const missingResult = await agent.put(`/api/study/${q1._id}/revision`).send({}).expect(400);
    assert.equal(missingResult.body.error.code, 'VALIDATION_ERROR');

    const malformed = await agent.put('/api/study/nope/revision').send({ revisionResult: 'review' }).expect(400);
    assert.equal(malformed.body.error.code, 'INVALID_ID');

    const missing = await agent
      .put('/api/study/000000000000000000000000/revision')
      .send({ revisionResult: 'review' })
      .expect(404);
    assert.equal(missing.body.error.code, 'NOT_FOUND');
  });

  test('default query returns only questions marked review, with context and answer', async () => {
    await setRevision(q1._id, 'review').expect(200);
    await setRevision(q2._id, 'got-it').expect(200);
    await setRevision(q4._id, 'review').expect(200);

    const response = await agent.get('/api/study/revision').expect(200);
    const data = response.body.data;
    assert.equal(data.scope, 'review');
    assert.equal(data.total, 2);
    assert.equal(data.missedCount, 2);
    assert.deepEqual(
      data.cards.map((card) => card.id),
      [String(q1._id), String(q4._id)],
    );

    const card = data.cards[0];
    assert.equal(card.title, 'HashMap');
    assert.equal(card.answer, '<p>HashMap answer</p>');
    assert.equal(card.revisionResult, 'review');
    assert.deepEqual(card.module, { id: String(collections._id), title: 'Collections', type: 'qa' });
    assert.deepEqual(card.skill, { id: String(java._id), name: 'Java' });
  });

  test('scope=all returns every question in order with persisted results and missed count', async () => {
    await setRevision(q2._id, 'review').expect(200);
    await setRevision(q4._id, 'got-it').expect(200);

    const response = await agent.get('/api/study/revision?scope=all').expect(200);
    const data = response.body.data;
    assert.equal(data.scope, 'all');
    assert.equal(data.total, 4);
    assert.equal(data.missedCount, 1);
    assert.deepEqual(
      data.cards.map((card) => card.title),
      ['HashMap', 'ArrayList', 'Closures', 'Promises'],
    );
    const results = Object.fromEntries(data.cards.map((card) => [card.id, card.revisionResult]));
    assert.equal(results[String(q1._id)], '');
    assert.equal(results[String(q2._id)], 'review');
    assert.equal(results[String(q3._id)], '');
    assert.equal(results[String(q4._id)], 'got-it');
  });

  test('filters by skill and module, including valid but contradictory filters', async () => {
    await setRevision(q1._id, 'review').expect(200);
    await setRevision(q3._id, 'review').expect(200);
    await setRevision(q4._id, 'review').expect(200);

    const bySkill = await agent.get(`/api/study/revision?skillId=${js._id}`).expect(200);
    assert.deepEqual(
      bySkill.body.data.cards.map((card) => card.id),
      [String(q3._id), String(q4._id)],
    );

    const byModule = await agent.get(`/api/study/revision?moduleId=${collections._id}`).expect(200);
    assert.deepEqual(
      byModule.body.data.cards.map((card) => card.id),
      [String(q1._id)],
    );

    const both = await agent
      .get(`/api/study/revision?skillId=${js._id}&moduleId=${asyncModule._id}`)
      .expect(200);
    assert.deepEqual(both.body.data.cards.map((card) => card.id), [String(q4._id)]);

    const contradict = await agent
      .get(`/api/study/revision?skillId=${java._id}&moduleId=${asyncModule._id}`)
      .expect(200);
    assert.equal(contradict.body.data.total, 0);
    assert.deepEqual(contradict.body.data.cards, []);
  });

  test('never includes another owner’s revision results', async () => {
    const other = await Owner.create({
      username: 'other',
      passwordHash: await hashPassword('another-password-123'),
      displayName: 'Other',
    });
    await StudyState.create({ ownerId: other._id, questionId: q1._id, revisionResult: 'review' });

    const review = await agent.get('/api/study/revision').expect(200);
    assert.equal(review.body.data.total, 0);

    const all = await agent.get('/api/study/revision?scope=all').expect(200);
    assert.equal(all.body.data.missedCount, 0);
    assert.ok(all.body.data.cards.every((card) => card.revisionResult === ''));
  });

  test('validates scope, filters and repeated query params', async () => {
    const badScope = await agent.get('/api/study/revision?scope=maybe').expect(400);
    assert.equal(badScope.body.error.code, 'VALIDATION_ERROR');

    const malformedSkill = await agent.get('/api/study/revision?skillId=nope').expect(400);
    assert.equal(malformedSkill.body.error.code, 'INVALID_ID');

    const unknownModule = await agent
      .get('/api/study/revision?moduleId=000000000000000000000000')
      .expect(404);
    assert.equal(unknownModule.body.error.code, 'NOT_FOUND');

    const repeated = await agent.get('/api/study/revision?scope=all&scope=review').expect(400);
    assert.equal(repeated.body.error.code, 'VALIDATION_ERROR');
  });
});
