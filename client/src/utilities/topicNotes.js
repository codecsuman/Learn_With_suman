export const MAX_NOTE_LENGTH = 2000;
export const MAX_NOTE_TITLE = 100;
export const MAX_TOPIC_NOTES = 25;
export const NOTE_COLORS = ['default', 'gold', 'green', 'blue', 'rose'];

export function createTopicNote(text = '') {
  const id = globalThis.crypto?.randomUUID?.() ?? `note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return { id, title: '', text, color: 'default', pinned: false, updatedAt: null };
}

export function readTopicNotes(storage, topicId) {
  const stored = storage.getItem(`lws:topic-notes:${topicId}`);
  if (stored === null) {
    // Keep the original single-note entry as a backup during migration.
    return [createTopicNote(storage.getItem(`lws:topic-note:${topicId}`) ?? '')];
  }
  const data = JSON.parse(stored);
  if (data?.version !== 1 || !Array.isArray(data.notes) || data.notes.length > MAX_TOPIC_NOTES) {
    throw new Error('Unrecognized notes format.');
  }
  const ids = new Set();
  return data.notes.map((note) => {
    if (!note || typeof note.id !== 'string' || !note.id || ids.has(note.id)
      || typeof note.title !== 'string' || note.title.length > MAX_NOTE_TITLE
      || typeof note.text !== 'string' || note.text.length > MAX_NOTE_LENGTH
      || !NOTE_COLORS.includes(note.color) || typeof note.pinned !== 'boolean'
      || (note.updatedAt !== null && (!Number.isSafeInteger(note.updatedAt) || note.updatedAt < 0 || note.updatedAt > 8.64e15))) {
      throw new Error('Invalid note data.');
    }
    ids.add(note.id);
    return { id: note.id, title: note.title, text: note.text, color: note.color, pinned: note.pinned, updatedAt: note.updatedAt };
  });
}

export function saveTopicNotes(storage, topicId, notes) {
  storage.setItem(`lws:topic-notes:${topicId}`, JSON.stringify({ version: 1, notes }));
}

export function topicNotesText(title, notes) {
  return [title, ...notes.map((note, index) =>
    `${index + 1}. ${note.title.trim() || 'Untitled note'}${note.pinned ? ' [Pinned]' : ''}\n${note.text}`,
  )].join('\n\n');
}
