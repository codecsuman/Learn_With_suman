export const MAX_SIDE_NOTES = 40;
export const MAX_SIDE_NOTE_LENGTH = 4000;
export const SIDE_NOTES_PREFIX = 'lws:side-notes:';

export const sideNotesKey = (topicId) => `${SIDE_NOTES_PREFIX}${topicId}`;

export function createSideNote(text = '') {
  const id = globalThis.crypto?.randomUUID?.() ?? `note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return { id, text, createdAt: Date.now() };
}

/**
 * Reads a stored side-notes board. Returns a valid notes array, falling back
 * to one blank note for corrupt or oversized data — never throws, so a broken
 * entry can never block the page.
 */
export function readSideNotes(storage, key) {
  try {
    const raw = storage.getItem(key);
    if (!raw) return [createSideNote()];
    const data = JSON.parse(raw);
    if (data?.version !== 1 || !Array.isArray(data.notes) || data.notes.length > MAX_SIDE_NOTES) {
      return [createSideNote()];
    }
    const ids = new Set();
    const notes = data.notes.map((note) => {
      if (
        !note
        || typeof note.id !== 'string'
        || !note.id
        || ids.has(note.id)
        || typeof note.text !== 'string'
        || note.text.length > MAX_SIDE_NOTE_LENGTH
        || !Number.isFinite(note.createdAt)
        || note.createdAt < 0
      ) {
        throw new Error('Invalid side note data.');
      }
      ids.add(note.id);
      return { id: note.id, text: note.text, createdAt: note.createdAt };
    });
    return notes.length ? notes : [createSideNote()];
  } catch {
    return [createSideNote()];
  }
}

export function writeSideNotes(storage, key, notes) {
  storage.setItem(key, JSON.stringify({ version: 1, notes }));
}
