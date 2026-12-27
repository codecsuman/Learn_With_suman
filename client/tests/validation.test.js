import test from 'node:test';
import assert from 'node:assert/strict';
import { findDuplicate, normalizeKey } from '../src/utilities/validation.js';

test('normalizeKey matches the server duplicate identity rules', () => {
  assert.equal(normalizeKey('  Ｊａｖａ\t Core  '), 'java core');
  assert.equal(normalizeKey('JAVA   core'), 'java core');
  assert.equal(normalizeKey(null), '');
});

test('findDuplicate detects normalized duplicates while excluding the edited record', () => {
  const skills = [
    { id: 'a', name: 'Java' },
    { id: 'b', name: 'Python' },
  ];

  assert.equal(findDuplicate(skills, '  java ', { valueKey: 'name' })?.id, 'a');
  assert.equal(findDuplicate(skills, 'ja', { valueKey: 'name' }), null);
  assert.equal(findDuplicate(skills, 'JAVA', { valueKey: 'name' })?.id, 'a');
  assert.equal(findDuplicate(skills, 'Java', { valueKey: 'name', excludeId: 'a' }), null);
  assert.equal(findDuplicate(skills, '   ', { valueKey: 'name' }), null);
});
