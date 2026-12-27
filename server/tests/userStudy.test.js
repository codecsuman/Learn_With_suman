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
import { GuestStudyState } from '../src/models/GuestStudyState.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts, resetSignupAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const ownerCredentials = { username: 'owner', password: 'correct-horse-battery-9' };

let question;
let ownerId;
let ownerAgent;
let learnerA;
let learnerB;

async function registerAgent(username) {
  const credentials = { username, password: 'learner-password-1' };
  await request(app).post('/api/auth/register').send(credentials).expect(201);
  return loginAgent(username);
}

async function loginAgent(username) {
  const agent = request.agent(app);
  await agent
    .post('/api/auth/login')
    .send({ username, password: 'learner-password-1' })
    .expect(200);
  return agent;
}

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

  const owner = await Owner.create({
    username: ownerCredentials.username,
    passwordHash: await hashPassword(ownerCredentials.password),
  });
  ownerId = String(owner._id);
  const skill = await Skill.create({ name: 'Java', order: 0, published: true });
  const moduleDoc = await Module.create({ skillId: skill._id, title: 'Collections', order: 0, published: true });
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

  // The owner keeps their own private study data in every scenario.
  await StudyState.create({
    ownerId: owner._id,
    questionId: question._id,
    note: 'Owner-only note',
    favorite: true,
  });

  learnerA = await registerAgent('learner_one');
  learnerB = await registerAgent('learner_two');
});

describe('A registered learner owns persistent private study data', () => {
  test('saves favourite, note and revision independently of progress', async () => {
    await learnerA.put(`/api/study/${question._id}/favorite`).send({ favorite: true }).expect(200);
    await learnerA.put(`/api/study/${question._id}/note`).send({ note: 'My own note' }).expect(200);
    await learnerA
      .put(`/api/study/${question._id}/revision`)
      .send({ revisionResult: 'review' })
      .expect(200);
    await learnerA.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);

    const state = await learnerA.get(`/api/study/${question._id}`).expect(200);
    assert.equal(state.body.data.study.done, true);
    assert.equal(state.body.data.study.favorite, true);
    assert.equal(state.body.data.study.note, 'My own note');
    assert.equal(state.body.data.study.revisionResult, 'review');

    // A brand new login (fresh cookie jar) still sees everything.
    const again = await loginAgent('learner_one');
    const persisted = await again.get(`/api/study/${question._id}`).expect(200);
    assert.equal(persisted.body.data.study.note, 'My own note');
    assert.equal(persisted.body.data.study.favorite, true);

    const rows = await StudyState.find({}).lean();
    assert.equal(rows.length, 2, 'one row for the owner and one for the learner');
    const learnerRow = rows.find((row) => row.note === 'My own note');
    const learnerUser = await User.findOne({ username: 'learner_one' }).lean();
    assert.equal(String(learnerRow.ownerId), String(learnerUser._id));
    assert.notEqual(String(learnerRow.ownerId), String(ownerId));
  });

  test('never sees another account’s note, favourite or progress', async () => {
    await learnerA.put(`/api/study/${question._id}/note`).send({ note: 'Learner A secret' }).expect(200);
    await learnerA.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);

    const fromB = await learnerB.get(`/api/study/${question._id}`).expect(200);
    assert.equal(fromB.body.data.study.note, '');
    assert.equal(fromB.body.data.study.done, false);
    assert.equal(fromB.body.data.study.favorite, false);

    const fromOwner = await ownerAgent.get(`/api/study/${question._id}`).expect(200);
    assert.equal(fromOwner.body.data.study.note, 'Owner-only note');
    assert.equal(fromOwner.body.data.study.done, false);
  });

  test('lists only their own favourites and revision cards', async () => {
    await learnerA.put(`/api/study/${question._id}/favorite`).send({ favorite: true }).expect(200);
    await learnerA
      .put(`/api/study/${question._id}/revision`)
      .send({ revisionResult: 'review' })
      .expect(200);

    const favorites = await learnerA.get('/api/study/favorites').expect(200);
    assert.equal(favorites.body.data.total, 1);
    assert.equal(favorites.body.data.results[0].title, 'HashMap');

    const emptyForB = await learnerB.get('/api/study/favorites').expect(200);
    assert.equal(emptyForB.body.data.total, 0);

    const revision = await learnerA.get('/api/study/revision').expect(200);
    assert.equal(revision.body.data.total, 1);
    assert.equal(revision.body.data.cards[0].title, 'HashMap');

    const revisionForB = await learnerB.get('/api/study/revision').expect(200);
    assert.equal(revisionForB.body.data.total, 0);
  });

  test('progress rollup reports their own checkboxes and favourites', async () => {
    await learnerA.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);
    await learnerA.put(`/api/study/${question._id}/favorite`).send({ favorite: true }).expect(200);

    const mine = await learnerA.get('/api/study/progress').expect(200);
    assert.deepEqual(mine.body.data.doneQuestionIds, [String(question._id)]);
    assert.deepEqual(mine.body.data.favoriteQuestionIds, [String(question._id)]);
    assert.equal(mine.body.data.overall.done, 1);

    const theirs = await learnerB.get('/api/study/progress').expect(200);
    assert.deepEqual(theirs.body.data.doneQuestionIds, []);
    assert.deepEqual(theirs.body.data.favoriteQuestionIds, []);
    assert.equal(theirs.body.data.overall.done, 0);
  });

  test('bulk progress updates only the learner’s own rows', async () => {
    const response = await learnerA
      .put('/api/study/progress/bulk')
      .send({ ids: [String(question._id)], done: true })
      .expect(200);
    assert.equal(response.body.data.updated, 1);

    const theirs = await learnerB.get('/api/study/progress').expect(200);
    assert.equal(theirs.body.data.overall.done, 0);

    const ownerProgress = await ownerAgent.get('/api/study/progress').expect(200);
    assert.equal(ownerProgress.body.data.overall.done, 0, 'bulk must not touch other accounts');
  });
});

describe('Anonymous visitors keep checkbox-only access', () => {
  let guest;

  beforeEach(async () => {
    guest = request.agent(app);
    await guest.post('/api/study/guest/session').send({}).expect(200);
  });

  test('can mark checkboxes but never open private study routes', async () => {
    await guest.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);

    const progress = await guest.get('/api/study/progress').expect(200);
    assert.equal(progress.body.data.overall.done, 1);

    await guest.get('/api/study/favorites').expect(401);
    await guest.get('/api/study/revision').expect(401);
    await guest.put(`/api/study/${question._id}/favorite`).send({ favorite: true }).expect(401);
    await guest.put(`/api/study/${question._id}/note`).send({ note: 'x' }).expect(401);
    await guest.put(`/api/study/${question._id}/revision`).send({ revisionResult: 'review' }).expect(401);

    // Guest checkbox rows stay in the guest collection, never in StudyState.
    assert.equal(await StudyState.countDocuments(), 1, 'only the owner’s seeded row exists');
    assert.equal(await GuestStudyState.countDocuments(), 1);
  });

  test('a guest session cookie never passes as an account session', async () => {
    const response = await guest.get('/api/study/favorites');
    assert.equal(response.status, 401);
    assert.equal(response.body.error.code, 'UNAUTHORIZED');
  });
});

describe('Owner-only writes stay owner-only for learners', () => {
  test('a learner cannot reach content, backup or admin routes', async () => {
    await learnerA.post('/api/questions').send({}).expect(401);
    await learnerA.post('/api/backup/restore').send({}).expect(401);
    await learnerA.get('/api/admin/stats').expect(401);
    await learnerA.get('/api/content/report').expect(401);
  });

  test('the owner still reads and writes everything as before', async () => {
    const favorites = await ownerAgent.get('/api/study/favorites').expect(200);
    assert.equal(favorites.body.data.total, 1);

    await ownerAgent.put(`/api/study/${question._id}/note`).send({ note: 'Updated owner note' }).expect(200);
    const state = await ownerAgent.get(`/api/study/${question._id}`).expect(200);
    assert.equal(state.body.data.study.note, 'Updated owner note');
    assert.equal(state.body.data.study.favorite, true, 'favourite untouched by a note write');

    const users = await User.find({}).lean();
    assert.equal(users.length, 2);
  });
});
