import { useEffect, useRef, useState } from 'react';
import { Check, Loader2, NotebookPen, RotateCcw, Trash2 } from 'lucide-react';
import { useStudy } from '../context/StudyContext.jsx';
import { setNote } from '../api/lms.js';
import { messageFor } from '../utilities/apiMessages.js';

const MAX_NOTE_LENGTH = 20_000;
const AUTOSAVE_DELAY_MS = 800;

/** Viewer notes live in sessionStorage: they vanish when the browser closes. */
const sessionKeyFor = (questionId) => `lws:session-note:${questionId}`;

function readSessionNote(questionId) {
  try {
    return sessionStorage.getItem(sessionKeyFor(questionId)) ?? '';
  } catch {
    return '';
  }
}

/**
 * Private note box with debounced autosave. Accounts save to the server
 * (a session note left by an anonymous viewer is migrated once the server copy
 * is empty); anonymous viewers save to sessionStorage only, so their note
 * never leaves the device.
 */
export default function NoteEditor({ questionId }) {
  const { signedIn, loadState } = useStudy();
  const [draft, setDraft] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);
  const [status, setStatus] = useState('idle');
  const [saveError, setSaveError] = useState(null);

  const draftRef = useRef('');
  const savedRef = useRef('');
  const loadedRef = useRef(false);
  const savingRef = useRef(false);
  const timerRef = useRef(null);
  const signedInRef = useRef(signedIn);
  signedInRef.current = signedIn;

  // Accounts: pull the stored note, importing any session draft first.
  useEffect(() => {
    if (!signedIn || !questionId) return undefined;

    let cancelled = false;
    const controller = new AbortController();
    loadedRef.current = false;
    savingRef.current = false;
    draftRef.current = '';
    savedRef.current = '';
    setDraft('');
    setLoaded(false);
    setLoading(true);
    setLoadError(null);
    setStatus('idle');
    setSaveError(null);

    loadState(questionId, controller.signal)
      .then(async (data) => {
        if (cancelled) return;
        const stored = data?.study?.note ?? '';
        let note = stored;
        let migrated = false;

        // A viewer who signs in keeps the note they already wrote: import it
        // once, while the server copy is still empty.
        if (note === '') {
          const legacy = readSessionNote(questionId);
          if (legacy) {
            note = legacy;
            try {
              await setNote(questionId, legacy);
              migrated = true;
            } catch {
              // The server still has nothing, so the autosave below re-sends it.
            }
          }
        }
        if (cancelled) return;

        draftRef.current = note;
        savedRef.current = migrated ? note : stored;
        loadedRef.current = true;
        setDraft(note);
        setLoaded(true);
      })
      .catch((error) => {
        if (cancelled || error?.name === 'CanceledError') return;
        setLoadError(error);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [questionId, signedIn, loadState, reloadToken]);

  // Anonymous viewers: read the session copy synchronously, no request.
  useEffect(() => {
    if (signedIn || !questionId) return undefined;

    const value = readSessionNote(questionId);
    draftRef.current = value;
    savedRef.current = value;
    loadedRef.current = true;
    savingRef.current = false;
    setDraft(value);
    setLoaded(true);
    setLoading(false);
    setLoadError(null);
    setStatus('idle');
    setSaveError(null);
    return undefined;
  }, [signedIn, questionId]);

  async function flush() {
    if (!loadedRef.current || savingRef.current) return;
    const value = draftRef.current;
    if (value === savedRef.current) return;

    // Viewer mode: the write is synchronous, so success/failure is immediate.
    if (!signedInRef.current) {
      setStatus('saving');
      try {
        sessionStorage.setItem(sessionKeyFor(questionId), value);
        savedRef.current = value;
        setSaveError(null);
        setStatus(draftRef.current === value ? 'saved' : 'idle');
      } catch {
        setSaveError(new Error('Could not write to this browser session. Storage may be full or blocked.'));
        setStatus('error');
      }
      return;
    }

    savingRef.current = true;
    setStatus('saving');
    setSaveError(null);

    let succeeded = false;
    try {
      const data = await setNote(questionId, value);
      savedRef.current = data.study.note;
      succeeded = true;
      if (draftRef.current === value) {
        setStatus('saved');
      } else {
        setStatus('idle');
      }
    } catch (error) {
      setSaveError(error);
      setStatus('error');
    } finally {
      savingRef.current = false;
      if (succeeded && loadedRef.current && draftRef.current !== savedRef.current) {
        flush();
      }
    }
  }

  // Debounce each edit; the cleanup cancels the previous timer.
  useEffect(() => {
    draftRef.current = draft;
    if (!loaded || draft === savedRef.current) return undefined;

    if (status === 'saved' || status === 'error') {
      setStatus('idle');
      setSaveError(null);
    }

    const timer = setTimeout(() => {
      flush();
    }, AUTOSAVE_DELAY_MS);
    timerRef.current = timer;
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft, loaded]);

  // Warn before closing/reloading the tab while a draft is unsaved or a save
  // has failed. In-app navigation still flushes best-effort in the cleanup below.
  useEffect(() => {
    if (!loaded) return undefined;
    const pending = draft !== savedRef.current || status === 'error';
    if (!pending) return undefined;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [draft, loaded, status]);

  // Best-effort save of an unsaved draft when leaving the page. If a request is
  // already in flight, its completion sends the latest draft itself.
  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
      if (!loadedRef.current || savingRef.current || draftRef.current === savedRef.current) return;
      if (!signedInRef.current) {
        // Viewer: keep the draft in this session instead of losing it.
        try {
          sessionStorage.setItem(sessionKeyFor(questionId), draftRef.current);
          savedRef.current = draftRef.current;
        } catch {
          // Nothing else can be done while unmounting.
        }
        return;
      }
      setNote(questionId, draftRef.current).catch(() => {});
    },
    [questionId],
  );

  if (!questionId) return null;

  const remaining = MAX_NOTE_LENGTH - draft.length;

  return (
    <section
      aria-labelledby={`note-heading-${questionId}`}
      className="mt-8 rounded-xl border border-line bg-bg p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id={`note-heading-${questionId}`}
          className="flex items-center gap-2 text-sm font-semibold text-ink"
        >
          <NotebookPen size={15} aria-hidden="true" className="text-accent" />
          My private note
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted">
            {signedIn ? 'Private · never exported or searched' : 'Private · this browser session only'}
          </span>
          {loaded && draft.length > 0 && (
            <button
              type="button"
              onClick={() => setDraft('')}
              disabled={status === 'saving'}
              className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-0.5 text-xs text-muted transition hover:bg-surface-2 hover:text-danger disabled:opacity-50"
            >
              <Trash2 size={11} aria-hidden="true" /> Clear note
            </button>
          )}
        </div>
      </div>

      {loading && !loaded ? (
        <p role="status" className="mt-3 flex items-center gap-2 text-sm text-muted">
          <Loader2 size={14} aria-hidden="true" className="animate-spin" />
          Loading your note…
        </p>
      ) : loadError ? (
        <div
          role="alert"
          className="mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger"
        >
          <span>Could not load your note: {messageFor(loadError)}</span>
          <button
            type="button"
            onClick={() => setReloadToken((value) => value + 1)}
            className="inline-flex items-center gap-1 rounded-md border border-current px-2 py-1 text-xs font-medium"
          >
            <RotateCcw size={12} aria-hidden="true" /> Retry
          </button>
        </div>
      ) : (
        <>
          <label htmlFor={`note-${questionId}`} className="sr-only">
            Private note for this question
          </label>
          <textarea
            id={`note-${questionId}`}
            value={draft}
            maxLength={MAX_NOTE_LENGTH}
            rows={5}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={() => flush()}
            placeholder="Write your own reminder, example or memory hook…"
            className="mt-3 w-full resize-y rounded-lg border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span aria-live="polite" className="text-muted">
              {status === 'saving' && (
                <span className="inline-flex items-center gap-1.5">
                  <Loader2 size={12} aria-hidden="true" className="animate-spin" /> Saving…
                </span>
              )}
              {status === 'saved' && draft === savedRef.current && (
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <Check size={12} aria-hidden="true" /> Saved
                </span>
              )}
              {status === 'idle' && draft.length > 0 && draft !== savedRef.current && (
                <span>Unsaved changes</span>
              )}
              {status === 'idle' && draft === savedRef.current && draft.length === 0 && (
                <span>
                  {signedIn
                    ? 'Notes are saved automatically after you stop typing.'
                    : 'Notes are saved automatically in this browser session.'}
                </span>
              )}
            </span>

            {status === 'error' && (
              <span role="alert" className="inline-flex flex-wrap items-center gap-1.5 text-danger">
                Could not save: {messageFor(saveError)}
                <button
                  type="button"
                  onClick={() => flush()}
                  className="inline-flex items-center gap-1 rounded-md border border-current px-2 py-0.5 font-medium"
                >
                  <RotateCcw size={11} aria-hidden="true" /> Retry
                </button>
              </span>
            )}

            <span className={remaining < 200 ? 'tabular-nums text-danger' : 'tabular-nums text-muted'}>
              {draft.length.toLocaleString()} / {MAX_NOTE_LENGTH.toLocaleString()}
            </span>
          </div>
        </>
      )}
    </section>
  );
}
