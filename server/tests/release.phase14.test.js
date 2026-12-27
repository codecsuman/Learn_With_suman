import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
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
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts } from '../src/middleware/loginRateLimit.js';

/**
 * Phase 14 release checks: the J1 acceptance journey and the main learner /
 * owner workflows, driven end-to-end through the HTTP API on a clean lms_test
 * database (no direct content seeding).
 */

const app = createApp();
const credentials = { username: 'owner', password: 'correct-horse-battery-9' };
const PRIVATE_NOTE = 'PRIVATE-NOTE-TOKEN revisar buckets';

let agent;
let backupDir;

const binaryParser = (res, callback) => {
  const chunks = [];
  res.on('data', (chunk) => chunks.push(chunk));
  res.on('end', () => callback(null, Buffer.concat(chunks)));
};

const getFile = (url) => request(app).get(url).buffer(true).parse(binaryParser);

const PROMPT_HTML =
  '<h2>Explain {{topic}}</h2><p>Explain {{topic}} for a {{level}} learner.</p>' +
  '<pre><code class="language-js">const topic = "{{topic}}";\n  console.log(topic);</code></pre>' +
  '<p>Keep the code fence and placeholders intact.</p>';

const PROMPT_COPY_TEXT =
  'Explain {{topic}}\n\n' +
  'Explain {{topic}} for a {{level}} learner.\n\n' +
  'const topic = "{{topic}}";\n  console.log(topic);\n\n' +
  'Keep the code fence and placeholders intact.';

before(async () => {
  backupDir = await fs.mkdtemp(path.join(os.tmpdir(), 'lms-release-tests-'));
  process.env.BACKUP_DIR = backupDir;
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
  await fs.rm(backupDir, { recursive: true, force: true });
  delete process.env.BACKUP_DIR;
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

// Release flows exercise learner-visible content, so these helpers publish new
// items. Publishing/draft rules themselves are covered by contentPublishing tests.
async function createSkill(name = 'Java', extra = {}) {
  const response = await agent
    .post('/api/skills')
    .send({ name, published: true, ...extra })
    .expect(201);
  return response.body.data.skill;
}

async function createModule(skillId, title, type = 'qa') {
  const response = await agent
    .post('/api/modules')
    .send({ skillId, title, type, published: true })
    .expect(201);
  return response.body.data.module;
}

async function createQuestion(moduleId, body) {
  const response = await agent
    .post('/api/questions')
    .send({ moduleId, published: true, ...body })
    .expect(201);
  return response.body.data.question;
}

async function seedLibrary() {
  const skill = await createSkill('Java', { description: 'Core Java' });
  const qaModule = await createModule(skill.id, 'Java Fundamentals', 'qa');
  const promptModule = await createModule(skill.id, 'AI Writing Prompts', 'prompt');
  const q1 = await createQuestion(qaModule.id, {
    title: 'What is Java?',
    answer: '<h2>What is Java?</h2><p>Java is a <strong>compiled</strong> language.</p>',
    tags: ['basics', 'java'],
  });
  const q2 = await createQuestion(qaModule.id, {
    title: 'What is the JVM?',
    answer: '<p>The JVM runs bytecode.</p>',
    tags: ['jvm'],
  });
  const prompt = await createQuestion(promptModule.id, {
    title: 'Explain {{topic}} simply',
    answer: PROMPT_HTML,
    tags: ['writing', 'explain'],
  });
  return { skill, qaModule, promptModule, q1, q2, prompt };
}

describe('Release workflow — J1 acceptance journey', () => {
  test('clean DB → owner creates content → learner reads, searches and filters prompts', async () => {
    const health = await request(app).get('/api/health').expect(200);
    assert.equal(health.body.data.status, 'ok');
    assert.equal(health.body.data.db.state, 'connected');
    assert.match(health.body.data.db.name, /_test$/);
    assert.ok(health.headers['x-request-id']);

    const unauthorised = await request(app).post('/api/skills').send({ name: 'Sneaky' }).expect(401);
    assert.equal(unauthorised.body.error.code, 'UNAUTHORIZED');

    const emptyStats = await agent.get('/api/admin/stats').expect(200);
    assert.deepEqual(emptyStats.body.data.counts, {
      skills: 0,
      modules: 0,
      questions: 0,
      done: 0,
      favorites: 0,
      notes: 0,
    });

    const skill = await createSkill('Java', { description: 'Core Java' });
    const qaModule = await createModule(skill.id, 'Java Fundamentals', 'qa');
    const promptModule = await createModule(skill.id, 'AI Writing Prompts', 'prompt');

    const created = await createQuestion(qaModule.id, {
      title: 'What is Java?',
      answer:
        '<h2>What is Java?</h2><p>Java is a <strong>compiled</strong> language.</p>' +
        '<script>alert(1)</script><img src="x" onerror="alert(2)">' +
        '<pre><code class="language-java">System.out.println("Hi");</code></pre>',
      tags: ['Basics', 'Java'],
    });
    assert.ok(!created.answer.includes('<script'));
    assert.ok(!created.answer.includes('onerror'));
    assert.match(created.answer, /<h2>What is Java\?<\/h2>/);
    assert.deepEqual(created.tags, ['basics', 'java']);

    const second = await createQuestion(qaModule.id, {
      title: 'What is the JVM?',
      answer: '<p>The JVM runs bytecode.</p>',
      tags: ['jvm'],
    });
    const prompt = await createQuestion(promptModule.id, {
      title: 'Explain {{topic}} simply',
      answer: PROMPT_HTML,
      tags: ['Writing', 'explain'],
    });

    // Public learner reads.
    const skills = await request(app).get('/api/skills').expect(200);
    assert.equal(skills.body.data.length, 1);
    assert.equal(skills.body.data[0].moduleCount, 2);
    assert.equal(skills.body.data[0].questionCount, 3);

    const skillRead = await request(app).get(`/api/skills/${skill.id}`).expect(200);
    assert.deepEqual(
      skillRead.body.data.modules.map((module) => module.title),
      ['Java Fundamentals', 'AI Writing Prompts'],
    );

    const moduleSummary = await request(app).get(`/api/modules/${qaModule.id}`).expect(200);
    assert.deepEqual(
      moduleSummary.body.data.questions.map((question) => question.title),
      ['What is Java?', 'What is the JVM?'],
    );
    assert.ok(moduleSummary.body.data.questions.every((question) => question.answer === undefined));

    const qaContent = await request(app).get(`/api/modules/${qaModule.id}/content`).expect(200);
    assert.equal(qaContent.body.data.questions.length, 2);
    assert.match(qaContent.body.data.questions[0].answer, /compiled/);

    const promptContent = await request(app)
      .get(`/api/modules/${promptModule.id}/content`)
      .expect(200);
    assert.equal(promptContent.body.data.module.type, 'prompt');
    assert.equal(promptContent.body.data.questions[0].plainText, PROMPT_COPY_TEXT);

    const questionRead = await request(app).get(`/api/questions/${created.id}`).expect(200);
    assert.equal(questionRead.body.data.question.title, 'What is Java?');
    assert.equal(questionRead.body.data.module.id, qaModule.id);
    assert.equal(questionRead.body.data.skill.id, skill.id);
    assert.deepEqual(questionRead.body.data.navigation, { previousId: null, nextId: second.id });

    // Search by answer text and by title.
    const answerSearch = await request(app).get('/api/search?q=compiled').expect(200);
    assert.equal(answerSearch.body.data.total, 1);
    assert.equal(answerSearch.body.data.results[0].id, created.id);

    const titleSearch = await request(app).get('/api/search?q=What%20is%20Java').expect(200);
    assert.equal(titleSearch.body.data.total, 1);

    // Prompt library across prompt modules only.
    const prompts = await request(app).get('/api/prompts').expect(200);
    assert.equal(prompts.body.data.total, 1);
    assert.deepEqual(prompts.body.data.results.map((entry) => entry.id), [prompt.id]);
    assert.equal(prompts.body.data.results[0].plainText, PROMPT_COPY_TEXT);
    assert.equal(prompts.body.data.results[0].module.title, 'AI Writing Prompts');
    assert.equal(prompts.body.data.results[0].skill.name, 'Java');
    assert.deepEqual(prompts.body.data.tags, [
      { tag: 'explain', count: 1 },
      { tag: 'writing', count: 1 },
    ]);

    const filtered = await request(app).get('/api/prompts?q=explain&tag=writing').expect(200);
    assert.equal(filtered.body.data.total, 1);
    const noMatch = await request(app).get('/api/prompts?q=advanced').expect(200);
    assert.equal(noMatch.body.data.total, 0);
    const cleared = await request(app).get('/api/prompts?q=&tag=').expect(200);
    assert.equal(cleared.body.data.total, 1);

    const stats = await agent.get('/api/admin/stats').expect(200);
    assert.deepEqual(stats.body.data.counts, {
      skills: 1,
      modules: 2,
      questions: 3,
      done: 0,
      favorites: 0,
      notes: 0,
    });
  });
});

describe('Release workflow — study, privacy and exports', () => {
  test('done, favorite, note and revision stay independent; notes never leak; all exports work', async () => {
    const { skill, qaModule, q1, q2, prompt } = await seedLibrary();

    await agent.put(`/api/study/${q1.id}/progress`).send({ done: true }).expect(200);
    await agent.put(`/api/study/${q1.id}/favorite`).send({ favorite: true }).expect(200);
    await agent
      .put(`/api/study/${q1.id}/note`)
      .send({ note: PRIVATE_NOTE })
      .expect(200);
    const reviewed = await agent
      .put(`/api/study/${q1.id}/revision`)
      .send({ revisionResult: 'got-it' })
      .expect(200);

    assert.equal(reviewed.body.data.study.done, true);
    assert.equal(reviewed.body.data.study.favorite, true);
    assert.equal(reviewed.body.data.study.note, PRIVATE_NOTE);
    assert.equal(reviewed.body.data.study.revisionResult, 'got-it');
    assert.ok(reviewed.body.data.study.lastReviewedAt);

    await agent.put(`/api/study/${q2.id}/revision`).send({ revisionResult: 'review' }).expect(200);

    const studyRead = await agent.get(`/api/study/${q1.id}`).expect(200);
    assert.equal(studyRead.body.data.study.done, true);
    assert.equal(studyRead.body.data.study.note, PRIVATE_NOTE);

    const progress = await agent.get('/api/study/progress').expect(200);
    assert.deepEqual(progress.body.data.overall, { done: 1, total: 3, percent: 33 });
    assert.deepEqual(progress.body.data.doneQuestionIds, [q1.id]);
    assert.deepEqual(progress.body.data.favoriteQuestionIds, [q1.id]);
    const moduleProgress = progress.body.data.modules.find((entry) => entry.id === qaModule.id);
    assert.deepEqual(
      { done: moduleProgress.done, total: moduleProgress.total, percent: moduleProgress.percent },
      { done: 1, total: 2, percent: 50 },
    );

    const favorites = await agent.get('/api/study/favorites').expect(200);
    assert.equal(favorites.body.data.total, 1);
    assert.equal(favorites.body.data.results[0].id, q1.id);
    assert.equal(favorites.body.data.results[0].module.id, qaModule.id);
    const privateSearch = await agent
      .get('/api/study/favorites?q=PRIVATE-NOTE-TOKEN')
      .expect(200);
    assert.equal(privateSearch.body.data.total, 0);

    const reviewCards = await agent.get('/api/study/revision').expect(200);
    assert.equal(reviewCards.body.data.total, 1);
    assert.equal(reviewCards.body.data.missedCount, 1);
    assert.equal(reviewCards.body.data.cards[0].id, q2.id);
    const allCards = await agent.get('/api/study/revision?scope=all').expect(200);
    assert.equal(allCards.body.data.total, 3);
    assert.equal(
      allCards.body.data.cards.find((card) => card.id === q1.id).revisionResult,
      'got-it',
    );

    const stats = await agent.get('/api/admin/stats').expect(200);
    assert.deepEqual(stats.body.data.counts, {
      skills: 1,
      modules: 2,
      questions: 3,
      done: 1,
      favorites: 1,
      notes: 1,
    });

    // Private notes never appear in public reads or search.
    const publicQuestion = await request(app).get(`/api/questions/${q1.id}`).expect(200);
    assert.ok(!JSON.stringify(publicQuestion.body).includes(PRIVATE_NOTE));
    const publicContent = await request(app).get(`/api/modules/${qaModule.id}/content`).expect(200);
    assert.ok(!JSON.stringify(publicContent.body).includes(PRIVATE_NOTE));
    const publicSearch = await request(app).get('/api/search?q=PRIVATE-NOTE-TOKEN').expect(200);
    assert.equal(publicSearch.body.data.total, 0);
    const publicPrompts = await request(app).get('/api/prompts').expect(200);
    assert.ok(!JSON.stringify(publicPrompts.body).includes(PRIVATE_NOTE));

    // Exports: all three formats for a question, plus module and skill scopes.
    const formats = {
      pdf: {
        mime: 'application/pdf',
        magic: '%PDF-',
      },
      docx: {
        mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        magic: 'PK',
      },
      pptx: {
        mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        magic: 'PK',
      },
    };

    for (const [format, expected] of Object.entries(formats)) {
      const response = await getFile(`/api/exports/question/${q1.id}?format=${format}`).expect(200);
      assert.equal(response.headers['content-type'], expected.mime);
      assert.match(
        response.headers['content-disposition'],
        new RegExp(`^attachment; filename="learn-with-suman-[a-z0-9-]+\\.${format}"$`),
      );
      assert.ok(Buffer.isBuffer(response.body) && response.body.length > 500);
      assert.equal(response.body.subarray(0, expected.magic.length).toString(), expected.magic);
    }

    const modulePdf = await getFile(`/api/exports/module/${qaModule.id}?format=pdf`).expect(200);
    assert.equal(modulePdf.body.subarray(0, 5).toString(), '%PDF-');
    const skillDocx = await getFile(`/api/exports/skill/${skill.id}?format=docx`).expect(200);
    assert.equal(skillDocx.body.subarray(0, 2).toString(), 'PK');

    // Prompt export still works for prompt modules (public read).
    const promptDocx = await getFile(`/api/exports/question/${prompt.id}?format=docx`).expect(200);
    assert.equal(promptDocx.body.subarray(0, 2).toString(), 'PK');
  });
});

describe('Release workflow — import, backup and restore', () => {
  test('bulk import is previewed then committed idempotently; backup round trip restores content and state', async () => {
    const skill = await createSkill('Java');
    const qaModule = await createModule(skill.id, 'Java Fundamentals', 'qa');
    const promptModule = await createModule(skill.id, 'Prompts', 'prompt');

    const markdown = [
      '## First imported',
      'Intro about {{topic}}.',
      '',
      '```js',
      '// ## not a heading',
      'const value = 1;',
      '```',
      '',
      '## Second imported',
      'Second body.',
    ].join('\n');

    const destination = { skillId: skill.id, moduleId: qaModule.id };
    const preview = await agent
      .post('/api/import/preview')
      .send({ ...destination, format: 'markdown', content: markdown })
      .expect(200);
    assert.deepEqual(preview.body.data.summary, { total: 2, ready: 2, duplicate: 0, error: 0 });
    assert.equal(await Question.countDocuments(), 0);

    const committed = await agent
      .post('/api/import/commit')
      .send({ ...destination, format: 'markdown', content: markdown, confirm: true })
      .expect(200);
    assert.deepEqual(committed.body.data.summary, { total: 2, created: 2, skipped: 0, failed: 0 });

    const imported = await agent.get(`/api/questions?moduleId=${qaModule.id}`).expect(200);
    const importedQuestions = imported.body.data.questions ?? imported.body.data;
    assert.deepEqual(
      importedQuestions.map((question) => question.title),
      ['First imported', 'Second imported'],
    );
    // Imported questions start as drafts; publish them for public reads below.
    for (const entry of importedQuestions) {
      await agent.patch(`/api/questions/${entry.id}`).send({ published: true }).expect(200);
    }
    const firstImported = importedQuestions[0];
    const firstRead = await request(app).get(`/api/questions/${firstImported.id}`).expect(200);
    assert.match(firstRead.body.data.question.answer, /<pre><code/);
    assert.match(firstRead.body.data.question.answer, /## not a heading/);
    assert.ok(!firstRead.body.data.question.answer.includes('Second imported'));
    const secondRead = await request(app)
      .get(`/api/questions/${importedQuestions[1].id}`)
      .expect(200);
    assert.match(secondRead.body.data.question.answer, /Second body\./);
    assert.ok(!secondRead.body.data.question.answer.includes('## not a heading'));

    const retryPreview = await agent
      .post('/api/import/preview')
      .send({ ...destination, format: 'markdown', content: markdown })
      .expect(200);
    assert.deepEqual(retryPreview.body.data.summary, { total: 2, ready: 0, duplicate: 2, error: 0 });
    const retryCommit = await agent
      .post('/api/import/commit')
      .send({ ...destination, format: 'markdown', content: markdown, confirm: true })
      .expect(200);
    assert.deepEqual(retryCommit.body.data.summary, { total: 2, created: 0, skipped: 2, failed: 0 });
    assert.equal(await Question.countDocuments(), 2);

    const prompt = await createQuestion(promptModule.id, {
      title: 'Explain {{topic}} simply',
      answer: PROMPT_HTML,
      tags: ['writing'],
    });

    await agent.put(`/api/study/${firstImported.id}/favorite`).send({ favorite: true }).expect(200);
    await agent
      .put(`/api/study/${firstImported.id}/note`)
      .send({ note: PRIVATE_NOTE })
      .expect(200);

    // Backup snapshot.
    const exported = await agent.get('/api/backup/export').expect(200);
    const backup = exported.body;
    assert.equal(backup.format, 'learn-with-suman-backup');
    assert.equal(backup.schemaVersion, 1);
    assert.match(backup.appVersion, /^\d+\.\d+\.\d+$/);
    assert.deepEqual(backup.counts, { skills: 1, modules: 2, questions: 3, studyStates: 1 });
    const backedUpPrompt = backup.data.questions.find((entry) => entry.id === prompt.id);
    assert.equal(backedUpPrompt.answer, prompt.answer);
    assert.ok(backedUpPrompt.answer.includes('{{topic}}'));
    assert.equal(backup.data.studyStates[0].note, PRIVATE_NOTE);
    assert.equal(backup.owner, undefined);
    assert.equal(backup.passwordHash, undefined);
    assert.ok(!JSON.stringify(backup).includes(credentials.password));

    const validation = await agent.post('/api/backup/validate').send({ backup }).expect(200);
    assert.equal(validation.body.data.valid, true);
    assert.deepEqual(validation.body.data.errors, []);
    assert.deepEqual(validation.body.data.counts, backup.counts);
    assert.equal(validation.body.data.replaceRequired, true);

    // Change the database after the backup: unpublish and delete an imported
    // question (the owner's own study rows do not block), then add a new one.
    await agent.patch(`/api/questions/${firstImported.id}`).send({ published: false }).expect(200);
    await agent.delete(`/api/questions/${firstImported.id}`).expect(204);
    const temporary = await createQuestion(qaModule.id, {
      title: 'Made after backup',
      answer: '<p>Temporary.</p>',
    });

    const refused = await agent
      .post('/api/backup/restore')
      .send({ backup })
      .expect(400);
    assert.equal(refused.body.error.code, 'CONFIRMATION_REQUIRED');
    assert.equal(await Question.countDocuments(), 3);

    const restore = await agent
      .post('/api/backup/restore')
      .send({ backup, confirm: 'REPLACE' })
      .expect(200);
    assert.deepEqual(restore.body.data.restored, {
      skills: 1,
      modules: 2,
      questions: 3,
      studyStates: 1,
    });

    // Safety snapshot written before replacing anything.
    const safetyFile = restore.body.data.safetyBackup;
    assert.ok(safetyFile.startsWith(backupDir));
    const safety = JSON.parse(await fs.readFile(safetyFile, 'utf8'));
    assert.equal(safety.format, 'learn-with-suman-backup');
    assert.equal(safety.counts.questions, 3);
    assert.ok(safety.data.questions.some((entry) => entry.id === temporary.id));

    // Restored content, order, ids and study state.
    const restoredQuestions = await agent
      .get(`/api/questions?moduleId=${qaModule.id}`)
      .expect(200);
    const restoredList = restoredQuestions.body.data.questions ?? restoredQuestions.body.data;
    assert.deepEqual(
      restoredList.map((question) => question.title),
      ['First imported', 'Second imported'],
    );
    assert.equal(restoredList[0].id, firstImported.id);
    assert.ok(!restoredList.some((question) => question.title === 'Made after backup'));

    const restoredPrompt = await request(app).get(`/api/questions/${prompt.id}`).expect(200);
    assert.equal(restoredPrompt.body.data.question.answer, prompt.answer);
    const restoredPromptCopy = await request(app)
      .get(`/api/modules/${promptModule.id}/content`)
      .expect(200);
    assert.equal(restoredPromptCopy.body.data.questions[0].plainText, PROMPT_COPY_TEXT);

    const restoredState = await agent.get(`/api/study/${firstImported.id}`).expect(200);
    assert.equal(restoredState.body.data.study.favorite, true);
    assert.equal(restoredState.body.data.study.note, PRIVATE_NOTE);
    const restoredProgress = await agent.get('/api/study/progress').expect(200);
    assert.ok(restoredProgress.body.data.favoriteQuestionIds.includes(firstImported.id));

    const stats = await agent.get('/api/admin/stats').expect(200);
    assert.deepEqual(stats.body.data.counts, {
      skills: 1,
      modules: 2,
      questions: 3,
      done: 0,
      favorites: 1,
      notes: 1,
    });
  });
});

describe('Release workflow — API surface and guards', () => {
  test('version/endpoints, route and id errors, private routes and delete guards', async () => {
    const root = await request(app).get('/api').expect(200);
    assert.match(root.body.data.version, /^\d+\.\d+\.\d+$/);
    assert.ok(root.body.data.endpoints.includes('GET /api/prompts?q=&tag='));
    assert.ok(root.body.data.endpoints.includes('GET /api/exports/:scope/:id?format=pdf|docx|pptx'));
    assert.ok(root.headers['x-request-id']);

    const missingRoute = await request(app).get('/api/not-a-route').expect(404);
    assert.equal(missingRoute.body.error.code, 'ROUTE_NOT_FOUND');

    const malformed = await request(app).get('/api/questions/not-an-id').expect(400);
    assert.equal(malformed.body.error.code, 'INVALID_ID');
    const unknown = await request(app)
      .get('/api/questions/000000000000000000000000')
      .expect(404);
    assert.equal(unknown.body.error.code, 'NOT_FOUND');

    const protectedCalls = [
      request(app).get('/api/admin/stats'),
      request(app).get('/api/study/progress'),
      request(app).get('/api/study/favorites'),
      request(app).get('/api/study/revision'),
      request(app)
        .put('/api/study/000000000000000000000000/progress')
        .send({ done: true }),
      request(app).get('/api/backup/export'),
      request(app).post('/api/backup/validate').send({}),
      request(app).post('/api/backup/restore').send({}),
      request(app).post('/api/import/preview').send({}),
      request(app).post('/api/import/commit').send({}),
    ];
    for (const call of protectedCalls) {
      const response = await call;
      assert.equal(response.status, 401, `${response.req?.method ?? ''} ${response.req?.path ?? ''}`);
      assert.equal(response.body.error.code, 'UNAUTHORIZED');
    }

    const { skill, qaModule, q1 } = await seedLibrary();
    await agent.put(`/api/study/${q1.id}/favorite`).send({ favorite: true }).expect(200);

    const noConfirm = await agent.delete(`/api/skills/${skill.id}`).expect(400);
    assert.equal(noConfirm.body.error.code, 'CONFIRM_REQUIRED');
    const publishedSkill = await agent
      .delete(`/api/skills/${skill.id}?confirm=DELETE`)
      .expect(409);
    assert.equal(publishedSkill.body.error.code, 'UNPUBLISH_FIRST');
    const publishedModule = await agent.delete(`/api/modules/${qaModule.id}`).expect(409);
    assert.equal(publishedModule.body.error.code, 'UNPUBLISH_FIRST');
    const publishedQuestion = await agent.delete(`/api/questions/${q1.id}`).expect(409);
    assert.equal(publishedQuestion.body.error.code, 'UNPUBLISH_FIRST');

    // Owner-only study rows are purged when the unpublished question is deleted.
    await agent.patch(`/api/questions/${q1.id}`).send({ published: false }).expect(200);
    await agent.delete(`/api/questions/${q1.id}`).expect(204);
    await request(app).get(`/api/questions/${q1.id}`).expect(404);
    assert.equal(await StudyState.countDocuments({ questionId: q1.id }), 0);
    const progress = await agent.get('/api/study/progress').expect(200);
    assert.ok(!progress.body.data.doneQuestionIds.includes(q1.id));
    const favorites = await agent.get('/api/study/favorites').expect(200);
    assert.ok(!favorites.body.data.results.some((entry) => entry.id === q1.id));

    // Remaining questions still block the module until unpublished and removed.
    const remaining = await agent.get(`/api/questions?moduleId=${qaModule.id}`).expect(200);
    const remainingList = remaining.body.data.questions ?? remaining.body.data;
    for (const entry of remainingList) {
      await agent.patch(`/api/questions/${entry.id}`).send({ published: false }).expect(200);
      await agent.delete(`/api/questions/${entry.id}`).expect(204);
    }
    await agent.patch(`/api/modules/${qaModule.id}`).send({ published: false }).expect(200);
    await agent.delete(`/api/modules/${qaModule.id}`).expect(204);

    const promptModule = await Module.findOne({ type: 'prompt' }).lean();
    const promptItems = await agent
      .get(`/api/questions?moduleId=${promptModule._id}`)
      .expect(200);
    const promptList = promptItems.body.data.questions ?? promptItems.body.data;
    for (const entry of promptList) {
      await agent.patch(`/api/questions/${entry.id}`).send({ published: false }).expect(200);
      await agent.delete(`/api/questions/${entry.id}`).expect(204);
    }
    await agent.patch(`/api/modules/${promptModule._id}`).send({ published: false }).expect(200);
    await agent.delete(`/api/modules/${promptModule._id}`).expect(204);
    assert.equal(await Module.countDocuments(), 0);
    await agent.patch(`/api/skills/${skill.id}`).send({ published: false }).expect(200);
    const beforeDelete = await agent.delete(`/api/skills/${skill.id}?confirm=DELETE`).expect(204);
    assert.equal(beforeDelete.status, 204);
    assert.equal(await Skill.countDocuments(), 0);
    assert.equal(await Question.countDocuments(), 0);
  });
});
