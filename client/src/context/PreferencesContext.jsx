import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from './AuthContext.jsx';
import { useTheme } from './ThemeContext.jsx';
import { getPreferences, savePreferences } from '../api/account.js';
import { cacheKey, clearAccountCache, readPreferenceCache, writePreferenceCache } from '../utilities/preferencesStorage.js';
import { validatePreferences } from '../../../shared/preferences.js';
import { readStoredTheme } from '../utilities/themeStorage.js';

const Context = createContext(null);

/* ---- Custom colours -------------------------------------------------------
   CSS cannot read data-* attributes through var() (attributes are not custom
   properties), so chosen colours are written as inline custom properties on
   <html>. An inline style wins over the theme stylesheet, so the same values
   apply in light and dark mode. When a colour preference is unset the
   property is removed and consumers fall back through var(--token, fallback),
   e.g. the sidebar background in layouts/shell.css. colorAdjustment
   (-100..100) darkens or lightens the chosen colour before it is applied. */

const clampChannel = (value) => Math.max(0, Math.min(255, Math.round(value)));

const parseTriplet = (value) => {
  const channels = String(value ?? '').trim().split(/\s+/).map(Number);
  return channels.length === 3 && channels.every(Number.isFinite) ? channels : null;
};

const tripletString = (channels) => channels.join(' ');

const adjustTriplet = (value, adjustment) => {
  const channels = parseTriplet(value);
  if (!channels) return null;
  const delta = Number(adjustment) || 0;
  const ratio = Math.min(100, Math.abs(delta)) / 100;
  if (!ratio) return channels;
  return channels.map((channel) =>
    clampChannel(delta > 0 ? channel + (255 - channel) * ratio : channel * (1 - ratio)),
  );
};

const scaleTriplet = (channels, factor) => channels.map((channel) => clampChannel(channel * factor));
const mixTriplet = (channels, target, amount) =>
  channels.map((channel) => clampChannel(channel + (target - channel) * amount));

const relativeLuminance = (channels) => {
  const [r, g, b] = channels.map((value) => {
    const channel = value / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const setOrRemove = (root, property, value) => {
  if (value) root.style.setProperty(property, value);
  else root.style.removeProperty(property);
};

/** Apply customColor/accentColor (+ colorAdjustment) as inline custom properties. */
function applyCustomColours(root, appearance) {
  const sidebar = appearance.customColor
    ? adjustTriplet(appearance.customColor, appearance.colorAdjustment)
    : null;
  setOrRemove(root, '--_sidebar-from-pref', sidebar && tripletString(sidebar));

  const accent = appearance.accentColor
    ? adjustTriplet(appearance.accentColor, appearance.colorAdjustment)
    : null;
  setOrRemove(root, '--accent', accent && tripletString(accent));
  setOrRemove(root, '--focus-ring', accent && tripletString(accent));
  setOrRemove(root, '--accent-hover', accent && tripletString(scaleTriplet(accent, 0.87)));
  setOrRemove(root, '--accent-pressed', accent && tripletString(scaleTriplet(accent, 0.73)));
  setOrRemove(root, '--accent-soft', accent && tripletString(mixTriplet(accent, 255, 0.87)));
  // Readable text on the accent: white keeps >= 4.5:1 below this luminance.
  setOrRemove(
    root,
    '--on-accent',
    accent && tripletString(relativeLuminance(accent) <= 0.183 ? [255, 255, 255] : [17, 17, 17]),
  );
}

export function PreferencesProvider({ children }) {
  const { account, checking } = useAuth();
  const { setTheme } = useTheme();
  const identity = account ? `${account.kind}:${account.id}` : null;
  const [row, setRow] = useState(() => ({ ...readPreferenceCache(null), identity: null }));
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [serverRow, setServerRow] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [syncing, setSyncing] = useState(false);
  const inFlight = useRef(null);
  const previousIdentity = useRef(identity);
  const generation = useRef(0);
  const current = useRef(row);
  current.current = row;
  const activeIdentity = useRef(identity);
  activeIdentity.current = identity;
  useEffect(() => {
    if (checking) return undefined;
    if (previousIdentity.current && previousIdentity.current !== identity) clearAccountCache(previousIdentity.current);
    previousIdentity.current = identity;
    inFlight.current?.abort();
    setSyncing(false);
    const turn = ++generation.current;
    const controller = new AbortController();
    const cached = { ...readPreferenceCache(identity), identity };
    setRow(cached); setError(''); setServerRow(null);
    if (!identity) { setStatus('device'); return () => controller.abort(); }
    setStatus('loading');
    getPreferences(controller.signal).then(remote => {
      if (turn !== generation.current || activeIdentity.current !== identity) return;
      // Never silently overwrite an unsynced local draft with remote changes.
      const local = current.current.identity === identity ? current.current : cached;
      if (local.dirty) {
        setServerRow(remote);
        setStatus('conflict');
        setError('Unsaved local preferences are available. Choose which version to keep.');
      } else {
        if (remote.revision === 0) remote.preferences.appearance.theme = readStoredTheme() ?? 'system';
        setRow({ ...remote, identity, dirty: false }); setStatus('saved');
      }
    }).catch(failure => {
      if (controller.signal.aborted || turn !== generation.current) return;
      setError(failure.message); setStatus('error');
    });
    return () => controller.abort();
  }, [identity, checking, attempt]);

  const preferences = row.identity === identity ? row.preferences : readPreferenceCache(identity).preferences;
  useEffect(() => {
    if (row.identity !== identity || checking) return;
    if (identity && status === 'loading') return;
    if (!writePreferenceCache(identity, row)) setError('Browser storage is unavailable. Keep this tab open until account synchronization succeeds.');
    setTheme(row.preferences.appearance.theme, { silent: true });
    const root = document.documentElement;
    const appearance = row.preferences.appearance;
    for (const [key, value] of Object.entries(appearance)) {
      if (key === 'theme') continue;
      // Absent values must remove the attribute: String(null) would leave a
      // bogus data-* value behind.
      if (value === null || value === undefined || value === '') delete root.dataset[key];
      else root.dataset[key] = String(value);
    }
    applyCustomColours(root, appearance);
    root.dataset.decorations = appearance.decorativeBackgrounds ? 'on' : 'off';
    root.dataset.preferencesPending = String(Boolean(identity && row.dirty));
  }, [row, identity, checking, setTheme, status]);

  const update = useCallback(mutator => {
    setRow(previous => {
      if (previous.identity !== activeIdentity.current) return previous;
      const draft = structuredClone(previous.preferences);
      mutator(draft);
      return { ...previous, preferences: validatePreferences(draft), dirty: true };
    });
  }, []);
  useEffect(() => {
    const selected = event => update(value => { value.appearance.theme = event.detail; });
    window.addEventListener('lms:theme-selected', selected);
    return () => window.removeEventListener('lms:theme-selected', selected);
  }, [update]);

  useEffect(() => {
    if (!identity || !row.dirty || row.identity !== identity || status !== 'saved' || syncing) return undefined;
    const snapshot = row;
    const controller = new AbortController();
    const turn = generation.current;
    const timer = setTimeout(() => {
      inFlight.current = controller;
      setSyncing(true);
      savePreferences(snapshot.preferences, snapshot.revision, controller.signal).then(remote => {
        if (activeIdentity.current !== identity || controller.signal.aborted || generation.current !== turn) return;
        setRow(previous => ({ ...previous, revision: remote.revision, dirty: previous.preferences !== snapshot.preferences }));
        setError(''); setStatus('saved');
      }).catch(failure => {
        if (controller.signal.aborted || activeIdentity.current !== identity || generation.current !== turn) return;
        setError(failure.message); setStatus(failure.status === 409 ? 'conflict' : 'error');
      }).finally(() => { if (generation.current === turn) { setSyncing(false); inFlight.current = null; } });
    }, 600);
    // A draft change cancels only the debounce timer, never a write already sent.
    return () => clearTimeout(timer);
  }, [row, identity, status, syncing]);

  useEffect(() => {
    const unload = event => { if (activeIdentity.current && current.current.dirty) { event.preventDefault(); event.returnValue = ''; } };
    window.addEventListener('beforeunload', unload);
    return () => { window.removeEventListener('beforeunload', unload); inFlight.current?.abort(); };
  }, []);

  useEffect(() => {
    const sync = event => {
      if (event.key !== cacheKey(identity) || !event.newValue || current.current.dirty) return;
      const incoming = readPreferenceCache(identity);
      if (!incoming.dirty) setRow({ ...incoming, identity });
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [identity]);

  const resolve = useCallback(async keepLocal => {
    try {
      const remote = serverRow ?? await getPreferences();
      if (activeIdentity.current !== identity) return;
      setRow(previous => keepLocal ? { ...previous, revision: remote.revision, dirty: true } : { ...remote, identity, dirty: false });
      setServerRow(null); setError(''); setStatus('saved');
    } catch (failure) { setError(failure.message); setStatus('error'); }
  }, [serverRow, identity]);
  const displayStatus = syncing ? 'saving' : row.dirty && status === 'saved' ? 'pending' : status;
  const value = useMemo(() => ({ preferences, update, status: displayStatus, error, resolve, retry: () => setAttempt(value => value + 1) }), [preferences, update, displayStatus, error, resolve]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function usePreferences() {
  const value = useContext(Context);
  if (!value) throw new Error('PreferencesProvider is required.');
  return value;
}
