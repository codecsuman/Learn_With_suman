import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequestPool } from '../src/utilities/requestPool.js';

test('simultaneous consumers share a read, but subsequent reads fetch fresh data', async () => {
  let calls = 0;
  const pool = createRequestPool(async () => ++calls);
  assert.deepEqual(await Promise.all([pool.read('a'), pool.read('a')]), [1, 1]);
  assert.equal(await pool.read('a'), 2);
});

test('cancelling one consumer preserves another consumer and its underlying request', async () => {
  let complete;
  let underlying;
  const pool = createRequestPool((_key, signal) => { underlying = signal; return new Promise(resolve => { complete = resolve; }); });
  const controller = new AbortController();
  const cancelled = pool.read('a', controller.signal);
  const remaining = pool.read('a');
  await Promise.resolve();
  controller.abort();
  await assert.rejects(cancelled, { name: 'AbortError' });
  assert.equal(underlying.aborted, false);
  complete('latest');
  assert.equal(await remaining, 'latest');
});

test('the final cancellation aborts the request; failures and clears allow retries', async () => {
  let signal;
  const pool = createRequestPool(async (_key, requestSignal) => { signal = requestSignal; throw new Error('offline'); });
  await assert.rejects(pool.read('a'), /offline/);
  const controller = new AbortController();
  const cancelled = pool.read('a', controller.signal);
  await Promise.resolve();
  controller.abort();
  await assert.rejects(cancelled, { name: 'AbortError' });
  assert.equal(signal.aborted, true);
  pool.clear();
  await assert.rejects(pool.read('a'), /offline/);
});
