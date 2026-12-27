import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Owner } from '../src/models/Owner.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { StudyState } from '../src/models/StudyState.js';
import { ContentStudyState } from '../src/models/ContentStudyState.js';
import { GuestStudyState } from '../src/models/GuestStudyState.js';
import { GuestContentStudyState } from '../src/models/GuestContentStudyState.js';
import { contentRegistry } from '../src/content/contentRegistry.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const credentials = { username: 'owner', password: 'correct-horse-battery-9' };
const PUBLISHED = 'file:guest-published';

let fixtureRoot;
let previousRoot;
let owner;
let ownerAgent;
let question;

const meta = (id, title, extra = {}) =>
  JSON.stringify({
    schemaVersion: 1,
    id,
    slug: id,
    title,
    order: 1,
    published: true,
    ...extra,
  });

async function buildFixture() {
  fixtureRoot = await mkdtemp(path.join(os.tmpdir(), 'lws-guest-study-'));
  const skillDir = path.join(fixtureRoot, 'courses', 'guests');
  const moduleDir = path.join(skillDir, 'module-one');
  await mkdir(moduleDir, { recursive: true });
  await writeFile(path.join(skillDir, 'skill.json'), meta('guests', 'Guest Course'));
  await writeFile(
    path.join(moduleDir, 'module.json'),
    meta('guest-module', 'Guest Module', { type: 'notes' }),
  );
  await writeFile(
    path.join(moduleDir, '001-published.md'),
    `---\n${meta('guest-published', 'Guest Published Lesson', {
      contentStatus: 'published',
      published: true,
      role: 'lesson',
    })}\n---\n## Lesson\n\nGuest lesson body.\n`,
  );
}

async function createGuest() {
  const agent = request.agent(app);
  const response = await agent.post('/api/study/guest/session').expect(200);
  return { agent, guestId: response.body.data.guestId, response };
}

async function loginOwner() {
  const agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
  return agent;
}

before(async () => {
  await buildFixture();
  previousRoot = contentRegistry.root;
  contentRegistry.root = fixtureRoot;
  contentRegistry.entities.clear();
  contentRegistry.cache.clear();
  contentRegistry.scannedAt = 0;
  await contentRegistry.refresh(true);
  assert.deepEqual(contentRegistry.errors, []);
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
  contentRegistry.root = previousRoot;
  contentRegistry.entities.clear();
  contentRegistry.cache.clear();
  contentRegistry.scannedAt = 0;
  await rm(fixtureRoot, { recursive: true, force: true });
});

beforeEach(async () => {
  await clearTestDatabase();
  resetLoginAttempts();
  owner = await Owner.create({
    username: credentials.username,
    passwordHash: await hashPassword(credentials.password),
    displayName: 'Suman',
  });
  const skill = await Skill.create({ name: 'Guest Java', order: 0, published: true });
  const moduleDoc = await Module.create({ skillId: skill._id, title: 'Guest Module', order: 0, published: true });
  question = await Question.create({
    moduleId: moduleDoc._id,
    title: 'Guest Question',
    answer: '<p>An answer for guest progress tests.</p>',
    order: 0,
    published: true,
  });
  ownerAgent = await loginOwner();
});

describe('Guest session bootstrap', () => {
  test('mints a hardened guest cookie and keeps the same browser identity', async () => {
    const first = await createGuest();
    assert.match(first.guestId, /^guest_[0-9a-f-]{36}$/);

    const cookies = first.response.headers['set-cookie'] ?? [];
    const guestCookie = cookies.find((cookie) => cookie.startsWith('lms_guest='));
    assert.ok(guestCookie, 'guest cookie is set');
    assert.match(guestCookie, /HttpOnly/i);
    assert.match(guestCookie, /SameSite=Lax/i);
    assert.match(guestCookie, /Path=\//i);

    const again = await first.agent.post('/api/study/guest/session').expect(200);
    assert.equal(again.body.data.guestId, first.guestId);
    assert.equal(again.body.data.created, false);
    assert.ok(cookies.every((cookie) => !cookie.includes(credentials.password)));
  });
});

describe('Guest checkbox progress', () => {
  test('stores question and file progress in guest collections and survives reload', async () => {
    const { agent, guestId } = await createGuest();

    const initial = await agent.get(`/api/study/${question._id}`).expect(200);
    assert.equal(initial.body.data.study.done, false);

    await agent.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/progress`)
      .send({ done: true })
      .expect(200);

    const progress = await agent.get('/api/study/progress').expect(200);
    const data = progress.body.data;
    assert.deepEqual(data.doneQuestionIds, [String(question._id)]);
    assert.deepEqual(data.doneContentIds, [PUBLISHED]);
    assert.equal(data.overall.done, 1);
    assert.equal(data.overall.total, 1);
    assert.equal(data.contentOverall.done, 1);
    assert.equal(data.favoriteQuestionIds.length, 0);

    assert.equal(await GuestStudyState.countDocuments({ guestId }), 1);
    assert.equal(await GuestContentStudyState.countDocuments({ guestId }), 1);
    assert.equal(await StudyState.countDocuments({}), 0);
    assert.equal(await ContentStudyState.countDocuments({}), 0);

    // Reloading the same browser (same cookie) keeps the same guest id and data.
    const session = await agent.post('/api/study/guest/session').expect(200);
    assert.equal(session.body.data.guestId, guestId);
    const reloaded = await agent.get('/api/study/progress').expect(200);
    assert.deepEqual(reloaded.body.data.doneQuestionIds, [String(question._id)]);
    assert.deepEqual(reloaded.body.data.doneContentIds, [PUBLISHED]);

    const state = await agent.get(`/api/study/${question._id}`).expect(200);
    assert.equal(state.body.data.study.done, true);
    assert.equal(state.body.data.study.favorite, false);
    assert.equal(state.body.data.study.note, '');
  });

  test('bulk toggling works for guests and removes rows when unchecked', async () => {
    const { agent } = await createGuest();
    const ids = [String(question._id), PUBLISHED];

    const done = await agent.put('/api/study/progress/bulk').send({ ids, done: true }).expect(200);
    assert.equal(done.body.data.updated, 2);
    assert.equal(await GuestStudyState.countDocuments({}), 1);
    assert.equal(await GuestContentStudyState.countDocuments({}), 1);

    const undone = await agent
      .put('/api/study/progress/bulk')
      .send({ ids, done: false })
      .expect(200);
    assert.equal(undone.body.data.done, false);
    assert.equal(await GuestStudyState.countDocuments({}), 0);
    assert.equal(await GuestContentStudyState.countDocuments({}), 0);

    const progress = await agent.get('/api/study/progress').expect(200);
    assert.deepEqual(progress.body.data.doneQuestionIds, []);
    assert.deepEqual(progress.body.data.doneContentIds, []);
    assert.equal(progress.body.data.overall.done, 0);

    await agent.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);
    await agent.put(`/api/study/${question._id}/progress`).send({ done: false }).expect(200);
    assert.equal(await GuestStudyState.countDocuments({}), 0);
  });

  test('guests are isolated from each other and from owner progress', async () => {
    const first = await createGuest();
    const second = await createGuest();
    assert.notEqual(first.guestId, second.guestId);

    await first.agent.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);

    const secondProgress = await second.agent.get('/api/study/progress').expect(200);
    assert.deepEqual(secondProgress.body.data.doneQuestionIds, []);
    const ownerBefore = await ownerAgent.get('/api/study/progress').expect(200);
    assert.deepEqual(ownerBefore.body.data.doneQuestionIds, []);

    await ownerAgent.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);
    const ownerState = await ownerAgent.get(`/api/study/${question._id}`).expect(200);
    assert.equal(ownerState.body.data.study.done, true);
    const firstState = await first.agent.get(`/api/study/${question._id}`).expect(200);
    assert.equal(firstState.body.data.study.done, true);
    assert.equal(await StudyState.countDocuments({ ownerId: owner._id }), 1);
    assert.equal(await GuestStudyState.countDocuments({ guestId: first.guestId }), 1);
    assert.equal(await GuestStudyState.countDocuments({ guestId: second.guestId }), 0);
  });
});

describe('Guest ownership boundaries', () => {
  test('guest sessions cannot access owner-only study or admin routes', async () => {
    const { agent } = await createGuest();
    const questionId = String(question._id);
    const fileId = encodeURIComponent(PUBLISHED);

    const protectedRequests = [
      agent.get('/api/auth/me'),
      agent.get('/api/study/favorites'),
      agent.get('/api/study/revision'),
      agent.put(`/api/study/${questionId}/favorite`).send({ favorite: true }),
      agent.put(`/api/study/${questionId}/note`).send({ note: 'private' }),
      agent.put(`/api/study/${questionId}/revision`).send({ revisionResult: 'got-it' }),
      agent.put(`/api/study/content/${fileId}/favorite`).send({ favorite: true }),
      agent.put(`/api/study/content/${fileId}/note`).send({ note: 'private' }),
      agent.put(`/api/study/content/${fileId}/revision`).send({ revisionResult: 'got-it' }),
      agent.get('/api/admin/stats'),
      agent.get('/api/admin/guests'),
      agent.delete('/api/admin/guests/guest_00000000-0000-4000-8000-000000000000/progress'),
      agent.delete(`/api/questions/${questionId}`),
    ];
    const responses = await Promise.all(protectedRequests);
    for (const response of responses) {
      assert.equal(response.status, 401, `${response.request.method} ${response.request.path} should require owner`);
      assert.equal(response.body.error.code, 'UNAUTHORIZED');
    }

    assert.equal(await StudyState.countDocuments({}), 0);
    assert.equal(await ContentStudyState.countDocuments({}), 0);
  });

  test('a guest token placed in the owner cookie is rejected', async () => {
    const { response } = await createGuest();
    const guestCookie = (response.headers['set-cookie'] ?? []).find((cookie) =>
      cookie.startsWith('lms_guest='),
    );
    const guestToken = guestCookie.split(';')[0].slice('lms_guest='.length);

    const asOwnerCookie = await request(app)
      .get('/api/study/progress')
      .set('Cookie', `lms_session=${guestToken}`)
      .expect(401);
    assert.equal(asOwnerCookie.body.error.code, 'UNAUTHORIZED');

    const asAdmin = await request(app)
      .get('/api/admin/guests')
      .set('Cookie', `lms_session=${guestToken}`)
      .expect(401);
    assert.equal(asAdmin.body.error.code, 'UNAUTHORIZED');
  });

  test('malformed or tampered guest cookies are rejected', async () => {
    const missing = await request(app).get('/api/study/progress').expect(401);
    assert.equal(missing.body.error.code, 'UNAUTHORIZED');

    const tampered = await request(app)
      .get('/api/study/progress')
      .set('Cookie', 'lms_guest=not-a-real-token')
      .expect(401);
    assert.equal(tampered.body.error.code, 'UNAUTHORIZED');
    const cleared = (tampered.headers['set-cookie'] ?? []).some((cookie) =>
      cookie.startsWith('lms_guest=;'),
    );
    assert.equal(cleared, true);
  });
});

describe('Owner admin view of guest progress', () => {
  test('lists guest progress with item titles and can reset it', async () => {
    const { agent, guestId } = await createGuest();
    await agent.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/progress`)
      .send({ done: true })
      .expect(200);

    const listed = await ownerAgent.get('/api/admin/guests').expect(200);
    const data = listed.body.data;
    assert.equal(data.total, 1);
    assert.equal(data.guests.length, 1);
    const guest = data.guests[0];
    assert.equal(guest.id, guestId);
    assert.equal(guest.doneCount, 2);
    assert.deepEqual(guest.doneQuestionIds, [String(question._id)]);
    assert.deepEqual(guest.doneContentIds, [PUBLISHED]);
    assert.ok(guest.createdAt);
    assert.ok(guest.lastActivityAt);

    const questionItem = guest.items.find((item) => item.id === String(question._id));
    assert.equal(questionItem.title, 'Guest Question');
    assert.equal(questionItem.kind, 'database');
    assert.equal(questionItem.href, `/questions/${question._id}`);
    const fileItem = guest.items.find((item) => item.id === PUBLISHED);
    assert.equal(fileItem.title, 'Guest Published Lesson');
    assert.equal(fileItem.kind, 'file');
    assert.equal(fileItem.href, '/courses/file%3Aguests/articles/file%3Aguest-published');

    // Owner progress is tracked independently and is not listed as a guest.
    await ownerAgent.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);
    assert.equal(await StudyState.countDocuments({ ownerId: owner._id }), 1);

    const badId = await ownerAgent.delete('/api/admin/guests/not-a-guest/progress').expect(400);
    assert.equal(badId.body.error.code, 'INVALID_ID');

    const reset = await ownerAgent.delete(`/api/admin/guests/${guestId}/progress`).expect(200);
    assert.equal(reset.body.data.guestId, guestId);
    assert.equal(reset.body.data.deletedQuestions, 1);
    assert.equal(reset.body.data.deletedContent, 1);
    assert.equal(reset.body.data.deleted, 2);

    assert.equal(await GuestStudyState.countDocuments({}), 0);
    assert.equal(await GuestContentStudyState.countDocuments({}), 0);
    assert.equal(await StudyState.countDocuments({ ownerId: owner._id }), 1);

    const afterReset = await agent.get('/api/study/progress').expect(200);
    assert.deepEqual(afterReset.body.data.doneQuestionIds, []);
    assert.deepEqual(afterReset.body.data.doneContentIds, []);

    const emptyList = await ownerAgent.get('/api/admin/guests').expect(200);
    assert.equal(emptyList.body.data.total, 0);
    assert.deepEqual(emptyList.body.data.guests, []);
  });

  test('deleting a question is blocked while guest progress exists for it', async () => {
    const { agent, guestId } = await createGuest();
    await agent.put(`/api/study/${question._id}/progress`).send({ done: true }).expect(200);
    assert.equal(await GuestStudyState.countDocuments({ guestId }), 1);

    await ownerAgent.patch(`/api/questions/${question._id}`).send({ published: false }).expect(200);
    const blocked = await ownerAgent.delete(`/api/questions/${question._id}`).expect(409);
    assert.equal(blocked.body.error.code, 'HAS_USER_ACTIVITY');
    assert.equal(await GuestStudyState.countDocuments({ guestId }), 1);
    assert.equal(await Question.countDocuments({ _id: question._id }), 1);

    // Resetting guest progress clears the learner mark; then the admin can
    // delete the now-unpublished question, which purges the owner's own rows.
    await ownerAgent.delete(`/api/admin/guests/${guestId}/progress`).expect(200);
    await ownerAgent.delete(`/api/questions/${question._id}`).expect(204);
    assert.equal(await GuestStudyState.countDocuments({ guestId }), 0);
  });
});
