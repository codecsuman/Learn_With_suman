import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PAGES } from '../src/config/pages.js';

const STYLES = new URL('../src/styles/', import.meta.url);
const LIGHT_PAGE_TOKENS = [
  '--pg-bg',
  '--pg-bg-2',
  '--pg-grad-start',
  '--pg-grad-end',
  '--pg-header-bg',
  '--pg-soft',
  '--pg-section',
  '--pg-sidebar-bg',
  '--pg-hover',
  '--pg-border',
  '--pg-line',
  '--pg',
  '--pg-ink',
];
const DARK_PAGE_TOKENS = [...LIGHT_PAGE_TOKENS, '--pg-card', '--pg-surface', '--pg-input'];

const LEARNER_PAGES = [
  'home',
  'courses',
  'lesson-reader',
  'search',
  'revision',
  'favorites',
  'prompts',
  'skill',
  'module',
  'question',
];
const ADMIN_PAGES = [
  'admin-dashboard',
  'admin-content',
  'admin-skills',
  'admin-modules',
  'admin-questions',
  'question-editor',
  'admin-import',
  'admin-backup',
  'admin-api',
  'not-found',
];

const DARK_LEARNER_TARGETS = {
  home: {
    bg: [14, 21, 22],
    sidebar: [19, 28, 30],
    card: [24, 35, 37],
    elevated: [29, 42, 44],
    hover: [33, 48, 51],
    border: [53, 73, 77],
    id: [92, 214, 200],
  },
  courses: {
    bg: [23, 19, 14],
    sidebar: [30, 25, 19],
    card: [37, 31, 23],
    elevated: [44, 37, 27],
    hover: [50, 42, 31],
    border: [84, 71, 47],
    id: [232, 185, 74],
  },
  'lesson-reader': {
    bg: [22, 21, 19],
    sidebar: [27, 26, 23],
    card: [33, 31, 28],
    elevated: [38, 36, 33],
    hover: [43, 41, 37],
    border: [68, 65, 58],
    id: [217, 201, 163],
  },
  search: {
    bg: [18, 21, 26],
    sidebar: [23, 27, 33],
    card: [29, 34, 41],
    elevated: [34, 40, 49],
    hover: [39, 46, 56],
    border: [60, 70, 85],
    id: [157, 184, 214],
  },
  revision: {
    bg: [14, 22, 17],
    sidebar: [19, 30, 23],
    card: [24, 38, 29],
    elevated: [29, 45, 34],
    hover: [33, 52, 39],
    border: [54, 83, 63],
    id: [111, 214, 160],
  },
  favorites: {
    bg: [25, 15, 19],
    sidebar: [32, 20, 26],
    card: [40, 26, 32],
    elevated: [47, 31, 38],
    hover: [53, 35, 43],
    border: [90, 58, 70],
    id: [242, 139, 168],
  },
  prompts: {
    bg: [21, 17, 25],
    sidebar: [27, 22, 32],
    card: [34, 28, 40],
    elevated: [40, 33, 47],
    hover: [45, 37, 54],
    border: [75, 63, 92],
    id: [188, 162, 255],
  },
  skill: {
    bg: [19, 22, 8],
    sidebar: [25, 29, 12],
    card: [32, 37, 17],
    elevated: [38, 44, 20],
    hover: [43, 51, 23],
    border: [74, 86, 40],
    id: [184, 218, 92],
  },
  module: {
    bg: [26, 18, 14],
    sidebar: [33, 23, 19],
    card: [41, 29, 23],
    elevated: [48, 35, 28],
    hover: [55, 40, 32],
    border: [92, 66, 52],
    id: [240, 160, 112],
  },
  question: {
    bg: [19, 20, 21],
    sidebar: [24, 26, 28],
    card: [30, 32, 34],
    elevated: [36, 39, 42],
    hover: [39, 42, 45],
    border: [60, 64, 69],
    id: [192, 196, 204],
  },
};

const ADMIN_FOUNDATION = {
  bg: [18, 19, 22],
  sidebar: [23, 25, 29],
  card: [29, 31, 36],
  elevated: [36, 39, 45],
  hover: [39, 42, 49],
  border: [58, 62, 70],
};

const DARK_ADMIN_IDS = {
  'admin-dashboard': [143, 180, 217],
  'admin-content': [124, 199, 201],
  'admin-skills': [169, 201, 143],
  'admin-modules': [217, 168, 124],
  'admin-questions': [201, 169, 217],
  'question-editor': [184, 190, 200],
  'admin-import': [134, 201, 191],
  'admin-backup': [201, 183, 154],
  'admin-api': [126, 208, 196],
  'not-found': [199, 169, 184],
};

const BLUE_SURFACE_TOKENS = [
  '--pg-bg',
  '--pg-bg-2',
  '--pg-grad-start',
  '--pg-grad-end',
  '--pg-header-bg',
  '--pg-soft',
  '--pg-section',
  '--pg-sidebar-bg',
  '--pg-hover',
  '--pg-card',
  '--pg-surface',
  '--pg-input',
];

function readStyle(relativePath) {
  return readFileSync(new URL(relativePath, STYLES), 'utf8');
}

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function parseDeclarations(block) {
  const declarations = new Map();
  for (const match of block.matchAll(/(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g)) {
    declarations.set(match[1], match[2].trim());
  }
  return declarations;
}

function extractBlock(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = stripComments(css).match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `missing CSS block for ${selector}`);
  return parseDeclarations(match[1]);
}

function parseRgb(value, context) {
  const match = String(value).match(/^(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})$/);
  assert.ok(match, `${context}: expected an RGB triplet, got "${value}"`);
  const rgb = match.slice(1, 4).map(Number);
  for (const channel of rgb) {
    assert.ok(channel >= 0 && channel <= 255, `${context}: channel out of range in "${value}"`);
  }
  return rgb;
}

function resolveValue(value, raw, seen = [], context = 'value') {
  if (/^\d/.test(String(value))) return parseRgb(value, context);
  const reference = String(value).match(/^var\((--[a-zA-Z0-9-]+)\)$/);
  assert.ok(reference, `${context}: expected an RGB triplet or var(--token), got "${value}"`);
  const token = reference[1];
  assert.ok(!seen.includes(token), `circular token reference: ${[...seen, token].join(' -> ')}`);
  const next = raw.get(token) ?? raw[token];
  assert.ok(next !== undefined, `${context}: unknown token ${token}`);
  return resolveValue(next, raw, [...seen, token], context);
}

function makeResolver(raw) {
  return function resolveToken(token, seen = []) {
    assert.ok(!seen.includes(token), `circular token reference: ${[...seen, token].join(' -> ')}`);
    const value = raw.get(token) ?? raw[token];
    assert.ok(value !== undefined, `unknown token ${token}`);
    return resolveValue(value, raw, [...seen, token], token);
  };
}

const paletteCss = readStyle('themes/palette.css');
const lightCss = readStyle('themes/light.css');
const darkCss = readStyle('themes/dark.css');
const tokensCss = readStyle('tokens.css');
const identitiesCss = readStyle('pages/identities.css');
const codeCss = readStyle('learning/code.css');

const paletteRoot = extractBlock(paletteCss, ':root');
const lightRoot = extractBlock(lightCss, ':root');
const darkRoot = extractBlock(darkCss, '.dark');
const tokensRoot = extractBlock(tokensCss, ':root');
const tokensDark = extractBlock(tokensCss, '.dark');
const identitiesRoot = extractBlock(identitiesCss, ':root');

const lightTokens = makeResolver(new Map([...paletteRoot, ...lightRoot, ...tokensRoot, ...identitiesRoot]));
const darkTokens = makeResolver(new Map([...paletteRoot, ...darkRoot, ...tokensRoot, ...tokensDark]));
const paletteTokens = makeResolver(paletteRoot);
const darkPageBaseMap = new Map([...paletteRoot, ...darkRoot, ...tokensRoot, ...tokensDark]);

function readPageBlocks(css) {
  const clean = stripComments(css);
  const light = new Map();
  const dark = new Map();
  for (const match of clean.matchAll(/^\[data-page='([^']+)'\]\s*\{([^}]*)\}/gm)) {
    light.set(match[1], parseDeclarations(match[2]));
  }
  for (const match of clean.matchAll(/^\.dark \[data-page='([^']+)'\]\s*\{([^}]*)\}/gm)) {
    dark.set(match[1], parseDeclarations(match[2]));
  }
  return { light, dark };
}

const pageBlocks = readPageBlocks(identitiesCss);
const rgbPages = { light: new Map(), dark: new Map() };
for (const [key, declarations] of pageBlocks.light) {
  rgbPages.light.set(
    key,
    Object.fromEntries(
      [...declarations].map(([token, value]) => [token, parseRgb(value, `light ${key} ${token}`)]),
    ),
  );
}
for (const [key, declarations] of pageBlocks.dark) {
  const map = new Map([...darkPageBaseMap, ...declarations]);
  const resolve = makeResolver(map);
  rgbPages.dark.set(
    key,
    Object.fromEntries(
      [...declarations.keys()].map((token) => [token, resolve(token)]),
    ),
  );
}

function mix(a, b, weight) {
  return a.map((channel, index) => channel * (1 - weight) + b[index] * weight);
}

function blend(fg, bg, alpha) {
  return mix(bg, fg, alpha);
}

function luminance(rgb) {
  const channels = rgb.map((value) => {
    const s = value / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(fg, bg) {
  const a = luminance(fg);
  const b = luminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function hex(rgb) {
  return `#${rgb
    .map((v) =>
      Math.round(v)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

function maxChannelDelta(a, b) {
  return Math.max(...a.map((value, index) => Math.abs(value - b[index])));
}

test('supplied L1–L4 / D1–D4 primitives and global light tokens stay exact', () => {
  const expectedPalette = {
    '--l1': [85, 133, 181],
    '--l2': [83, 168, 182],
    '--l3': [121, 194, 208],
    '--l4': [187, 228, 233],
    '--d1': [239, 240, 244],
    '--d2': [211, 214, 219],
    '--d3': [65, 95, 157],
    '--d4': [35, 59, 110],
  };
  for (const [token, rgb] of Object.entries(expectedPalette)) {
    assert.deepEqual(paletteTokens(token), rgb, token);
  }

  const expectedLight = {
    '--bg': [247, 250, 252],
    '--surface': [252, 254, 255],
    '--surface-2': [238, 244, 248],
    '--surface-hover': [238, 244, 248],
    '--surface-sidebar': [245, 250, 253],
    '--border': [205, 219, 228],
    '--divider': [205, 219, 228],
    '--border-control': [115, 133, 153],
    '--focus-ring': [13, 116, 105],
    '--text': [15, 23, 42],
    '--heading': [15, 23, 42],
    '--text-secondary': [78, 93, 112],
    '--text-disabled': [78, 93, 112],
    '--muted': [78, 93, 112],
    '--placeholder': [78, 93, 112],
    '--accent': [13, 116, 105],
    '--accent-hover': [13, 116, 105],
    '--accent-pressed': [13, 116, 105],
    '--accent-disabled': [13, 116, 105],
    '--accent-disabled-text': [255, 255, 255],
    '--accent-soft': [232, 248, 244],
    '--on-accent': [255, 255, 255],
    '--danger': [185, 28, 28],
    '--success': [22, 101, 52],
    '--success-soft': [220, 252, 231],
    '--warning': [146, 64, 14],
    '--warning-soft': [255, 251, 235],
    '--info': [29, 78, 216],
    '--info-soft': [232, 240, 254],
    '--favorite': [146, 64, 14],
    '--on-danger': [255, 255, 255],
    '--overlay': [15, 23, 42],
  };
  for (const [token, rgb] of Object.entries(expectedLight)) {
    assert.deepEqual(lightTokens(token), rgb, `light ${token}`);
  }
  assert.deepEqual(lightTokens('--atmosphere'), paletteTokens('--l3'));

  // Every light page block remains a plain RGB triplet palette.
  for (const [key, declarations] of pageBlocks.light) {
    for (const [token, value] of declarations) {
      assert.match(value, /^\d{1,3} \d{1,3} \d{1,3}$/, `light ${key} ${token}`);
    }
  }
});

test('dark mode implements the charcoal, teal, semantic and code palettes exactly', () => {
  const expectedDark = {
    '--bg': [19, 20, 21],
    '--surface': [30, 32, 34],
    '--surface-2': [36, 39, 42],
    '--surface-hover': [39, 42, 45],
    '--surface-sidebar': [24, 26, 28],
    '--border': [60, 64, 69],
    '--divider': [52, 56, 61],
    '--border-control': [138, 151, 173],
    '--focus-ring': [63, 199, 180],
    '--text': [236, 237, 239],
    '--heading': [240, 241, 243],
    '--text-secondary': [205, 209, 215],
    '--muted': [179, 184, 194],
    '--placeholder': [164, 171, 182],
    '--text-disabled': [146, 154, 166],
    '--accent': [63, 199, 180],
    '--accent-hover': [111, 220, 205],
    '--accent-pressed': [47, 174, 156],
    '--accent-soft': [18, 59, 53],
    '--on-accent': [7, 32, 28],
    '--accent-disabled': [40, 82, 76],
    '--accent-disabled-text': [191, 207, 204],
    '--danger': [242, 160, 160],
    '--danger-soft': [59, 29, 34],
    '--danger-hover': [247, 180, 180],
    '--danger-pressed': [230, 140, 140],
    '--on-danger': [26, 10, 10],
    '--success': [110, 220, 152],
    '--success-soft': [20, 51, 36],
    '--warning': [244, 192, 78],
    '--warning-soft': [57, 44, 20],
    '--info': [157, 197, 237],
    '--info-soft': [32, 46, 58],
    '--favorite': [244, 192, 78],
    '--overlay': [8, 9, 11],
    '--shadow-color': [5, 6, 8],
    '--atmosphere': [63, 199, 180],
  };
  for (const [token, rgb] of Object.entries(expectedDark)) {
    assert.deepEqual(darkTokens(token), rgb, `dark ${token}`);
  }

  // Global dark tokens reference central charcoal primitives rather than literals.
  for (const [token, value] of darkRoot) {
    assert.match(value, /^var\(--dc-[a-z0-9-]+\)$/, `dark ${token} should reference a --dc-* primitive`);
    const referenced = value.match(/^var\((--[a-z0-9-]+)\)$/)[1];
    assert.ok(paletteRoot.has(referenced), `dark ${token} references missing primitive ${referenced}`);
  }

  // Dark mode avoids pure black/white, including overlays, text and primitives.
  for (const [token, value] of paletteRoot) {
    if (!token.startsWith('--dc-')) continue;
    const rgb = parseRgb(value, `palette ${token}`);
    assert.notDeepEqual(rgb, [0, 0, 0], `${token} must not be pure black`);
    assert.notDeepEqual(rgb, [255, 255, 255], `${token} must not be pure white`);
  }
  for (const [token, rgb] of Object.entries(expectedDark)) {
    assert.notDeepEqual(rgb, [0, 0, 0], `${token} must not be pure black`);
    assert.notDeepEqual(rgb, [255, 255, 255], `${token} must not be pure white`);
  }

  // Semantic and accent families are independent of every page family.
  for (const [key] of Object.entries(PAGES)) {
    const D = rgbPages.dark.get(key);
    assert.notDeepEqual(D['--pg'], expectedDark['--accent'], `${key}: identity must not reuse brand accent`);
  }
});

test('syntax highlighting and code surfaces use the dark code palette while light code stays unchanged', () => {
  const requiredCodeTokens = [
    '--code-bg',
    '--code-header',
    '--code-border',
    '--code-text',
    '--code-muted',
    '--code-success',
    '--syn-keyword',
    '--syn-control',
    '--syn-string',
    '--syn-number',
    '--syn-comment',
    '--syn-function',
    '--syn-type',
    '--syn-variable',
    '--syn-annotation',
    '--syn-punct',
    '--lang-java',
    '--lang-sql',
    '--lang-python',
    '--lang-js',
    '--lang-bash',
  ];
  for (const token of requiredCodeTokens) {
    assert.ok(tokensRoot.has(token), `missing semantic/code token ${token}`);
  }

  // Light code tokens stay exactly as they were.
  assert.deepEqual(lightTokens('--code-bg'), [15, 23, 42]);
  assert.deepEqual(lightTokens('--code-header'), [15, 23, 42]);
  assert.deepEqual(lightTokens('--code-border'), [15, 23, 42]);
  assert.deepEqual(lightTokens('--code-text'), [226, 232, 240]);
  assert.deepEqual(lightTokens('--code-muted'), [148, 163, 184]);

  const expectedCode = {
    '--code-bg': [17, 19, 21],
    '--code-header': [25, 28, 32],
    '--code-border': [52, 56, 62],
    '--code-text': [227, 230, 235],
    '--code-muted': [147, 156, 168],
    '--syn-keyword': [201, 167, 245],
    '--syn-control': [201, 167, 245],
    '--syn-string': [168, 213, 162],
    '--syn-number': [237, 185, 133],
    '--syn-comment': [155, 167, 180],
    '--syn-function': [141, 214, 205],
    '--syn-type': [228, 197, 140],
    '--syn-variable': [227, 230, 235],
    '--syn-annotation': [228, 197, 140],
    '--syn-punct': [215, 220, 227],
  };
  for (const [token, rgb] of Object.entries(expectedCode)) {
    assert.deepEqual(darkTokens(token), rgb, token);
  }

  // Page blocks never declare code, syntax or context tokens.
  for (const mode of ['light', 'dark']) {
    for (const [key, declarations] of pageBlocks[mode]) {
      for (const token of declarations.keys()) {
        assert.match(token, /^--pg/, `${mode} ${key} must not override ${token}`);
        assert.ok(!requiredCodeTokens.includes(token));
      }
    }
  }

  // Code is distinct from every page background and never page-derived.
  for (const [key] of Object.entries(PAGES)) {
    for (const mode of ['light', 'dark']) {
      const bg = rgbPages[mode].get(key)['--pg-bg'];
      assert.notDeepEqual(bg, mode === 'light' ? [15, 23, 42] : [17, 19, 21], 'code surface distinct');
      assert.notDeepEqual(bg, darkTokens('--code-bg'));
    }
  }

  // Code readability: body text >= 7:1, every syntax tone and muted label >= 4.5:1.
  const codeBg = darkTokens('--code-bg');
  const codeHeader = darkTokens('--code-header');
  for (const [name, bg] of [['bg', codeBg], ['header', codeHeader]]) {
    assert.ok(contrast(darkTokens('--code-text'), bg) >= 7, `code text/${name}`);
    assert.ok(contrast(darkTokens('--code-muted'), bg) >= 4.5, `code muted/${name}`);
    for (const token of [
      '--syn-keyword',
      '--syn-control',
      '--syn-string',
      '--syn-number',
      '--syn-comment',
      '--syn-function',
      '--syn-type',
      '--syn-variable',
      '--syn-annotation',
      '--syn-punct',
    ]) {
      assert.ok(
        contrast(darkTokens(token), bg) >= 4.5,
        `dark ${token} on code ${name} is ${contrast(darkTokens(token), bg).toFixed(2)}:1`,
      );
    }
  }

  assert.match(codeCss, /\.dark \.code-shell pre\s*\{[\s\S]*--code-header/);
  assert.match(codeCss, /\.dark \.code-shell pre\s*\{[\s\S]*--code-border/);
});

test('every configured page has complete light + dark identity blocks and no stale pages', () => {
  const expectedKeys = Object.keys(PAGES).sort();
  assert.deepEqual([...pageBlocks.light.keys()].sort(), expectedKeys);
  assert.deepEqual([...pageBlocks.dark.keys()].sort(), expectedKeys);

  for (const key of expectedKeys) {
    const lightDeclarations = pageBlocks.light.get(key);
    assert.deepEqual(
      [...lightDeclarations.keys()].sort(),
      [...LIGHT_PAGE_TOKENS].sort(),
      `light ${key} must declare exactly all light page role tokens`,
    );
    for (const token of LIGHT_PAGE_TOKENS) {
      assert.match(
        lightDeclarations.get(token),
        /^\d{1,3} \d{1,3} \d{1,3}$/,
        `light ${key} ${token} should be an RGB triplet`,
      );
    }

    const darkDeclarations = pageBlocks.dark.get(key);
    assert.deepEqual(
      [...darkDeclarations.keys()].sort(),
      [...DARK_PAGE_TOKENS].sort(),
      `dark ${key} must declare exactly all dark page role tokens`,
    );
    for (const [token, value] of darkDeclarations) {
      assert.match(
        value,
        /^var\(--(?:dk|dc)-[a-z0-9-]+\)$/,
        `dark ${key} ${token} should reference a central dark primitive`,
      );
      const referenced = value.match(/^var\((--[a-z0-9-]+)\)$/)[1];
      assert.ok(paletteRoot.has(referenced), `dark ${key} ${token} references missing ${referenced}`);
      assert.deepEqual(
        rgbPages.dark.get(key)[token],
        resolveValue(paletteTokensRaw(referenced), paletteRoot, [], `palette ${referenced}`),
      );
    }
  }

  // Light/dark fallback root declarations cover the new page-card roles.
  for (const token of ['--pg-card', '--pg-surface', '--pg-input']) {
    assert.ok(identitiesRoot.has(token), `missing fallback ${token} on :root`);
  }
  assert.deepEqual(parseRgb(identitiesRoot.get('--pg-card'), 'root --pg-card'), [252, 254, 255]);
  assert.deepEqual(parseRgb(identitiesRoot.get('--pg-surface'), 'root --pg-surface'), [238, 244, 248]);
  assert.deepEqual(parseRgb(identitiesRoot.get('--pg-input'), 'root --pg-input'), [247, 250, 252]);

  // The dark-only bridge remaps the shared component roles to page tokens.
  const bridge = extractBlock(identitiesCss, '.dark [data-page]');
  assert.equal(bridge.get('--bg'), 'var(--pg-bg)');
  assert.equal(bridge.get('--surface'), 'var(--pg-card)');
  assert.equal(bridge.get('--surface-2'), 'var(--pg-hover)');
  assert.equal(bridge.get('--surface-hover'), 'var(--pg-hover)');
  assert.equal(bridge.get('--border'), 'var(--pg-border)');

  // No legacy named page families or obsolete selectors survive.
  assert.doesNotMatch(
    identitiesCss,
    /--page-(teal|violet|blue|fuchsia|amber|orange|emerald|indigo|cyan|pink|gold|lime|sky|stone|rose|mint)/,
  );
  for (const key of ['progress', 'practice']) {
    assert.equal(pageBlocks.light.has(key), false, `stale page identity ${key}`);
    assert.equal(pageBlocks.dark.has(key), false, `stale dark identity ${key}`);
  }
});

function paletteTokensRaw(token) {
  const value = paletteRoot.get(token);
  assert.ok(value !== undefined, `unknown palette token ${token}`);
  return value;
}

// Approved neutral page surfaces coexist with the reading and specialty families.
const NEUTRAL_LEARNER_PAGES = new Set(['home', 'courses', 'module', 'question', 'search', 'favorites', 'revision']);
const NEUTRAL_TARGET = {
  bg: [19, 20, 21], sidebar: [24, 26, 28], card: [30, 32, 34], elevated: [36, 39, 42],
  hover: [39, 42, 45], border: [60, 64, 69], id: [236, 237, 239], line: [192, 196, 204],
};

test('dark neutral, reading, admin and sign-in palettes match their approved targets', () => {
  const heading = darkTokens('--heading');
  for (const [key, familyTarget] of Object.entries(DARK_LEARNER_TARGETS)) {
    const target = NEUTRAL_LEARNER_PAGES.has(key) ? NEUTRAL_TARGET : familyTarget;
    const D = rgbPages.dark.get(key);
    assert.deepEqual(D['--pg-bg'], target.bg, `${key} bg`);
    assert.deepEqual(D['--pg-bg-2'], target.bg, `${key} bg-2`);
    assert.deepEqual(D['--pg-grad-start'], target.sidebar, `${key} grad-start`);
    assert.deepEqual(D['--pg-grad-end'], target.sidebar, `${key} grad-end`);
    assert.deepEqual(D['--pg-header-bg'], target.sidebar, `${key} header`);
    assert.deepEqual(D['--pg-soft'], target.sidebar, `${key} soft`);
    assert.deepEqual(D['--pg-section'], target.bg, `${key} section`);
    assert.deepEqual(D['--pg-sidebar-bg'], target.sidebar, `${key} sidebar`);
    assert.deepEqual(D['--pg-hover'], target.hover, `${key} hover`);
    assert.deepEqual(D['--pg-border'], target.border, `${key} border`);
    assert.deepEqual(D['--pg-card'], target.card, `${key} card`);
    assert.deepEqual(D['--pg-surface'], target.elevated, `${key} elevated`);
    assert.deepEqual(D['--pg-input'], target.sidebar, `${key} input`);
    assert.deepEqual(D['--pg'], target.id, `${key} identity`);
    assert.deepEqual(D['--pg-line'], target.line ?? target.id, `${key} page line`);
    assert.deepEqual(D['--pg-ink'], heading, `${key} ink`);
  }

  const signIn = rgbPages.dark.get('sign-in');
  const T = { ...NEUTRAL_TARGET, bgEnd: NEUTRAL_TARGET.bg };
  assert.deepEqual(signIn['--pg-bg'], T.bg);
  assert.deepEqual(signIn['--pg-bg-2'], T.bgEnd);
  assert.deepEqual(signIn['--pg-grad-start'], T.sidebar);
  assert.deepEqual(signIn['--pg-grad-end'], T.sidebar);
  assert.deepEqual(signIn['--pg-header-bg'], T.sidebar);
  assert.deepEqual(signIn['--pg-soft'], T.sidebar);
  assert.deepEqual(signIn['--pg-sidebar-bg'], T.sidebar);
  assert.deepEqual(signIn['--pg-input'], T.sidebar);
  assert.deepEqual(signIn['--pg-card'], T.card);
  assert.deepEqual(signIn['--pg-surface'], T.elevated);
  assert.deepEqual(signIn['--pg-hover'], T.hover);
  assert.deepEqual(signIn['--pg-border'], T.border);
  assert.deepEqual(signIn['--pg'], T.id);
  assert.deepEqual(signIn['--pg-line'], T.line);
  assert.deepEqual(signIn['--pg-ink'], heading);

  for (const key of ADMIN_PAGES) {
    const D = rgbPages.dark.get(key);
    const foundation = key === 'admin-dashboard'
      ? { ...ADMIN_FOUNDATION, bg: NEUTRAL_TARGET.bg, sidebar: NEUTRAL_TARGET.sidebar, hover: NEUTRAL_TARGET.hover, border: NEUTRAL_TARGET.border }
      : ADMIN_FOUNDATION;
    assert.deepEqual(D['--pg-bg'], foundation.bg, `${key} bg`);
    assert.deepEqual(D['--pg-bg-2'], foundation.bg, `${key} bg-2`);
    assert.deepEqual(D['--pg-grad-start'], foundation.sidebar, `${key} grad-start`);
    assert.deepEqual(D['--pg-grad-end'], foundation.sidebar, `${key} grad-end`);
    assert.deepEqual(D['--pg-header-bg'], foundation.sidebar, `${key} header`);
    assert.deepEqual(D['--pg-soft'], foundation.sidebar, `${key} soft`);
    assert.deepEqual(D['--pg-section'], foundation.bg, `${key} section`);
    assert.deepEqual(D['--pg-sidebar-bg'], foundation.sidebar, `${key} sidebar`);
    assert.deepEqual(D['--pg-hover'], foundation.hover, `${key} hover`);
    assert.deepEqual(D['--pg-border'], foundation.border, `${key} border`);
    assert.deepEqual(D['--pg-card'], foundation.card, `${key} card`);
    assert.deepEqual(D['--pg-surface'], foundation.elevated, `${key} elevated`);
    assert.deepEqual(D['--pg-input'], ADMIN_FOUNDATION.sidebar, `${key} input`);
    assert.deepEqual(D['--pg'], DARK_ADMIN_IDS[key], `${key} identity`);
    assert.deepEqual(D['--pg-line'], DARK_ADMIN_IDS[key], `${key} page line`);
    assert.deepEqual(D['--pg-ink'], heading, `${key} ink`);
  }
});

test('neutral learner pages share a foundation; specialty and admin identities stay distinct', () => {
  assert.deepEqual([...LEARNER_PAGES].sort(), [...Object.keys(DARK_LEARNER_TARGETS)].sort());
  assert.deepEqual([...ADMIN_PAGES].sort(), [...Object.keys(DARK_ADMIN_IDS)].sort());

  const learnerIdentities = new Set();
  const learnerFamilies = new Set();
  for (const key of LEARNER_PAGES.filter(key => !NEUTRAL_LEARNER_PAGES.has(key))) {
    const D = rgbPages.dark.get(key);
    const identityKey = D['--pg'].join(' ');
    assert.ok(!learnerIdentities.has(identityKey), `${key}: duplicate learner identity ${hex(D['--pg'])}`);
    learnerIdentities.add(identityKey);

    const familyKey = ['--pg-bg', '--pg-sidebar-bg', '--pg-card', '--pg-hover', '--pg-border']
      .map((token) => D[token].join(' '))
      .join('|');
    assert.ok(!learnerFamilies.has(familyKey), `${key}: duplicate learner surface family`);
    learnerFamilies.add(familyKey);
  }

  const adminIdentities = new Set();
  for (const key of ADMIN_PAGES) {
    const D = rgbPages.dark.get(key);
    const identityKey = D['--pg'].join(' ');
    assert.ok(!adminIdentities.has(identityKey), `${key}: duplicate admin identity ${hex(D['--pg'])}`);
    adminIdentities.add(identityKey);
    assert.deepEqual(D['--pg-line'], D['--pg'], `${key}: page line follows identity`);
  }

  // Admin pages differ only by identity tokens; the foundation is identical.
  const foundationTokens = [
    '--pg-bg',
    '--pg-bg-2',
    '--pg-grad-start',
    '--pg-grad-end',
    '--pg-header-bg',
    '--pg-soft',
    '--pg-section',
    '--pg-sidebar-bg',
    '--pg-hover',
    '--pg-border',
    '--pg-card',
    '--pg-surface',
    '--pg-input',
    '--pg-ink',
  ];
  const sharedAdminPages = ADMIN_PAGES.filter(key => key !== 'admin-dashboard');
  const baseline = rgbPages.dark.get(sharedAdminPages[0]);
  for (const key of sharedAdminPages.slice(1)) {
    const D = rgbPages.dark.get(key);
    for (const token of foundationTokens) {
      assert.deepEqual(D[token], baseline[token], `${key} ${token} should match shared admin foundation`);
    }
  }
});

test('dark surfaces follow the required luminance hierarchy', () => {
  for (const key of Object.keys(PAGES)) {
    const D = rgbPages.dark.get(key);
    const bg = luminance(D['--pg-bg']);
    const sidebar = luminance(D['--pg-sidebar-bg']);
    const header = luminance(D['--pg-header-bg']);
    const card = luminance(D['--pg-card']);
    const elevated = luminance(D['--pg-surface']);
    const hover = luminance(D['--pg-hover']);

    assert.deepEqual(D['--pg-header-bg'], D['--pg-sidebar-bg'], `${key}: header equals sidebar tone`);
    assert.deepEqual(D['--pg-soft'], D['--pg-sidebar-bg'], `${key}: soft equals sidebar tone`);
    assert.ok(bg < sidebar, `${key}: background ${hex(D['--pg-bg'])} must be darker than sidebar ${hex(D['--pg-sidebar-bg'])}`);
    assert.ok(header === sidebar, `${key}: header luminance equals sidebar`);
    assert.ok(sidebar < card, `${key}: sidebar must be darker than card ${hex(D['--pg-card'])}`);
    assert.ok(card < elevated, `${key}: card must be darker than elevated ${hex(D['--pg-surface'])}`);
    assert.ok(elevated < hover, `${key}: elevated must be darker than hover ${hex(D['--pg-hover'])}`);
  }
});

test('blue-channel safeguard holds for standard dark page and global surfaces', () => {
  function assertSafeguard(label, rgb) {
    const limit = Math.max(rgb[0], rgb[1]) + 12;
    assert.ok(
      rgb[2] <= limit,
      `${label} ${hex(rgb)} has blue ${rgb[2]} above max(red, green) + 12 = ${limit}`,
    );
  }

  const globalSurfaces = {
    '--bg': darkTokens('--bg'),
    '--surface': darkTokens('--surface'),
    '--surface-2': darkTokens('--surface-2'),
    '--surface-hover': darkTokens('--surface-hover'),
    '--surface-sidebar': darkTokens('--surface-sidebar'),
    '--border': darkTokens('--border'),
    '--divider': darkTokens('--divider'),
  };
  for (const [token, rgb] of Object.entries(globalSurfaces)) {
    assertSafeguard(`global ${token}`, rgb);
  }

  for (const key of Object.keys(PAGES)) {
    const D = rgbPages.dark.get(key);
    for (const token of BLUE_SURFACE_TOKENS) {
      assertSafeguard(`${key} ${token}`, D[token]);
    }
  }
});

test('light identities remain subtle and dark identities stay separated from page backgrounds', () => {
  const lightSurface = lightTokens('--surface');

  for (const key of Object.keys(PAGES)) {
    const L = rgbPages.light.get(key);
    const D = rgbPages.dark.get(key);

    assert.notDeepEqual(L['--pg-bg'], [255, 255, 255], `${key}: light page bg must be tinted`);
    assert.notDeepEqual(L['--pg-bg'], lightSurface, `${key}: page bg distinct from cards`);
    assert.notDeepEqual(L['--pg-header-bg'], L['--pg-bg'], `${key}: light header tinted`);
    assert.notDeepEqual(L['--pg-sidebar-bg'], L['--pg-bg'], `${key}: light sidebar separated`);
    assert.ok(luminance(L['--pg-bg']) < luminance(lightSurface), `${key}: light cards brighter than page`);

    for (const [name, rgb] of Object.entries(L)) {
      assert.notDeepEqual(rgb, [0, 0, 0], `${key} light ${name} not black`);
      assert.notDeepEqual(rgb, [255, 255, 255], `${key} light ${name} not pure white`);
    }
    for (const [name, rgb] of Object.entries(D)) {
      assert.notDeepEqual(rgb, [0, 0, 0], `${key} dark ${name} not black`);
      assert.notDeepEqual(rgb, [255, 255, 255], `${key} dark ${name} not pure white`);
    }

    assert.ok(
      luminance(D['--pg-sidebar-bg']) < luminance(D['--pg-card']),
      `${key}: dark card must rise above sidebar`,
    );
    assert.ok(
      maxChannelDelta(D['--pg-sidebar-bg'], D['--pg-bg']) >= 4,
      `${key}: dark sidebar ${hex(D['--pg-sidebar-bg'])} too close to page ${hex(D['--pg-bg'])}`,
    );
    assert.ok(
      maxChannelDelta(D['--pg-header-bg'], D['--pg-bg']) >= 4,
      `${key}: dark header ${hex(D['--pg-header-bg'])} too close to page ${hex(D['--pg-bg'])}`,
    );
    assert.ok(
      maxChannelDelta(D['--pg-grad-start'], D['--pg-bg']) >= 4,
      `${key}: dark gradient start must be visible`,
    );
    assert.ok(
      maxChannelDelta(L['--pg-header-bg'], L['--pg-bg']) >= 4,
      `${key}: light header must be visible`,
    );
  }
});

test('computed WCAG contrast passes for page chrome, controls, brand, statuses, buttons and code in both themes', () => {
  const failures = [];
  function check(label, fg, bg, min) {
    const ratio = contrast(fg, bg);
    if (ratio + 1e-9 < min) {
      failures.push(`${label}: ${hex(fg)} on ${hex(bg)} = ${ratio.toFixed(2)}:1 (needs ${min})`);
    }
  }

  const semanticModes = {
    light: {
      tokens: lightTokens,
      surfaces: {
        surface: lightTokens('--surface'),
        bg: lightTokens('--bg'),
        surface2: lightTokens('--surface-2'),
      },
    },
    dark: {
      tokens: darkTokens,
      surfaces: {
        surface: darkTokens('--surface'),
        bg: darkTokens('--bg'),
        surface2: darkTokens('--surface-2'),
        surfaceHover: darkTokens('--surface-hover'),
      },
    },
  };

  // Shared semantic text, links, buttons and status tones on global surfaces.
  for (const [mode, { tokens, surfaces }] of Object.entries(semanticModes)) {
    const text = tokens('--text');
    const heading = tokens('--heading');
    const secondary = tokens('--text-secondary');
    const muted = tokens('--muted');
    const placeholder = tokens('--placeholder');
    const disabled = tokens('--text-disabled');
    const accent = tokens('--accent');
    const danger = tokens('--danger');
    const success = tokens('--success');
    const warning = tokens('--warning');
    const info = tokens('--info');
    const favorite = tokens('--favorite');
    const onAccent = tokens('--on-accent');
    const onDanger = tokens('--on-danger');
    const warningSoft = tokens('--warning-soft');
    const successSoft = tokens('--success-soft');
    const infoSoft = tokens('--info-soft');

    for (const [name, bg] of Object.entries(surfaces)) {
      check(`${mode} text/${name}`, text, bg, 7);
      check(`${mode} heading/${name}`, heading, bg, 7);
      check(`${mode} secondary/${name}`, secondary, bg, 4.5);
      check(`${mode} muted/${name}`, muted, bg, 4.5);
      check(`${mode} placeholder/${name}`, placeholder, bg, 4.5);
      check(`${mode} disabled/${name}`, disabled, bg, 4.5);
      check(`${mode} accent/${name}`, accent, bg, 4.5);
      check(`${mode} accent-soft text`, accent, tokens('--accent-soft'), 4.5);
      for (const [statusName, status] of Object.entries({ danger, success, warning, info, favorite })) {
        check(`${mode} ${statusName}/${name}`, status, bg, 4.5);
        check(`${mode} ${statusName} tint/${name}`, status, blend(status, bg, 0.1), 4.5);
      }
    }
    check(`${mode} on-accent/accent`, onAccent, accent, 4.5);
    check(`${mode} on-danger/danger`, onDanger, danger, 4.5);
    check(`${mode} warning/warning-soft`, warning, warningSoft, 4.5);
    check(`${mode} success/success-soft`, success, successSoft, 4.5);
    check(`${mode} info/info-soft`, info, infoSoft, 4.5);
  }

  const lightControl = lightTokens('--border-control');
  const darkControl = darkTokens('--border-control');
  const lightGlobal = [lightTokens('--surface'), lightTokens('--bg'), lightTokens('--surface-2')];
  const darkGlobal = [
    darkTokens('--surface'),
    darkTokens('--bg'),
    darkTokens('--surface-2'),
    darkTokens('--surface-hover'),
  ];

  for (const [name, bg] of lightGlobal.map((v, i) => [`L${i}`, v])) {
    check(`light control border/${name}`, lightControl, bg, 3);
  }
  for (const [name, bg] of darkGlobal.map((v, i) => [`D${i}`, v])) {
    check(`dark control border/${name}`, darkControl, bg, 3);
  }

  // Dark button and focus state tokens.
  const darkOnAccent = darkTokens('--on-accent');
  check('dark on-accent/accent', darkOnAccent, darkTokens('--accent'), 4.5);
  check('dark on-accent/accent-hover', darkOnAccent, darkTokens('--accent-hover'), 4.5);
  check('dark on-accent/accent-pressed', darkOnAccent, darkTokens('--accent-pressed'), 4.5);
  check(
    'dark accent-disabled-text/accent-disabled',
    darkTokens('--accent-disabled-text'),
    darkTokens('--accent-disabled'),
    4.5,
  );
  check('dark focus-ring/surface', darkTokens('--focus-ring'), darkTokens('--surface'), 3);
  check('dark focus-ring/hover', darkTokens('--focus-ring'), darkTokens('--surface-hover'), 3);
  const darkOnDanger = darkTokens('--on-danger');
  check('dark on-danger/danger', darkOnDanger, darkTokens('--danger'), 4.5);
  check('dark on-danger/danger-hover', darkOnDanger, darkTokens('--danger-hover'), 4.5);
  check('dark on-danger/danger-pressed', darkOnDanger, darkTokens('--danger-pressed'), 4.5);
  check('dark danger/danger-soft', darkTokens('--danger'), darkTokens('--danger-soft'), 4.5);
  check('dark danger-hover/danger-soft', darkTokens('--danger-hover'), darkTokens('--danger-soft'), 4.5);
  check(
    'dark secondary-button text/card',
    darkTokens('--text'),
    darkTokens('--surface'),
    7,
  );
  check(
    'dark secondary-button hover text/raised',
    darkTokens('--text'),
    darkTokens('--surface-hover'),
    7,
  );

  for (const key of Object.keys(PAGES)) {
    const L = rgbPages.light.get(key);
    const D = rgbPages.dark.get(key);

    for (const [mode, P, tokens, control, globals] of [
      ['light', L, lightTokens, lightControl, lightGlobal],
      ['dark', D, darkTokens, darkControl, darkGlobal],
    ]) {
      const text = tokens('--text');
      const heading = tokens('--heading');
      const secondary = tokens('--text-secondary');
      const muted = tokens('--muted');
      const placeholder = tokens('--placeholder');
      const disabled = tokens('--text-disabled');
      const accent = tokens('--accent');
      const ink = P['--pg-ink'];
      const pg = P['--pg'];
      const actualSurface = mode === 'dark' ? P['--pg-card'] : tokens('--surface');

      const surfaces = {
        bg: P['--pg-bg'],
        bg2: P['--pg-bg-2'],
        gradStart: P['--pg-grad-start'],
        gradEnd: P['--pg-grad-end'],
        header: P['--pg-header-bg'],
        soft: P['--pg-soft'],
        section: P['--pg-section'],
        sidebar: P['--pg-sidebar-bg'],
        hover: P['--pg-hover'],
      };
      if (mode === 'dark') {
        surfaces.card = P['--pg-card'];
        surfaces.elevated = P['--pg-surface'];
        surfaces.input = P['--pg-input'];
      }

      for (const [name, bg] of Object.entries(surfaces)) {
        check(`${key} ${mode} text/${name}`, text, bg, 7);
        check(`${key} ${mode} text80/${name}`, blend(text, bg, 0.8), bg, 4.5);
        check(`${key} ${mode} heading/${name}`, heading, bg, 7);
        check(`${key} ${mode} secondary/${name}`, secondary, bg, 4.5);
        check(`${key} ${mode} muted/${name}`, muted, bg, 4.5);
        check(`${key} ${mode} placeholder/${name}`, placeholder, bg, 4.5);
        check(`${key} ${mode} disabled/${name}`, disabled, bg, 4.5);
        check(`${key} ${mode} ink/${name}`, ink, bg, 7);
        check(`${key} ${mode} ink80/${name}`, blend(ink, bg, 0.8), bg, 4.5);
        check(`${key} ${mode} control border/${name}`, control, bg, 3);
        for (const globalBg of globals) check(`${key} ${mode} control border on global card`, control, globalBg, 3);
        if (mode === 'dark') {
          for (const [statusName, status] of Object.entries({
            danger: tokens('--danger'),
            success: tokens('--success'),
            warning: tokens('--warning'),
            info: tokens('--info'),
            favorite: tokens('--favorite'),
          })) {
            check(`${key} ${mode} ${statusName}/${name}`, status, bg, 4.5);
            check(`${key} ${mode} ${statusName} tint/${name}`, status, blend(status, bg, 0.1), 4.5);
          }
        }
      }

      // Identity accent is used for active mobile tab/page icons/hover text.
      for (const name of ['bg', 'header', 'soft', 'section', 'sidebar', 'hover']) {
        check(`${key} ${mode} pg/${name}`, pg, surfaces[name], 4.5);
      }
      if (mode === 'dark') {
        for (const name of ['card', 'elevated', 'input']) {
          check(`${key} ${mode} pg/${name}`, pg, surfaces[name], 4.5);
          check(`${key} ${mode} accent/${name}`, accent, surfaces[name], 4.5);
        }
      }

      // Brand action/link accent on page surroundings where links can appear.
      for (const [name, bg] of Object.entries(surfaces)) {
        check(`${key} ${mode} accent/${name}`, accent, bg, 4.5);
      }

      // Sidebar: base plus top radial overlay, active row (header tint) and hover.
      const sidebarTop = blend(surfaces.gradStart, surfaces.sidebar, 0.28);
      check(`${key} ${mode} text/sidebar-top`, text, sidebarTop, 7);
      check(`${key} ${mode} text80/sidebar-top`, blend(text, sidebarTop, 0.8), sidebarTop, 4.5);
      check(`${key} ${mode} muted/sidebar-top`, muted, sidebarTop, 4.5);
      check(`${key} ${mode} text80/hover`, blend(text, surfaces.hover, 0.8), surfaces.hover, 4.5);
      check(`${key} ${mode} text80/soft`, blend(text, surfaces.soft, 0.8), surfaces.soft, 4.5);
      check(`${key} ${mode} ink/soft-active`, ink, surfaces.soft, 4.5);

      // Shell background composites (radial overlays over page background).
      const shellStart = blend(surfaces.gradStart, surfaces.bg, 0.72);
      const shellEnd = blend(surfaces.gradEnd, surfaces.bg, 0.62);
      for (const [name, bg] of Object.entries({ shellStart, shellEnd })) {
        check(`${key} ${mode} text/${name}`, text, bg, 7);
        check(`${key} ${mode} muted/${name}`, muted, bg, 4.5);
        check(`${key} ${mode} ink80/${name}`, blend(ink, bg, 0.8), bg, 4.5);
      }

      // Page header band: header base + radial/linear tint; icon tile is
      // surface at 72% over the header tint and must still show --pg.
      const headerTint = blend(surfaces.gradStart, surfaces.header, 0.35);
      const headerRight = surfaces.section;
      for (const [name, bg] of Object.entries({ header: surfaces.header, headerTint, headerRight })) {
        check(`${key} ${mode} ink/header-band-${name}`, ink, bg, 7);
        check(`${key} ${mode} ink80/header-band-${name}`, blend(ink, bg, 0.8), bg, 4.5);
        check(`${key} ${mode} pg/tile-${name}`, pg, blend(actualSurface, bg, 0.72), 3);
      }

      // Mobile header/nav translucent header over page background.
      const mobileHeader = blend(surfaces.header, surfaces.bg, 0.96);
      const mobileNav = mobileHeader;
      check(`${key} ${mode} muted/mobile-header`, muted, mobileHeader, 4.5);
      check(`${key} ${mode} text/mobile-header`, text, mobileHeader, 7);
      check(`${key} ${mode} pg/mobile-nav-active`, pg, mobileNav, 4.5);
      check(`${key} ${mode} muted/mobile-nav`, muted, mobileNav, 4.5);
      const mobileTabHover = blend(surfaces.hover, mobileNav, 0.65);
      check(`${key} ${mode} muted/mobile-tab-hover`, muted, mobileTabHover, 4.5);
      check(`${key} ${mode} pg/mobile-tab-hover`, pg, mobileTabHover, 4.5);

      // Admin mode strip gradient and admin list row hover over a card.
      const stripMid = blend(surfaces.section, surfaces.header, 0.5);
      const stripEnd = blend(surfaces.gradStart, surfaces.section, 0.5);
      for (const [name, bg] of Object.entries({ stripMid, stripEnd })) {
        check(`${key} ${mode} ink/strip-${name}`, ink, bg, 7);
        check(`${key} ${mode} ink80/strip-${name}`, blend(ink, bg, 0.8), bg, 4.5);
      }
      const listHover = blend(surfaces.hover, actualSurface, 0.6);
      check(`${key} ${mode} text/list-hover`, text, listHover, 7);
      check(`${key} ${mode} muted/list-hover`, muted, listHover, 4.5);
      check(`${key} ${mode} accent/list-hover`, accent, listHover, 4.5);

      // Auth page full-surface gradient composites.
      const authStart = blend(surfaces.gradStart, surfaces.bg, 0.86);
      const authEnd = blend(surfaces.gradEnd, surfaces.bg2, 0.82);
      for (const [name, bg] of Object.entries({ authStart, authEnd })) {
        check(`${key} ${mode} text/auth-${name}`, text, bg, 7);
        check(`${key} ${mode} muted/auth-${name}`, muted, bg, 4.5);
      }
      check(`${key} ${mode} accent/auth-card`, accent, actualSurface, 4.5);
      if (mode === 'dark') {
        check(`${key} ${mode} placeholder/auth-card`, placeholder, surfaces.input, 4.5);
        check(`${key} ${mode} control border/input`, control, surfaces.input, 3);
      }
    }
  }

  assert.deepEqual(failures, [], `Contrast failures:\n${failures.join('\n')}`);
});
