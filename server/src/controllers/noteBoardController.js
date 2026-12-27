import { NoteBoard } from '../models/NoteBoard.js';
import { canAccessTopic } from '../services/publishService.js';
import { notFound } from '../utils/httpError.js';
import {
  validateNoteBoardKind,
  validateNoteBoardNotes,
  validateNoteBoardTopicId,
} from '../services/noteBoardService.js';

const boardPayload = (board) => ({
  kind: board.kind,
  topicId: board.topicId,
  notes: board.notes ?? [],
  updatedAt: board.updatedAt ?? null,
});

/** GET /api/study/boards/:kind/:topicId — the account's saved board or null. */
export async function getNoteBoard(req, res) {
  const kind = validateNoteBoardKind(req.params.kind);
  const topicId = validateNoteBoardTopicId(req.params.topicId);
  if (!(await canAccessTopic(req, topicId))) throw notFound('That note board does not exist.');

  const board = await NoteBoard.findOne({
    ownerId: req.account.id,
    kind,
    topicId,
  }).lean();

  res.json({ data: { board: board ? boardPayload(board) : null } });
}

/** PUT /api/study/boards/:kind/:topicId — create or replace the board. */
export async function saveNoteBoard(req, res) {
  const kind = validateNoteBoardKind(req.params.kind);
  const topicId = validateNoteBoardTopicId(req.params.topicId);
  if (!(await canAccessTopic(req, topicId))) throw notFound('That note board does not exist.');
  const notes = validateNoteBoardNotes(kind, req.body?.notes);

  const board = await NoteBoard.findOneAndUpdate(
    { ownerId: req.account.id, kind, topicId },
    { $set: { notes } },
    { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true },
  ).lean();

  res.json({ data: { board: boardPayload(board) } });
}
