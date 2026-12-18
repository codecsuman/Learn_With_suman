import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PAGES } from '../src/config/pages.js';

const STYLES = new URL('../src/styles/', import.meta.url);
const PAGE_TOKENS = [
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

function makeResolver(raw) {
  return function resolveColor(token, seen = []) {
    assert.ok(!seen.includes(token), `circular token reference: ${[...seen, token].join(' -> ')}`);
    const value = raw[token] ?? raw.get?.(token);
    assert.ok(value !== undefined, `unknown token ${token}`);
    const reference = String(value).match(/^var\((--[a-zA-Z0-9-]+)\)$/);
    if (reference) return resolveColor(reference[1], [...seen, token]);
    return parseRgb(value, token);
  };
}

const paletteCss = readStyle('themes/palette.css');
const lightCss = readStyle('themes/light.css');
const darkCss = readStyle('themes/dark.css');
const tokensCss = readStyle('tokens.css');
const identitiesCss = readStyle('pages/identities.css');

const paletteRoot = extractBlock(paletteCss, ':root');
const lightRoot = extractBlock(lightCss, ':root');
const darkRoot = extractBlock(darkCss, '.dark');
const tokensRoot = extractBlock(tokensCss, ':root');
const tokensDark = extractBlock(tokensCss, '.dark');

const lightTokens = makeResolver(new Map([...paletteRoot, ...lightRoot, ...tokensRoot]));
const darkTokens = makeResolver(new Map([...paletteRoot, ...darkRoot, ...tokensRoot, ...tokensDark]));
const paletteTokens = makeResolver(paletteRoot);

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
for (const mode of ['light', 'dark']) {
  for (const [key, declarations] of pageBlocks[mode]) {
    rgbPages[mode].set(
      key,
      Object.fromEntries(
        [...declarations].map(([token, value]) => [token, parseRgb(value, `${mode} ${key} ${token}`)]),
      ),
    );
  }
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

test('supplied L1–L4 / D1–D4 primitives and global accent/status tokens are exact', () => {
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
    '--border': [205, 219, 228],
    '--border-control': [115, 133, 153],
    '--text': [15, 23, 42],
    '--muted': [78, 93, 112],
    '--accent': [13, 116, 105],
    '--accent-soft': [232, 248, 244],
    '--on-accent': [255, 255, 255],
    '--danger': [185, 28, 28],
    '--success': [22, 101, 52],
    '--warning': [146, 64, 14],
    '--warning-soft': [255, 251, 235],
    '--favorite': [146, 64, 14],
    '--on-danger': [255, 255, 255],
    '--overlay': [15, 23, 42],
  };
  for (const [token, rgb] of Object.entries(expectedLight)) {
    assert.deepEqual(lightTokens(token), rgb, `light ${token}`);
  }
  assert.deepEqual(lightTokens('--atmosphere'), paletteTokens('--l3'));

  const expectedDark = {
    '--bg': [17, 29, 55],
    '--surface': [31, 52, 96],
    '--surface-2': [40, 62, 109],
    '--border': [62, 87, 139],
    '--border-control': [133, 151, 183],
    '--text': [239, 240, 244],
    '--muted': [173, 186, 210],
    '--accent': [45, 212, 191],
    '--accent-soft': [11, 58, 55],
    '--on-accent': [9, 19, 36],
    '--danger': [252, 165, 165],
    '--success': [74, 222, 128],
    '--warning': [251, 191, 36],
    '--warning-soft': [56, 42, 7],
    '--favorite': [251, 191, 36],
    '--on-danger': [9, 19, 36],
    '--overlay': [9, 18, 38],
  };
  for (const [token, rgb] of Object.entries(expectedDark)) {
    assert.deepEqual(darkTokens(token), rgb, `dark ${token}`);
  }
  assert.deepEqual(darkTokens('--atmosphere'), paletteTokens('--d3'));

  // Brand, status and favourite colours are not derived from any page family.
  assert.deepEqual(lightTokens('--accent'), [13, 116, 105]);
  assert.deepEqual(darkTokens('--accent'), [45, 212, 191]);
  assert.deepEqual(lightTokens('--danger'), [185, 28, 28]);
  assert.deepEqual(darkTokens('--danger'), [252, 165, 165]);

  // Dark mode avoids pure black/white, including overlays and text.
  for (const [name, value] of darkRoot) {
    if (!/^\d/.test(value)) continue;
    const rgb = parseRgb(value, `dark ${name}`);
    assert.notDeepEqual(rgb, [0, 0, 0], `${name} must not be pure black`);
    assert.notDeepEqual(rgb, [255, 255, 255], `${name} must not be pure white`);
  }
});

test('syntax highlighting and code surfaces remain intact and independent of page palettes', () => {
  const syntaxTokens = [
    '--code-bg',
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
  for (const token of syntaxTokens) {
    assert.ok(tokensRoot.has(token), `missing semantic/code token ${token}`);
  }
  assert.deepEqual(lightTokens('--code-bg'), [15, 23, 42]);
  assert.deepEqual(darkTokens('--code-bg'), [6, 12, 18]);

  // Even if a page somehow changed --code-bg, these checks guarantee page
  // blocks never declare code/syntax/context tokens.
  for (const mode of ['light', 'dark']) {
    for (const [key, declarations] of pageBlocks[mode]) {
      for (const token of declarations.keys()) {
        assert.match(token, /^--pg/, `${mode} ${key} must not override ${token}`);
        assert.ok(!syntaxTokens.includes(token));
      }
    }
  }

  for (const [key] of Object.entries(PAGES)) {
    for (const mode of ['light', 'dark']) {
      const bg = rgbPages[mode].get(key)['--pg-bg'];
      assert.notDeepEqual(bg, mode === 'light' ? [15, 23, 42] : [6, 12, 18], 'code surface distinct');
      assert.notDeepEqual(bg, darkTokens('--code-bg'));
    }
  }
});

test('every configured page has complete light + dark identity blocks and no stale pages', () => {
  const expectedKeys = Object.keys(PAGES).sort();
  assert.deepEqual([...pageBlocks.light.keys()].sort(), expectedKeys);
  assert.deepEqual([...pageBlocks.dark.keys()].sort(), expectedKeys);

  for (const key of expectedKeys) {
    for (const mode of ['light', 'dark']) {
      const declarations = pageBlocks[mode].get(key);
      assert.deepEqual(
        [...declarations.keys()].sort(),
        [...PAGE_TOKENS].sort(),
        `${mode} ${key} must declare exactly all page role tokens`,
      );
      for (const token of PAGE_TOKENS) {
        assert.match(
          declarations.get(token),
          /^\d{1,3} \d{1,3} \d{1,3}$/,
          `${mode} ${key} ${token} should be an RGB triplet`,
        );
      }
    }
  }

  // No legacy named page families or obsolete selectors survive.
  assert.doesNotMatch(identitiesCss, /--page-(teal|violet|blue|fuchsia|amber|orange|emerald|indigo|cyan|pink|gold|lime|sky|stone|rose|mint)/);
  for (const key of ['progress', 'practice']) {
    assert.equal(pageBlocks.light.has(key), false, `stale page identity ${key}`);
    assert.equal(pageBlocks.dark.has(key), false, `stale dark identity ${key}`);
  }
});

test('light identities are subtle surfaces and dark identities use layered navy foundations', () => {
  const lightSurface = lightTokens('--surface');
  const darkSurface = darkTokens('--surface');
  const darkSurface2 = darkTokens('--surface-2');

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

    assert.notDeepEqual(D['--pg-bg'], [0, 0, 0]);
    assert.notDeepEqual(D['--pg-bg'], darkSurface, `${key}: dark page distinct from cards`);
    assert.ok(
      luminance(D['--pg-bg']) < luminance(darkSurface),
      `${key}: dark cards (${hex(darkSurface)}) must rise above page (${hex(D['--pg-bg'])})`,
    );
    assert.ok(
      luminance(D['--pg-bg']) <= luminance(darkSurface2),
      `${key}: dark page below surface-2`,
    );
    assert.notEqual(D['--pg-sidebar-bg'].join(' '), D['--pg-bg'].join(' '), `${key}: dark sidebar separated`);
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

test('computed WCAG contrast passes for page chrome, controls, brand and statuses in both themes', () => {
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
      surfaces: { surface: lightTokens('--surface'), bg: lightTokens('--bg'), surface2: lightTokens('--surface-2') },
    },
    dark: {
      tokens: darkTokens,
      surfaces: { surface: darkTokens('--surface'), bg: darkTokens('--bg'), surface2: darkTokens('--surface-2') },
    },
  };

  // Shared semantic text, links, buttons and status tones on global surfaces.
  for (const [mode, { tokens, surfaces }] of Object.entries(semanticModes)) {
    const text = tokens('--text');
    const muted = tokens('--muted');
    const accent = tokens('--accent');
    const danger = tokens('--danger');
    const success = tokens('--success');
    const warning = tokens('--warning');
    const favorite = tokens('--favorite');
    const onAccent = tokens('--on-accent');
    const onDanger = tokens('--on-danger');
    const warningSoft = tokens('--warning-soft');

    for (const [name, bg] of Object.entries(surfaces)) {
      check(`${mode} text/${name}`, text, bg, 7);
      check(`${mode} muted/${name}`, muted, bg, 4.5);
      check(`${mode} accent/${name}`, accent, bg, 4.5);
      check(`${mode} accent-soft text`, accent, tokens('--accent-soft'), 4.5);
      for (const [statusName, status] of Object.entries({ danger, success, warning, favorite })) {
        check(`${mode} ${statusName}/${name}`, status, bg, 4.5);
        check(`${mode} ${statusName} tint/${name}`, status, blend(status, bg, 0.1), 4.5);
      }
    }
    check(`${mode} on-accent/accent`, onAccent, accent, 4.5);
    check(`${mode} on-danger/danger`, onDanger, danger, 4.5);
    check(`${mode} warning/warning-soft`, warning, warningSoft, 4.5);
  }

  const lightControl = lightTokens('--border-control');
  const darkControl = darkTokens('--border-control');
  const lightGlobal = [lightTokens('--surface'), lightTokens('--bg'), lightTokens('--surface-2')];
  const darkGlobal = [darkTokens('--surface'), darkTokens('--bg'), darkTokens('--surface-2')];

  for (const [name, bg] of lightGlobal.map((v, i) => [`L${i}`, v])) {
    check(`light control border/${name}`, lightControl, bg, 3);
  }
  for (const [name, bg] of darkGlobal.map((v, i) => [`D${i}`, v])) {
    check(`dark control border/${name}`, darkControl, bg, 3);
  }

  for (const key of Object.keys(PAGES)) {
    const L = rgbPages.light.get(key);
    const D = rgbPages.dark.get(key);

    for (const [mode, P, tokens, control, globals] of [
      ['light', L, lightTokens, lightControl, lightGlobal],
      ['dark', D, darkTokens, darkControl, darkGlobal],
    ]) {
      const text = tokens('--text');
      const muted = tokens('--muted');
      const accent = tokens('--accent');
      const ink = P['--pg-ink'];
      const pg = P['--pg'];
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

      for (const [name, bg] of Object.entries(surfaces)) {
        check(`${key} ${mode} text/${name}`, text, bg, 7);
        check(`${key} ${mode} text80/${name}`, blend(text, bg, 0.8), bg, 4.5);
        check(`${key} ${mode} muted/${name}`, muted, bg, 4.5);
        check(`${key} ${mode} ink/${name}`, ink, bg, 7);
        check(`${key} ${mode} ink80/${name}`, blend(ink, bg, 0.8), bg, 4.5);
        check(`${key} ${mode} control border/${name}`, control, bg, 3);
        for (const globalBg of globals) check(`${key} ${mode} control border on global card`, control, globalBg, 3);
      }

      // Identity accent is used for active mobile tab/page icons/hover text.
      for (const name of ['bg', 'header', 'soft', 'section', 'sidebar', 'hover']) {
        check(`${key} ${mode} pg/${name}`, pg, surfaces[name], 4.5);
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
        check(`${key} ${mode} pg/tile-${name}`, pg, blend(tokens('--surface'), bg, 0.72), 3);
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
      const listHover = blend(surfaces.hover, tokens('--surface'), 0.6);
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
      check(`${key} ${mode} accent/auth-card`, accent, tokens('--surface'), 4.5);
    }
  }

  assert.deepEqual(failures, [], `Contrast failures:\n${failures.join('\n')}`);
});
