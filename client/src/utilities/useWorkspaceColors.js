import { usePreferences } from '../context/PreferencesContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { workspaceColorStyle } from './workspaceColors.js';
import { COLOR_PARTS } from '../../../shared/workspaceColors.js';

export function useWorkspaceColors(admin = false) {
  const { preferences } = usePreferences();
  const { theme } = useTheme();
  const style = workspaceColorStyle(preferences.workspaceColors[admin ? 'admin' : 'learner'][theme]);
  return {
    style,
    ...Object.fromEntries(Object.keys(COLOR_PARTS).map(part => [`data-color-${part.toLowerCase()}`, Boolean(style[`--wc-${part}`])])),
  };
}
