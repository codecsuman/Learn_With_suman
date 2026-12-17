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
  skill = await Skill.create({ name: 'Java', order: 0 });
  moduleDoc = await Module.create({ skillId: skill._id, title: 'Collections', order: 0 });
  q1 = await Question.create({
    moduleId: moduleDoc._id,
    title: 'HashMap null key',
    answer: '<p>HashMap allows one <strong>null</strong> key.</p>',
    tags: ['map'],
    order: 0,
  });
  q2 = await Question.create({
    moduleId: moduleDoc._id,
    title: 'ArrayList growth',
    answer: '<p>ArrayList grows by 50% when full.</p>',
    tags: ['list'],
    order: 1,
  });
  q3 = await Question.create({
    moduleId: moduleDoc._id,
    title: 'LinkedList nodes',
    answer: '<p>Nodes are linked both ways.</p>',
    tags: ['list'],
    order: 2,
  });

  agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
});

const favorite = (questionId, value = true) =>
  agent.put(`/api/study/${questionId}/favorite`).send({ favorite: value });

describe('Favorites', () => {
  test('requires the owner session', async () => {
    await request(app).get('/api/study/favorites').expect(401);
    await request(app).put(`/api/study/${q1._id}/favorite`).send({ favorite: true }).expect(401);
  });

  test('toggles only the favourite field and preserves progress/note/revision', async () => {
    await StudyState.create({
      ownerId: owner._id,
      questionId: q1._id,
      done: true,
      note: 'Keep this note',
      revisionResult: 'got-it',
      lastReviewedAt: new Date('2026-03-04T05:06:07.000Z'),
    });

    const starred = await favorite(q1._id).expect(200);
    assert.equal(starred.body.data.study.favorite, true);
    assert.equal(starred.body.data.study.done, true);
    assert.equal(starred.body.data.study.note, 'Keep this note');
    assert.equal(starred.body.data.study.revisionResult, 'got-it');
    assert.equal(await StudyState.countDocuments({ questionId: q1._id }), 1);

    await favorite(q1._id, true).expect(200);
    assert.equal(await StudyState.countDocuments({ questionId: q1._id }), 1);

    const unstarred = await favorite(q1._id, false).expect(200);
    assert.equal(unstarred.body.data.study.favorite, false);
    assert.equal(unstarred.body.data.study.done, true);
    assert.equal(unstarred.body.data.study.note, 'Keep this note');
  });

  test('rejects bad values and unknown questions', async () => {
    const bad = await agent.put(`/api/study/${q1._id}/favorite`).send({ favorite: 1 }).expect(400);
    assert.equal(bad.body.error.code, 'VALIDATION_ERROR');

    const malformed = await agent.put('/api/study/nope/favorite').send({ favorite: true }).expect(400);
    assert.equal(malformed.body.error.code, 'INVALID_ID');

    const missing = await agent
      .put('/api/study/000000000000000000000000/favorite')
      .send({ favorite: true })
      .expect(404);
    assert.equal(missing.body.error.code, 'NOT_FOUND');
  });

  test('lists only the owner’s favourites with context and plain-text snippets', async () => {
    await favorite(q1._id).expect(200);
    await favorite(q2._id).expect(200);
    await agent.put(`/api/study/${q3._id}/progress`).send({ done: true }).expect(200);

    const response = await agent.get('/api/study/favorites').expect(200);
    const data = response.body.data;

    assert.equal(data.total, 2);
    assert.equal(data.limit, 100);
    assert.equal(data.truncated, false);
    assert.deepEqual(
      data.results.map((result) => result.title).sort(),
      ['ArrayList growth', 'HashMap null key'].sort(),
    );
    assert.ok(!data.results.some((result) => result.title === 'LinkedList nodes'));

    const hashMap = data.results.find((result) => result.id === String(q1._id));
    assert.equal(hashMap.snippet, 'HashMap allows one null key.');
    assert.ok(!hashMap.snippet.includes('<'));
    assert.equal(hashMap.answer, undefined);
    assert.equal(hashMap.module.title, 'Collections');
    assert.equal(hashMap.skill.name, 'Java');
    assert.equal(hashMap.matchedIn, null);
  });

  test('searches inside favourites with the same all-terms plain-text rules', async () => {
    await favorite(q1._id).expect(200);
    await favorite(q2._id).expect(200);

    const byAnswer = await agent.get('/api/study/favorites?q=allows%20one').expect(200);
    assert.deepEqual(
      byAnswer.body.data.results.map((result) => result.id),
      [String(q1._id)],
    );
    assert.equal(byAnswer.body.data.results[0].matchedIn, 'answer');

    const byTitle = await agent.get('/api/study/favorites?q=null%20key').expect(200);
    assert.equal(byTitle.body.data.results[0].matchedIn, 'title');

    const noMatch = await agent.get('/api/study/favorites?q=hashmap%20grows').expect(200);
    assert.equal(noMatch.body.data.total, 0);
    assert.deepEqual(noMatch.body.data.results, []);

    const tags = await agent.get('/api/study/favorites?q=map').expect(200);
    assert.deepEqual(
      tags.body.data.results.map((result) => result.id),
      [String(q1._id)],
    );
    assert.equal(tags.body.data.results[0].matchedIn, 'title');
  });

  test('never lists another owner’s favourites and drops unstarred items', async () => {
    const other = await Owner.create({
      username: 'other',
      passwordHash: await hashPassword('another-password-123'),
      displayName: 'Other',
    });
    await StudyState.create({ ownerId: other._id, questionId: q3._id, favorite: true });
    await favorite(q1._id).expect(200);

    let response = await agent.get('/api/study/favorites').expect(200);
    assert.deepEqual(
      response.body.data.results.map((result) => result.id),
      [String(q1._id)],
    );

    await favorite(q1._id, false).expect(200);
    response = await agent.get('/api/study/favorites').expect(200);
    assert.equal(response.body.data.total, 0);
  });

  test('validates the favourites query', async () => {
    const tooLong = await agent.get(`/api/study/favorites?q=${'a'.repeat(201)}`).expect(400);
    assert.equal(tooLong.body.error.code, 'VALIDATION_ERROR');

    const repeated = await agent.get('/api/study/favorites?q=one&q=two').expect(400);
    assert.equal(repeated.body.error.code, 'VALIDATION_ERROR');
  });
});
