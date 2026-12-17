import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getMe, loginRequest, logoutRequest } from '../api/auth.js';

/**
 * Owner session state. The cookie is HttpOnly, so the only source of truth is
 * `GET /api/auth/me` — never localStorage.
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [owner, setOwner] = useState(null);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setChecking(true);
    try {
      const data = await getMe();
      setOwner(data.owner);
      setError(null);
    } catch (requestError) {
      setOwner(null);
      // 401 is the normal "not signed in" answer, not a failure worth showing.
      setError(requestError.status === 401 ? null : requestError);
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Any protected request that returns 401 clears the session immediately.
  useEffect(() => {
    const onUnauthorized = () => setOwner(null);
    window.addEventListener('lms:unauthorized', onUnauthorized);
    return () => window.removeEventListener('lms:unauthorized', onUnauthorized);
  }, []);

  const login = useCallback(async (username, password) => {
    const data = await loginRequest({ username, password });
    setOwner(data.owner);
    setError(null);
    return data.owner;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } catch {
      // Even if the request fails, the local session state must not survive.
    } finally {
      setOwner(null);
    }
  }, []);

  const value = useMemo(
    () => ({ owner, checking, error, refresh, login, logout }),
    [owner, checking, error, refresh, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
