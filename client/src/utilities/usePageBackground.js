import { useTheme } from '../context/ThemeContext.jsx';
import { usePreferences } from '../context/PreferencesContext.jsx';
import { defaultBackground, LEGACY_PRESETS } from '../../../shared/backgrounds.js';
import { customBackgroundStyle } from './customBackground.js';

export function backgroundProps(page, theme, choice = {}) {
  const defaults = defaultBackground(page, theme);
  return {
    'data-bg-default': String(!choice.preset || choice.preset === 'default'),
    'data-bg-legacy': String(LEGACY_PRESETS.includes(choice.preset)),
    'data-bg': !choice.preset || choice.preset === 'default' ? defaults.preset : choice.preset,
    'data-bg-effect': !choice.effect || choice.effect === 'default' ? defaults.effect : choice.effect,
    'data-bg-position': choice.position ?? 'default',
    'data-bg-direction': choice.direction ?? 'default',
    style: { '--bg-intensity': (choice.intensity ?? 100) / 100, '--bg-glow-intensity': (choice.glowIntensity ?? 100) / 100, ...customBackgroundStyle(choice, theme) },
  };
}
export function usePageBackground(page) {
  const { theme } = useTheme();
  const { preferences } = usePreferences();
  return backgroundProps(page, theme, preferences.backgrounds[theme][page]);
}
