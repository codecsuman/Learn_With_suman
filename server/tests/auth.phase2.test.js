import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Owner } from '../src/models/Owner.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const credentials = { username: 'owner', password: 'correct-horse-battery-9' };
let ownerId = null;

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();
  resetLoginAttempts();
  const owner = await Owner.create({
    username: credentials.username,
    passwordHash: await hashPassword(credentials.password),
    displayName: 'Suman',
  });
  ownerId = String(owner._id);
});

describe('POST /api/auth/login', () => {
  test('accepts valid credentials, sets a hardened cookie and hides the hash', async () => {
    const response = await request(app).post('/api/auth/login').send(credentials);

    assert.equal(response.status, 200);
    assert.equal(response.body.data.owner.username, 'owner');
    assert.equal(response.body.data.owner.displayName, 'Suman');
    assert.equal(response.body.data.owner.passwordHash, undefined);
    assert.equal(JSON.stringify(response.body).includes('passwordHash'), false);

    const cookies = response.headers['set-cookie'];
    assert.ok(Array.isArray(cookies) && cookies.length === 1, 'expected exactly one cookie');
    assert.match(cookies[0], /lms_session=/);
    assert.match(cookies[0], /HttpOnly/i);
    assert.match(cookies[0], /SameSite=Lax/i);
    assert.match(cookies[0], /Path=\//);
  });

  test('normalises the username case and whitespace', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ username: '  OWNER  ', password: credentials.password });

    assert.equal(response.status, 200);
    assert.equal(response.body.data.owner.username, 'owner');
  });

  test('rejects a wrong password with a generic message and no cookie', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ username: credentials.username, password: 'wrong-password' });

    assert.equal(response.status, 401);
    assert.equal(response.body.error.code, 'UNAUTHORIZED');
    assert.equal(response.body.error.message, 'Incorrect username or password.');
    assert.equal(response.headers['set-cookie'], undefined);
  });

  test('rejects an unknown user with the same message', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ username: 'nobody', password: credentials.password });

    assert.equal(response.status, 401);
    assert.equal(response.body.error.message, 'Incorrect username or password.');
  });

  test('rejects missing fields with a validation error', async () => {
    const response = await request(app).post('/api/auth/login').send({ username: '' });

    assert.equal(response.status, 400);
    assert.equal(response.body.error.code, 'VALIDATION_ERROR');
    assert.equal(response.body.error.details.fields.username, 'Username is required.');
    assert.equal(response.body.error.details.fields.password, 'Password is required.');
  });

  test('rejects a login attempt from a non allow-listed origin', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .set('Origin', 'http://evil.test')
      .send(credentials);

    assert.equal(response.status, 403);
    assert.equal(response.body.error.code, 'FORBIDDEN_ORIGIN');
  });

  test('rate limits repeated attempts', async () => {
    for (let attempt = 1; attempt <= 10; attempt += 1) {
      const response = await request(app)
        .post('/api/auth/login')
        .send({ username: credentials.username, password: 'wrong-password' });
      assert.equal(response.status, 401, `attempt ${attempt} should be 401`);
    }

    const blocked = await request(app)
      .post('/api/auth/login')
      .send({ username: credentials.username, password: 'wrong-password' });

    assert.equal(blocked.status, 429);
    assert.equal(blocked.body.error.code, 'TOO_MANY_ATTEMPTS');
    assert.ok(Number(blocked.headers['retry-after']) > 0);
  });

  test('successful sign-ins do not consume the quota and clear earlier failures', async () => {
    for (let attempt = 1; attempt <= 9; attempt += 1) {
      const failed = await request(app)
        .post('/api/auth/login')
        .send({ username: credentials.username, password: 'wrong-password' });
      assert.equal(failed.status, 401, `failure ${attempt} should be 401`);
    }

    const success = await request(app).post('/api/auth/login').send(credentials);
    assert.equal(success.status, 200);

    for (let attempt = 1; attempt <= 10; attempt += 1) {
      const failed = await request(app)
        .post('/api/auth/login')
        .send({ username: credentials.username, password: 'wrong-password' });
      assert.equal(failed.status, 401, `fresh failure ${attempt} should be 401`);
    }

    const blocked = await request(app).post('/api/auth/login').send(credentials);
    assert.equal(blocked.status, 429);
    assert.equal(blocked.body.error.code, 'TOO_MANY_ATTEMPTS');
  });
});

describe('Session lifecycle', () => {
  test('me returns the owner for a valid session and 401 without one', async () => {
    const anonymous = await request(app).get('/api/auth/me');
    assert.equal(anonymous.status, 401);
    assert.equal(anonymous.body.error.code, 'UNAUTHORIZED');

    const agent = request.agent(app);
    await agent.post('/api/auth/login').send(credentials).expect(200);

    const response = await agent.get('/api/auth/me');
    assert.equal(response.status, 200);
    assert.equal(response.body.data.owner.username, 'owner');
    assert.equal(response.body.data.owner.id, ownerId);
  });

  test('logout clears the session', async () => {
    const agent = request.agent(app);
    await agent.post('/api/auth/login').send(credentials).expect(200);

    const logout = await agent.post('/api/auth/logout');
    assert.equal(logout.status, 204);

    const me = await agent.get('/api/auth/me');
    assert.equal(me.status, 401);
  });

  test('an expired token is rejected with SESSION_EXPIRED and clears the cookie', async () => {
    const expired = jwt.sign(
      { sub: ownerId, username: credentials.username },
      process.env.JWT_SECRET,
      { algorithm: 'HS256', expiresIn: '-1s', issuer: 'learn-with-suman' },
    );

    const response = await request(app)
      .get('/api/auth/me')
      .set('Cookie', `lms_session=${expired}`);

    assert.equal(response.status, 401);
    assert.equal(response.body.error.code, 'SESSION_EXPIRED');
    // A clearing Set-Cookie header is sent back.
    assert.match(String(response.headers['set-cookie']), /lms_session=;/);
  });

  test('a token signed with the wrong secret is rejected', async () => {
    const forged = jwt.sign({ sub: ownerId, username: credentials.username }, 'x'.repeat(48), {
      algorithm: 'HS256',
      expiresIn: '1h',
      issuer: 'learn-with-suman',
    });

    const response = await request(app)
      .get('/api/auth/me')
      .set('Cookie', `lms_session=${forged}`);

    assert.equal(response.status, 401);
    assert.equal(response.body.error.code, 'UNAUTHORIZED');
  });
});

describe('Owner-only admin routes', () => {
  test('stats require a session', async () => {
    const response = await request(app).get('/api/admin/stats');

    assert.equal(response.status, 401);
    assert.equal(response.body.error.code, 'UNAUTHORIZED');
  });

  test('stats return real counts from MongoDB for the owner', async () => {
    const skill = await Skill.create({ name: 'Java', order: 1 });
    const module = await Module.create({ skillId: skill._id, title: 'Java Fundamentals', order: 1 });
    await Question.create({ moduleId: module._id, title: 'What is Java?', answer: '<p>Java</p>', order: 1 });

    const agent = request.agent(app);
    await agent.post('/api/auth/login').send(credentials).expect(200);

    const response = await agent.get('/api/admin/stats');

    assert.equal(response.status, 200);
    assert.deepEqual(response.body.data.counts, {
      skills: 1,
      modules: 1,
      questions: 1,
      done: 0,
      favorites: 0,
      notes: 0,
    });
    assert.equal(response.body.data.recentQuestions.length, 1);
    assert.equal(response.body.data.recentQuestions[0].moduleTitle, 'Java Fundamentals');
    assert.equal(response.body.data.recentQuestions[0].skillName, 'Java');
    assert.ok(response.body.data.generatedAt);
  });

  test('a session cannot be reused after the owner record is deleted', async () => {
    const agent = request.agent(app);
    await agent.post('/api/auth/login').send(credentials).expect(200);

    await Owner.deleteMany({});

    const response = await agent.get('/api/admin/stats');
    assert.equal(response.status, 401);
  });
});
