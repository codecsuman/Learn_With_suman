import test from 'node:test';
import assert from 'node:assert/strict';
import { createContentStore } from '../src/utilities/contentStore.js';

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

test('list requests deduplicate, cache within the stale window and refresh on force', async () => {
  let now = 1000;
  let calls = 0;
  const first = deferred();
  const second = deferred();
  const store = createContentStore({
    now: () => now,
    staleMs: 500,
    fetchList: () => {
      calls += 1;
      return calls === 1 ? first.promise : second.promise;
    },
    fetchArticle: async () => null,
  });

  const one = store.ensureList();
  const two = store.ensureList();
  assert.equal(calls, 1);
  assert.equal(store.getSnapshot().loading, true);
  first.resolve([{ id: 'file:a' }]);
  assert.deepEqual(await one, [{ id: 'file:a' }]);
  assert.deepEqual(await two, [{ id: 'file:a' }]);
  assert.equal(store.getSnapshot().loading, false);
  assert.deepEqual(store.getSnapshot().data, [{ id: 'file:a' }]);

  now += 100;
  await store.ensureList();
  assert.equal(calls, 1, 'fresh cached list is reused');

  now += 1000;
  const reloaded = store.ensureList();
  assert.equal(calls, 2, 'stale list is revalidated');
  second.resolve([{ id: 'file:b' }]);
  await reloaded;
  assert.deepEqual(store.getSnapshot().data, [{ id: 'file:b' }]);
});

test('background refresh failure keeps cached data without exposing an error', async () => {
  let now = 0;
  let calls = 0;
  const store = createContentStore({
    now: () => now,
    staleMs: 10,
    fetchList: async () => {
      calls += 1;
      if (calls === 1) return [{ id: 'file:a' }];
      throw new Error('offline');
    },
    fetchArticle: async () => null,
  });
  await store.ensureList();
  now += 100;
  const data = await store.ensureList({ background: true });
  assert.deepEqual(data, [{ id: 'file:a' }]);
  const snapshot = store.getSnapshot();
  assert.deepEqual(snapshot.data, [{ id: 'file:a' }]);
  assert.equal(snapshot.error, null);
  assert.equal(snapshot.loading, false);
});

test('article reads deduplicate in flight, cache by id and clear when the list refreshes', async () => {
  let listCalls = 0;
  let articleCalls = 0;
  const pendingArticle = deferred();
  const store = createContentStore({
    fetchList: async () => {
      listCalls += 1;
      return [{ id: 'file:a' }];
    },
    fetchArticle: (id) => {
      articleCalls += 1;
      if (articleCalls === 1) return pendingArticle.promise;
      return Promise.resolve({ id, answerHtml: '<p>fresh</p>' });
    },
  });

  const first = store.loadArticle('file:a');
  const second = store.loadArticle('file:a');
  assert.equal(articleCalls, 1);
  pendingArticle.resolve({ id: 'file:a', answerHtml: '<p>cached</p>' });
  const [a, b] = await Promise.all([first, second]);
  assert.deepEqual(a, b);
  assert.deepEqual(store.getCachedArticle('file:a'), { id: 'file:a', answerHtml: '<p>cached</p>' });

  assert.deepEqual(await store.loadArticle('file:a'), a);
  assert.equal(articleCalls, 1, 'settled article is served from cache');

  await store.ensureList({ force: true });
  assert.equal(listCalls, 1);
  assert.equal(store.getCachedArticle('file:a'), null, 'list refresh clears article bodies');
  const fresh = await store.loadArticle('file:a');
  assert.equal(articleCalls, 2);
  assert.deepEqual(fresh, { id: 'file:a', answerHtml: '<p>fresh</p>' });
});
