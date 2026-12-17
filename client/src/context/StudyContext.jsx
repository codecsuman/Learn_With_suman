import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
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

  const refresh = useCallback(async (signal) => {
    if (!owner) {
      setProgress(null);
      setError(null);
      return null;
    }
    setLoading(true);
    try {
      const data = await getProgress(signal);
      setProgress(data);
      setError(null);
      return data;
    } catch (requestError) {
      if (requestError?.code === 'ERR_CANCELED' || requestError?.name === 'CanceledError') return null;
      setError(requestError);
      return null;
    } finally {
      setLoading(false);
    }
  }, [owner]);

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

  const loadState = useCallback((questionId, signal) => getStudyState(questionId, signal), []);

  const value = useMemo(
    () => ({
      progress,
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
    ],
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const context = useContext(StudyContext);
  if (!context) throw new Error('useStudy must be used inside StudyProvider');
  return context;
}
