import test from 'node:test';
import assert from 'node:assert/strict';
import { createTopicNote, readTopicNotes, saveTopicNotes, topicNotesText } from '../src/utilities/topicNotes.js';

function storage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
  };
}

test('old single notes retain their text and original backup after migration', () => {
  const original = 'Java compile: javac Hello.java\nRun: java Hello\nবাংলা';
  const store = storage({ 'lws:topic-note:java': original });
  const notes = readTopicNotes(store, 'java');
  assert.equal(notes.length, 1);
  assert.equal(notes[0].text, original);
  notes[0].title = 'Compile and run';
  saveTopicNotes(store, 'java', notes);
  assert.deepEqual(readTopicNotes(store, 'java'), notes);
  assert.equal(store.getItem('lws:topic-note:java'), original);
});

test('multiple notes preserve titles, colors, pinning and timestamps', () => {
  const store = storage();
  const notes = [
    { ...createTopicNote('Use javac'), title: 'Compile', pinned: true, color: 'gold', updatedAt: 1234 },
    { ...createTopicNote('Use java'), title: 'Run', color: 'blue' },
  ];
  saveTopicNotes(store, 'java', notes);
  assert.deepEqual(readTopicNotes(store, 'java'), notes);
  assert.notEqual(notes[0].id, notes[1].id);
  assert.equal(readTopicNotes(store, 'other-topic')[0].text, '');
});

test('deleting every note does not restore an old migrated note on reload', () => {
  const store = storage({ 'lws:topic-note:java': 'Old reminder' });
  saveTopicNotes(store, 'java', []);
  assert.deepEqual(readTopicNotes(store, 'java'), []);
});

test('malformed notes are rejected without changing stored content', () => {
  const note = createTopicNote('Valid');
  const invalid = [
    '{broken',
    JSON.stringify({ version: 2, notes: [] }),
    JSON.stringify({ version: 1, notes: [note, note] }),
    JSON.stringify({ version: 1, notes: [{ ...note, text: 'x'.repeat(2001) }] }),
    JSON.stringify({ version: 1, notes: [{ ...note, color: 'unknown' }] }),
    JSON.stringify({ version: 1, notes: [{ ...note, updatedAt: 1e16 }] }),
  ];
  for (const value of invalid) {
    const store = storage({ 'lws:topic-notes:java': value });
    assert.throws(() => readTopicNotes(store, 'java'));
    assert.equal(store.getItem('lws:topic-notes:java'), value);
  }
});

test('storage failures propagate so the editor can retain its draft and offer retry', () => {
  const unavailable = {
    getItem() { throw new Error('Storage blocked'); },
    setItem() { throw new Error('Quota exceeded'); },
  };
  assert.throws(() => readTopicNotes(unavailable, 'java'), /Storage blocked/);
  const notes = [createTopicNote('Keep this draft')];
  assert.throws(() => saveTopicNotes(unavailable, 'java', notes), /Quota exceeded/);
  assert.equal(notes[0].text, 'Keep this draft');
});

test('downloads include the topic and every reminder, including pinned notes', () => {
  const exported = topicNotesText('Java compilation', [
    { ...createTopicNote('javac Hello.java'), title: 'Compile', pinned: true },
    createTopicNote('java Hello'),
  ]);
  assert.equal(exported, 'Java compilation\n\n1. Compile [Pinned]\njavac Hello.java\n\n2. Untitled note\njava Hello');
});
