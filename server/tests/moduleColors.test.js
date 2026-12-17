import test from 'node:test';
import assert from 'node:assert/strict';
import { assignColors, PALETTE } from '../scripts/assign-module-colors.js';

const modules = titles => titles.map((title, index) => ({
  id: `module-${index + 1}`,
  title,
  partId: 'part-a',
  order: index + 1,
}));

test('neighbouring modules never share a colour on first assignment', () => {
  const list = modules(Array.from({ length: 30 }, (_, index) => `Module ${index + 1}`));
  const colors = assignColors(list);
  let previous = null;
  for (const module of list) {
    const color = colors.get(module.id);
    assert.ok(PALETTE.includes(color));
    assert.notEqual(color, previous);
    previous = color;
  }
});

test('suggested colours are used and saved colours are never changed', () => {
  const list = modules(['Arrays', 'Linked Lists', 'Graphs']);
  const first = assignColors(list);
  assert.equal(first.get('module-1'), 'orange');
  assert.equal(first.get('module-2'), 'rose');
  assert.equal(first.get('module-3'), 'violet');

  const saved = list.map(module => ({ ...module, color: first.get(module.id) }));
  const second = assignColors(saved);
  assert.deepEqual([...second], [...first]);

  // Reordering keeps the saved colours.
  const reordered = [...saved].reverse().map((module, index) => ({ ...module, order: index + 1 }));
  const third = assignColors(reordered);
  for (const module of reordered) assert.equal(third.get(module.id), module.color);
});

test('a suggested colour that clashes with its neighbour is shifted', () => {
  const list = [
    { id: 'first', title: 'Unknown A', partId: 'part', order: 1, color: 'emerald' },
    { id: 'second', title: 'Binary Trees', partId: 'part', order: 2 },
  ];
  const colors = assignColors(list);
  assert.equal(colors.get('first'), 'emerald');
  assert.notEqual(colors.get('second'), 'emerald');
});
