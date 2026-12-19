import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTree, descendantsOf } from '../src/utilities/contentTree.js';

test('course trees retain stable order, IDs and descendant traversal', () => {
  const rows = [{id:'course',order:0},{id:'module',parentRef:'course',order:0},{id:'b',parentRef:'module',order:1},{id:'a',parentRef:'module',order:1}];
  const { byId, children } = buildTree(rows);
  assert.equal(byId.get('a'), rows[3]);
  assert.deepEqual(descendantsOf('course', children).map(e=>e.id), ['module','a','b']);
  assert.deepEqual(descendantsOf('missing', children), []);
});

test('malformed cyclic hierarchies terminate without recursive overflow', () => {
  const { children } = buildTree([{id:'a',parentRef:'b'},{id:'b',parentRef:'a'}]);
  assert.deepEqual(descendantsOf('a', children).map(e=>e.id), ['b','a']);
});
