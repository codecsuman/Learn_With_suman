import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpDown, Check, NotebookPen, Plus, Trash2 } from 'lucide-react';

const MAX_SIDE_NOTES = 40;
const MAX_SIDE_NOTE_LENGTH = 4000;
const STORAGE_PREFIX = 'lws:side-notes:';
const actionClass = 'inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition hover:bg-surface-2 disabled:opacity-50';
const textareaClass = 'block w-full min-w-0 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25';

function createNote(text = '') {
  const id = globalThis.crypto?.randomUUID?.() ?? `note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return { id, text, createdAt: Date.now() };
}

function readNotes(storage, key) {
  try {
    const raw = storage.getItem(key);
    if (!raw) return [createNote()];
    const data = JSON.parse(raw);
    if (data?.version !== 1 || !Array.isArray(data.notes) || data.notes.length > MAX_SIDE_NOTES) {
      return [createNote()];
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
    return notes.length ? notes : [createNote()];
  } catch {
    return [createNote()];
  }
}

function SideNotesEditor({ topicId }) {
  const inputId = useId();
  const bodyId = `${inputId}-body`;
  const storageKey = `${STORAGE_PREFIX}${topicId}`;
  const [notes, setNotes] = useState(() => readNotes(localStorage, storageKey));
  const [sortMode, setSortMode] = useState('oldest');
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [focusId, setFocusId] = useState(null);
  const [saveError, setSaveError] = useState(false);
  const textareaRefs = useRef(new Map());
  const open = pinnedOpen || hovered || focusWithin;

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ version: 1, notes }));
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }, [notes, storageKey]);

  useEffect(() => {
    if (focusId) textareaRefs.current.get(focusId)?.focus();
  }, [focusId]);

  function toggleOpen() {
    setPinnedOpen((previous) => !previous);
  }

  function handlePointerEnter(event) {
    if (event.pointerType !== 'touch') setHovered(true);
  }

  function handlePointerLeave(event) {
    if (event.pointerType !== 'touch') setHovered(false);
  }

  function handleFocusCapture() {
    setFocusWithin(true);
  }

  function handleBlurCapture(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
  }

  function addNote() {
    if (notes.length >= MAX_SIDE_NOTES) return;
    const note = createNote();
    setNotes((previous) => [...previous, note]);
    setPinnedOpen(true);
    setFocusId(note.id);
  }

  function updateNote(id, text) {
    setNotes((previous) => previous.map((note) => (note.id === id ? { ...note, text } : note)));
  }

  function removeNote(id) {
    setNotes((previous) => {
      const next = previous.filter((note) => note.id !== id);
      return next.length ? next : [createNote()];
    });
  }

  function cycleSort() {
    setSortMode((previous) => (previous === 'oldest' ? 'newest' : 'oldest'));
  }

  const visibleNotes = [...notes].sort((left, right) => (
    sortMode === 'newest' ? right.createdAt - left.createdAt : left.createdAt - right.createdAt
  ));

  return (
    <section
      className="side-notes rounded-xl border border-line bg-surface p-4"
      aria-labelledby={`${inputId}-heading`}
      data-open={String(open)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={`${inputId}-heading`} className="min-w-0 text-sm font-semibold text-ink">
          <button
            type="button"
            onClick={toggleOpen}
            aria-expanded={open}
            aria-controls={bodyId}
            className="flex min-w-0 items-center gap-2 rounded-lg text-left hover:text-accent"
          >
            <NotebookPen size={15} aria-hidden="true" className="shrink-0 ctx-text" />
            <span className="truncate">Notes</span>
            <span className="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 text-xs tabular-nums text-muted">
              {notes.length}
            </span>
          </button>
        </h2>
        <button
          type="button"
          onClick={addNote}
          disabled={notes.length >= MAX_SIDE_NOTES}
          className={actionClass}
          aria-label="Add note"
          title="Add note"
        >
          <Plus size={14} aria-hidden="true" />
          <span className="sr-only">Add note</span>
        </button>
      </div>

      <div id={bodyId} hidden={!open} className="mt-3">
        <p className="text-xs leading-relaxed text-muted">
          Ordinary notes for this page. Changes save automatically on this device.
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={cycleSort}
            className={actionClass}
            aria-label={`Sort notes: ${sortMode === 'newest' ? 'Newest first' : 'Oldest first'}`}
          >
            <ArrowUpDown size={13} aria-hidden="true" />
            Sort: {sortMode === 'newest' ? 'Newest' : 'Oldest'}
          </button>
          <span
            role="status"
            className="inline-flex items-center gap-1 text-[11px] text-muted"
          >
            {saveError ? (
              'Could not save on this device.'
            ) : (
              <>
                <Check size={12} aria-hidden="true" className="ctx-text" />
                Saved automatically
              </>
            )}
          </span>
        </div>

        <div className="mt-3 grid gap-3">
          {visibleNotes.map((note, index) => (
            <div key={note.id} className="side-note-card">
              <label className="sr-only" htmlFor={`${inputId}-${note.id}`}>
                Note {index + 1}
              </label>
              <textarea
                id={`${inputId}-${note.id}`}
                ref={(node) => {
                  if (node) textareaRefs.current.set(note.id, node);
                  else textareaRefs.current.delete(note.id);
                }}
                value={note.text}
                maxLength={MAX_SIDE_NOTE_LENGTH}
                rows={4}
                placeholder="Write a note…"
                onChange={(event) => updateNote(note.id, event.target.value)}
                className={textareaClass}
              />
              {notes.length > 1 && (
                <div className="mt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeNote(note.id)}
                    className={actionClass}
                    aria-label={`Delete note ${index + 1}`}
                  >
                    <Trash2 size={13} aria-hidden="true" />
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Plain side notes; each topic keeps its own auto-saved notes locally. */
export default function SideNotes({ topicId }) {
  return <SideNotesEditor key={topicId} topicId={topicId} />;
}
