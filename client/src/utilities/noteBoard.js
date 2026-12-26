import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { getNoteBoard, saveNoteBoard } from '../api/lms.js';

const SAVE_DEBOUNCE_MS = 500;

const isCanceled = (error) =>
  error?.code === 'ERR_CANCELED' || error?.name === 'CanceledError' || error?.name === 'AbortError';

/**
 * One storage strategy for the sticky and side note boards:
 *
 * - Registered accounts (owner or learner): the board lives on the server
 *   (`GET/PUT /api/study/boards/:kind/:topicId`). When the server has nothing
 *   yet, an existing session or localStorage copy is imported once, so signing
 *   in never hides notes the reader already wrote.
 * - Anonymous viewers: the board lives in sessionStorage, so it lasts for the
 *   browser session and disappears when the browser closes. A localStorage
 *   copy (written before this rule existed) is seeded into the session once.
 *
 * The component supplies its own read/write/parse functions so each board
 * keeps its own note shape, limits and error wording.
 *
 * Returns `{ notes, loading, error, saved, mode, persist, retry }` where
 * `error` is `null`, `'load'` (corrupt/unreadable saved data) or `'save'`.
 */
export function useNoteBoard({ kind, topicId, readLocal, writeLocal, createEmpty }) {
  const { account, checking } = useAuth();
  const mode = checking ? null : account ? 'server' : 'session';

  const [state, setState] = useState({ notes: [], loading: true, error: null, saved: false });
  const [reloadToken, setReloadToken] = useState(0);

  const notesRef = useRef([]);
  const timerRef = useRef(null);
  const scheduledRef = useRef(null);
  const chainRef = useRef(Promise.resolve());
  const latest = useRef({ mode, kind, topicId, readLocal, writeLocal, createEmpty });

  // Timers and async saves must always see the current callbacks and identity.
  useEffect(() => {
    latest.current = { mode, kind, topicId, readLocal, writeLocal, createEmpty };
  });

  const settle = useCallback((next, { error = null, saved = false } = {}) => {
    notesRef.current = next;
    setState({ notes: next, loading: false, error, saved });
  }, []);

  // Saves are chained so a slow response can never overwrite a newer result.
  const runSave = useCallback((next) => {
    chainRef.current = chainRef.current.then(async () => {
      try {
        await saveNoteBoard(latest.current.kind, latest.current.topicId, next);
        if (notesRef.current === next) setState((current) => ({ ...current, error: null, saved: true }));
      } catch (requestError) {
        if (isCanceled(requestError)) return;
        if (notesRef.current === next) {
          setState((current) => ({ ...current, error: 'save', saved: false }));
        }
      }
    });
  }, []);

  const saveNow = useCallback(
    (next) => {
      scheduledRef.current = null;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      runSave(next);
    },
    [runSave],
  );

  const scheduleSave = useCallback(
    (next) => {
      scheduledRef.current = next;
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        const due = scheduledRef.current;
        scheduledRef.current = null;
        if (due) runSave(due);
      }, SAVE_DEBOUNCE_MS);
    },
    [runSave],
  );

  /** Update the board optimistically and persist it for the current mode. */
  const persist = useCallback(
    (next) => {
      notesRef.current = next;
      if (latest.current.mode === 'server') {
        setState((current) => ({
          ...current,
          notes: next,
          saved: false,
          error: current.error === 'save' ? null : current.error,
        }));
        scheduleSave(next);
        return;
      }
      if (latest.current.mode !== 'session') return; // still resolving the session
      try {
        latest.current.writeLocal(sessionStorage, next);
        setState({ notes: next, loading: false, error: null, saved: true });
      } catch {
        setState({ notes: next, loading: false, error: 'save', saved: false });
      }
    },
    [scheduleSave],
  );

  const retry = useCallback(() => {
    if (state.error === 'load') {
      setReloadToken((token) => token + 1);
      return;
    }
    if (state.error !== 'save') return;
    const next = notesRef.current;
    if (latest.current.mode === 'session') {
      persist(next);
      return;
    }
    saveNow(next);
  }, [state.error, persist, saveNow]);

  useEffect(() => {
    if (mode === null) return undefined;
    let cancelled = false;
    const controller = new AbortController();

    setState((current) => ({ ...current, loading: true, error: null }));

    const done = (next, options) => {
      if (!cancelled) settle(next, options);
    };

    async function loadServer() {
      try {
        const data = await getNoteBoard(kind, topicId, controller.signal);
        if (cancelled) return;
        const stored = data?.board?.notes;
        if (Array.isArray(stored)) {
          done(stored);
          return;
        }
        // Nothing stored yet: import the browser's copy once, if there is one.
        // An unreadable local copy is left untouched rather than destroyed.
        let seed = null;
        try {
          seed = latest.current.readLocal(sessionStorage);
          if (seed === null) seed = latest.current.readLocal(localStorage);
        } catch {
          seed = null;
        }
        if (seed !== null) {
          if (cancelled) return;
          settle(seed);
          runSave(seed);
          return;
        }
        done(latest.current.createEmpty());
      } catch (requestError) {
        if (cancelled || isCanceled(requestError)) return;
        done(latest.current.createEmpty(), { error: 'load' });
      }
    }

    function loadSession() {
      try {
        let next = latest.current.readLocal(sessionStorage);
        if (next === null) {
          // Seed once from notes saved before this rule existed; the original
          // localStorage entry is never rewritten or removed here.
          const legacy = latest.current.readLocal(localStorage);
          if (legacy !== null) {
            next = legacy;
            try {
              latest.current.writeLocal(sessionStorage, legacy);
            } catch {
              // Quota: keep reading the legacy copy instead of failing.
            }
          }
        }
        done(next ?? latest.current.createEmpty());
      } catch {
        // Corrupt saved JSON: surface the error and leave storage untouched.
        done(latest.current.createEmpty(), { error: 'load' });
      }
    }

    if (mode === 'server') loadServer();
    else loadSession();

    return () => {
      cancelled = true;
      controller.abort();
      // Never lose the last edit when the board unmounts mid-debounce.
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
        const due = scheduledRef.current;
        scheduledRef.current = null;
        if (due) runSave(due);
      }
    };
  }, [mode, kind, topicId, reloadToken, settle, runSave]);

  return { ...state, mode, persist, retry };
}
