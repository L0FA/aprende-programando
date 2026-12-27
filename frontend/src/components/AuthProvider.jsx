'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import AuthModal from './AuthModal';

const AuthContext = createContext(null);

// `name` queda como alias de `nombre` para los componentes de la biblioteca.
const deServidor = (u) => ({ ...u, name: u.nombre });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [disponible, setDisponible] = useState(true); // sin base en el servidor no hay cuentas
  const [modal, setModal] = useState({ open: false, mode: 'login' });

  useEffect(() => {
    api.cuenta
      .yo()
      .then((u) => setUser(deServidor(u)))
      .catch((e) => {
        if (e.status !== 401) setDisponible(false);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => setUser(deServidor(await api.cuenta.ingreso({ email, password })));
  const register = async (email, password, nombre) => setUser(deServidor(await api.cuenta.registro({ email, password, nombre })));

  const logout = async () => {
    await api.cuenta.salida().catch(() => {});
    setUser(null);
  };

  const deleteAccount = async (password) => {
    await api.cuenta.borrar(password);
    setUser(null);
  };

  const openAuth = useCallback((mode = 'login') => setModal({ open: true, mode }), []);
  const closeAuth = useCallback(() => setModal((m) => ({ ...m, open: false })), []);

  return (
    <AuthContext.Provider value={{ user, loading, disponible, login, register, logout, deleteAccount, openAuth }}>
      {children}
      <AuthModal open={modal.open} initialMode={modal.mode} onClose={closeAuth} />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
