import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Owner } from '../src/models/Owner.js';
import { NoteBoard } from '../src/models/NoteBoard.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts, resetSignupAttempts } from '../src/middleware/loginRateLimit.js';

const app = createApp();
const ownerCredentials = { username: 'owner', password: 'correct-horse-battery-9' };
const learnerCredentials = { username: 'board_writer', password: 'learner-password-1' };
const TOPIC = 'module:abc123';
const boardUrl = (kind, topicId = TOPIC) =>
  `/api/study/boards/${kind}/${encodeURIComponent(topicId)}`;

let ownerAgent;
let learnerAgent;
let otherAgent;

const stickyNote = (overrides = {}) => ({
  id: crypto.randomUUID(),
  title: 'Load factor',
  text: 'Resize at 0.75.',
  color: 'gold',
  pinned: false,
  updatedAt: null,
  ...overrides,
});

const sideNote = (overrides = {}) => ({
  id: crypto.randomUUID(),
  text: 'Article side note',
  createdAt: Date.now(),
  ...overrides,
});

async function registerAgent(username) {
  const credentials = { username, password: 'learner-password-1' };
  await request(app).post('/api/auth/register').send(credentials).expect(201);
  const agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
  return agent;
}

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
  });

  ownerAgent = request.agent(app);
  await ownerAgent.post('/api/auth/login').send(ownerCredentials).expect(200);

  learnerAgent = await registerAgent(learnerCredentials.username);
  otherAgent = await registerAgent('someone_else');
});

describe('Sticky and side note boards', () => {
  test('require a registered session', async () => {
    const anonymous = request.agent(app);
    await anonymous.post('/api/study/guest/session').send({}).expect(200);

    await anonymous.get(boardUrl('sticky')).expect(401);
    await anonymous.put(boardUrl('sticky')).send({ notes: [] }).expect(401);
    await learnerAgent.get(boardUrl('sticky')).expect(200); // sanity: a learner may read
  });

  test('start empty, save, reload and replace (never merge)', async () => {
    const initial = await learnerAgent.get(boardUrl('sticky')).expect(200);
    assert.equal(initial.body.data.board, null);

    const first = [stickyNote({ text: 'First version' })];
    const saved = await learnerAgent.put(boardUrl('sticky')).send({ notes: first }).expect(200);
    assert.equal(saved.body.data.board.kind, 'sticky');
    assert.equal(saved.body.data.board.topicId, TOPIC);
    assert.equal(saved.body.data.board.notes[0].text, 'First version');

    const reloaded = await learnerAgent.get(boardUrl('sticky')).expect(200);
    assert.equal(reloaded.body.data.board.notes.length, 1);

    const second = [stickyNote({ text: 'Replaced' }), stickyNote({ text: 'Second' })];
    await learnerAgent.put(boardUrl('sticky')).send({ notes: second }).expect(200);
    const replaced = await learnerAgent.get(boardUrl('sticky')).expect(200);
    assert.equal(replaced.body.data.board.notes.length, 2);
    assert.equal(replaced.body.data.board.notes[0].text, 'Replaced');

    assert.equal(await NoteBoard.countDocuments(), 1, 'repeats update the same row');
  });

  test('keeps sticky and side boards for one topic separate', async () => {
    await learnerAgent.put(boardUrl('sticky')).send({ notes: [stickyNote()] }).expect(200);
    await learnerAgent.put(boardUrl('side')).send({ notes: [sideNote()] }).expect(200);

    const sticky = await learnerAgent.get(boardUrl('sticky')).expect(200);
    const side = await learnerAgent.get(boardUrl('side')).expect(200);
    assert.equal(sticky.body.data.board.kind, 'sticky');
    assert.equal(typeof sticky.body.data.board.notes[0].title, 'string');
    assert.equal(side.body.data.board.kind, 'side');
    assert.equal(typeof side.body.data.board.notes[0].text, 'string');
    assert.equal(side.body.data.board.notes[0].title, undefined);
    assert.equal(await NoteBoard.countDocuments(), 2);
  });

  test('are private to one account — learners and the owner never share a board', async () => {
    await learnerAgent.put(boardUrl('sticky')).send({ notes: [stickyNote({ text: 'Mine' })] }).expect(200);

    const other = await otherAgent.get(boardUrl('sticky')).expect(200);
    assert.equal(other.body.data.board, null);

    const owner = await ownerAgent.get(boardUrl('sticky')).expect(200);
    assert.equal(owner.body.data.board, null);

    // The owner's own board is also stored, separately.
    await ownerAgent.put(boardUrl('sticky')).send({ notes: [stickyNote({ text: 'Admin' })] }).expect(200);
    const ownerBoard = await ownerAgent.get(boardUrl('sticky')).expect(200);
    assert.equal(ownerBoard.body.data.board.notes[0].text, 'Admin');
    const learnerBoard = await learnerAgent.get(boardUrl('sticky')).expect(200);
    assert.equal(learnerBoard.body.data.board.notes[0].text, 'Mine');
    assert.equal(await NoteBoard.countDocuments(), 2);
  });

  test('stores topic ids that contain separators', async () => {
    for (const topicId of ['file:java-intro', 'part:42', 'question-oid-like-id']) {
      await learnerAgent.put(boardUrl('sticky', topicId)).send({ notes: [stickyNote()] }).expect(200);
      const loaded = await learnerAgent.get(boardUrl('sticky', topicId)).expect(200);
      assert.equal(loaded.body.data.board.topicId, topicId);
    }
    assert.equal(await NoteBoard.countDocuments(), 3);
  });

  test('strips unknown fields instead of storing them', async () => {
    const dirty = stickyNote({ injected: '<script>alert(1)</script>', nested: { a: 1 } });
    const saved = await learnerAgent.put(boardUrl('sticky')).send({ notes: [dirty] }).expect(200);

    assert.equal(saved.body.data.board.notes[0].injected, undefined);
    assert.equal(saved.body.data.board.notes[0].nested, undefined);
    const stored = await NoteBoard.findOne().lean();
    assert.equal(stored.notes[0].injected, undefined);
  });
});

describe('Note board validation', () => {
  const reject = async (agent, kind, topicId, payload) => {
    const response = await agent.put(boardUrl(kind, topicId)).send(payload);
    assert.equal(response.status, 400, `should reject ${JSON.stringify(payload).slice(0, 120)}`);
    assert.equal(response.body.error.code, 'VALIDATION_ERROR');
    return response;
  };

  test('rejects unknown kinds and bad topic ids', async () => {
    await learnerAgent.get('/api/study/boards/nonsense/module%3Aabc').expect(400);
    await learnerAgent.put(boardUrl('sticky', '   ')).send({ notes: [] }).expect(400);
    await learnerAgent.put(boardUrl('sticky', 'x'.repeat(201))).send({ notes: [] }).expect(400);
    assert.equal(await NoteBoard.countDocuments(), 0);
  });

  test('rejects malformed sticky payloads', async () => {
    await reject(learnerAgent, 'sticky', TOPIC, { notes: 'not-an-array' });
    await reject(learnerAgent, 'sticky', TOPIC, { notes: [null] });
    await reject(learnerAgent, 'sticky', TOPIC, { notes: [{ ...stickyNote(), color: 'rainbow' }] });
    await reject(learnerAgent, 'sticky', TOPIC, { notes: [{ ...stickyNote(), pinned: 'yes' }] });
    await reject(learnerAgent, 'sticky', TOPIC, { notes: [{ ...stickyNote(), updatedAt: 'now' }] });
    await reject(learnerAgent, 'sticky', TOPIC, { notes: [{ ...stickyNote(), title: 'x'.repeat(101) }] });
    await reject(learnerAgent, 'sticky', TOPIC, { notes: [{ ...stickyNote(), text: 'x'.repeat(2001) }] });
    await reject(learnerAgent, 'sticky', TOPIC, { notes: [{ ...stickyNote(), id: '' }] });
    const duplicate = stickyNote();
    await reject(learnerAgent, 'sticky', TOPIC, { notes: [duplicate, { ...duplicate }] });
    assert.equal(await NoteBoard.countDocuments(), 0, 'nothing invalid may be stored');
  });

  test('enforces the sticky note count limit', async () => {
    const atLimit = Array.from({ length: 25 }, () => stickyNote());
    await learnerAgent.put(boardUrl('sticky')).send({ notes: atLimit }).expect(200);

    await reject(learnerAgent, 'sticky', TOPIC, { notes: [...atLimit, stickyNote()] });
    const stored = await NoteBoard.findOne().lean();
    assert.equal(stored.notes.length, 25, 'a rejected write leaves the stored board untouched');
  });

  test('enforces the side note shape and limit', async () => {
    const atLimit = Array.from({ length: 40 }, () => sideNote());
    await learnerAgent.put(boardUrl('side')).send({ notes: atLimit }).expect(200);

    await reject(learnerAgent, 'side', TOPIC, { notes: [...atLimit, sideNote()] });
    await reject(learnerAgent, 'side', TOPIC, { notes: [{ id: crypto.randomUUID(), text: 'no timestamp' }] });
    await reject(learnerAgent, 'side', TOPIC, { notes: [{ ...sideNote(), text: 'x'.repeat(4001) }] });
    await reject(learnerAgent, 'side', TOPIC, { notes: [{ ...sideNote(), createdAt: 'yesterday' }] });

    const stored = await NoteBoard.findOne({ kind: 'side' }).lean();
    assert.equal(stored.notes.length, 40);
  });

  test('accepts an empty board and clears stored notes', async () => {
    await learnerAgent.put(boardUrl('sticky')).send({ notes: [stickyNote()] }).expect(200);
    const cleared = await learnerAgent.put(boardUrl('sticky')).send({ notes: [] }).expect(200);
    assert.deepEqual(cleared.body.data.board.notes, []);
    assert.equal(await NoteBoard.countDocuments(), 1);
  });
});
