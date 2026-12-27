import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, extname } from 'node:path';

const stylesDir = new URL('../src/styles/', import.meta.url);
const srcDir = fileURLToPath(new URL('../src/', import.meta.url));
const snapshot = JSON.parse(
  readFileSync(new URL('./fixtures/lightTheme.snapshot.json', import.meta.url), 'utf8'),
);

function readStyle(relativePath) {
  return readFileSync(new URL(relativePath, stylesDir), 'utf8');
}

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function parseDeclarations(block) {
  const declarations = {};
  for (const match of block.matchAll(/(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g)) {
    declarations[match[1]] = match[2].trim();
  }
  return declarations;
}

function extractBlock(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = stripComments(css).match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `missing CSS block for ${selector}`);
  return parseDeclarations(match[1]);
}

function readLightPages(css) {
  const clean = stripComments(css);
  const light = {};
  for (const match of clean.matchAll(/^\[data-page='([^']+)'\]\s*\{([^}]*)\}/gm)) {
    light[match[1]] = parseDeclarations(match[2]);
  }
  return light;
}

function walk(dir, extension) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full, extension));
    else if (extname(full) === extension) files.push(full);
  }
  return files;
}

test('approved light theme snapshot preserves primitives, semantic tokens and page identities', () => {
  // Palette: supplied light primitives and D1–D4 stay exact (dark primitives may change).
  const paletteRoot = extractBlock(readStyle('themes/palette.css'), ':root');
  for (const [token, value] of Object.entries(snapshot.paletteRoot)) {
    if (!/^--l/.test(token) && !/^--d[1-4]$/.test(token)) continue;
    assert.equal(paletteRoot[token], value, `palette ${token} changed`);
  }

  // Every pre-existing light token keeps its exact raw value; new tokens are allowed
  // only when they resolve to the same colours (covered by pageThemes.test.js).
  for (const [file, selector] of [
    ['themes/light.css', ':root'],
    ['tokens.css', ':root'],
    ['pages/identities.css', ':root'],
  ]) {
    const current = extractBlock(readStyle(file), selector);
    const before = snapshot[file === 'themes/light.css' ? 'lightRoot' : file === 'tokens.css' ? 'tokensRoot' : 'identitiesRoot'];
    for (const [token, value] of Object.entries(before)) {
      assert.equal(current[token], value, `${file} ${token} changed`);
    }
  }

  // All light page identity blocks are byte-equivalent at the declaration level.
  const currentPages = readLightPages(readStyle('pages/identities.css'));
  for (const key of Object.keys(snapshot.pages)) assert.ok(currentPages[key], `existing light page ${key} must remain`);
  for (const [key, before] of Object.entries(snapshot.pages)) {
    assert.deepEqual(currentPages[key], before, `light page block ${key} changed`);
  }
});

test('component JavaScript and JSX contain no hardcoded colour literals', () => {
  const files = [...walk(srcDir, '.js'), ...walk(srcDir, '.jsx')];
  assert.ok(files.length > 20, 'expected to scan the client source tree');
  const offenders = [];
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    const matches = text.match(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/g);
    if (matches) offenders.push(`${file}: ${matches.join(', ')}`);
  }
  assert.deepEqual(offenders, [], `Hardcoded colours found:\n${offenders.join('\n')}`);
});

test('stylesheets keep colour values as RGB triplets or variables and add no !important', () => {
  const cssFiles = walk(fileURLToPath(stylesDir), '.css');
  const offenders = [];
  for (const file of cssFiles) {
    const clean = stripComments(readFileSync(file, 'utf8'));
    const withoutReducedMotion = clean.replace(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{(?:[^{}]|\{[^{}]*\})*\}/g,
      '',
    );
    if (/!important/.test(withoutReducedMotion)) offenders.push(`${file}: !important outside reduced-motion`);
    if (/(?:^|[^a-zA-Z-])rgb\(\s*\d|#[0-9a-fA-F]{3,8}\b|\bhsla?\(/.test(clean)) {
      offenders.push(`${file}: literal colour outside palette primitives`);
    }
  }
  assert.deepEqual(offenders, [], `Stylesheet violations:\n${offenders.join('\n')}`);
});

test('index.html and theme storage keep the shared pre-paint theme contract', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /localStorage\.getItem\('lms-theme'\)/);
  assert.match(html, /classList\.toggle\('dark', dark\)/);
  const stylesIndex = readFileSync(new URL('../src/styles/index.css', import.meta.url), 'utf8');
  assert.match(
    stylesIndex,
    /themes\/palette\.css[\s\S]*themes\/light\.css[\s\S]*themes\/dark\.css[\s\S]*tokens\.css[\s\S]*base\.css[\s\S]*pages\/identities\.css/,
    'token layer import order must stay intact',
  );
});
