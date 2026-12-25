import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTree, descendantsOf, isMarkableTopic, markableTopicIds } from '../src/utilities/contentTree.js';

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

test('only published learning topics are markable for module and topic checkboxes', () => {
  const rows = [
    { id: 'module', kind: 'module', order: 0 },
    { id: 'published', kind: 'article', parentRef: 'module', source: 'file', contentStatus: 'published', order: 1 },
    { id: 'no-status', kind: 'article', parentRef: 'module', source: 'file', order: 2 },
    { id: 'pending', kind: 'article', parentRef: 'module', source: 'file', contentStatus: 'pending', order: 3 },
    { id: 'draft', kind: 'article', parentRef: 'module', source: 'file', contentStatus: 'draft', order: 4 },
    { id: 'reference', kind: 'article', parentRef: 'module', source: 'file', contentStatus: 'published', role: 'reference', order: 5 },
    { id: 'database', kind: 'article', parentRef: 'module', source: 'database', order: 6 },
    { id: 'submodule', kind: 'module', parentRef: 'module', order: 7 },
    { id: 'nested', kind: 'article', parentRef: 'submodule', source: 'file', contentStatus: 'published', order: 1 },
  ];
  const { children } = buildTree(rows);
  assert.equal(isMarkableTopic(rows[1]), true);
  assert.equal(isMarkableTopic(rows[4]), false);
  assert.equal(isMarkableTopic(rows[5]), false);
  assert.equal(isMarkableTopic(rows[6]), true);
  assert.deepEqual(markableTopicIds('module', children), ['published', 'no-status', 'database', 'nested']);
});
