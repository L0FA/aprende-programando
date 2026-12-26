'use client';
import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { Button } from './ui';

const COPY = {
  login: { title: 'Iniciar sesión', submit: 'Iniciar sesión', switchText: '¿No tenés cuenta?', switchAction: 'Crear cuenta' },
  register: { title: 'Crear cuenta', submit: 'Crear cuenta', switchText: '¿Ya tenés cuenta?', switchAction: 'Iniciar sesión' },
};

export default function AuthModal({ open, initialMode, onClose }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const firstField = useRef(null);

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setError('');
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, initialMode, onClose]);

  useEffect(() => {
    if (open) firstField.current?.focus();
  }, [open, mode]);

  if (!open) return null;

  const copy = COPY[mode];
  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') await login(form.email, form.password);
      else await register(form.email, form.password, form.name);
      setForm({ name: '', email: '', password: '' });
      onClose();
    } catch (err) {
      setError(err.message || 'No se pudo conectar con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        className="card w-full max-w-sm p-6 shadow-overlay"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 id="auth-title" className="text-xl font-semibold">{copy.title}</h2>
          <button onClick={onClose} className="rounded-lg p-2 text-muted hover:bg-subtle hover:text-fg" aria-label="Cerrar">
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <Field label="Nombre" id="auth-name">
              <input ref={firstField} id="auth-name" className="input" value={form.name} onChange={set('name')} autoComplete="name" required />
            </Field>
          )}
          <Field label="Email" id="auth-email">
            <input
              ref={mode === 'login' ? firstField : undefined}
              id="auth-email" type="email" className="input" value={form.email} onChange={set('email')} autoComplete="email" required
            />
          </Field>
          <Field label="Contraseña" id="auth-password" hint={mode === 'register' ? 'Mínimo 8 caracteres' : undefined}>
            <input
              id="auth-password" type="password" className="input" value={form.password} onChange={set('password')}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              minLength={mode === 'register' ? 8 : undefined} required
            />
          </Field>

          {error && <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger" role="alert">{error}</p>}

          <Button type="submit" loading={loading} className="w-full">
            {loading ? 'Procesando…' : copy.submit}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          {copy.switchText}{' '}
          <button
            type="button"
            onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
            className="font-medium text-accent-text hover:underline"
          >
            {copy.switchAction}
          </button>
        </p>
      </div>
    </div>
  );
}

function Field({ label, id, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-fg">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
