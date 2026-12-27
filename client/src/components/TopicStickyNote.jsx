import { useEffect, useId, useRef, useState } from 'react';
import { Check, Copy, Download, Pin, Plus, Search, StickyNote, Trash2, Undo2, X } from 'lucide-react';
import { copyText } from '../utilities/enhanceAnswer.js';
import { useNoteBoard } from '../utilities/noteBoard.js';
import {
  createTopicNote, MAX_NOTE_LENGTH, MAX_NOTE_TITLE, MAX_TOPIC_NOTES, NOTE_COLORS,
  readTopicNotes, saveTopicNotes, topicNotesText,
} from '../utilities/topicNotes.js';

const actionClass = 'inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition hover:bg-surface-2 disabled:opacity-50';
const fieldClass = 'block w-full min-w-0 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25';
const colorLabels = { default: 'Theme', gold: 'Gold', green: 'Green', blue: 'Blue', rose: 'Rose' };

function StickyNoteEditor({ topicId, title, heading, headingLevel }) {
  const inputId = useId();
  const [query, setQuery] = useState('');
  const [deleted, setDeleted] = useState(null);
  const [message, setMessage] = useState('');
  const [focusId, setFocusId] = useState(null);
  const titleInputs = useRef(new Map());
  const addButton = useRef(null);
  const Heading = `h${headingLevel}`;

  // Accounts store the board on the server; anonymous viewers keep it in
  // sessionStorage for the lifetime of the browser session.
  const { notes, loading, error, saved, mode, persist, retry } = useNoteBoard({
    kind: 'sticky',
    topicId,
    readLocal: (storage) => {
      const stored = storage.getItem(`lws:topic-notes:${topicId}`)
        ?? storage.getItem(`lws:topic-note:${topicId}`);
      if (stored === null) return null;
      return readTopicNotes(storage, topicId); // throws on corrupt data
    },
    writeLocal: (storage, next) => saveTopicNotes(storage, topicId, next),
    createEmpty: () => [createTopicNote()],
  });

  const busy = loading || error === 'load';

  useEffect(() => {
    if (focusId) titleInputs.current.get(focusId)?.focus();
  }, [focusId]);

  useEffect(() => {
    if (error !== 'save') return undefined;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [error]);

  function save(nextNotes) {
    persist(nextNotes);
  }

  function update(id, changes) {
    setMessage('');
    save(notes.map((note) => note.id === id ? { ...note, ...changes, updatedAt: Date.now() } : note));
  }

  function addNote() {
    if (busy || notes.length >= MAX_TOPIC_NOTES) return;
    const note = createTopicNote();
    save([...notes, note]);
    setQuery('');
    setFocusId(note.id);
    setMessage('New note added.');
  }

  function removeNote(note) {
    setDeleted({ note, index: notes.findIndex((entry) => entry.id === note.id) });
    save(notes.filter((entry) => entry.id !== note.id));
    setFocusId(null);
    setMessage('Note deleted. Use Undo to restore it.');
    addButton.current?.focus();
  }

  function undoDelete() {
    if (!deleted || busy || notes.length >= MAX_TOPIC_NOTES) return;
    const next = [...notes];
    next.splice(deleted.index, 0, deleted.note);
    save(next);
    setQuery('');
    setFocusId(deleted.note.id);
    setDeleted(null);
    setMessage('Note restored.');
  }

  async function copyNote(note) {
    try {
      await copyText([note.title, note.text].filter(Boolean).join('\n\n'));
      setMessage('Note copied.');
    } catch {
      setMessage('Could not copy. Select the note text and copy it manually.');
    }
  }

  function downloadNotes() {
    const url = URL.createObjectURL(new Blob([topicNotesText(title, notes)], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 80) || 'topic'}-notes.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('Notes downloaded.');
  }

  const normalized = query.trim().toLowerCase();
  const visible = notes
    .filter((note) => `${note.title}\n${note.text}`.toLowerCase().includes(normalized))
    .sort((left, right) => Number(right.pinned) - Number(left.pinned));

  const statusText = loading
    ? 'Loading notes…'
    : error
      ? 'Notes could not be saved.'
      : saved
        ? (mode === 'server' ? 'All notes saved to your account.' : 'All notes saved in this browser.')
        : 'Notes save automatically as you type.';

  return (
    <section className="topic-sticky-note" aria-labelledby={`${inputId}-heading`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Heading id={`${inputId}-heading`} className="flex items-center gap-2 text-sm font-semibold text-ink">
          <StickyNote size={16} aria-hidden="true" className="shrink-0 text-accent" />
          {heading}
          <span className="rounded-full bg-surface px-2 py-0.5 text-xs tabular-nums text-muted">{notes.length}/{MAX_TOPIC_NOTES}</span>
        </Heading>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={downloadNotes} disabled={!notes.length || busy} className={actionClass}>
            <Download size={14} aria-hidden="true" /> Download
          </button>
          <button ref={addButton} type="button" onClick={addNote} disabled={notes.length >= MAX_TOPIC_NOTES || busy} className={actionClass}>
            <Plus size={14} aria-hidden="true" /> Add note
          </button>
        </div>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted">Quick reminders for {title}. Pin key ideas and use colors to organize your notes.</p>

      {(notes.length > 1 || query) && (
        <div className="relative mt-4">
          <label htmlFor={`${inputId}-search`} className="sr-only">Search notes for {title}</label>
          <Search size={15} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input id={`${inputId}-search`} type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="Search note titles and text…" className={`${fieldClass} pl-9 pr-12`} />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear note search"
              className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-muted hover:bg-surface-2">
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      <div className="sticky-notes-grid mt-4">
        {visible.map((note) => (
          <div key={note.id} className="sticky-note-card" data-note-color={note.color}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-muted">{note.pinned ? 'Pinned note' : 'Note'}</span>
              <div className="flex flex-wrap items-center gap-1.5">
                <button type="button" aria-pressed={note.pinned} aria-label={`${note.pinned ? 'Unpin' : 'Pin'} ${note.title || 'note'}`}
                  onClick={() => update(note.id, { pinned: !note.pinned })} disabled={busy} className={actionClass}>
                  <Pin size={13} aria-hidden="true" fill={note.pinned ? 'currentColor' : 'none'} /> {note.pinned ? 'Unpin' : 'Pin'}
                </button>
                <button type="button" onClick={() => copyNote(note)} disabled={!note.text && !note.title} className={actionClass}>
                  <Copy size={13} aria-hidden="true" /> Copy
                </button>
                <button type="button" onClick={() => removeNote(note)} disabled={busy} aria-label={`Delete ${note.title || 'note'}`} className={`${actionClass} hover:text-danger`}>
                  <Trash2 size={13} aria-hidden="true" /> Delete
                </button>
              </div>
            </div>
            <label htmlFor={`${inputId}-${note.id}-title`} className="mt-3 block text-xs font-medium text-ink">Note title</label>
            <input id={`${inputId}-${note.id}-title`} ref={(element) => {
              if (element) titleInputs.current.set(note.id, element);
              else titleInputs.current.delete(note.id);
            }} value={note.title} maxLength={MAX_NOTE_TITLE} disabled={busy}
              onChange={(event) => update(note.id, { title: event.target.value })} placeholder="Give this reminder a title" className={`mt-1.5 ${fieldClass}`} />
            <label htmlFor={`${inputId}-${note.id}-text`} className="mt-3 block text-xs font-medium text-ink">Your reminder</label>
            <textarea id={`${inputId}-${note.id}-text`} value={note.text} maxLength={MAX_NOTE_LENGTH} rows={4} disabled={busy}
              onChange={(event) => update(note.id, { text: event.target.value })} aria-describedby={`${inputId}-storage ${inputId}-${note.id}-count`}
              placeholder="Key idea, example, or something to revisit…" className={`mt-1.5 resize-y leading-relaxed ${fieldClass}`} />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2 text-xs text-muted">
                <label htmlFor={`${inputId}-${note.id}-color`}>Color</label>
                <select id={`${inputId}-${note.id}-color`} value={note.color} disabled={busy} onChange={(event) => update(note.id, { color: event.target.value })}
                  className="min-w-0 rounded-lg border border-line bg-surface px-2 py-1.5 text-xs text-ink">
                  {NOTE_COLORS.map((color) => <option key={color} value={color}>{colorLabels[color]}</option>)}
                </select>
              </div>
              <span id={`${inputId}-${note.id}-count`} className="text-xs tabular-nums text-muted">{note.text.length}/{MAX_NOTE_LENGTH}</span>
            </div>
            {note.updatedAt && <p className="mt-2 text-xs text-muted">Edited <time dateTime={new Date(note.updatedAt).toISOString()}>{new Date(note.updatedAt).toLocaleString()}</time></p>}
          </div>
        ))}
      </div>

      {!visible.length && <p className="py-4 text-sm text-muted">{notes.length ? 'No matching notes. Clear your search to see all notes.' : 'No notes yet. Add a note to capture your first reminder.'}</p>}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <p role="status" className="flex items-center gap-1.5">{saved && !error && !loading && <Check size={13} aria-hidden="true" />}{message || statusText}</p>
        {deleted && <button type="button" onClick={undoDelete} disabled={busy || notes.length >= MAX_TOPIC_NOTES} className={actionClass}><Undo2 size={13} aria-hidden="true" /> Undo delete</button>}
      </div>
      {!loading && (
        <p id={`${inputId}-storage`} className="mt-3 text-xs leading-relaxed text-muted">
          {mode === 'server'
            ? 'Saved to your account, so they follow you across devices. The site owner can review these notes from the admin panel. Download a copy to keep a backup.'
            : 'Saved only in this browser. Shared by people using this browser profile; does not sync across devices. Download a copy to keep a backup.'}
        </p>
      )}
      {error && (
        <div role="alert" className="mt-3 rounded-lg border border-danger/30 bg-surface p-3 text-xs text-danger">
          <p>{error === 'load' ? 'Could not load existing notes. Retry loading before editing to protect your saved notes.' : 'Could not save notes. Your changes are still on this page. Retry or download a backup before leaving.'}</p>
          <button type="button" onClick={retry} className="mt-2 rounded px-2 py-1 font-semibold underline">
            {error === 'load' ? 'Retry loading' : 'Retry save'}
          </button>
        </div>
      )}
    </section>
  );
}

/** The key isolates drafts when a reader navigates between topics. */
export default function TopicStickyNote({ topicId, title, heading = 'Short sticky note', headingLevel = 2, deferred = false }) {
  const [activated, setActivated] = useState(false);
  const editor = <StickyNoteEditor key={topicId} topicId={topicId} title={title} heading={heading} headingLevel={headingLevel} />;
  if (!deferred) return editor;
  return <details className="deferred-notes" onToggle={event => { if (event.currentTarget.open) setActivated(true); }}>
    <summary className="cursor-pointer rounded-lg py-2 text-sm font-semibold text-ink" aria-label={`${heading} for ${title}`}>{heading}</summary>
    {/* Keep an activated editor mounted so collapsing never discards a draft. */}
    {activated && editor}
  </details>;
}
