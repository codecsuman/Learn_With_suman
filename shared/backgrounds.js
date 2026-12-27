// Identifiers and palette-token names only. Actual colours belong to CSS.
export const DARK_PRESETS = ['ocean-blue', 'royal-midnight', 'cyan-atmosphere', 'purple-nebula', 'violet-night', 'burnt-sunset', 'copper-night', 'steel-blue', 'slate-atmosphere', 'warm-midnight', 'emerald-night', 'plum-noir', 'graphite-mint', 'cobalt-dusk', 'amber-noir', 'midnight-rose'];
export const LIGHT_PRESETS = ['ocean-mist', 'royal-sky', 'cyan-breeze', 'lavender-dream', 'peach-sunset', 'steel-mist', 'warm-ivory', 'soft-sage', 'rose-cloud', 'silver-slate', 'soft-indigo', 'blue-lavender', 'mint-paper', 'lilac-mist', 'pearl-blue', 'apricot-cream', 'blush-linen', 'sage-linen'];
export const LEGACY_PRESETS = ['mint', 'sky', 'lavender', 'rose', 'peach', 'lemon', 'sage', 'slate'];
export const EFFECTS = ['default', 'gradient', 'aurora', 'spotlight', 'mesh', 'grid', 'minimal'];
export const POSITIONS = ['default', 'top-left', 'top-center', 'top-right', 'center', 'bottom-left', 'bottom-right'];
export const DIRECTIONS = ['default', 'diagonal', 'reverse', 'horizontal', 'vertical'];
export const BACKGROUND_PAGES = {
  home: ['ocean-blue', 'ocean-mist', 'aurora'],
  courses: ['royal-midnight', 'royal-sky', 'gradient'],
  'lesson-reader': ['steel-blue', 'warm-ivory', 'minimal'],
  search: ['cyan-atmosphere', 'cyan-breeze', 'spotlight'],
  revision: ['purple-nebula', 'soft-sage', 'mesh'],
  favorites: ['copper-night', 'rose-cloud', 'mesh'],
  prompts: ['purple-nebula', 'lavender-dream', 'aurora'],
  skill: ['steel-blue', 'steel-mist', 'spotlight'],
  module: ['burnt-sunset', 'peach-sunset', 'gradient'],
  question: ['royal-midnight', 'soft-indigo', 'minimal'],
  'sign-in': ['royal-midnight', 'blue-lavender', 'aurora'],
  'not-found': ['slate-atmosphere', 'silver-slate', 'minimal'],
  'admin-dashboard': ['ocean-blue', 'ocean-mist', 'gradient'],
  'admin-content': ['cyan-atmosphere', 'cyan-breeze', 'minimal'],
  'admin-skills': ['steel-blue', 'soft-sage', 'gradient'],
  'admin-modules': ['copper-night', 'peach-sunset', 'gradient'],
  'admin-questions': ['purple-nebula', 'lavender-dream', 'gradient'],
  'question-editor': ['royal-midnight', 'soft-indigo', 'minimal'],
  'admin-import': ['cyan-atmosphere', 'cyan-breeze', 'spotlight'],
  'admin-backup': ['warm-midnight', 'warm-ivory', 'gradient'],
  'admin-api': ['slate-atmosphere', 'silver-slate', 'minimal'],
  profile: ['ocean-blue', 'ocean-mist', 'spotlight'],
  settings: ['slate-atmosphere', 'silver-slate', 'minimal'],
  'admin-profile': ['royal-midnight', 'royal-sky', 'spotlight'],
  'admin-settings': ['slate-atmosphere', 'silver-slate', 'minimal'],
};
export const PAGE_KEYS = Object.keys(BACKGROUND_PAGES);
export const titleFor = (id) => id.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
export function presetsFor(theme) {
  return ['default', ...(theme === 'dark' ? ['neutral-dark', ...DARK_PRESETS] : ['classic-light', 'neutral-light', ...LIGHT_PRESETS]), ...LEGACY_PRESETS];
}
export function defaultBackground(page, theme) {
  const row = BACKGROUND_PAGES[page] ?? BACKGROUND_PAGES['not-found'];
  return { preset: row[theme === 'dark' ? 0 : 1], effect: row[2] };
}
