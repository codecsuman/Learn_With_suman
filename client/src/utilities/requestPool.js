/** Share only in-flight reads; settled responses are never an authoritative cache. */
export function createRequestPool(fetcher) {
  const pending = new Map();
  const abortError = () => new DOMException('The request was cancelled.', 'AbortError');
  function read(key, signal) {
    if (signal?.aborted) return Promise.reject(abortError());
    let entry = pending.get(key);
    if (!entry) {
      const controller = new AbortController();
      entry = { controller, consumers: 0 };
      entry.promise = Promise.resolve().then(() => fetcher(key, controller.signal)).finally(() => {
        if (pending.get(key) === entry) pending.delete(key);
      });
      pending.set(key, entry);
    }
    entry.consumers += 1;
    return new Promise((resolve, reject) => {
      let finished = false;
      const finish = (callback, value) => {
        if (finished) return;
        finished = true;
        signal?.removeEventListener('abort', cancel);
        entry.consumers -= 1;
        callback(value);
      };
      const cancel = () => {
        finish(reject, abortError());
        if (!entry.consumers) {
          if (pending.get(key) === entry) pending.delete(key);
          entry.controller.abort();
        }
      };
      signal?.addEventListener('abort', cancel, { once: true });
      entry.promise.then(value => finish(resolve, value), error => finish(reject, error));
    });
  }
  return {
    read,
    clear() {
      for (const entry of pending.values()) entry.controller.abort();
      pending.clear();
    },
  };
}
