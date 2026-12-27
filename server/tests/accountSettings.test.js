import './helpers/testEnv.js';
import test, { before, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { AccountPreference } from '../src/models/AccountPreference.js';
import { Owner } from '../src/models/Owner.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { StudyState } from '../src/models/StudyState.js';
import { ContentStudyState } from '../src/models/ContentStudyState.js';
import { NoteBoard } from '../src/models/NoteBoard.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts, resetSignupAttempts } from '../src/middleware/loginRateLimit.js';
import { defaultPreferences } from '../../shared/preferences.js';

const app = createApp();
before(async () => { await connectTestDatabase(); await AccountPreference.init(); });
after(disconnectTestDatabase);
beforeEach(async () => { await clearTestDatabase(); resetLoginAttempts(); resetSignupAttempts(); });
async function learner(name = 'account-student') {
  const agent = request.agent(app);
  await agent.post('/api/auth/register').send({ username: name, password: 'student-password-123' }).expect(201);
  return agent;
}
test('private account endpoints reject unauthenticated requests', async () => {
  for (const path of ['profile', 'preferences', 'stats', 'avatar', 'export']) await request(app).get(`/api/account/${path}`).expect(401);
});
test('stale account bindings cannot read or write through a changed session cookie', async () => {
  const a = await learner();
  const binding = 'user:000000000000000000000000';
  await a.patch('/api/account/profile').set('X-LWS-Account', binding).send({ bio: 'Must not save' }).expect(409);
  await a.get('/api/study/progress').set('X-LWS-Account', binding).expect(409);
  await a.get('/api/account/preferences').set('X-LWS-Account', binding).expect(409);
  assert.equal((await a.get('/api/account/profile')).body.data.profile.bio, '');
});
test('profile changes persist without changing identity, roles or another account', async () => {
  const a = await learner(); const b = await learner('second-student');
  await a.patch('/api/account/profile').send({ displayName: 'My Name', bio: 'Learning Java', website: 'https://example.com' }).expect(200);
  const profile = (await a.get('/api/account/profile').expect(200)).body.data.profile;
  assert.equal(profile.displayName, 'My Name'); assert.equal(profile.bio, 'Learning Java');
  assert.equal((await b.get('/api/account/profile')).body.data.profile.bio, '');
  for (const payload of [{ role: 'owner' }, { username: 'owner' }, { passwordHash: 'bad' }, { bio: 'x'.repeat(1001) }, { website: 'javascript:alert(1)' }, { githubUrl: 'https://example.com' }]) await a.patch('/api/account/profile').send(payload).expect(400);
  await a.patch('/api/account/profile').set('Content-Type', 'application/json').send('{"__proto__":"bad"}').expect(400);
  assert.equal(JSON.stringify(profile).includes('passwordHash'), false);
});
test('preferences validate fields, keep themes independent, and enforce account isolation', async () => {
  const a = await learner(); const b = await learner('second-student');
  const value = defaultPreferences();
  value.backgrounds.dark.home = { preset: 'purple-nebula', effect: 'mesh', intensity: 150 };
  value.backgrounds.light.home = { preset: 'ocean-mist' };
  const saved = await a.patch('/api/account/preferences').send({ revision: 0, preferences: value }).expect(200);
  assert.equal(saved.body.data.preferences.backgrounds.dark.home.intensity, 100);
  assert.equal(saved.body.data.preferences.backgrounds.light.home.preset, 'ocean-mist');
  assert.deepEqual((await b.get('/api/account/preferences')).body.data.preferences.backgrounds, { light: {}, dark: {} });
  assert.equal((await a.get('/api/account/preferences')).body.data.revision, 1);
  value.backgrounds.light.home.preset = 'purple-nebula';
  await a.patch('/api/account/preferences').send({ revision: 1, preferences: value }).expect(400);
  value.backgrounds.light.home = { preset: 'ocean-mist', css: 'bad' };
  await a.patch('/api/account/preferences').send({ revision: 1, preferences: value }).expect(400);
});
test('concurrent preference writes detect stale revisions rather than overwriting', async () => {
  const a = await learner();
  const payload = { revision: 0, preferences: defaultPreferences() };
  const first = await Promise.all([a.patch('/api/account/preferences').send(payload), a.patch('/api/account/preferences').send(payload)]);
  assert.deepEqual(first.map(row => row.status).sort(), [200, 409]);
  const next = await Promise.all([a.patch('/api/account/preferences').send({ ...payload, revision: 1 }), a.patch('/api/account/preferences').send({ ...payload, revision: 1 })]);
  assert.deepEqual(next.map(row => row.status).sort(), [200, 409]);
  assert.equal((await a.get('/api/account/preferences')).body.data.revision, 2);
  assert.deepEqual((await a.get('/api/account/preferences')).body.data.preferences.backgrounds, { light: {}, dark: {} });
});
test('learner cannot save admin workspace changes; owner can use the same account APIs', async () => {
  const a = await learner(); const value = defaultPreferences(); value.adminWorkspace.rowsPerPage = 50;
  await a.patch('/api/account/preferences').send({ revision: 0, preferences: value }).expect(403);
  await Owner.create({ username: 'owner', passwordHash: await hashPassword('owner-password-123') });
  const owner = request.agent(app);
  await owner.post('/api/auth/login').send({ username: 'owner', password: 'owner-password-123' }).expect(200);
  await owner.patch('/api/account/profile').send({ displayName: 'Owner Name' }).expect(200);
  await owner.patch('/api/account/preferences').send({ revision: 0, preferences: value }).expect(200);
  assert.equal((await owner.get('/api/account/profile')).body.data.kind, 'owner');
});
test('password changes verify the current password and invalidate old sessions across guards', async () => {
  const a = await learner(); const old = request.agent(app);
  await old.post('/api/auth/login').send({ username: 'account-student', password: 'student-password-123' }).expect(200);
  await a.patch('/api/account/password').send({ currentPassword: 'wrong', newPassword: 'replacement-password' }).expect(400);
  await a.patch('/api/account/password').send({ currentPassword: 'student-password-123', newPassword: 'é'.repeat(37) }).expect(400);
  await a.patch('/api/account/password').send({ currentPassword: 'student-password-123', newPassword: 'replacement-password' }).expect(200);
  await a.get('/api/auth/me').expect(200);
  await old.get('/api/auth/me').expect(401);
  const again = request.agent(app);
  await again.post('/api/auth/login').send({ username: 'account-student', password: 'student-password-123' }).expect(401);
  await again.post('/api/auth/login').send({ username: 'account-student', password: 'replacement-password' }).expect(200);
});
test('session revocation requires reauthentication and keeps the current session', async () => {
  const a = await learner(); const old = request.agent(app);
  await old.post('/api/auth/login').send({ username: 'account-student', password: 'student-password-123' }).expect(200);
  await a.post('/api/account/sessions/revoke').send({ currentPassword: 'wrong' }).expect(400);
  await a.post('/api/account/sessions/revoke').send({ currentPassword: 'student-password-123' }).expect(200);
  await a.get('/api/auth/me').expect(200); await old.get('/api/study/progress').expect(401);
});
test('raster avatars persist privately and invalid uploads leave the previous photo intact', async () => {
  const a = await learner(); const b = await learner('second-student');
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6G2kAAAAASUVORK5CYII=', 'base64');
  await a.put('/api/account/avatar').set('Content-Type', 'image/png').send(png).expect(200);
  await a.put('/api/account/avatar').set('Content-Type', 'image/png').send(Buffer.from('<script>not an image</script>')).expect(400);
  await a.put('/api/account/avatar').set('Content-Type', 'image/svg+xml').send('<svg></svg>').expect(400);
  const response = await a.get('/api/account/avatar').expect(200);
  assert.equal(response.headers['content-type'], 'image/png');
  assert.deepEqual(response.body, png);
  await b.get('/api/account/avatar').expect(404);
  assert.equal((await a.get('/api/account/profile')).body.data.profile.hasAvatar, true);
  assert.equal((await a.get('/api/auth/me')).body.data.account.hasAvatar, true);
  await a.delete('/api/account/avatar').expect(204); await a.get('/api/account/avatar').expect(404);
  assert.equal((await a.get('/api/auth/me')).body.data.account.hasAvatar, false);
});
test('personal exports omit account secrets and do not include other accounts', async () => {
  const a = await learner(); const b = await learner('second-student');
  await b.patch('/api/account/profile').send({ bio: 'private-other-account' }).expect(200);
  const result = await a.get('/api/account/export').expect(200);
  const json = JSON.stringify(result.body);
  assert.doesNotMatch(json, /passwordHash|sessionVersion|private-other-account/);
  assert.equal(result.body.data.profile.username, 'account-student');
  assert.equal((await a.get('/api/account/stats')).body.data.completedTopics, 0);
});
test('profile statistics use only the current account records and real activity titles', async () => {
  const a = await learner(); const b = await learner('second-student');
  const id = (await a.get('/api/auth/me')).body.data.account.id;
  const otherId = (await b.get('/api/auth/me')).body.data.account.id;
  const skill = await Skill.create({ name: 'Stats skill' });
  const module = await Module.create({ skillId: skill._id, title: 'Stats module' });
  const question = await Question.create({ moduleId: module._id, title: 'A real study item', answer: '<p>Study this.</p>' });
  await StudyState.create({ ownerId: id, questionId: question._id, done: true, favorite: true, note: 'A private note', lastReviewedAt: new Date() });
  await StudyState.create({ ownerId: otherId, questionId: question._id, done: true });
  await ContentStudyState.create({ ownerId: id, contentId: 'file:archived-test-topic', done: true });
  await NoteBoard.create({ ownerId: id, topicId: String(question._id), kind: 'sticky', notes: [{ id: 'one', text: 'Board note' }] });
  const stats = (await a.get('/api/account/stats').expect(200)).body.data;
  assert.equal(stats.completedQuestions, 1); assert.equal(stats.completedTopics, 1);
  assert.equal(stats.favorites, 1); assert.equal(stats.notes, 2); assert.equal(stats.reviewed, 1);
  assert.ok(stats.activity.some(row => row.label === question.title && row.href === `/questions/${question._id}`));
  assert.equal((await b.get('/api/account/stats')).body.data.completedTopics, 0);
});
test('owner password changes revoke old tokens in all authentication guards', async () => {
  await Owner.create({ username: 'owner', passwordHash: await hashPassword('owner-password-123') });
  const current = request.agent(app); const old = request.agent(app);
  await current.post('/api/auth/login').send({ username: 'owner', password: 'owner-password-123' }).expect(200);
  const login = await old.post('/api/auth/login').send({ username: 'owner', password: 'owner-password-123' }).expect(200);
  const cookie = login.headers['set-cookie'][0].split(';')[0];
  await current.patch('/api/account/password').send({ currentPassword: 'owner-password-123', newPassword: 'replacement-owner-password' }).expect(200);
  for (const route of ['/api/admin/system', '/api/auth/me', '/api/study/progress']) await request(app).get(route).set('Cookie', cookie).expect(401);
  await current.get('/api/admin/system').expect(200);
});
test('sensitive account actions have rate limits and trusted-origin enforcement', async () => {
  const a = await learner();
  await a.patch('/api/account/profile').set('Origin', 'https://untrusted.example').send({ bio: 'blocked' }).expect(403);
  for (let i = 0; i < 15; i += 1) await a.delete('/api/account/avatar').expect(204);
  await a.delete('/api/account/avatar').expect(429);
});
