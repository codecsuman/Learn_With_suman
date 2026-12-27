import { DIRECTIONS, EFFECTS, PAGE_KEYS, POSITIONS, presetsFor } from './backgrounds.js';
import { COLOR_PARTS, isHexColor } from './workspaceColors.js';

export const APPEARANCE_OPTIONS = {
  theme: ['light', 'dark', 'system'],
  fontSize: ['small', 'default', 'large', 'extra-large'],
  readingFontSize: ['small', 'default', 'large', 'extra-large'],
  readingLineHeight: ['compact', 'comfortable', 'relaxed'],
  density: ['compact', 'comfortable', 'spacious'],
  sidebar: ['remember', 'expanded', 'collapsed'],
  /** RGB triplet string, e.g. "63 199 180" (space-separated 0-255 values) */
  customColor: null,
  /** RGB triplet string for accent colour */
  accentColor: null,
  /** Integer -100 (darker) to 100 (lighter) adjusts the lightness of customColor */
  colorAdjustment: ['-100', '-50', '0', '50', '100'],
};
export function defaultPreferences() {
  return {
    version: 1,
    appearance: { theme: 'system', fontSize: 'default', readingFontSize: 'default', readingLineHeight: 'comfortable', density: 'comfortable', sidebar: 'remember', animations: true, decorativeBackgrounds: true, colorAdjustment: '0', customColor: null, accentColor: null },
    backgrounds: { light: {}, dark: {} },
    workspaceColors: { learner: { light: {}, dark: {} }, admin: { light: {}, dark: {} } },
    learning: { revisionShuffle: true, revisionLimit: 20 },
    adminWorkspace: { tableDensity: 'comfortable', rowsPerPage: 20 },
  };
}
const object = value => value && typeof value === 'object' && !Array.isArray(value);
const allowed = (value, options, field) => {
  if (!options.includes(value)) throw new Error(`Invalid ${field}.`);
  return value;
};
function fields(value, keys, field) {
  if (!object(value) || Object.keys(value).some(key => !keys.includes(key))) throw new Error(`Invalid ${field} fields.`);
}
function number(value, min, max, field) {
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error(`Invalid ${field}.`);
  return Math.round(Math.min(max, Math.max(min, value)));
}
export function validateBackground(value, theme) {
  fields(value, ['preset', 'effect', 'intensity', 'glowIntensity', 'position', 'direction', 'customColor', 'customEndColor'], 'background');
  const result = {};
  if ('preset' in value) result.preset = allowed(value.preset, [...presetsFor(theme), 'custom'], 'preset');
  for (const field of ['customColor', 'customEndColor']) if (field in value) {
    if (!isHexColor(value[field])) throw new Error(`Invalid background ${field}.`);
    result[field] = value[field];
  }
  if (result.preset === 'custom' && !result.customColor) throw new Error('Choose a custom background color.');
  if ('effect' in value) result.effect = allowed(value.effect, EFFECTS, 'effect');
  if ('position' in value) result.position = allowed(value.position, POSITIONS, 'position');
  if ('direction' in value) result.direction = allowed(value.direction, DIRECTIONS, 'direction');
  for (const field of ['intensity', 'glowIntensity']) if (field in value) result[field] = number(value[field], 0, 100, field);
  return result;
}
const isRgbTriplet = (value) => typeof value === 'string' && /^\d{1,3}\s+\d{1,3}\s+\d{1,3}$/.test(value) && value.split(/\s+/).every(channel => Number(channel) <= 255);

export function validatePreferences(input) {
  const result = defaultPreferences();
  fields(input, Object.keys(result), 'preferences');
  if (input.version !== undefined && input.version !== 1) throw new Error('Unsupported preference version.');
  if (input.appearance !== undefined) {
    fields(input.appearance, Object.keys(result.appearance), 'appearance');
    for (const [key, value] of Object.entries(input.appearance)) {
      if (APPEARANCE_OPTIONS[key]) {
        // For array-based options (theme, fontSize, etc.), use allowed
        result.appearance[key] = allowed(value, APPEARANCE_OPTIONS[key], key);
      } else if (key === 'customColor' || key === 'accentColor') {
        // RGB triplet strings are accepted as-is
        if (isRgbTriplet(value)) result.appearance[key] = value;
        else if (value === null || value === undefined) result.appearance[key] = value;
        else throw new Error(`Invalid ${key}. Expected an RGB triplet (e.g. "63 199 180").`);
      } else if (typeof value === 'boolean') result.appearance[key] = value;
      else throw new Error(`Invalid ${key}.`);
    }
  }
  if (input.workspaceColors !== undefined) {
    fields(input.workspaceColors, ['learner', 'admin'], 'workspace colors');
    for (const [workspace, themes] of Object.entries(input.workspaceColors)) {
      fields(themes, ['light', 'dark'], 'workspace color themes');
      for (const [theme, colors] of Object.entries(themes)) {
        fields(colors, Object.keys(COLOR_PARTS), 'component colors');
        for (const [part, color] of Object.entries(colors)) {
          if (!isHexColor(color)) throw new Error(`Invalid ${part} color.`);
          result.workspaceColors[workspace][theme][part] = color;
        }
      }
    }
  }
  if (input.backgrounds !== undefined) {
    fields(input.backgrounds, ['light', 'dark'], 'backgrounds');
    for (const theme of ['light', 'dark']) {
      if (input.backgrounds[theme] === undefined) continue;
      fields(input.backgrounds[theme], PAGE_KEYS, 'page');
      for (const [page, value] of Object.entries(input.backgrounds[theme])) result.backgrounds[theme][page] = validateBackground(value, theme);
    }
  }
  if (input.learning !== undefined) {
    fields(input.learning, ['revisionShuffle', 'revisionLimit'], 'learning');
    if ('revisionShuffle' in input.learning) {
      if (typeof input.learning.revisionShuffle !== 'boolean') throw new Error('Invalid shuffle.');
      result.learning.revisionShuffle = input.learning.revisionShuffle;
    }
    if ('revisionLimit' in input.learning) result.learning.revisionLimit = number(input.learning.revisionLimit, 5, 100, 'revision limit');
  }
  if (input.adminWorkspace !== undefined) {
    fields(input.adminWorkspace, ['tableDensity', 'rowsPerPage'], 'admin workspace');
    if ('tableDensity' in input.adminWorkspace) result.adminWorkspace.tableDensity = allowed(input.adminWorkspace.tableDensity, ['compact', 'comfortable', 'spacious'], 'table density');
    if ('rowsPerPage' in input.adminWorkspace) result.adminWorkspace.rowsPerPage = allowed(input.adminWorkspace.rowsPerPage, [10, 20, 50, 100], 'rows per page');
  }
  return result;
}
