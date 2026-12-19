import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createRequestPool } from '../utilities/requestPool.js';
import { useAuth } from './AuthContext.jsx';
import {
  getProgress,
  getStudyState,
  setFavorite as saveFavorite,
  setProgress as saveProgress,
  setRevisionResult as saveRevisionResult,
} from '../api/lms.js';

/**
 * Owner-only study state. The provider keeps aggregate progress in one place so
 * marking an item done updates the home, skill and module pages immediately.
 */
const StudyContext = createContext(null);

export function StudyProvider({ children }) {
  const { owner, checking } = useAuth();
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favoriteTick, setFavoriteTick] = useState(0);
  const ownerId = owner?.id ?? null;
  const currentOwner = useRef(ownerId);
  currentOwner.current = ownerId;
  const refreshGeneration = useRef(0);
  const progressOwner = useRef(null);
  const statePool = useMemo(() => createRequestPool((id, signal) => ownerId ? getStudyState(id, signal) : Promise.reject(new Error('Sign in to load study state.'))), [ownerId]);
  useEffect(() => () => statePool.clear(), [statePool]);

  const refresh = useCallback(async (signal) => {
    if (currentOwner.current !== ownerId) return null;
    const generation = ++refreshGeneration.current;
    const active = () => !signal?.aborted && currentOwner.current === ownerId && generation === refreshGeneration.current;
    if (!ownerId) {
      setProgress(null);
      setError(null);
      return null;
    }
    setLoading(true);
    try {
      const data = await getProgress(signal);
      if (!active()) return null;
      progressOwner.current = ownerId;
      setProgress(data);
      setError(null);
      return data;
    } catch (requestError) {
      if (!active()) return null;
      if (requestError?.code === 'ERR_CANCELED' || requestError?.name === 'CanceledError') return null;
      setError(requestError);
      return null;
    } finally {
      if (active()) setLoading(false);
    }
  }, [ownerId]);

  useEffect(() => {
    if (checking) return undefined;
    if (!owner) {
      setProgress(null);
      setLoading(false);
      setError(null);
      return undefined;
    }

    const controller = new AbortController();
    refresh(controller.signal);
    return () => controller.abort();
  }, [checking, owner, refresh]);

  const toggleDone = useCallback(
    async (questionId, done) => {
      const data = await saveProgress(questionId, done);
      await refresh();
      return data.study;
    },
    [refresh],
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

  const value = useMemo(
    () => ({
      progress: progressOwner.current === ownerId ? progress : null,
      loading,
      error,
      refresh,
      toggleDone,
      toggleFavorite,
      saveRevision,
      loadState,
      favoriteTick,
      signedIn: Boolean(owner),
    }),
    [
      progress,
      loading,
      error,
      refresh,
      toggleDone,
      toggleFavorite,
      saveRevision,
      loadState,
      favoriteTick,
      owner,
      ownerId,
    ],
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const context = useContext(StudyContext);
  if (!context) throw new Error('useStudy must be used inside StudyProvider');
  return context;
}
