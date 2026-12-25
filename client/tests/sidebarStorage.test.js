import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SIDEBAR_STORAGE_KEY,
  persistSidebarCollapsed,
  readSidebarCollapsed,
} from '../src/utilities/sidebarStorage.js';

function memoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
  };
}

test('sidebar preference defaults open and accepts only the collapsed value', () => {
  assert.equal(SIDEBAR_STORAGE_KEY, 'lms-sidebar-collapsed');
  assert.equal(readSidebarCollapsed(memoryStorage()), false);
  assert.equal(readSidebarCollapsed(memoryStorage({ 'lms-sidebar-collapsed': 'true' })), true);
  assert.equal(readSidebarCollapsed(memoryStorage({ 'lms-sidebar-collapsed': 'false' })), false);
  assert.equal(readSidebarCollapsed(memoryStorage({ 'lms-sidebar-collapsed': 'collapsed' })), false);
  assert.equal(readSidebarCollapsed(null), false);
});

test('persistSidebarCollapsed writes the shared key and tolerates unavailable storage', () => {
  const storage = memoryStorage();
  assert.equal(persistSidebarCollapsed(true, storage), true);
  assert.equal(storage.getItem('lms-sidebar-collapsed'), 'true');
  assert.equal(persistSidebarCollapsed(false, storage), true);
  assert.equal(storage.getItem('lms-sidebar-collapsed'), 'false');
  assert.equal(persistSidebarCollapsed(true, null), false);

  const throwing = {
    getItem() {
      throw new Error('storage disabled');
    },
    setItem() {
      throw new Error('storage disabled');
    },
  };
  assert.equal(readSidebarCollapsed(throwing), false);
  assert.equal(persistSidebarCollapsed(true, throwing), false);
});
