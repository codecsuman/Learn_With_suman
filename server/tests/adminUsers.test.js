import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Owner } from '../src/models/Owner.js';
import { User } from '../src/models/User.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { StudyState } from '../src/models/StudyState.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts, resetSignupAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const ownerCredentials = { username: 'owner', password: 'correct-horse-battery-9' };
const learnerCredentials = { username: 'note_maker', password: 'learner-password-1' };

let question;
let ownerAgent;
let learnerAgent;

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();
  resetLoginAttempts();
  resetSignupAttempts();

  await Owner.create({
    username: ownerCredentials.username,
    passwordHash: await hashPassword(ownerCredentials.password),
    displayName: 'Suman',
  });
  const skill = await Skill.create({ name: 'Java', order: 0, published: true });
  const moduleDoc = await Module.create({
    skillId: skill._id,
    title: 'Collections',
    order: 0,
    published: true,
  });
  question = await Question.create({
    moduleId: moduleDoc._id,
    title: 'HashMap',
    answer: '<p>HashMap stores key/value pairs.</p>',
    tags: ['map'],
    order: 0,
    published: true,
  });

  ownerAgent = request.agent(app);
  await ownerAgent.post('/api/auth/login').send(ownerCredentials).expect(200);

  await request(app).post('/api/auth/register').send(learnerCredentials).expect(201);
  learnerAgent = request.agent(app);
  await learnerAgent.post('/api/auth/login').send(learnerCredentials).expect(200);
});

/** Everything a learner stores on the server, in one place. */
async function seedLearnerData() {
  await learnerAgent.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);
  await learnerAgent.put(`/api/study/${question._id}/favorite`).send({ favorite: true }).expect(200);
  await learnerAgent.put(`/api/study/${question._id}/note`).send({ note: 'Private learner note' }).expect(200);
  await learnerAgent
    .put(`/api/study/${question._id}/revision`)
    .send({ revisionResult: 'review' })
    .expect(200);
  await learnerAgent
    .put('/api/study/boards/sticky/module%3Aabc')
    .send({ notes: [{ id: 'note-1', title: 'Sticky', text: 'Sticky content', color: 'blue', pinned: true, updatedAt: null }] })
    .expect(200);
  await learnerAgent
    .put('/api/study/boards/side/file%3Ajava-intro')
    .send({ notes: [{ id: 'side-1', text: 'Side content', createdAt: 1700000000000 }] })
    .expect(200);
}

describe('GET /api/admin/users', () => {
  test('is owner-only', async () => {
    await request(app).get('/api/admin/users').expect(401);
    await learnerAgent.get('/api/admin/users').expect(401);
  });

  test('lists every registered learner with their stored counts', async () => {
    await seedLearnerData();
    // The owner’s own rows must never show up as a "registered user".
    await ownerAgent.put(`/api/study/${question._id}/note`).send({ note: 'Owner note' }).expect(200);

    const response = await ownerAgent.get('/api/admin/users').expect(200);
    assert.equal(response.body.data.total, 1);

    const [user] = response.body.data.users;
    assert.equal(user.username, 'note_maker');
    assert.equal(user.displayName, '');
    assert.equal(user.counts.states, 1);
    assert.equal(user.counts.done, 1);
    assert.equal(user.counts.favorites, 1);
    assert.equal(user.counts.notes, 1);
    assert.equal(user.counts.reviewed, 1);
    assert.equal(user.counts.boards, 2);
    assert.ok(user.lastActivityAt, 'activity timestamp is reported');
    assert.equal(JSON.stringify(response.body).includes('passwordHash'), false);
  });

  test('reports an honest empty list', async () => {
    await User.deleteMany({});
    const response = await ownerAgent.get('/api/admin/users').expect(200);
    assert.equal(response.body.data.total, 0);
    assert.deepEqual(response.body.data.users, []);
  });

  test('survives a learner who registered but stored nothing', async () => {
    const response = await ownerAgent.get('/api/admin/users').expect(200);
    assert.equal(response.body.data.total, 1);
    assert.equal(response.body.data.users[0].counts.states, 0);
    assert.equal(response.body.data.users[0].counts.boards, 0);
    assert.equal(response.body.data.users[0].lastActivityAt, null);
  });
});

describe('GET /api/admin/users/:userId/study', () => {
  test('is owner-only', async () => {
    await request(app).get('/api/admin/users/000000000000000000000000/study').expect(401);
    await learnerAgent.get('/api/admin/users/000000000000000000000000/study').expect(401);
  });

  test('returns everything the learner stored: note, favourite, revision, progress, boards', async () => {
    await seedLearnerData();

    const list = await ownerAgent.get('/api/admin/users').expect(200);
    const learnerId = list.body.data.users[0].id;

    const detail = await ownerAgent.get(`/api/admin/users/${learnerId}/study`).expect(200);
    assert.equal(detail.body.data.user.username, 'note_maker');

    const [state] = detail.body.data.questions;
    assert.equal(state.id, String(question._id));
    assert.equal(state.title, 'HashMap');
    assert.equal(state.done, true);
    assert.equal(state.favorite, true);
    assert.equal(state.note, 'Private learner note');
    assert.equal(state.revisionResult, 'review');

    assert.equal(detail.body.data.boards.length, 2);
    const sticky = detail.body.data.boards.find((board) => board.kind === 'sticky');
    const side = detail.body.data.boards.find((board) => board.kind === 'side');
    assert.equal(sticky.topicId, 'module:abc');
    assert.equal(sticky.notes[0].text, 'Sticky content');
    assert.equal(sticky.notes[0].pinned, true);
    assert.equal(side.topicId, 'file:java-intro');
    assert.equal(side.notes[0].text, 'Side content');
    assert.equal(JSON.stringify(detail.body).includes('passwordHash'), false);
  });

  test('returns only that learner’s rows', async () => {
    await seedLearnerData();
    await request(app).post('/api/auth/register').send({ username: 'quiet_user', password: 'learner-password-1' }).expect(201);

    const list = await ownerAgent.get('/api/admin/users').expect(200);
    assert.equal(list.body.data.total, 2);
    const quiet = list.body.data.users.find((user) => user.username === 'quiet_user');

    const detail = await ownerAgent.get(`/api/admin/users/${quiet.id}/study`).expect(200);
    assert.deepEqual(detail.body.data.questions, []);
    assert.deepEqual(detail.body.data.content, []);
    assert.deepEqual(detail.body.data.boards, []);
  });

  test('validates the user id and 404s unknown accounts', async () => {
    const invalid = await ownerAgent.get('/api/admin/users/not-an-id/study');
    assert.equal(invalid.status, 400);
    assert.equal(invalid.body.error.code, 'INVALID_ID');

    const missing = await ownerAgent.get('/api/admin/users/000000000000000000000000/study');
    assert.equal(missing.status, 404);
    assert.equal(missing.body.error.code, 'NOT_FOUND');
  });
});

describe('Owner study rows are not reported as learner data', () => {
  test('the owner stays out of the registered-user list', async () => {
    await ownerAgent.put(`/api/study/${question._id}/favorite`).send({ favorite: true }).expect(200);
    await ownerAgent
      .put('/api/study/boards/sticky/module%3Aabc')
      .send({ notes: [{ id: 'o1', title: '', text: 'Owner sticky', color: 'default', pinned: false, updatedAt: null }] })
      .expect(200);

    const response = await ownerAgent.get('/api/admin/users').expect(200);
    // Only the registered learner appears — never the owner account itself.
    assert.equal(response.body.data.total, 1);
    assert.equal(response.body.data.users[0].username, 'note_maker');
    assert.equal(response.body.data.users.some((user) => user.username === 'owner'), false);

    const states = await StudyState.find({}).lean();
    assert.equal(states.length, 1, 'the owner’s row exists but is not learner data');
  });
});
