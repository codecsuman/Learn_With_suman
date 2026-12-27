import test from 'node:test';
import assert from 'node:assert/strict';
import { clampSplitWidth, DEFAULT_SPLIT_WIDTH, MAX_SPLIT_WIDTH, MIN_SPLIT_WIDTH } from '../src/utilities/resizableLayout.js';

test('split widths stay finite and in bounds for pointer, keyboard and stored values', () => {
  assert.equal(clampSplitWidth(-100), MIN_SPLIT_WIDTH);
  assert.equal(clampSplitWidth(9999), MAX_SPLIT_WIDTH);
  assert.equal(clampSplitWidth(300.6), 301);
  for (const invalid of [NaN, Infinity, undefined, 'bad']) assert.equal(clampSplitWidth(invalid), DEFAULT_SPLIT_WIDTH);
});
