import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { listContent, readContent, readOwnerContent } from '../api/content.js';
import { createContentStore } from '../utilities/contentStore.js';

const ContentContext = createContext(null);

function isCanceled(error) {
  return (
    error?.code === 'ERR_CANCELED' ||
    error?.name === 'CanceledError' ||
    error?.name === 'AbortError'
  );
}

/**
 * Shares the public course/content list across the whole app and starts
 * fetching it on mount, independently of the auth probe or the current route.
 * Public article reads are cached by id; owner reads bypass the public cache.
 */
export function ContentProvider({ children }) {
  const store = useMemo(
    () =>
      createContentStore({
        fetchList: () => listContent(),
        fetchArticle: (id) => readContent(id),
      }),
    [],
  );

  useEffect(() => {
    const load = () => store.ensureList().catch(() => {});
    load();
    const revalidate = () => store.ensureList({ background: true }).catch(() => {});
    const onVisibility = () => {
      if (document.visibilityState === 'visible') revalidate();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', revalidate);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', revalidate);
    };
  }, [store]);

  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const reload = useCallback(() => {
    store.ensureList({ force: true }).catch(() => {});
  }, [store]);

  const value = useMemo(
    () => ({ ...snapshot, reload, store }),
    [snapshot, reload, store],
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) throw new Error('useContent must be used inside ContentProvider');
  return context;
}

function initialState(articleId, enabled, owner, store) {
  if (!articleId) return { id: null, data: null, error: null, loading: false };
  if (!enabled) return { id: articleId, data: null, error: null, loading: true };
  if (!owner) {
    const cached = store.getCachedArticle(articleId);
    if (cached) return { id: articleId, data: cached, error: null, loading: false };
  }
  return { id: articleId, data: null, error: null, loading: true };
}

/**
 * Read one article with the same loading/error/retry contract used elsewhere.
 * Public reads share the in-flight/settled cache; owner reads always go to the
 * owner endpoint so drafts and unpublished changes are visible.
 */
export function useContentArticle(articleId, { owner = false, enabled = true } = {}) {
  const { store } = useContent();
  const [state, setState] = useState(() => initialState(articleId, enabled, owner, store));
  const [attempt, setAttempt] = useState(0);
  const key = `${owner ? 'owner' : 'public'}:${articleId ?? ''}:${enabled ? '1' : '0'}`;
  const previousKeyRef = useRef(key);
  const keyChanged = previousKeyRef.current !== key;
  previousKeyRef.current = key;

  useEffect(() => {
    if (!articleId) {
      setState({ id: null, data: null, error: null, loading: false });
      return undefined;
    }
    if (!enabled) {
      setState((previous) =>
        previous.id === articleId && previous.loading && !previous.data
          ? previous
          : { id: articleId, data: null, error: null, loading: true },
      );
      return undefined;
    }

    const force = !keyChanged && attempt > 0;
    if (!owner && !force) {
      const cached = store.getCachedArticle(articleId);
      if (cached) {
        setState({ id: articleId, data: cached, error: null, loading: false });
        return undefined;
      }
    }

    let active = true;
    const controller = new AbortController();
    setState((previous) => ({
      id: articleId,
      data: !force && previous.id === articleId ? previous.data : null,
      error: null,
      loading: true,
    }));

    const request = owner
      ? readOwnerContent(articleId, controller.signal)
      : store.loadArticle(articleId, { force });

    Promise.resolve(request).then(
      (data) => {
        if (active) setState({ id: articleId, data, error: null, loading: false });
      },
      (error) => {
        if (!active || isCanceled(error)) return;
        setState({ id: articleId, data: null, error, loading: false });
      },
    );

    return () => {
      active = false;
      if (owner) controller.abort();
    };
    // keyChanged is derived from the current key; the key parts below already
    // trigger this effect whenever it changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store, articleId, owner, enabled, attempt]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);
  const cached =
    articleId && enabled && !owner ? store.getCachedArticle(articleId) : null;
  const matches = state.id === articleId;
  const data = matches ? state.data ?? cached : cached;
  let loading = false;
  if (articleId) {
    if (!enabled) loading = !cached;
    else loading = !data && (matches ? state.loading : true);
  }
  const error = matches && !cached ? state.error : null;

  return { data, error, loading, reload };
}
