import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getMe, login as loginApi, register as registerApi } from '../api/auth';
import { getToken, setToken, subscribeAuth } from '../api/client';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

// PUBLIC_INTERFACE
export function useAuth() {
  /** React hook to access auth context */
  return useContext(AuthContext);
}

// PUBLIC_INTERFACE
export function AuthProvider({ children }) {
  /** Provides authentication state and handlers to the app tree. */
  const [user, setUser] = useState(null);
  const [bootstrapped, setBootstrapped] = useState(false);
  const token = getToken();

  const loadUser = useCallback(async () => {
    if (!getToken()) {
      setUser(null);
      setBootstrapped(true);
      return;
    }
    try {
      const me = await getMe();
      setUser(me?.user || me); // support both {user: {...}} or directly {...}
    } catch (e) {
      setUser(null);
    } finally {
      setBootstrapped(true);
    }
  }, []);

  useEffect(() => {
    loadUser();
    const unsub = subscribeAuth((event) => {
      if (event === 'unauthorized' || event === 'token_changed') {
        loadUser();
      }
    });
    return () => unsub();
  }, [loadUser]);

  const login = useCallback(async (credentials) => {
    const res = await loginApi(credentials);
    if (res?.token) {
      toast.success('Logged in successfully');
    }
    await loadUser();
    return res;
  }, [loadUser]);

  const register = useCallback(async (payload) => {
    const res = await registerApi(payload);
    toast.success('Registration successful');
    // Some backends might auto-login on register
    if (res?.token) {
      await loadUser();
    }
    return res;
  }, [loadUser]);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    toast.success('Logged out');
  }, []);

  const value = useMemo(() => ({
    user,
    token,
    bootstrapped,
    login,
    register,
    logout,
    reloadUser: loadUser
  }), [user, token, bootstrapped, login, register, logout, loadUser]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
