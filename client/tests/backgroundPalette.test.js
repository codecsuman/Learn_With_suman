import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const expected = {
  "deep-blue": "0 70 135",
  "ocean-blue": "0 90 156",
  "royal-blue": "14 51 134",
  "sky-blue": "0 191 255",
  "light-sky": "135 206 250",
  "light-blue": "173 216 230",
  "powder-blue": "176 224 230",
  "steel-blue": "70 130 180",
  "cyan": "0 255 255",
  "deep-purple": "60 0 97",
  "royal-purple": "110 0 179",
  "violet": "105 0 170",
  "lavender": "216 153 255",
  "burnt-orange": "190 81 3",
  "copper-brown": "140 76 31",
  "slate-blue": "109 129 150",
  "pastel-blue": "173 204 237",
  "slate-grey": "84 99 115",
  "charcoal": "54 64 74",
  "cream": "237 232 208",
  "warm-stone": "201 197 177"
};
test('all 21 supplied background colours retain their exact RGB values', () => {
  const css = readFileSync(new URL('../src/styles/themes/background-palette.css', import.meta.url), 'utf8');
  const values = Object.fromEntries([...css.matchAll(/--bg-palette-([a-z-]+):\s*([\d ]+);/g)].map(match => [match[1], match[2].trim()]));
  assert.equal(Object.keys(values).length, 21);
  assert.deepEqual(values, expected);
});
