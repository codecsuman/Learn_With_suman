import { NoteBoard } from '../models/NoteBoard.js';
import { badRequest } from '../utils/httpError.js';

/**
 * Sticky / side note boards for registered accounts. Limits and shapes mirror
 * the client utilities (`topicNotes.js`, `SideNotes.jsx`) so a board the
 * server accepts is always a board the client can render — and nothing else
 * can be smuggled into storage.
 */
const KINDS = ['sticky', 'side'];
const TOPIC_ID_MAX = 200;
const NOTE_ID_MAX = 128;

const LIMITS = {
  sticky: {
    maxNotes: 25,
    id: NOTE_ID_MAX,
    title: 100,
    text: 2000,
    colors: ['default', 'gold', 'green', 'blue', 'rose'],
  },
  side: {
    maxNotes: 40,
    id: NOTE_ID_MAX,
    text: 4000,
  },
};

const validation = (message, fields) => badRequest('VALIDATION_ERROR', message, { fields });

function assertKind(raw) {
  if (!KINDS.includes(raw)) {
    throw validation('Unknown note board kind.', { kind: 'kind must be "sticky" or "side".' });
  }
  return raw;
}

function assertTopicId(raw) {
  const topicId = typeof raw === 'string' ? raw.trim() : '';
  if (!topicId || topicId.length > TOPIC_ID_MAX) {
    throw validation('topicId is required.', {
      topicId: `topicId must be 1-${TOPIC_ID_MAX} characters.`,
    });
  }
  return topicId;
}

function assertId(value, limits, seen) {
  if (typeof value !== 'string' || !value || value.length > limits.id || seen.has(value)) {
    throw validation('Invalid note data.', { notes: 'Every note needs a unique non-empty id.' });
  }
  seen.add(value);
  return value;
}

/** Returns a clean copy of the notes with only the fields each kind defines. */
function validateNotes(kind, value) {
  const limits = LIMITS[kind];
  if (!Array.isArray(value)) {
    throw validation('Invalid note data.', { notes: 'notes must be an array.' });
  }
  if (value.length > limits.maxNotes) {
    throw validation(
      `Invalid note data.`,
      { notes: `A ${kind} board holds at most ${limits.maxNotes} notes.` },
    );
  }

  const seen = new Set();
  return value.map((note) => {
    if (!note || typeof note !== 'object' || Array.isArray(note)) {
      throw validation('Invalid note data.', { notes: 'Every note must be an object.' });
    }

    if (kind === 'sticky') {
      const title = note.title;
      const text = note.text;
      const color = note.color;
      const pinned = note.pinned;
      const updatedAt = note.updatedAt;

      if (typeof title !== 'string' || title.length > limits.title) {
        throw validation('Invalid note data.', { notes: `A note title is 0-${limits.title} characters.` });
      }
      if (typeof text !== 'string' || text.length > limits.text) {
        throw validation('Invalid note data.', { notes: `A note is 0-${limits.text} characters.` });
      }
      if (!limits.colors.includes(color)) {
        throw validation('Invalid note data.', { notes: `color must be one of ${limits.colors.join(', ')}.` });
      }
      if (typeof pinned !== 'boolean') {
        throw validation('Invalid note data.', { notes: 'pinned must be true or false.' });
      }
      if (
        updatedAt !== null
        && (!Number.isSafeInteger(updatedAt) || updatedAt < 0 || updatedAt > 8.64e15)
      ) {
        throw validation('Invalid note data.', { notes: 'updatedAt must be null or a timestamp.' });
      }

      return {
        id: assertId(note.id, limits, seen),
        title,
        text,
        color,
        pinned,
        updatedAt,
      };
    }

    const text = note.text;
    const createdAt = note.createdAt;
    if (typeof text !== 'string' || text.length > limits.text) {
      throw validation('Invalid note data.', { notes: `A note is 0-${limits.text} characters.` });
    }
    if (!Number.isFinite(createdAt) || createdAt < 0) {
      throw validation('Invalid note data.', { notes: 'createdAt must be a timestamp.' });
    }

    return { id: assertId(note.id, limits, seen), text, createdAt };
  });
}

const boardPayload = (board) => ({
  kind: board.kind,
  topicId: board.topicId,
  notes: board.notes ?? [],
  updatedAt: board.updatedAt ?? null,
});

/** GET /api/study/boards/:kind/:topicId — the account's saved board or null. */
export async function getNoteBoard(req, res) {
  const kind = assertKind(req.params.kind);
  const topicId = assertTopicId(req.params.topicId);

  const board = await NoteBoard.findOne({
    ownerId: req.account.id,
    kind,
    topicId,
  }).lean();

  res.json({ data: { board: board ? boardPayload(board) : null } });
}

/** PUT /api/study/boards/:kind/:topicId — create or replace the board. */
export async function saveNoteBoard(req, res) {
  const kind = assertKind(req.params.kind);
  const topicId = assertTopicId(req.params.topicId);
  const notes = validateNotes(kind, req.body?.notes);

  const board = await NoteBoard.findOneAndUpdate(
    { ownerId: req.account.id, kind, topicId },
    { $set: { notes } },
    { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true },
  ).lean();

  res.json({ data: { board: boardPayload(board) } });
}
