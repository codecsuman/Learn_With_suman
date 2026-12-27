import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getMe, loginRequest, logoutRequest, registerRequest } from '../api/auth.js';
import { api } from '../api/client.js';

function accountHeader(account) {
  if (account) api.defaults.headers.common['X-LWS-Account'] = `${account.kind}:${account.id}`;
  else delete api.defaults.headers.common['X-LWS-Account'];
}
function broadcastSession() {
  try { window.localStorage.setItem('lws-auth-changed', `${Date.now()}:${Math.random()}`); } catch { /* Account guards also detect stale identities on requests. */ }
}

/**
 * Registered session state — the owner (admin) or a signed-up learner.
 * The cookie is HttpOnly, so the only source of truth is `GET /api/auth/me` —
 * never localStorage. Anonymous visitors have no account at all: browsing and
 * session-scoped notes work without one.
 */
const AuthContext = createContext(null);

/** One account shape from any auth payload, with a legacy fallback. */
function accountFrom(data) {
  if (data?.account) return data.account;
  if (data?.owner) return { kind: 'owner', ...data.owner };
  if (data?.user) return { kind: 'user', ...data.user };
  return null;
}

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(null);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState(null);
  const generation = useRef(0);

  const refresh = useCallback(async (signal, { background = false } = {}) => {
    const attempt = ++generation.current;
    const active = () => attempt === generation.current && !signal?.aborted;
    if (!background) setChecking(true);
    try {
      const data = await getMe(signal);
      if (!active()) return;
      const verified = accountFrom(data);
      accountHeader(verified);
      setAccount(verified);
      setError(null);
    } catch (requestError) {
      if (!active()) return;
      setAccount(null);
      accountHeader(null);
      // 401 is the normal "not signed in" answer, not a failure worth showing.
      setError(requestError.status === 401 ? null : requestError);
    } finally {
      if (active()) setChecking(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    refresh(controller.signal);
    return () => controller.abort();
  }, [refresh]);

  // Any protected request that returns 401 clears the session immediately.
  useEffect(() => {
    const onUnauthorized = () => { generation.current += 1; setChecking(false); setAccount(null); accountHeader(null); };
    window.addEventListener('lms:unauthorized', onUnauthorized);
    return () => window.removeEventListener('lms:unauthorized', onUnauthorized);
  }, []);
  useEffect(() => {
    const changed = () => refresh();
    const storage = event => { if (event.key === 'lws-auth-changed') refresh(); };
    window.addEventListener('lms:account-changed', changed);
    window.addEventListener('storage', storage);
    return () => { window.removeEventListener('lms:account-changed', changed); window.removeEventListener('storage', storage); };
  }, [refresh]);

  const applySession = useCallback((data) => {
    const next = accountFrom(data);
    accountHeader(next);
    broadcastSession();
    setAccount(next);
    setChecking(false);
    setError(null);
    return next;
  }, []);

  const login = useCallback(
    async (username, password) => {
      generation.current += 1;
      return applySession(await loginRequest({ username, password }));
    },
    [applySession],
  );

  const register = useCallback(
    async ({ username, password, displayName = '' }) => {
      generation.current += 1;
      return applySession(await registerRequest({ username, password, displayName }));
    },
    [applySession],
  );

  const logout = useCallback(async () => {
    if (document.documentElement.dataset.preferencesPending === 'true' && !window.confirm('Some preferences have not synchronized. Sign out and discard this account’s local draft?')) return false;
    if (document.documentElement.dataset.profileDirty === 'true' && !window.confirm('Discard unsaved profile changes and sign out?')) return false;
    generation.current += 1;
    setAccount(null);
    setChecking(false);
    try {
      await logoutRequest();
    } catch {
      // Even if the request fails, the local session state must not survive.
    } finally {
      setAccount(null);
      accountHeader(null);
      broadcastSession();
    }
    return true;
  }, []);

  // Only the owner (admin) account unlocks /admin and owner-only content.
  const owner = account?.kind === 'owner' ? account : null;

  const value = useMemo(
    () => ({ account, owner, checking, error, refresh, login, register, logout }),
    [account, owner, checking, error, refresh, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
