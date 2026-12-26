'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, SESSION_KEY } from '@/lib/api';
import AuthModal from './AuthModal';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, mode: 'login' });

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SESSION_KEY));
      // Sesiones viejas guardadas sin token no sirven para la API
      if (saved?.token) setUser(saved);
      else localStorage.removeItem(SESSION_KEY);
    } catch {
      localStorage.removeItem(SESSION_KEY);
    }
    setLoading(false);
  }, []);

  const startSession = ({ token, user: data }) => {
    const session = { ...data, token };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
  };

  const login = async (email, password) => startSession(await api.auth.login({ email, password }));
  const register = async (email, password, name) => startSession(await api.auth.register({ email, password, name }));

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  const openAuth = useCallback((mode = 'login') => setModal({ open: true, mode }), []);
  const closeAuth = useCallback(() => setModal((m) => ({ ...m, open: false })), []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, openAuth }}>
      {children}
      <AuthModal open={modal.open} initialMode={modal.mode} onClose={closeAuth} />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
