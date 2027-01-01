/**
 * Shared public-content cache used by every learner page.
 *
 * - One in-flight/retained list request (no duplicate `/api/content` calls when
 *   Home, Courses, Search and Revision are visited in the same session).
 * - Article bodies are cached by id for fast back/forward navigation, bounded
 *   in size and cleared whenever the list is refreshed.
 * - Errors stay on the snapshot so callers can keep their retry UI.
 */
export function createContentStore({
  fetchList,
  fetchArticle,
  now = () => Date.now(),
  staleMs = 60_000,
  articleTtlMs = 5 * 60_000,
  maxArticles = 50,
} = {}) {
  let snapshot = Object.freeze({ data: null, error: null, loading: false, updatedAt: 0 });
  let listPromise = null;
  let listRequestId = 0;
  const articleCache = new Map();
  const articlePending = new Map();
  const listeners = new Set();

  const emit = () => {
    for (const listener of [...listeners]) listener();
  };

  const update = (next) => {
    snapshot = next;
    emit();
  };

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function getSnapshot() {
    return snapshot;
  }

  function getCachedArticle(id) {
    if (!id) return null;
    const entry = articleCache.get(id);
    if (!entry) return null;
    if (now() - entry.updatedAt >= articleTtlMs) {
      articleCache.delete(id);
      return null;
    }
    return entry.data;
  }

  function ensureList({ force = false, background = false } = {}) {
    if (!force && snapshot.data && now() - snapshot.updatedAt < staleMs) {
      return Promise.resolve(snapshot.data);
    }
    if (listPromise) return listPromise;

    const hadData = Boolean(snapshot.data);
    const refresh = force || hadData;
    if (!background) update({ ...snapshot, loading: true, error: null });

    const requestId = ++listRequestId;
    const request = new Promise((resolve) => resolve(fetchList()));
    const promise = request
      .then((data) => {
        if (requestId !== listRequestId) return snapshot.data;
        listPromise = null;
        if (refresh) articleCache.clear();
        update({ data, error: null, loading: false, updatedAt: now() });
        return data;
      })
      .catch((error) => {
        if (requestId !== listRequestId) throw error;
        listPromise = null;
        if (background && hadData) {
          update({ ...snapshot, loading: false });
          return snapshot.data;
        }
        update({ data: null, error, loading: false, updatedAt: 0 });
        throw error;
      });
    listPromise = promise;
    return promise;
  }

  function loadArticle(id, { force = false } = {}) {
    if (!id) return Promise.resolve(null);
    if (!force) {
      const cached = getCachedArticle(id);
      if (cached) return Promise.resolve(cached);
    }
    const pending = articlePending.get(id);
    if (pending) return pending;

    const request = new Promise((resolve) => resolve(fetchArticle(id)));
    const promise = request
      .then((data) => {
        articlePending.delete(id);
        articleCache.delete(id);
        articleCache.set(id, { data, updatedAt: now() });
        while (articleCache.size > maxArticles) {
          articleCache.delete(articleCache.keys().next().value);
        }
        return data;
      })
      .catch((error) => {
        articlePending.delete(id);
        throw error;
      });
    articlePending.set(id, promise);
    return promise;
  }

  function reset() {
    listRequestId += 1;
    listPromise = null;
    articlePending.clear();
    articleCache.clear();
    update({ data: null, error: null, loading: false, updatedAt: 0 });
  }

  return {
    subscribe,
    getSnapshot,
    ensureList,
    loadArticle,
    getCachedArticle,
    reset,
  };
}
