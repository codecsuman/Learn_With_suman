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
import { ContentStudyState } from '../src/models/ContentStudyState.js';
import { StudyState } from '../src/models/StudyState.js';
import { contentRegistry } from '../src/content/contentRegistry.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const credentials = { username: 'owner', password: 'correct-horse-battery-9' };

let fixtureRoot;
let previousRoot;
let backupDir;
let agent;
let owner;
let skill;
let moduleDoc;
let dbQuestion;

const PUBLISHED = 'file:example-published';
const SECOND = 'file:example-second';
const REFERENCE = 'file:example-reference';
const PENDING = 'file:example-pending';
const DRAFT = 'file:example-draft';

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

function article(id, title, order, extra = {}, body = '') {
  const front = meta(id, title, { order, ...extra });
  return `---\n${front}\n---\n${body}`;
}

async function buildFixture() {
  fixtureRoot = await mkdtemp(path.join(os.tmpdir(), 'lws-content-study-'));
  const skillDir = path.join(fixtureRoot, 'courses', 'example');
  const partDir = path.join(skillDir, 'part-one');
  const moduleDir = path.join(partDir, 'module-one');
  await mkdir(moduleDir, { recursive: true });

  await writeFile(path.join(skillDir, 'skill.json'), meta('example', 'Example Course', { description: 'Hybrid course fixture' }));
  await writeFile(path.join(partDir, 'part.json'), meta('example-part', 'Part One', { order: 1 }));
  await writeFile(
    path.join(moduleDir, 'module.json'),
    meta('example-module', 'Module One', { order: 1, type: 'notes' }),
  );

  await writeFile(
    path.join(moduleDir, '001-published.md'),
    article(
      'example-published',
      'Published Java Lesson',
      1,
      {
        contentStatus: 'published',
        published: true,
        tags: ['Java'],
        role: 'lesson',
        topicGroup: 'Java Fundamentals',
        difficulty: 'beginner',
      },
      '## Bytecode basics\n\nJava compiles source code to bytecode for the JVM.',
    ),
  );
  await writeFile(
    path.join(moduleDir, '002-second.md'),
    article(
      'example-second',
      'Second Lesson',
      2,
      {
        contentStatus: 'published',
        published: true,
        tags: ['JVM'],
        role: 'lesson',
        topicGroup: 'Java Fundamentals',
        difficulty: 'beginner',
      },
      '## JVM memory\n\nGarbage collection reclaims unused objects.',
    ),
  );
  await writeFile(
    path.join(moduleDir, '003-reference.md'),
    article(
      'example-reference',
      'Reference Extract',
      3,
      {
        contentStatus: 'published',
        published: true,
        tags: ['Reference'],
        role: 'reference',
      },
      '## Reference\n\nReference-only extract about bytecode.',
    ),
  );
  await writeFile(
    path.join(moduleDir, '004-pending.md'),
    article('example-pending', 'Pending Lesson', 4, {
      contentStatus: 'pending',
      published: false,
      role: 'lesson',
    }),
  );
  await writeFile(
    path.join(moduleDir, '005-draft.md'),
    article(
      'example-draft',
      'Draft Lesson',
      5,
      {
        contentStatus: 'draft',
        published: false,
        role: 'lesson',
      },
      '## Draft\n\nDraft notes are only visible to the owner.',
    ),
  );
}

before(async () => {
  await buildFixture();
  backupDir = await mkdtemp(path.join(os.tmpdir(), 'lws-content-backup-'));
  process.env.BACKUP_DIR = backupDir;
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
  await rm(backupDir, { recursive: true, force: true });
  delete process.env.BACKUP_DIR;
});

beforeEach(async () => {
  await clearTestDatabase();
  resetLoginAttempts();
  owner = await Owner.create({
    username: credentials.username,
    passwordHash: await hashPassword(credentials.password),
    displayName: 'Suman',
  });
  skill = await Skill.create({ name: 'Database Java', description: 'Saved answers', order: 0, published: true });
  moduleDoc = await Module.create({ skillId: skill._id, title: 'JVM', type: 'qa', order: 0, published: true });
  dbQuestion = await Question.create({
    moduleId: moduleDoc._id,
    title: 'JVM bytecode question',
    answer: '<h2>Bytecode</h2><p>The JVM executes bytecode.</p>',
    tags: ['JVM'],
    order: 0,
    published: true,
  });
  agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
});

describe('Content study state', () => {
  test('defaults, updates and rejects bad or non-public articles', async () => {
    const initial = await agent.get(`/api/study/content/${encodeURIComponent(PUBLISHED)}`).expect(200);
    assert.deepEqual(initial.body.data.study, {
      contentId: PUBLISHED,
      done: false,
      favorite: false,
      note: '',
      revisionResult: '',
      lastReviewedAt: null,
      updatedAt: null,
    });

    const done = await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/progress`)
      .send({ done: true })
      .expect(200);
    assert.equal(done.body.data.study.done, true);
    assert.equal(done.body.data.study.favorite, false);

    const favorite = await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/favorite`)
      .send({ favorite: true })
      .expect(200);
    assert.equal(favorite.body.data.study.done, true);
    assert.equal(favorite.body.data.study.favorite, true);

    const note = await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/note`)
      .send({ note: 'Revise bytecode and JVM.' })
      .expect(200);
    assert.equal(note.body.data.study.note, 'Revise bytecode and JVM.');
    assert.equal(note.body.data.study.done, true);

    const revision = await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/revision`)
      .send({ revisionResult: 'review' })
      .expect(200);
    assert.equal(revision.body.data.study.revisionResult, 'review');
    assert.ok(revision.body.data.study.lastReviewedAt);

    const state = await agent.get(`/api/study/content/${encodeURIComponent(PUBLISHED)}`).expect(200);
    assert.equal(state.body.data.study.note, 'Revise bytecode and JVM.');
    assert.equal(state.body.data.study.done, true);
    assert.equal(state.body.data.study.favorite, true);
    assert.equal(await ContentStudyState.countDocuments({ contentId: PUBLISHED }), 1);

    const unauth = await request(app)
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/progress`)
      .send({ done: true })
      .expect(401);
    assert.equal(unauth.body.error.code, 'UNAUTHORIZED');

    const badId = await agent.put('/api/study/content/not-a-file/progress').send({ done: true }).expect(400);
    assert.equal(badId.body.error.code, 'INVALID_ID');

    const missing = await agent
      .put('/api/study/content/file%3Amissing/progress')
      .send({ done: true })
      .expect(404);
    assert.equal(missing.body.error.code, 'NOT_FOUND');

    const pending = await agent
      .put(`/api/study/content/${encodeURIComponent(PENDING)}/progress`)
      .send({ done: true })
      .expect(404);
    assert.equal(pending.body.error.code, 'NOT_FOUND');

    const draft = await agent
      .put(`/api/study/content/${encodeURIComponent(DRAFT)}/favorite`)
      .send({ favorite: true })
      .expect(404);
    assert.equal(draft.body.error.code, 'NOT_FOUND');

    const badValue = await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/progress`)
      .send({ done: 'yes' })
      .expect(400);
    assert.equal(badValue.body.error.code, 'VALIDATION_ERROR');
  });
});

describe('Bulk progress toggling', () => {
  test('requires the owner session and validates the payload', async () => {
    await request(app)
      .put('/api/study/progress/bulk')
      .send({ ids: [PUBLISHED], done: true })
      .expect(401);

    const badDone = await agent
      .put('/api/study/progress/bulk')
      .send({ ids: [PUBLISHED], done: 'yes' })
      .expect(400);
    assert.equal(badDone.body.error.code, 'VALIDATION_ERROR');

    const empty = await agent
      .put('/api/study/progress/bulk')
      .send({ ids: [], done: true })
      .expect(400);
    assert.equal(empty.body.error.code, 'VALIDATION_ERROR');

    const malformed = await agent
      .put('/api/study/progress/bulk')
      .send({ ids: ['not-an-id'], done: true })
      .expect(400);
    assert.equal(malformed.body.error.code, 'INVALID_ID');
  });

  test('toggles file topics and database questions together without touching other fields', async () => {
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/favorite`)
      .send({ favorite: true })
      .expect(200);
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/note`)
      .send({ note: 'Keep this note.' })
      .expect(200);
    await agent
      .put(`/api/study/${dbQuestion._id}/revision`)
      .send({ revisionResult: 'review' })
      .expect(200);

    const ids = [PUBLISHED, SECOND, String(dbQuestion._id), PUBLISHED];
    const marked = await agent
      .put('/api/study/progress/bulk')
      .send({ ids, done: true })
      .expect(200);
    assert.equal(marked.body.data.updated, 3);
    assert.equal(marked.body.data.done, true);

    const progress = await agent.get('/api/study/progress').expect(200);
    const data = progress.body.data;
    assert.deepEqual(data.contentOverall, { done: 2, total: 2, percent: 100 });
    assert.deepEqual(data.overall, { done: 1, total: 1, percent: 100 });
    assert.deepEqual([...data.doneContentIds].sort(), [PUBLISHED, SECOND].sort());
    assert.deepEqual(data.doneQuestionIds, [String(dbQuestion._id)]);

    const publishedState = await agent
      .get(`/api/study/content/${encodeURIComponent(PUBLISHED)}`)
      .expect(200);
    assert.equal(publishedState.body.data.study.done, true);
    assert.equal(publishedState.body.data.study.favorite, true);
    assert.equal(publishedState.body.data.study.note, 'Keep this note.');

    const questionState = await agent.get(`/api/study/${dbQuestion._id}`).expect(200);
    assert.equal(questionState.body.data.study.done, true);
    assert.equal(questionState.body.data.study.revisionResult, 'review');

    const cleared = await agent
      .put('/api/study/progress/bulk')
      .send({ ids: [PUBLISHED, SECOND, String(dbQuestion._id)], done: false })
      .expect(200);
    assert.equal(cleared.body.data.updated, 3);

    const after = await agent.get('/api/study/progress').expect(200);
    assert.deepEqual(after.body.data.contentOverall, { done: 0, total: 2, percent: 0 });
    assert.deepEqual(after.body.data.overall, { done: 0, total: 1, percent: 0 });
    assert.equal(await ContentStudyState.countDocuments(), 2);
    assert.equal(await StudyState.countDocuments(), 1);
  });

  test('rejects unpublished articles or unknown ids without partial writes', async () => {
    await agent
      .put('/api/study/progress/bulk')
      .send({ ids: [PUBLISHED, PENDING], done: true })
      .expect(404);
    assert.equal(await ContentStudyState.countDocuments(), 0);

    await agent
      .put('/api/study/progress/bulk')
      .send({ ids: [String(dbQuestion._id), '000000000000000000000000'], done: true })
      .expect(404);
    assert.equal(await StudyState.countDocuments(), 0);
  });
});

describe('Merged progress', () => {
  test('counts only published learning articles and keeps database progress', async () => {
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/progress`)
      .send({ done: true })
      .expect(200);
    await agent
      .put(`/api/study/content/${encodeURIComponent(REFERENCE)}/progress`)
      .send({ done: true })
      .expect(200);

    const response = await agent.get('/api/study/progress').expect(200);
    const data = response.body.data;

    assert.deepEqual(data.contentOverall, { done: 1, total: 2, percent: 50 });
    assert.deepEqual(
      [...data.doneContentIds].sort(),
      [PUBLISHED, REFERENCE].sort(),
    );
    assert.deepEqual(data.favoriteContentIds, []);

    const course = data.courses.find((entry) => entry.id === 'file:example');
    assert.equal(course.done, 1);
    assert.equal(course.total, 2);
    assert.equal(course.percent, 50);

    const part = data.parts.find((entry) => entry.id === 'file:example-part');
    assert.equal(part.done, 1);
    assert.equal(part.total, 2);

    const contentModule = data.contentModules.find((entry) => entry.id === 'file:example-module');
    assert.equal(contentModule.done, 1);
    assert.equal(contentModule.total, 2);

    const databaseSkill = data.skills.find((entry) => entry.id === String(skill._id));
    assert.equal(databaseSkill.done, 0);
    assert.equal(databaseSkill.total, 1);
    assert.ok(Array.isArray(data.modules));
  });
});

describe('Merged favorites, revision and search', () => {
  test('favorites include file articles and database questions with source and href', async () => {
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/favorite`)
      .send({ favorite: true })
      .expect(200);
    await agent
      .put(`/api/study/${dbQuestion._id}/favorite`)
      .send({ favorite: true })
      .expect(200);

    const response = await agent.get('/api/study/favorites').expect(200);
    const data = response.body.data;
    assert.equal(data.total, 2);

    const fileFavorite = data.results.find((result) => result.id === PUBLISHED);
    assert.equal(fileFavorite.source, 'file');
    assert.equal(fileFavorite.href, '/courses/file%3Aexample/articles/file%3Aexample-published');
    assert.equal(fileFavorite.matchedIn, null);
    assert.match(fileFavorite.snippet, /bytecode/i);
    assert.equal(fileFavorite.module.title, 'Module One');
    assert.equal(fileFavorite.skill.name, 'Example Course');
    assert.equal(fileFavorite.answerHtml, undefined);

    const dbFavorite = data.results.find((result) => result.id === String(dbQuestion._id));
    assert.equal(dbFavorite.source, 'database');
    assert.equal(dbFavorite.href, `/questions/${dbQuestion._id}`);
    assert.equal(dbFavorite.matchedIn, null);

    const filtered = await agent.get('/api/study/favorites?q=bytecode').expect(200);
    assert.equal(filtered.body.data.total, 2);
    assert.deepEqual(
      filtered.body.data.results.map((result) => result.id).sort(),
      [PUBLISHED, String(dbQuestion._id)].sort(),
    );

    const noMatch = await agent.get('/api/study/favorites?q=garbage').expect(200);
    assert.equal(noMatch.body.data.total, 0);
  });

  test('revision cards support file topics and database questions together', async () => {
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/revision`)
      .send({ revisionResult: 'review' })
      .expect(200);
    await agent
      .put(`/api/study/${dbQuestion._id}/revision`)
      .send({ revisionResult: 'review' })
      .expect(200);

    const missed = await agent.get('/api/study/revision?scope=review').expect(200);
    assert.equal(missed.body.data.total, 2);
    assert.equal(missed.body.data.missedCount, 2);

    const fileCard = missed.body.data.cards.find((card) => card.id === PUBLISHED);
    assert.equal(fileCard.source, 'file');
    assert.equal(fileCard.href, '/courses/file%3Aexample/articles/file%3Aexample-published');
    assert.match(fileCard.answer, /<h2>Bytecode basics<\/h2>/);
    assert.equal(fileCard.revisionResult, 'review');
    assert.ok(fileCard.lastReviewedAt);

    const dbCard = missed.body.data.cards.find((card) => card.id === String(dbQuestion._id));
    assert.equal(dbCard.source, 'database');

    const fileOnly = await agent
      .get(`/api/study/revision?scope=all&skillId=${encodeURIComponent('file:example')}`)
      .expect(200);
    assert.deepEqual(fileOnly.body.data.cards.map((card) => card.id).sort(), [SECOND, PUBLISHED].sort());

    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/revision`)
      .send({ revisionResult: 'got-it' })
      .expect(200);

    const remaining = await agent.get('/api/study/revision?scope=review').expect(200);
    assert.equal(remaining.body.data.total, 1);
    assert.equal(remaining.body.data.cards[0].id, String(dbQuestion._id));
  });

  test('search returns published file articles and database answers without answer HTML', async () => {
    const response = await request(app).get('/api/search?q=bytecode').expect(200);
    const data = response.body.data;

    const fileResult = data.results.find((result) => result.id === PUBLISHED);
    assert.ok(fileResult);
    assert.equal(fileResult.source, 'file');
    assert.equal(fileResult.href, '/courses/file%3Aexample/articles/file%3Aexample-published');
    assert.match(fileResult.snippet, /bytecode/i);
    assert.equal(fileResult.answerHtml, undefined);
    assert.equal(fileResult.answer, undefined);

    const dbResult = data.results.find((result) => result.id === String(dbQuestion._id));
    assert.ok(dbResult);
    assert.equal(dbResult.source, 'database');
    assert.equal(dbResult.href, `/questions/${dbQuestion._id}`);
    assert.equal(dbResult.answer, undefined);

    const referenceHit = data.results.find((result) => result.id === REFERENCE);
    assert.ok(referenceHit, 'reference extracts remain searchable');

    const filtered = await request(app)
      .get(`/api/search?q=bytecode&skillId=${encodeURIComponent('file:example')}`)
      .expect(200);
    assert.equal(filtered.body.data.results.every((result) => result.source === 'file'), true);
    assert.ok(!filtered.body.data.results.some((result) => result.id === DRAFT));

    const draftSearch = await request(app).get('/api/search?q=draft%20notes').expect(200);
    assert.equal(draftSearch.body.data.total, 0);
  });
});

describe('Backup coverage for content study state', () => {
  test('exports, validates and restores content study states', async () => {
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/progress`)
      .send({ done: true })
      .expect(200);
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/favorite`)
      .send({ favorite: true })
      .expect(200);
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/note`)
      .send({ note: 'Original backup note.' })
      .expect(200);
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/revision`)
      .send({ revisionResult: 'got-it' })
      .expect(200);

    const exported = await agent.get('/api/backup/export').expect(200);
    const backup = exported.body;
    assert.equal(backup.schemaVersion, 1);
    assert.equal(backup.counts.contentStudyStates, 1);
    assert.equal(backup.counts.studyStates, 0);
    assert.equal(backup.data.contentStudyStates[0].contentId, PUBLISHED);
    assert.equal(backup.data.contentStudyStates[0].note, 'Original backup note.');
    assert.equal(backup.data.contentStudyStates[0].done, true);
    assert.equal(backup.data.contentStudyStates[0].ownerId, undefined);

    const validated = await agent.post('/api/backup/validate').send({ backup }).expect(200);
    assert.equal(validated.body.data.valid, true);
    assert.equal(validated.body.data.counts.contentStudyStates, 1);
    assert.equal(validated.body.data.destination.contentStudyStates, 1);

    const badBackup = structuredClone(backup);
    badBackup.data.contentStudyStates[0].contentId = 'not-a-content-id';
    const rejected = await agent.post('/api/backup/validate').send({ backup: badBackup }).expect(200);
    assert.equal(rejected.body.data.valid, false);
    assert.ok(rejected.body.data.errors.some((error) => error.path.includes('contentStudyStates[0]')));

    // Change the live state, then restore the earlier backup.
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/note`)
      .send({ note: 'Changed after backup.' })
      .expect(200);
    await agent
      .put(`/api/study/content/${encodeURIComponent(PUBLISHED)}/progress`)
      .send({ done: false })
      .expect(200);

    const restored = await agent
      .post('/api/backup/restore')
      .send({ backup, confirm: 'REPLACE' })
      .expect(200);
    assert.equal(restored.body.data.restored.contentStudyStates, 1);

    const state = await agent.get(`/api/study/content/${encodeURIComponent(PUBLISHED)}`).expect(200);
    assert.equal(state.body.data.study.note, 'Original backup note.');
    assert.equal(state.body.data.study.done, true);
    assert.equal(state.body.data.study.favorite, true);
    assert.equal(state.body.data.study.revisionResult, 'got-it');
    assert.equal(await ContentStudyState.countDocuments({ ownerId: owner._id }), 1);
  });
});
