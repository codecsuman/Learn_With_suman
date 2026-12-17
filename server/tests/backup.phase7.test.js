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

const app = createApp();
const credentials = { username: 'owner', password: 'correct-horse-battery-9' };
let agent;
let owner;
let skill;
let moduleDoc;
let first;
let second;
let backupDir;

before(async () => {
  backupDir = await fs.mkdtemp(path.join(os.tmpdir(), 'lms-backup-tests-'));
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
  owner = await Owner.create({
    username: credentials.username,
    passwordHash: await hashPassword(credentials.password),
    displayName: 'Suman',
  });
  skill = await Skill.create({ name: 'Java', description: 'Core Java', order: 0 });
  moduleDoc = await Module.create({
    skillId: skill._id,
    title: 'Collections',
    type: 'notes',
    order: 0,
  });
  first = await Question.create({
    moduleId: moduleDoc._id,
    title: 'HashMap basics',
    answer: '<h2>HashMap</h2><p>Stores key/value pairs.</p>',
    tags: ['Collections', 'Map'],
    order: 0,
  });
  second = await Question.create({
    moduleId: moduleDoc._id,
    title: 'ArrayList growth',
    answer: '<p>Grows by 50%.</p>',
    tags: ['List'],
    order: 1,
  });
  await StudyState.create({
    ownerId: owner._id,
    questionId: first._id,
    done: true,
    favorite: true,
    note: 'Revise bucket collisions.',
    revisionResult: 'got-it',
    lastReviewedAt: new Date('2026-01-02T03:04:05.000Z'),
  });

  agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
});

async function exportBackup() {
  return agent.get('/api/backup/export').expect(200);
}

describe('Backup export', () => {
  test('requires the owner session', async () => {
    await request(app).get('/api/backup/export').expect(401);
    await request(app).post('/api/backup/validate').send({}).expect(401);
    await request(app).post('/api/backup/restore').send({}).expect(401);
  });

  test('exports a versioned snapshot with content and study state but no secrets', async () => {
    const response = await exportBackup();
    assert.match(
      response.headers['content-disposition'],
      /^attachment; filename="learn-with-suman-backup-\d{8}\.json"$/,
    );
    assert.match(response.headers['content-type'], /^application\/json/);

    const backup = response.body;
    assert.equal(backup.format, 'learn-with-suman-backup');
    assert.equal(backup.schemaVersion, 1);
    assert.match(backup.appVersion, /^\d+\.\d+\.\d+$/);
    assert.ok(backup.exportedAt);
    assert.deepEqual(backup.counts, { skills: 1, modules: 1, questions: 2, studyStates: 1 });

    assert.equal(backup.data.skills[0].name, 'Java');
    assert.equal(backup.data.modules[0].type, 'notes');
    assert.equal(backup.data.questions[0].title, 'HashMap basics');
    assert.deepEqual(backup.data.questions[0].tags, ['Collections', 'Map']);
    assert.equal(backup.data.studyStates[0].note, 'Revise bucket collisions.');
    assert.equal(backup.data.studyStates[0].favorite, true);
    assert.equal(backup.data.studyStates[0].lastReviewedAt, '2026-01-02T03:04:05.000Z');

    assert.equal(backup.data.studyStates[0].ownerId, undefined);
    assert.equal(backup.owner, undefined);
    assert.equal(backup.passwordHash, undefined);
    assert.equal(backup.data.owners, undefined);
    assert.ok(!JSON.stringify(backup).includes(credentials.password));
  });
});

describe('Backup validation', () => {
  test('accepts a real export and reports destination counts without writing', async () => {
    const backup = (await exportBackup()).body;
    const response = await agent
      .post('/api/backup/validate')
      .send({ backup })
      .expect(200);

    assert.equal(response.body.data.valid, true);
    assert.deepEqual(response.body.data.counts, { skills: 1, modules: 1, questions: 2, studyStates: 1 });
    assert.deepEqual(response.body.data.destination, {
      skills: 1,
      modules: 1,
      questions: 2,
      studyStates: 1,
    });
    assert.equal(response.body.data.replaceRequired, true);
    assert.deepEqual(response.body.data.errors, []);
  });

  test('collects broken references, duplicate ids and invalid fields', async () => {
    const backup = structuredClone((await exportBackup()).body);
    backup.data.questions[0].moduleId = '000000000000000000000000';
    backup.data.questions[1].id = backup.data.questions[0].id;
    backup.data.studyStates[0].note = 'x'.repeat(20_001);
    backup.schemaVersion = 2;

    const response = await agent.post('/api/backup/validate').send({ backup }).expect(200);
    const { valid, errors } = response.body.data;

    assert.equal(valid, false);
    assert.ok(errors.some((error) => error.path === 'schemaVersion'));
    assert.ok(errors.some((error) => error.path.includes('questions[0].moduleId')));
    assert.ok(errors.some((error) => error.path.includes('questions[1].id')));
    assert.ok(errors.some((error) => error.path.includes('studyStates[0].note')));

    assert.equal(await Question.countDocuments(), 2);
  });

  test('rejects a non-object backup', async () => {
    const response = await agent.post('/api/backup/validate').send({ backup: 'nope' }).expect(200);
    assert.equal(response.body.data.valid, false);
    assert.match(response.body.data.errors[0].message, /JSON object/);
  });
});

describe('Backup restore', () => {
  test('requires the exact confirmation and never writes on invalid input', async () => {
    const backup = (await exportBackup()).body;

    const noConfirm = await agent
      .post('/api/backup/restore')
      .send({ backup })
      .expect(400);
    assert.equal(noConfirm.body.error.code, 'CONFIRMATION_REQUIRED');

    const broken = structuredClone(backup);
    broken.data.questions[0].moduleId = '000000000000000000000000';
    const invalid = await agent
      .post('/api/backup/restore')
      .send({ backup: broken, confirm: 'REPLACE' })
      .expect(400);
    assert.equal(invalid.body.error.code, 'INVALID_BACKUP');
    assert.ok(Array.isArray(invalid.body.error.details.errors));

    assert.equal(await Question.countDocuments(), 2);
  });

  test('replaces content, sanitises answers, keeps order and restores study state', async () => {
    const backup = structuredClone((await exportBackup()).body);
    backup.data.skills[0].name = 'Java Core';
    backup.data.modules[0].title = 'Collections Deep Dive';
    backup.data.questions[0].answer = '<script>alert(1)</script><h2>Changed</h2><p>Safe answer</p>';
    backup.data.questions[0].tags = ['Updated', 'updated', 'Map'];
    backup.data.studyStates[0].note = 'Restored private note.';
    backup.data.studyStates[0].done = false;

    await Question.create({
      moduleId: moduleDoc._id,
      title: 'Created after the backup',
      answer: '<p>Should disappear.</p>',
      order: 9,
    });

    const response = await agent
      .post('/api/backup/restore')
      .send({ backup, confirm: 'REPLACE' })
      .expect(200);

    assert.deepEqual(response.body.data.restored, {
      skills: 1,
      modules: 1,
      questions: 2,
      studyStates: 1,
    });

    assert.equal(await Skill.countDocuments(), 1);
    assert.equal(await Module.countDocuments(), 1);
    assert.equal(await Question.countDocuments(), 2);
    assert.equal(await StudyState.countDocuments(), 1);

    const restoredSkill = await Skill.findOne().select('+normalizedName').lean();
    assert.equal(restoredSkill.name, 'Java Core');
    assert.equal(restoredSkill.normalizedName, 'java core');

    const questions = await Question.find().sort({ order: 1, _id: 1 }).lean();
    assert.deepEqual(
      questions.map((question) => question.title),
      ['HashMap basics', 'ArrayList growth'],
    );
    assert.equal(questions[0].answer, '<h2>Changed</h2><p>Safe answer</p>');
    assert.deepEqual(questions[0].tags, ['updated', 'map']);
    assert.ok(!questions.some((question) => question.title === 'Created after the backup'));

    const state = await StudyState.findOne().lean();
    assert.equal(String(state.ownerId), String(owner._id));
    assert.equal(state.note, 'Restored private note.');
    assert.equal(state.done, false);
    assert.equal(state.favorite, true);
    assert.equal(state.revisionResult, 'got-it');
    assert.equal(state.lastReviewedAt.toISOString(), '2026-01-02T03:04:05.000Z');
  });

  test('writes a pre-restore snapshot before replacing data', async () => {
    const backup = structuredClone((await exportBackup()).body);
    backup.data.skills[0].name = 'Renamed';

    const response = await agent
      .post('/api/backup/restore')
      .send({ backup, confirm: 'REPLACE' })
      .expect(200);

    const safetyFile = response.body.data.safetyBackup;
    assert.ok(safetyFile.startsWith(backupDir));
    const safety = JSON.parse(await fs.readFile(safetyFile, 'utf8'));
    assert.equal(safety.counts.skills, 1);
    assert.equal(safety.data.skills[0].name, 'Java');
    assert.equal(safety.data.studyStates[0].note, 'Revise bucket collisions.');
  });

  test('a full export/restore round trip preserves ids and counts', async () => {
    const backup = (await exportBackup()).body;
    await agent
      .post('/api/backup/restore')
      .send({ backup, confirm: 'REPLACE' })
      .expect(200);

    const again = (await exportBackup()).body;
    assert.deepEqual(again.counts, backup.counts);
    assert.deepEqual(
      again.data.questions.map((question) => question.id),
      backup.data.questions.map((question) => question.id),
    );
    assert.deepEqual(again.data.studyStates, backup.data.studyStates);
    assert.deepEqual(
      again.data.skills.map((entry) => entry.id),
      backup.data.skills.map((entry) => entry.id),
    );
  });

  test('restores into an empty destination after confirmation', async () => {
    const backup = (await exportBackup()).body;
    await StudyState.deleteMany({});
    await Question.deleteMany({});
    await Module.deleteMany({});
    await Skill.deleteMany({});

    const preview = await agent.post('/api/backup/validate').send({ backup }).expect(200);
    assert.equal(preview.body.data.replaceRequired, false);

    await agent
      .post('/api/backup/restore')
      .send({ backup, confirm: 'REPLACE' })
      .expect(200);
    assert.equal(await Question.countDocuments(), 2);
    assert.equal(await StudyState.countDocuments(), 1);
  });
});
