import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';

const app = createApp();

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();
});

describe('GET /api/health', () => {
  test('reports the API and MongoDB as healthy', async () => {
    const response = await request(app).get('/api/health');

    assert.equal(response.status, 200);
    assert.equal(response.body.data.status, 'ok');
    assert.equal(response.body.data.db.state, 'connected');
    assert.match(response.body.data.db.name, /_test$/);
    assert.ok(response.headers['x-request-id']);
  });
});

describe('GET /api/skills', () => {
  test('returns an empty list instead of an error when nothing exists', async () => {
    const response = await request(app).get('/api/skills');

    assert.equal(response.status, 200);
    assert.deepEqual(response.body.data, []);
  });

  test('orders by order then id and includes real counts', async () => {
    const second = await Skill.create({ name: 'JavaScript', order: 2, published: true });
    const first = await Skill.create({
      name: 'Java',
      order: 1,
      description: 'Core Java',
      published: true,
    });

    const javaModule = await Module.create({ skillId: first._id, title: 'Java Fundamentals', order: 1, published: true });
    const javaModule2 = await Module.create({ skillId: first._id, title: 'Collections', order: 2, published: true });
    await Module.create({ skillId: second._id, title: 'Async JS', order: 1, published: true });

    await Question.create({ moduleId: javaModule._id, title: 'What is Java?', answer: '<p>Java</p>', order: 1, published: true });
    await Question.create({ moduleId: javaModule._id, title: 'What is a JVM?', answer: '<p>JVM</p>', order: 2, published: true });
    await Question.create({ moduleId: javaModule2._id, title: 'ArrayList vs LinkedList', answer: '<p>...</p>', order: 1, published: true });

    const response = await request(app).get('/api/skills');

    assert.equal(response.status, 200);
    assert.deepEqual(
      response.body.data.map((skill) => skill.name),
      ['Java', 'JavaScript'],
    );

    const [java, javascript] = response.body.data;
    assert.equal(java.moduleCount, 2);
    assert.equal(java.questionCount, 3);
    assert.equal(javascript.moduleCount, 1);
    assert.equal(javascript.questionCount, 0);
    assert.equal(java.description, 'Core Java');
    assert.ok(java.id);
    assert.ok(java.createdAt);
  });
});

describe('GET /api/skills/:id', () => {
  test('returns the skill with its ordered modules', async () => {
    const skill = await Skill.create({ name: 'Java', order: 1, published: true });
    const moduleB = await Module.create({ skillId: skill._id, title: 'Collections', order: 2, published: true });
    const moduleA = await Module.create({ skillId: skill._id, title: 'Java Fundamentals', order: 1, published: true });
    await Question.create({ moduleId: moduleA._id, title: 'What is Java?', answer: '<p>x</p>', order: 1, published: true });

    const response = await request(app).get(`/api/skills/${skill._id}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.data.skill.name, 'Java');
    assert.equal(response.body.data.skill.moduleCount, 2);
    assert.equal(response.body.data.skill.questionCount, 1);
    assert.deepEqual(
      response.body.data.modules.map((module) => module.title),
      ['Java Fundamentals', 'Collections'],
    );
    assert.equal(response.body.data.modules[0].questionCount, 1);
    assert.equal(response.body.data.modules[1].id, String(moduleB._id));
  });

  test('returns 404 for an unknown but valid id', async () => {
    const response = await request(app).get('/api/skills/000000000000000000000000');

    assert.equal(response.status, 404);
    assert.equal(response.body.error.code, 'NOT_FOUND');
  });

  test('returns 400 for a malformed id', async () => {
    const response = await request(app).get('/api/skills/not-an-id');

    assert.equal(response.status, 400);
    assert.equal(response.body.error.code, 'INVALID_ID');
  });
});

describe('GET /api/modules', () => {
  test('filters by skillId and includes the skill name', async () => {
    const java = await Skill.create({ name: 'Java', order: 1, published: true });
    const js = await Skill.create({ name: 'JavaScript', order: 2, published: true });
    await Module.create({ skillId: java._id, title: 'Java Fundamentals', order: 1, published: true });
    await Module.create({ skillId: js._id, title: 'Async JS', order: 1, published: true });

    const response = await request(app).get(`/api/modules?skillId=${java._id}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.data.length, 1);
    assert.equal(response.body.data[0].title, 'Java Fundamentals');
    assert.equal(response.body.data[0].skillName, 'Java');
    assert.equal(response.body.data[0].type, 'qa');
  });

  test('returns all modules when no filter is given', async () => {
    const java = await Skill.create({ name: 'Java', published: true });
    const js = await Skill.create({ name: 'JavaScript', published: true });
    await Module.create({ skillId: java._id, title: 'Java Fundamentals', published: true });
    await Module.create({ skillId: js._id, title: 'Async JS', published: true });

    const response = await request(app).get('/api/modules');

    assert.equal(response.status, 200);
    assert.equal(response.body.data.length, 2);
  });

  test('rejects a malformed skillId', async () => {
    const response = await request(app).get('/api/modules?skillId=abc');

    assert.equal(response.status, 400);
    assert.equal(response.body.error.code, 'INVALID_ID');
  });

  test('detail read includes the question list without answers', async () => {
    const skill = await Skill.create({ name: 'Java', published: true });
    const module = await Module.create({ skillId: skill._id, title: 'Java Fundamentals', published: true });
    await Question.create({ moduleId: module._id, title: 'What is Java?', answer: '<p>answer</p>', order: 1, published: true });

    const response = await request(app).get(`/api/modules/${module._id}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.data.module.title, 'Java Fundamentals');
    assert.equal(response.body.data.skill.name, 'Java');
    assert.equal(response.body.data.questions.length, 1);
    assert.equal(response.body.data.questions[0].answer, undefined);
  });
});

describe('GET /api/questions', () => {
  test('filters by moduleId and omits answers from the list', async () => {
    const skill = await Skill.create({ name: 'Java', published: true });
    const module = await Module.create({ skillId: skill._id, title: 'Java Fundamentals', published: true });
    const other = await Module.create({ skillId: skill._id, title: 'Collections', published: true });
    await Question.create({ moduleId: module._id, title: 'What is Java?', answer: '<p>a</p>', order: 1, tags: ['java'], published: true });
    await Question.create({ moduleId: other._id, title: 'ArrayList', answer: '<p>b</p>', order: 1, published: true });

    const response = await request(app).get(`/api/questions?moduleId=${module._id}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.data.length, 1);
    assert.equal(response.body.data[0].title, 'What is Java?');
    assert.equal(response.body.data[0].answer, undefined);
    assert.equal(response.body.data[0].moduleTitle, 'Java Fundamentals');
    assert.equal(response.body.data[0].skillName, 'Java');
    assert.deepEqual(response.body.data[0].tags, ['java']);
  });

  test('detail read includes the answer, context and prev/next navigation', async () => {
    const skill = await Skill.create({ name: 'Java', published: true });
    const module = await Module.create({ skillId: skill._id, title: 'Java Fundamentals', published: true });
    const first = await Question.create({ moduleId: module._id, title: 'First', answer: '<p>1</p>', order: 1, published: true });
    const second = await Question.create({ moduleId: module._id, title: 'Second', answer: '<p>2</p>', order: 2, published: true });
    const third = await Question.create({ moduleId: module._id, title: 'Third', answer: '<p>3</p>', order: 3, published: true });

    const middle = await request(app).get(`/api/questions/${second._id}`);
    assert.equal(middle.status, 200);
    assert.equal(middle.body.data.question.answer, '<p>2</p>');
    assert.equal(middle.body.data.module.title, 'Java Fundamentals');
    assert.equal(middle.body.data.skill.name, 'Java');
    assert.equal(middle.body.data.navigation.previousId, String(first._id));
    assert.equal(middle.body.data.navigation.nextId, String(third._id));

    const last = await request(app).get(`/api/questions/${third._id}`);
    assert.equal(last.body.data.navigation.nextId, null);
    assert.equal(last.body.data.navigation.previousId, String(second._id));
  });

  test('returns 400 for a malformed question id', async () => {
    const response = await request(app).get('/api/questions/xyz');
    assert.equal(response.status, 400);
    assert.equal(response.body.error.code, 'INVALID_ID');
  });

  test('returns 404 for an unknown question', async () => {
    const response = await request(app).get('/api/questions/000000000000000000000000');
    assert.equal(response.status, 404);
    assert.equal(response.body.error.code, 'NOT_FOUND');
  });
});

describe('Write surface', () => {
  test('no unauthenticated write is possible', async () => {
    const response = await request(app).post('/api/skills').send({ name: 'Injected' });

    assert.equal(response.status, 401);
    assert.equal(response.body.error.code, 'UNAUTHORIZED');
    assert.equal(await Skill.countDocuments(), 0);
  });

  test('unknown routes return a stable error shape', async () => {
    const response = await request(app).get('/api/nope');

    assert.equal(response.status, 404);
    assert.equal(response.body.error.code, 'ROUTE_NOT_FOUND');
    assert.ok(response.body.error.requestId);
  });

  test('rejects a non allow-listed origin without echoing CORS headers', async () => {
    const response = await request(app).get('/api/health').set('Origin', 'http://evil.test');

    assert.equal(response.status, 403);
    assert.equal(response.body.error.code, 'FORBIDDEN_ORIGIN');
    assert.equal(response.headers['access-control-allow-origin'], undefined);
  });

  test('allows a configured origin', async () => {
    const response = await request(app)
      .get('/api/health')
      .set('Origin', 'http://127.0.0.1:5173');

    assert.equal(response.status, 200);
    assert.equal(response.headers['access-control-allow-origin'], 'http://127.0.0.1:5173');
    assert.equal(response.headers['access-control-allow-credentials'], 'true');
  });
});
