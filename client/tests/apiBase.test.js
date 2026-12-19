import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveApiBaseUrl } from '../src/utilities/apiBase.js';

const LOCAL = 'http://127.0.0.1:5000/api';
const PRODUCTION = 'https://client-five-tawny-26.vercel.app';

test('loopback pages use the local API and align the hostname with the address bar', () => {
  assert.equal(resolveApiBaseUrl('', 'http://127.0.0.1:5173/'), LOCAL);
  assert.equal(resolveApiBaseUrl('http://127.0.0.1:5000/api', 'http://localhost:5173/'), 'http://localhost:5000/api');
  assert.equal(resolveApiBaseUrl('http://localhost:5000/api', 'http://127.0.0.1:5173/'), LOCAL);
  assert.equal(resolveApiBaseUrl('/api', 'http://127.0.0.1:4175/'), '/api');
});

test('HTTPS pages use the same-origin proxy so the Lax session cookie is first-party', () => {
  assert.equal(resolveApiBaseUrl('https://learn-with-suman.onrender.com/api', `${PRODUCTION}/admin/login`), '/api');
  assert.equal(resolveApiBaseUrl('', PRODUCTION), '/api');
  assert.equal(resolveApiBaseUrl('/api', PRODUCTION), '/api');
  assert.equal(resolveApiBaseUrl(`${PRODUCTION}/api`, PRODUCTION), `${PRODUCTION}/api`);
});

test('plain-HTTP non-loopback pages keep an explicit absolute URL for LAN device testing', () => {
  assert.equal(resolveApiBaseUrl('http://192.168.1.20:5000/api', 'http://192.168.1.20:5173/'), 'http://192.168.1.20:5000/api');
  assert.equal(resolveApiBaseUrl('', 'http://192.168.1.20:5173/'), LOCAL);
});

test('trailing slashes are trimmed and unparseable pages fall back safely', () => {
  assert.equal(resolveApiBaseUrl('http://127.0.0.1:5000/api///', 'http://127.0.0.1:5173/'), LOCAL);
  assert.equal(resolveApiBaseUrl('', ''), LOCAL);
});
