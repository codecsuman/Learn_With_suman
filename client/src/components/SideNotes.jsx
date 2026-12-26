import { useId, useEffect, useRef, useState } from 'react';
import { ArrowUpDown, Check, NotebookPen, Plus, Trash2 } from 'lucide-react';
import { useNoteBoard } from '../utilities/noteBoard.js';
import {
  createSideNote, MAX_SIDE_NOTES, MAX_SIDE_NOTE_LENGTH,
  readSideNotes, sideNotesKey, writeSideNotes,
} from '../utilities/sideNotes.js';

const actionClass = 'inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition hover:bg-surface-2 disabled:opacity-50';
const textareaClass = 'block w-full min-w-0 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25';

function SideNotesEditor({ topicId }) {
  const inputId = useId();
  const bodyId = `${inputId}-body`;
  const storageKey = sideNotesKey(topicId);
  const [sortMode, setSortMode] = useState('oldest');
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [focusId, setFocusId] = useState(null);
  const textareaRefs = useRef(new Map());
  const open = pinnedOpen || hovered || focusWithin;

  useEffect(() => {
    if (focusId) textareaRefs.current.get(focusId)?.focus();
  }, [focusId]);

  // Accounts store the board on the server; anonymous viewers keep it in
  // sessionStorage for the lifetime of the browser session.
  const { notes, loading, error, mode, persist, retry } = useNoteBoard({
    kind: 'side',
    topicId,
    readLocal: (storage) => (
      storage.getItem(storageKey) === null ? null : readSideNotes(storage, storageKey)
    ),
    writeLocal: (storage, next) => writeSideNotes(storage, storageKey, next),
    createEmpty: () => [createSideNote()],
  });

  const busy = loading || error === 'load';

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
    if (busy || notes.length >= MAX_SIDE_NOTES) return;
    const note = createSideNote();
    persist([...notes, note]);
    setPinnedOpen(true);
    setFocusId(note.id);
  }

  function updateNote(id, text) {
    persist(notes.map((note) => (note.id === id ? { ...note, text } : note)));
  }

  function removeNote(id) {
    const next = notes.filter((note) => note.id !== id);
    persist(next.length ? next : [createSideNote()]);
  }

  function cycleSort() {
    setSortMode((previous) => (previous === 'newest' ? 'oldest' : 'newest'));
  }

  const visibleNotes = [...notes].sort((left, right) => (
    sortMode === 'newest' ? right.createdAt - left.createdAt : left.createdAt - right.createdAt
  ));

  const saveStatus = loading
    ? 'Loading notes…'
    : error === 'save'
      ? (mode === 'server' ? 'Could not save to your account.' : 'Could not save on this device.')
      : (
        <>
          <Check size={12} aria-hidden="true" className="ctx-text" />
          {mode === 'server' ? 'Saved to your account' : 'Saved automatically'}
        </>
      );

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
          disabled={notes.length >= MAX_SIDE_NOTES || busy}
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
          {mode === 'server'
            ? 'Ordinary notes for this page. Changes save automatically to your account.'
            : 'Ordinary notes for this page. Changes save automatically on this device.'}
        </p>

        {error === 'load' && (
          <div role="alert" className="mt-2 rounded-lg border border-danger/30 bg-surface p-2 text-xs text-danger">
            <p>Could not load existing notes. Retry loading before editing to protect your saved notes.</p>
            <button type="button" onClick={retry} className="mt-1 font-semibold underline">
              Retry loading
            </button>
          </div>
        )}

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
            {error === 'save' ? (
              <>
                {saveStatus}
                <button type="button" onClick={retry} className="font-semibold underline">
                  Retry save
                </button>
              </>
            ) : saveStatus}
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
                disabled={busy}
                onChange={(event) => updateNote(note.id, event.target.value)}
                className={textareaClass}
              />
              {notes.length > 1 && (
                <div className="mt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeNote(note.id)}
                    disabled={busy}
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

/** Plain side notes; each topic keeps its own auto-saved notes board. */
export default function SideNotes({ topicId }) {
  return <SideNotesEditor key={topicId} topicId={topicId} />;
}
