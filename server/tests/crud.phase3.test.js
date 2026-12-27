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
import { GuestStudyState } from '../src/models/GuestStudyState.js';
import { NoteBoard } from '../src/models/NoteBoard.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const credentials = { username: 'owner', password: 'correct-horse-battery-9' };

let agent;
let ownerId;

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
  ownerId = owner._id;
  agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
});

// Existing CRUD tests work on learner-visible content, so helpers publish by
// default. Pass { published: false } explicitly when a draft is needed.
const createSkill = async (name = 'Java', extra = {}) => {
  const response = await agent
    .post('/api/skills')
    .send({ name, published: true, ...extra })
    .expect(201);
  return response.body.data.skill;
};

const createModule = async (skillId, title = 'Java Fundamentals', extra = {}) => {
  const response = await agent
    .post('/api/modules')
    .send({ skillId, title, published: true, ...extra })
    .expect(201);
  return response.body.data.module;
};

const createQuestion = async (moduleId, body = {}) => {
  const response = await agent
    .post('/api/questions')
    .send({
      moduleId,
      title: 'What is Java?',
      answer: '<p>Java is a language.</p>',
      published: true,
      ...body,
    })
    .expect(201);
  return response.body.data.question;
};

describe('Write surface is owner-only', () => {
  test('every write method returns 401 without a session and changes nothing', async () => {
    const id = '000000000000000000000000';
    const attempts = [
      ['post', '/api/skills', { name: 'Sneaky' }],
      ['patch', `/api/skills/${id}`, { name: 'Sneaky' }],
      ['delete', `/api/skills/${id}`, null],
      ['patch', '/api/skills/reorder', { orderedIds: [id] }],
      ['post', '/api/modules', { skillId: id, title: 'Sneaky' }],
      ['patch', `/api/modules/${id}`, { title: 'Sneaky' }],
      ['delete', `/api/modules/${id}`, null],
      ['patch', '/api/modules/reorder', { skillId: id, orderedIds: [id] }],
      ['post', '/api/questions', { moduleId: id, title: 'Sneaky', answer: '<p>x</p>' }],
      ['patch', `/api/questions/${id}`, { title: 'Sneaky' }],
      ['delete', `/api/questions/${id}`, null],
      ['patch', '/api/questions/reorder', { moduleId: id, orderedIds: [id] }],
    ];

    for (const [method, path, body] of attempts) {
      const promise = request(app)[method](path);
      const response = await (body === null ? promise : promise.send(body));
      assert.equal(response.status, 401, `${method.toUpperCase()} ${path} must be 401`);
      assert.equal(response.body.error.code, 'UNAUTHORIZED');
    }

    assert.equal(await Skill.countDocuments(), 0);
    assert.equal(await Module.countDocuments(), 0);
    assert.equal(await Question.countDocuments(), 0);
  });

  test('owner cannot update or delete file-backed course ids through database routes', async () => {
    const ids = [
      ['skills', 'file%3Ajava'],
      ['modules', 'file%3Ajava-core-java-java-fundamentals'],
      ['questions', 'file%3Ajava-core-java-java-fundamentals-introduction-to-java'],
    ];
    const bodies = {
      skills: { name: 'Changed from admin' },
      modules: { title: 'Changed from admin' },
      questions: { title: 'Changed from admin' },
    };

    for (const [resource, id] of ids) {
      const patched = await agent.patch(`/api/${resource}/${id}`).send(bodies[resource]);
      assert.equal(patched.status, 400, `PATCH /api/${resource}/${id} must reject file ids`);
      assert.equal(patched.body.error.code, 'INVALID_ID');

      const deleted = await agent.delete(`/api/${resource}/${id}`);
      assert.equal(deleted.status, 400, `DELETE /api/${resource}/${id} must reject file ids`);
      assert.equal(deleted.body.error.code, 'INVALID_ID');
    }

    assert.equal(await Skill.countDocuments(), 0);
    assert.equal(await Module.countDocuments(), 0);
    assert.equal(await Question.countDocuments(), 0);
  });
});

describe('Skills CRUD', () => {
  test('creates a skill, trims the name and appends the order', async () => {
    const java = await createSkill('  Java  ');
    const js = await createSkill('JavaScript');

    assert.equal(java.name, 'Java');
    assert.equal(java.order, 0);
    assert.equal(java.moduleCount, 0);
    assert.equal(js.order, 1);
    assert.equal(java.description, '');
  });

  test('accepts an explicit description and order', async () => {
    const response = await agent
      .post('/api/skills')
      .send({ name: 'Databases', description: 'SQL and NoSQL', order: 7 })
      .expect(201);

    assert.equal(response.body.data.skill.description, 'SQL and NoSQL');
    assert.equal(response.body.data.skill.order, 7);
  });

  test('rejects duplicate names regardless of case or spacing', async () => {
    await createSkill('Java');

    for (const name of ['Java', ' java ', 'JAVA']) {
      const response = await agent.post('/api/skills').send({ name });
      assert.equal(response.status, 409);
      assert.equal(response.body.error.code, 'DUPLICATE');
      assert.ok(response.body.error.details.fields.name);
    }

    assert.equal(await Skill.countDocuments(), 1);
  });

  test('rejects empty, non-string and overlong names', async () => {
    const empty = await agent.post('/api/skills').send({ name: '   ' });
    assert.equal(empty.status, 400);
    assert.equal(empty.body.error.details.fields.name, 'Skill name is required.');

    const missing = await agent.post('/api/skills').send({});
    assert.equal(missing.status, 400);

    const numeric = await agent.post('/api/skills').send({ name: 42 });
    assert.equal(numeric.status, 400);

    const tooLong = await agent.post('/api/skills').send({ name: 'x'.repeat(121) });
    assert.equal(tooLong.status, 400);
  });

  test('updates name and description, and blocks renaming onto another skill', async () => {
    const java = await createSkill('Java');
    await createSkill('Python');

    const renamed = await agent
      .patch(`/api/skills/${java.id}`)
      .send({ name: 'Java SE', description: 'Standard edition' })
      .expect(200);

    assert.equal(renamed.body.data.skill.name, 'Java SE');
    assert.equal(renamed.body.data.skill.description, 'Standard edition');

    const conflict = await agent.patch(`/api/skills/${java.id}`).send({ name: 'python' });
    assert.equal(conflict.status, 409);
  });

  test('rejects an empty PATCH, a bad id and an unknown id', async () => {
    const skill = await createSkill('Java');

    const empty = await agent.patch(`/api/skills/${skill.id}`).send({});
    assert.equal(empty.status, 400);
    assert.equal(empty.body.error.code, 'VALIDATION_ERROR');

    const badId = await agent.patch('/api/skills/not-an-id').send({ name: 'X' });
    assert.equal(badId.status, 400);
    assert.equal(badId.body.error.code, 'INVALID_ID');

    const unknown = await agent
      .patch('/api/skills/000000000000000000000000')
      .send({ name: 'X' });
    assert.equal(unknown.status, 404);
  });

  test('reorders skills and rejects an incomplete order list', async () => {
    const java = await createSkill('Java');
    const python = await createSkill('Python');
    const sql = await createSkill('SQL');

    const reordered = await agent
      .patch('/api/skills/reorder')
      .send({ orderedIds: [sql.id, java.id, python.id] })
      .expect(200);

    assert.deepEqual(
      reordered.body.data.map((skill) => skill.name),
      ['SQL', 'Java', 'Python'],
    );
    assert.deepEqual(
      reordered.body.data.map((skill) => skill.order),
      [0, 1, 2],
    );

    const incomplete = await agent
      .patch('/api/skills/reorder')
      .send({ orderedIds: [sql.id, java.id] });
    assert.equal(incomplete.status, 400);
    assert.equal(incomplete.body.error.code, 'INVALID_ORDER');

    const duplicates = await agent
      .patch('/api/skills/reorder')
      .send({ orderedIds: [java.id, java.id, python.id] });
    assert.equal(duplicates.status, 400);

    const badId = await agent
      .patch('/api/skills/reorder')
      .send({ orderedIds: ['nope'] });
    assert.equal(badId.status, 400);
    assert.equal(badId.body.error.code, 'INVALID_ID');

    const list = await request(app).get('/api/skills').expect(200);
    assert.deepEqual(
      list.body.data.map((skill) => skill.name),
      ['SQL', 'Java', 'Python'],
    );
  });

  test('deletes an unpublished project only with typed DELETE confirmation', async () => {
    const java = await createSkill('Java');
    const empty = await createSkill('Empty', { published: false });

    await createModule(java.id, 'Java Fundamentals');

    const noConfirm = await agent.delete(`/api/skills/${java.id}`);
    assert.equal(noConfirm.status, 400);
    assert.equal(noConfirm.body.error.code, 'CONFIRM_REQUIRED');

    const published = await agent.delete(`/api/skills/${java.id}?confirm=DELETE`);
    assert.equal(published.status, 409);
    assert.equal(published.body.error.code, 'UNPUBLISH_FIRST');
    assert.equal(await Skill.countDocuments({ _id: java.id }), 1);

    await agent.delete(`/api/skills/${empty.id}`).send({ confirm: 'DELETE' }).expect(204);
    const gone = await request(app).get(`/api/skills/${empty.id}`);
    assert.equal(gone.status, 404);
  });
});

describe('Modules CRUD', () => {
  test('creates a module under a skill with the default type and appended order', async () => {
    const skill = await createSkill('Java');
    const first = await createModule(skill.id, 'Java Fundamentals');
    const second = await createModule(skill.id, 'Collections', { type: 'notes' });

    assert.equal(first.type, 'qa');
    assert.equal(first.order, 0);
    assert.equal(first.skillName, 'Java');
    assert.equal(second.type, 'notes');
    assert.equal(second.order, 1);

    const skillRead = await request(app).get(`/api/skills/${skill.id}`).expect(200);
    assert.equal(skillRead.body.data.skill.moduleCount, 2);
  });

  test('validates the parent skill, the type and duplicate titles per skill', async () => {
    const java = await createSkill('Java');
    const python = await createSkill('Python');

    const noParent = await agent.post('/api/modules').send({ title: 'Orphan' });
    assert.equal(noParent.status, 400);
    assert.equal(noParent.body.error.code, 'INVALID_ID');

    const missingParent = await agent
      .post('/api/modules')
      .send({ skillId: '000000000000000000000000', title: 'Orphan' });
    assert.equal(missingParent.status, 404);

    const badType = await agent
      .post('/api/modules')
      .send({ skillId: java.id, title: 'Bad type', type: 'video' });
    assert.equal(badType.status, 400);
    assert.equal(badType.body.error.code, 'VALIDATION_ERROR');

    await createModule(java.id, 'Fundamentals');
    const duplicate = await agent
      .post('/api/modules')
      .send({ skillId: java.id, title: ' fundamentals ' });
    assert.equal(duplicate.status, 409);
    assert.equal(duplicate.body.error.code, 'DUPLICATE');

    // The same title is allowed under a different skill.
    const otherSkill = await agent
      .post('/api/modules')
      .send({ skillId: python.id, title: 'Fundamentals' });
    assert.equal(otherSkill.status, 201);
  });

  test('updates title and type, blocks duplicates, and guards deletion', async () => {
    const skill = await createSkill('Java');
    const module = await createModule(skill.id, 'Fundamentals', { published: false });
    const second = await createModule(skill.id, 'Collections', { published: false });

    const updated = await agent
      .patch(`/api/modules/${module.id}`)
      .send({ title: 'Java Basics', type: 'cheatsheet' })
      .expect(200);
    assert.equal(updated.body.data.module.title, 'Java Basics');
    assert.equal(updated.body.data.module.type, 'cheatsheet');

    const duplicate = await agent
      .patch(`/api/modules/${module.id}`)
      .send({ title: second.title });
    assert.equal(duplicate.status, 409);

    await createQuestion(module.id);
    const blocked = await agent.delete(`/api/modules/${module.id}`);
    assert.equal(blocked.status, 409);
    assert.equal(blocked.body.error.code, 'HAS_CHILDREN');

    await agent.delete(`/api/modules/${second.id}`).expect(204);
  });

  test('reorders modules inside one skill', async () => {
    const skill = await createSkill('Java');
    const a = await createModule(skill.id, 'A');
    const b = await createModule(skill.id, 'B');

    const reordered = await agent
      .patch('/api/modules/reorder')
      .send({ skillId: skill.id, orderedIds: [b.id, a.id] })
      .expect(200);

    assert.deepEqual(
      reordered.body.data.map((module) => module.title),
      ['B', 'A'],
    );

    const mismatch = await agent
      .patch('/api/modules/reorder')
      .send({ skillId: skill.id, orderedIds: [b.id] });
    assert.equal(mismatch.status, 400);
    assert.equal(mismatch.body.error.code, 'INVALID_ORDER');
  });
});

describe('Questions CRUD and sanitisation', () => {
  test('sanitises stored HTML and keeps supported formatting', async () => {
    const skill = await createSkill('Java');
    const module = await createModule(skill.id);

    const hostile = [
      '<h2>What is Java?</h2>',
      '<p onclick="alert(1)">Java <script>alert(1)</script>',
      '<a href="javascript:alert(1)">bad link</a>',
      '<a href="https://example.com/docs">good link</a></p>',
      '<iframe src="https://evil.test"></iframe>',
      '<pre><code class="language-java hljs">class A {\n  int x;\n}</code></pre>',
      '<table><thead><tr><th>Term</th></tr></thead><tbody><tr><td>JVM</td></tr></tbody></table>',
      '<img src="x" onerror="alert(1)" alt="diagram">',
      '<blockquote><p>Quote</p></blockquote>',
      '<p><strong>bold</strong> <em>italic</em> <u>under</u> <s>struck</s></p>',
    ].join('');

    const question = await createQuestion(module.id, { answer: hostile });
    const stored = question.answer;

    assert.ok(stored.includes('<h2>What is Java?</h2>'));
    assert.ok(stored.includes('<table>'));
    assert.ok(stored.includes('<th>Term</th>'));
    assert.ok(stored.includes('<blockquote>'));
    assert.ok(stored.includes('<strong>bold</strong>'));
    assert.ok(stored.includes('<u>under</u>'));
    assert.ok(stored.includes('<s>struck</s>'));

    // Code whitespace is preserved verbatim, the extra class is dropped.
    assert.ok(stored.includes('class A {\n  int x;\n}'));
    assert.match(stored, /<code class="language-java">/);

    // External links get safe attributes; relative links do not open a tab.
    assert.match(stored, /target="_blank"/);
    assert.match(stored, /rel="noopener noreferrer nofollow"/);

    // Hostile input is gone.
    for (const fragment of ['<script', 'onclick', 'javascript:', '<iframe', 'onerror', 'hljs']) {
      assert.equal(stored.includes(fragment), false, `"${fragment}" must be stripped`);
    }
  });

  test('rejects a blank, missing or script-only answer, and overlong input', async () => {
    const skill = await createSkill('Java');
    const module = await createModule(skill.id);

    const blank = await agent
      .post('/api/questions')
      .send({ moduleId: module.id, title: 'Blank', answer: '   ' });
    assert.equal(blank.status, 400);
    assert.equal(blank.body.error.details.fields.answer, 'The answer is required.');

    const missing = await agent
      .post('/api/questions')
      .send({ moduleId: module.id, title: 'Missing' });
    assert.equal(missing.status, 400);

    const scriptOnly = await agent
      .post('/api/questions')
      .send({ moduleId: module.id, title: 'Script only', answer: '<script>alert(1)</script>' });
    assert.equal(scriptOnly.status, 400);
    assert.equal(
      scriptOnly.body.error.details.fields.answer,
      'The answer is empty after removing unsupported HTML.',
    );

    const tooLong = await agent
      .post('/api/questions')
      .send({ moduleId: module.id, title: 'Long', answer: `<p>${'x'.repeat(300001)}</p>` });
    assert.equal(tooLong.status, 400);

    assert.equal(await Question.countDocuments(), 0);
  });

  test('validates the parent module and the title', async () => {
    const skill = await createSkill('Java');
    const module = await createModule(skill.id);

    const missingParent = await agent
      .post('/api/questions')
      .send({ moduleId: '000000000000000000000000', title: 'X', answer: '<p>x</p>' });
    assert.equal(missingParent.status, 404);

    const noParent = await agent
      .post('/api/questions')
      .send({ title: 'X', answer: '<p>x</p>' });
    assert.equal(noParent.status, 400);
    assert.equal(noParent.body.error.code, 'INVALID_ID');

    const noTitle = await agent
      .post('/api/questions')
      .send({ moduleId: module.id, answer: '<p>x</p>' });
    assert.equal(noTitle.status, 400);
    assert.equal(noTitle.body.error.details.fields.title, 'Question title is required.');
  });

  test('normalises tags and caps them at 20', async () => {
    const skill = await createSkill('Java');
    const module = await createModule(skill.id);

    const question = await createQuestion(module.id, {
      tags: [' Java ', 'java', 'OOP', 'Collections'],
    });
    assert.deepEqual(question.tags, ['java', 'oop', 'collections']);

    const tooMany = await agent.post('/api/questions').send({
      moduleId: module.id,
      title: 'Many tags',
      answer: '<p>x</p>',
      tags: Array.from({ length: 21 }, (_, index) => `tag-${index}`),
    });
    assert.equal(tooMany.status, 400);

    const notStrings = await agent.post('/api/questions').send({
      moduleId: module.id,
      title: 'Bad tags',
      answer: '<p>x</p>',
      tags: [1, 2],
    });
    assert.equal(notStrings.status, 400);
  });

  test('updates a title without touching the answer, and re-sanitises a new answer', async () => {
    const skill = await createSkill('Java');
    const module = await createModule(skill.id);
    const question = await createQuestion(module.id, {
      answer: '<p>Original <strong>answer</strong>.</p>',
    });

    const renamed = await agent
      .patch(`/api/questions/${question.id}`)
      .send({ title: 'Renamed question' })
      .expect(200);
    assert.equal(renamed.body.data.question.title, 'Renamed question');
    assert.equal(renamed.body.data.question.answer, question.answer);

    const updated = await agent
      .patch(`/api/questions/${question.id}`)
      .send({ answer: '<p>New answer</p><script>alert(1)</script>' })
      .expect(200);
    assert.equal(updated.body.data.question.answer, '<p>New answer</p>');

    const blank = await agent
      .patch(`/api/questions/${question.id}`)
      .send({ answer: '<script>alert(1)</script>' });
    assert.equal(blank.status, 400);
  });

  test('deleting an unpublished question purges the owner’s private state', async () => {
    const skill = await createSkill('Java');
    const module = await createModule(skill.id);
    const question = await createQuestion(module.id, { published: false });

    await StudyState.create({
      ownerId,
      questionId: question.id,
      done: true,
      favorite: true,
      note: 'private note',
    });
    await NoteBoard.create([
      {
        ownerId,
        kind: 'sticky',
        topicId: question.id,
        notes: [{ id: 'sticky-1', title: 'Sticky', text: 'Private sticky note' }],
      },
      {
        ownerId,
        kind: 'side',
        topicId: question.id,
        notes: [{ id: 'side-1', text: 'Private side note', createdAt: 1 }],
      },
      {
        ownerId,
        kind: 'sticky',
        topicId: `module:${module.id}`,
        notes: [{ id: 'module-note', title: 'Module', text: 'Keep this note' }],
      },
    ]);
    assert.equal(await StudyState.countDocuments(), 1);
    assert.equal(await NoteBoard.countDocuments(), 3);

    await agent.delete(`/api/questions/${question.id}`).expect(204);

    assert.equal(await Question.countDocuments(), 0);
    assert.equal(await StudyState.countDocuments(), 0);
    assert.equal(await NoteBoard.countDocuments({ topicId: question.id }), 0);
    assert.equal(await NoteBoard.countDocuments({ topicId: `module:${module.id}` }), 1);
  });

  test('published questions and questions with learner marks cannot be deleted', async () => {
    const skill = await createSkill('Java');
    const module = await createModule(skill.id);
    const published = await createQuestion(module.id);
    const marked = await createQuestion(module.id, { title: 'Marked', published: false });

    const publishedDelete = await agent.delete(`/api/questions/${published.id}`);
    assert.equal(publishedDelete.status, 409);
    assert.equal(publishedDelete.body.error.code, 'UNPUBLISH_FIRST');

    await GuestStudyState.create({ guestId: 'guest-1', questionId: marked.id, done: true });
    const blocked = await agent.delete(`/api/questions/${marked.id}`);
    assert.equal(blocked.status, 409);
    assert.equal(blocked.body.error.code, 'HAS_USER_ACTIVITY');
    assert.equal(await Question.countDocuments({ _id: marked.id }), 1);
    assert.equal(await GuestStudyState.countDocuments(), 1);
  });

  test('reorders questions inside one module', async () => {
    const skill = await createSkill('Java');
    const module = await createModule(skill.id);
    const first = await createQuestion(module.id, { title: 'First' });
    const second = await createQuestion(module.id, { title: 'Second' });

    const reordered = await agent
      .patch('/api/questions/reorder')
      .send({ moduleId: module.id, orderedIds: [second.id, first.id] })
      .expect(200);

    assert.deepEqual(
      reordered.body.data.questions.map((question) => question.title),
      ['Second', 'First'],
    );

    const list = await request(app)
      .get(`/api/questions?moduleId=${module.id}`)
      .expect(200);
    assert.deepEqual(
      list.body.data.map((question) => question.title),
      ['Second', 'First'],
    );
    // The list still never carries answers.
    assert.equal(list.body.data[0].answer, undefined);
  });
});

describe('Public reads after writes', () => {
  test('anonymous reads see saved content without a session', async () => {
    const skill = await createSkill('Java');
    const module = await createModule(skill.id);
    const question = await createQuestion(module.id, {
      title: 'What is Java?',
      answer: '<p>Java is a language.</p>',
      tags: ['java'],
    });

    const skills = await request(app).get('/api/skills').expect(200);
    assert.equal(skills.body.data[0].moduleCount, 1);
    assert.equal(skills.body.data[0].questionCount, 1);

    const moduleRead = await request(app).get(`/api/modules/${module.id}`).expect(200);
    assert.equal(moduleRead.body.data.questions[0].id, question.id);

    const questionRead = await request(app).get(`/api/questions/${question.id}`).expect(200);
    assert.equal(questionRead.body.data.question.answer, '<p>Java is a language.</p>');
    assert.deepEqual(questionRead.body.data.question.tags, ['java']);

    const stats = await agent.get('/api/admin/stats').expect(200);
    assert.equal(stats.body.data.counts.skills, 1);
    assert.equal(stats.body.data.counts.questions, 1);
  });
});
