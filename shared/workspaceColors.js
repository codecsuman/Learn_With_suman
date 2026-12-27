export const COLOR_PARTS = {
  sidebar: 'Sidebar', header: 'Page banner', stats: 'Summary cards', cards: 'Course and module cards', accent: 'Buttons and highlights',
  progress: 'Progress panels', progressFill: 'Progress bar', filters: 'Search and filter panels', inputs: 'Search fields and dropdowns', empty: 'Empty-state panels',
};
export const COLOR_PRESETS = {
  ocean: { label: 'Ocean & teal', light: ['#edf5f8', '#e6f4f3', '#f0f8fa', '#ffffff', '#0f766e'], dark: ['#172529', '#1b3033', '#1d2c30', '#20292d', '#5eead4'] },
  indigo: { label: 'Slate & indigo', light: ['#eef0f8', '#e9edfc', '#f1f3fb', '#ffffff', '#4338ca'], dark: ['#202332', '#282d45', '#24283a', '#232632', '#a5b4fc'] },
  forest: { label: 'Sage & forest', light: ['#eef4ec', '#e5f0e7', '#f2f7ef', '#fffefa', '#166534'], dark: ['#1d2921', '#24382a', '#253128', '#242b25', '#86efac'] },
  rose: { label: 'Rose & plum', light: ['#faf0f4', '#f7eaf2', '#fbf3f7', '#ffffff', '#9d174d'], dark: ['#2c202a', '#392838', '#322630', '#2b242c', '#f9a8d4'] },
  cobalt: { label: 'Cloud & cobalt', light: ['#eef4ff', '#e0ebff', '#f0f5ff', '#ffffff', '#1d4ed8'], dark: ['#172338', '#1b3050', '#1e2c44', '#202b3c', '#93c5fd'] },
  lavender: { label: 'Lavender & iris', light: ['#f3f0ff', '#ede5ff', '#f6f2ff', '#ffffff', '#6d28d9'], dark: ['#252035', '#312743', '#2b2540', '#282433', '#c4b5fd'] },
  sand: { label: 'Sand & amber', light: ['#faf5eb', '#fff0d4', '#fcf7ed', '#fffefa', '#92400e'], dark: ['#29251e', '#383023', '#302a21', '#292620', '#fcd34d'] },
  graphite: { label: 'Graphite & mint', light: ['#eff3f3', '#e4efed', '#f2f7f5', '#ffffff', '#047857'], dark: ['#202525', '#253331', '#252e2c', '#242a29', '#6ee7b7'] },
};
export function presetColors(key, theme) {
  const palette = COLOR_PRESETS[key][theme];
  return {
    ...Object.fromEntries(Object.keys(COLOR_PARTS).slice(0, 5).map((part, index) => [part, palette[index]])),
    progress: palette[2], progressFill: palette[4], filters: palette[1], inputs: palette[3], empty: palette[2],
  };
}
export const isHexColor = value => typeof value === 'string' && /^#[\da-f]{6}$/i.test(value);
