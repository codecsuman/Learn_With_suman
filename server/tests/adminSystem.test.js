import './helpers/testEnv.js';
import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Owner } from '../src/models/Owner.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const credentials = { username: 'owner', password: 'correct-horse-battery-9' };
let agent;

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();
  resetLoginAttempts();
  await Owner.create({
    username: credentials.username,
    passwordHash: await hashPassword(credentials.password),
    displayName: 'Suman',
  });
  agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
});

test('system status requires the owner session', async () => {
  await request(app).get('/api/admin/system').expect(401);
});

test('system status returns real read-only values without secrets', async () => {
  const response = await agent.get('/api/admin/system').expect(200);
  const data = response.body.data;
  assert.equal(data.api.status, 'ok');
  assert.match(data.api.version, /^\d+\.\d+\.\d+$/);
  assert.ok(Number.isInteger(data.api.uptimeSeconds) && data.api.uptimeSeconds >= 0);
  assert.equal(data.database.state, 'connected');
  assert.match(String(data.database.name), /_test$/);
  assert.equal(typeof data.content.entities, 'number');
  assert.equal(data.content.errors, 0);
  assert.equal(typeof data.content.publishedTopics, 'number');
  assert.equal(data.auth.ownerSession, true);
  assert.ok(!Number.isNaN(Date.parse(data.generatedAt)));
  const body = JSON.stringify(response.body);
  for (const secret of ['passwordHash', 'JWT_SECRET', credentials.password]) {
    assert.ok(!body.includes(secret), `response leaked ${secret}`);
  }
});
