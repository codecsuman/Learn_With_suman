import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Owner } from '../src/models/Owner.js';
import { User } from '../src/models/User.js';
import { Skill } from '../src/models/Skill.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts, resetSignupAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const ownerCredentials = { username: 'owner', password: 'correct-horse-battery-9' };
const learner = { username: '  Ananya_Student ', password: 'learner-password-1', displayName: 'Ananya' };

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
});

const register = (payload) => request(app).post('/api/auth/register').send(payload);

describe('POST /api/auth/register', () => {
  test('creates a learner, signs it in and never returns the hash', async () => {
    const response = await register(learner);

    assert.equal(response.status, 201);
    assert.equal(response.body.data.account.kind, 'user');
    assert.equal(response.body.data.account.username, 'ananya_student');
    assert.equal(response.body.data.account.displayName, 'Ananya');
    assert.equal(response.body.data.user.username, 'ananya_student');
    assert.equal(response.body.data.owner, undefined);
    assert.equal(JSON.stringify(response.body).includes('passwordHash'), false);

    const cookies = response.headers['set-cookie'];
    assert.ok(Array.isArray(cookies) && cookies.length === 1, 'expected exactly one cookie');
    assert.match(cookies[0], /lms_session=/);
    assert.match(cookies[0], /HttpOnly/i);

    const stored = await User.findOne({ username: 'ananya_student' }).select('+passwordHash');
    assert.ok(stored, 'the learner must exist in the database');
    assert.notEqual(stored.passwordHash, learner.password);
    assert.equal(stored.displayName, 'Ananya');
  });

  test('the registration session works on /api/auth/me', async () => {
    const agent = request.agent(app);
    await agent.post('/api/auth/register').send(learner).expect(201);

    const me = await agent.get('/api/auth/me').expect(200);
    assert.equal(me.body.data.account.kind, 'user');
    assert.equal(me.body.data.account.username, 'ananya_student');
    assert.equal(me.body.data.owner, undefined);
    assert.equal(me.body.data.user.username, 'ananya_student');
  });

  test('validates username and password before touching the database', async () => {
    const cases = [
      [{ username: '', password: 'long-enough-password' }, 'username'],
      [{ username: 'ab', password: 'long-enough-password' }, 'username'],
      [{ username: 'a'.repeat(61), password: 'long-enough-password' }, 'username'],
      [{ username: 'valid-name', password: '' }, 'password'],
      [{ username: 'valid-name', password: 'short' }, 'password'],
      [{ username: 'valid-name', password: 'x'.repeat(73) }, 'password'],
      [{ username: 'valid-name', password: 'long-enough-password', displayName: 'x'.repeat(81) }, 'displayName'],
    ];

    for (const [payload, field] of cases) {
      const response = await register(payload);
      assert.equal(response.status, 400, `${field} case should fail: ${JSON.stringify(payload)}`);
      assert.equal(response.body.error.code, 'VALIDATION_ERROR');
      assert.ok(response.body.error.details.fields[field], `${field} needs a field message`);
      assert.equal(response.headers['set-cookie'], undefined);
    }

    assert.equal(await User.countDocuments(), 0, 'no learner may be created for invalid input');
  });

  test('never allows a username that belongs to the owner account', async () => {
    const response = await register({ ...learner, username: '  OWNER  ', password: learner.password });

    assert.equal(response.status, 409);
    assert.equal(response.body.error.code, 'USERNAME_TAKEN');
    assert.equal(await User.countDocuments(), 0);
  });

  test('rejects a duplicate learner username', async () => {
    await register(learner).expect(201);
    const response = await register({ ...learner, displayName: 'Someone else' });

    assert.equal(response.status, 409);
    assert.equal(response.body.error.code, 'USERNAME_TAKEN');
    assert.equal(await User.countDocuments(), 1);
  });

  test('counts every attempt, so the rate limit cannot be dodged with bad input', async () => {
    // Ten malformed requests are still ten attempts against the quota.
    for (let attempt = 0; attempt < 10; attempt += 1) {
      const response = await register({ username: '', password: '' });
      assert.equal(response.status, 400, `attempt ${attempt + 1} should hit validation`);
    }

    const blocked = await register(learner);
    assert.equal(blocked.status, 429);
    assert.equal(blocked.body.error.code, 'TOO_MANY_ATTEMPTS');
    assert.ok(blocked.headers['retry-after']);
    assert.equal(await User.countDocuments(), 0);
  });
});

describe('POST /api/auth/login resolves either account kind', () => {
  test('signs in a registered learner and labels the account', async () => {
    await register(learner).expect(201);

    const response = await request(app)
      .post('/api/auth/login')
      .send({ username: learner.username, password: learner.password });

    assert.equal(response.status, 200);
    assert.equal(response.body.data.account.kind, 'user');
    assert.equal(response.body.data.owner, undefined);
    assert.match(response.headers['set-cookie'][0], /lms_session=/);
  });

  test('still returns the owner payload for the admin account', async () => {
    const response = await request(app).post('/api/auth/login').send(ownerCredentials);

    assert.equal(response.status, 200);
    assert.equal(response.body.data.account.kind, 'owner');
    assert.equal(response.body.data.owner.username, 'owner');
  });

  test('uses one generic failure message for owner, learner and unknown names', async () => {
    await register(learner).expect(201);

    const attempts = [
      { username: ownerCredentials.username, password: 'wrong-password' },
      { username: learner.username, password: 'wrong-password' },
      { username: 'nobody', password: 'wrong-password' },
    ];

    for (const payload of attempts) {
      const response = await request(app).post('/api/auth/login').send(payload);
      assert.equal(response.status, 401);
      assert.equal(response.body.error.message, 'Incorrect username or password.');
      assert.equal(response.headers['set-cookie'], undefined);
    }
  });
});

describe('Registered learner sessions are not owner sessions', () => {
  let agent;

  beforeEach(async () => {
    await register(learner).expect(201);
    agent = request.agent(app);
    await agent.post('/api/auth/login').send({ username: learner.username, password: learner.password }).expect(200);
  });

  test('are rejected by every owner-only route', async () => {
    const ownerOnly = [
      agent.get('/api/admin/stats'),
      agent.get('/api/admin/users'),
      agent.get('/api/admin/guests'),
      agent.get('/api/backup/export'),
      agent.post('/api/skills').send({ name: 'Sneaky', order: 0 }),
      agent.post('/api/import/preview').send({}),
    ];

    for (const call of ownerOnly) {
      const response = await call;
      assert.equal(response.status, 401, `${call.method ?? ''} ${call.url} must stay owner-only`);
    }

    assert.equal(await Skill.countDocuments(), 0, 'a learner must never create content');
  });

  test('are accepted by the account study routes', async () => {
    const progress = await agent.get('/api/study/progress').expect(200);
    assert.ok(progress.body.data);

    const favorites = await agent.get('/api/study/favorites').expect(200);
    assert.equal(favorites.body.data.total, 0);
  });

  test('survive logout and a fresh login', async () => {
    await agent.post('/api/auth/logout').expect(204);
    await agent.get('/api/auth/me').expect(401);

    await agent.post('/api/auth/login').send({ username: learner.username, password: learner.password }).expect(200);
    const me = await agent.get('/api/auth/me').expect(200);
    assert.equal(me.body.data.account.kind, 'user');
  });
});

describe('Browsing stays open without an account', () => {
  test('public reads and the guest session work for anonymous visitors', async () => {
    const skills = await request(app).get('/api/skills').expect(200);
    assert.ok(Array.isArray(skills.body.data.skills ?? skills.body.data));

    const guest = await request(app).post('/api/study/guest/session').send({}).expect(200);
    assert.ok(guest.body.data.guestId);
  });

  test('private study writes still require a registered session', async () => {
    const anonymous = request.agent(app);
    await anonymous.post('/api/study/guest/session').send({}).expect(200);

    const favorites = await anonymous.get('/api/study/favorites').expect(401);
    assert.equal(favorites.body.error.code, 'UNAUTHORIZED');
    await anonymous.get('/api/study/revision').expect(401);
    await anonymous.put('/api/study/boards/sticky/module%3Aabc').send({ notes: [] }).expect(401);
  });
});
