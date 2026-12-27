import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Fetch one resource with explicit loading / error / retry semantics.
 * - aborts the previous request when dependencies change or the component unmounts
 * - clears stale data when the resource identity (deps) changes, while keeping it on reload
 * - ignores cancellation errors so an aborted request never renders as a failure
 * - `reload()` re-runs the fetcher (the Retry button)
 */
export function useApiResource(fetcher, deps = [], { enabled = true } = {}) {
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;
  const previousDepsRef = useRef(deps);

  const [state, setState] = useState({ data: null, error: null, loading: true });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const previousDeps = previousDepsRef.current;
    const depsChanged =
      previousDeps.length !== deps.length ||
      deps.some((value, index) => !Object.is(value, previousDeps[index]));
    previousDepsRef.current = deps;

    if (!enabled) {
      if (depsChanged) setState({ data: null, error: null, loading: true });
      return undefined;
    }

    const controller = new AbortController();
    let active = true;

    setState((previous) => ({
      data: depsChanged ? null : previous.data,
      error: null,
      loading: true,
    }));

    fetcherRef
      .current(controller.signal)
      .then((data) => {
        if (active) setState({ data, error: null, loading: false });
      })
      .catch((error) => {
        if (!active) return;
        if (
          error?.code === 'ERR_CANCELED' ||
          error?.name === 'CanceledError' ||
          error?.name === 'AbortError'
        ) {
          return;
        }
        setState({ data: null, error, loading: false });
      });

    return () => {
      active = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt, enabled]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  return { ...state, reload };
}
