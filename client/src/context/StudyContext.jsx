import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createRequestPool } from '../utilities/requestPool.js';
import { useAuth } from './AuthContext.jsx';
import {
  ensureGuestSession,
  getProgress,
  getStudyState,
  setFavorite as saveFavorite,
  setProgress as saveProgress,
  setProgressBulk as saveProgressBulk,
  setRevisionResult as saveRevisionResult,
} from '../api/lms.js';

/**
 * Shared study state for any learner: the owner, a registered user or an
 * anonymous guest browser.
 *
 * Checkbox progress (`canTrack`) works for every identity and is stored in
 * MongoDB. Account tools (favourites, notes, revision) use `signedIn`, which
 * is true for the owner and registered users alike.
 */
const StudyContext = createContext(null);

const isCanceled = (error) =>
  error?.code === 'ERR_CANCELED' || error?.name === 'CanceledError' || error?.name === 'AbortError';

export function StudyProvider({ children }) {
  const { account, checking } = useAuth();
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favoriteTick, setFavoriteTick] = useState(0);
  const [guestId, setGuestId] = useState(null);
  const [guestStatus, setGuestStatus] = useState('idle');
  const [guestError, setGuestError] = useState(null);
  const [guestAttempt, setGuestAttempt] = useState(0);

  const accountId = account?.id ?? null;
  const learnerKey = accountId
    ? `${account.kind}:${accountId}`
    : guestId
      ? `guest:${guestId}`
      : null;
  const currentAccount = useRef(accountId);
  currentAccount.current = accountId;
  const currentLearner = useRef(learnerKey);
  currentLearner.current = learnerKey;
  const refreshGeneration = useRef(0);
  const progressOwner = useRef(null);
  const progressRef = useRef(null);
  progressRef.current = progressOwner.current === learnerKey ? progress : null;

  // Signed-out visitors get an anonymous browser session stored in a signed
  // HttpOnly cookie. An account session always takes precedence when present.
  useEffect(() => {
    if (checking) return undefined;
    if (account) {
      setGuestId(null);
      setGuestStatus('idle');
      setGuestError(null);
      return undefined;
    }

    let cancelled = false;
    const controller = new AbortController();
    setGuestStatus('starting');
    setGuestError(null);
    ensureGuestSession(controller.signal)
      .then((data) => {
        if (cancelled) return;
        setGuestId(data.guestId);
        setGuestStatus('ready');
      })
      .catch((requestError) => {
        if (cancelled || isCanceled(requestError)) return;
        setGuestStatus('error');
        setGuestError(requestError);
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [checking, account, guestAttempt]);

  // If a guest cookie expires while the page is open, start a fresh anonymous
  // session instead of leaving the checkboxes stuck. Session 401s are handled
  // by AuthContext first; once the account becomes null this effect boots
  // guest mode.
  useEffect(() => {
    const onUnauthorized = () => {
      if (currentAccount.current) return;
      if (!currentLearner.current?.startsWith('guest:')) return;
      setGuestId(null);
      setGuestStatus('idle');
      setGuestAttempt((value) => value + 1);
    };
    window.addEventListener('lms:unauthorized', onUnauthorized);
    return () => window.removeEventListener('lms:unauthorized', onUnauthorized);
  }, []);

  const statePool = useMemo(
    () =>
      createRequestPool((id, signal) =>
        learnerKey
          ? getStudyState(id, signal)
          : Promise.reject(new Error('Study progress is not ready yet.')),
      ),
    [learnerKey],
  );
  useEffect(() => () => statePool.clear(), [statePool]);

  const refresh = useCallback(
    async (signal) => {
      if (currentLearner.current !== learnerKey) return null;
      const generation = ++refreshGeneration.current;
      const active = () =>
        !signal?.aborted &&
        currentLearner.current === learnerKey &&
        generation === refreshGeneration.current;
      if (!learnerKey) {
        setProgress(null);
        setError(null);
        return null;
      }
      setLoading(true);
      try {
        const data = await getProgress(signal);
        if (!active()) return null;
        progressOwner.current = learnerKey;
        setProgress(data);
        setError(null);
        return data;
      } catch (requestError) {
        if (!active()) return null;
        if (isCanceled(requestError)) return null;
        setError(requestError);
        return null;
      } finally {
        if (active()) setLoading(false);
      }
    },
    [learnerKey],
  );

  useEffect(() => {
    if (checking) return undefined;
    if (!learnerKey) {
      setProgress(null);
      setLoading(false);
      setError(null);
      return undefined;
    }

    const controller = new AbortController();
    refresh(controller.signal);
    return () => controller.abort();
  }, [checking, learnerKey, refresh]);

  // Optimistic done-ids update: checkboxes react immediately, then the server
  // write and full progress refresh confirm the exact totals. On failure the
  // previous values are restored before the error is surfaced.
  const setLocalDone = useCallback((entries) => {
    setProgress((current) => {
      if (!current) return current;
      const doneContentIds = new Set(current.doneContentIds ?? []);
      const doneQuestionIds = new Set(current.doneQuestionIds ?? []);
      for (const [rawId, value] of entries) {
        const id = String(rawId ?? '');
        if (!id) continue;
        const target = id.startsWith('file:') ? doneContentIds : doneQuestionIds;
        if (value) target.add(id);
        else target.delete(id);
      }
      return {
        ...current,
        doneContentIds: [...doneContentIds],
        doneQuestionIds: [...doneQuestionIds],
      };
    });
  }, []);

  const snapshotDone = useCallback((ids) => {
    const current = progressRef.current;
    const done = new Set([
      ...(current?.doneContentIds ?? []),
      ...(current?.doneQuestionIds ?? []),
    ]);
    return [...new Set((ids ?? []).filter(Boolean).map(String))].map((id) => [id, done.has(id)]);
  }, []);

  const toggleDone = useCallback(
    async (questionId, done) => {
      if (!learnerKey) throw new Error('Study progress is not ready yet.');
      const key = learnerKey;
      const snapshot = snapshotDone([questionId]);
      setLocalDone([[questionId, done]]);
      try {
        const data = await saveProgress(questionId, done);
        if (currentLearner.current === key) await refresh();
        return data.study;
      } catch (requestError) {
        if (currentLearner.current === key) setLocalDone(snapshot);
        if (currentLearner.current === key) await refresh();
        throw requestError;
      }
    },
    [learnerKey, refresh, setLocalDone, snapshotDone],
  );

  const toggleManyDone = useCallback(
    async (ids, done) => {
      if (!learnerKey) throw new Error('Study progress is not ready yet.');
      const key = learnerKey;
      const uniqueIds = [...new Set((ids ?? []).filter(Boolean))];
      if (!uniqueIds.length) return null;
      const snapshot = snapshotDone(uniqueIds);
      setLocalDone(uniqueIds.map((id) => [id, done]));
      try {
        const data = await saveProgressBulk(uniqueIds, done);
        if (currentLearner.current === key) await refresh();
        return data;
      } catch (requestError) {
        if (currentLearner.current === key) setLocalDone(snapshot);
        if (currentLearner.current === key) await refresh();
        throw requestError;
      }
    },
    [learnerKey, refresh, setLocalDone, snapshotDone],
  );

  const toggleFavorite = useCallback(
    async (questionId, favorite) => {
      const data = await saveFavorite(questionId, favorite);
      setFavoriteTick((value) => value + 1);
      await refresh();
      return data.study;
    },
    [refresh],
  );

  const saveRevision = useCallback(
    async (questionId, revisionResult) => {
      const data = await saveRevisionResult(questionId, revisionResult);
      await refresh();
      return data.study;
    },
    [refresh],
  );

  const loadState = useCallback((questionId, signal) => statePool.read(questionId, signal), [statePool]);

  const canTrack = Boolean(account) || Boolean(guestId);
  let trackingReason = undefined;
  if (!canTrack) {
    if (checking || guestStatus === 'idle' || guestStatus === 'starting') {
      trackingReason = 'Setting up your study progress…';
    } else if (guestStatus === 'error') {
      trackingReason = 'Could not start study progress. Reload to try again.';
    } else {
      trackingReason = 'Study progress is not ready yet.';
    }
  }

  const value = useMemo(
    () => ({
      progress: progressOwner.current === learnerKey ? progress : null,
      loading,
      error,
      refresh,
      toggleDone,
      toggleManyDone,
      toggleFavorite,
      saveRevision,
      loadState,
      favoriteTick,
      signedIn: Boolean(account),
      canTrack,
      trackingReason,
      guestError,
    }),
    [
      progress,
      loading,
      error,
      refresh,
      toggleDone,
      toggleManyDone,
      toggleFavorite,
      saveRevision,
      loadState,
      favoriteTick,
      account,
      learnerKey,
      canTrack,
      trackingReason,
      guestError,
    ],
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const context = useContext(StudyContext);
  if (!context) throw new Error('useStudy must be used inside StudyProvider');
  return context;
}
