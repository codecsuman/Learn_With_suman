import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  browserStorage,
  nextTheme,
  persistTheme,
  readStoredTheme,
  isValidTheme,
} from '../utilities/themeStorage.js';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => readStoredTheme(browserStorage()) ?? 'system');
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const theme = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = event => setSystemDark(event.matches);
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  const setTheme = useCallback((value, { silent = false } = {}) => {
    if (!isValidTheme(value)) return;
    setMode(value);
    if (!silent) window.dispatchEvent(new CustomEvent('lms:theme-selected', { detail: value }));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    persistTheme(mode);
  }, [theme, mode]);

  const toggleTheme = useCallback(() => {
    setTheme(nextTheme(theme));
  }, [theme, setTheme]);

  const value = useMemo(() => ({ theme, mode, setTheme, toggleTheme }), [theme, mode, setTheme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
