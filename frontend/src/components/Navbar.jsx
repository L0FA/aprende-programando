'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { ChevronDown, LogOut, Menu, Settings, TrendingUp, X } from 'lucide-react';
import { useAuth } from './AuthProvider';
import ThemeToggle from './ThemeToggle';
import { Button } from './ui';
import { api } from '@/lib/api';

const LINKS = [
  { href: '/carreras', label: 'Carreras' },
  { href: '/courses', label: 'Cursos' },
  { href: '/categories', label: 'Categorías' },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Aprende Programando, inicio">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-mono text-sm font-bold text-accent-fg" aria-hidden>
        {'</>'}
      </span>
      <span className="font-display text-base font-semibold tracking-tight text-fg">Aprende Programando</span>
    </Link>
  );
}

function useClickOutside(ref, onOutside, active) {
  useEffect(() => {
    if (!active) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && onOutside();
    const onKey = (e) => e.key === 'Escape' && onOutside();
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [ref, onOutside, active]);
}

function UserMenu({ user, logout }) {
  const [open, setOpen] = useState(false);
  const [stats, setStats] = useState(null);
  const ref = useRef(null);
  const close = () => setOpen(false);
  useClickOutside(ref, close, open);

  useEffect(() => {
    api.progress.stats().then(setStats).catch(() => setStats(null));
  }, [user.token]);

  const name = user.name || user.email?.split('@')[0] || 'Usuario';
  const itemClass = 'flex items-center gap-3 px-4 py-2 text-sm text-fg hover:bg-subtle';

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-2 rounded-lg px-2 text-sm font-medium text-fg hover:bg-subtle"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold uppercase text-accent-text">
          {name[0]}
        </span>
        <span className="hidden max-w-32 truncate md:inline">{name}</span>
        {stats && <span className="hidden rounded-lg bg-subtle px-2 py-0.5 text-xs text-muted lg:inline">{stats.xp} XP</span>}
        <ChevronDown className="h-4 w-4 text-muted" aria-hidden />
      </button>

      {open && (
        <div role="menu" className="card absolute right-0 mt-2 w-64 py-2 shadow-overlay">
          <div className="border-b border-line px-4 pb-3 pt-1">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className="truncate text-xs text-muted">{user.email}</p>
            {stats && (
              <p className="mt-2 text-xs text-muted">
                {stats.rank} · Nivel {stats.level} · {stats.xp} XP
              </p>
            )}
          </div>
          <div className="py-1">
            <Link href="/mi-progreso" onClick={close} className={itemClass} role="menuitem">
              <TrendingUp className="h-4 w-4 text-muted" /> Mi progreso
            </Link>
            {user.role === 'ADMIN' && (
              <Link href="/admin" onClick={close} className={itemClass} role="menuitem">
                <Settings className="h-4 w-4 text-muted" /> Panel de administración
              </Link>
            )}
          </div>
          <div className="border-t border-line pt-1">
            <button onClick={() => { logout(); close(); }} className={clsx(itemClass, 'w-full text-left')} role="menuitem">
              <LogOut className="h-4 w-4 text-muted" /> Cerrar sesión
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { user, loading, logout, openAuth } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMobileOpen(false), [pathname]);

  const isActive = (href) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={clsx(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive(l.href) ? 'text-fg' : 'text-muted hover:text-fg'
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {loading ? (
            <div className="h-10 w-24" aria-hidden />
          ) : user ? (
            <UserMenu user={user} logout={logout} />
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="ghost" onClick={() => openAuth('login')}>Iniciar sesión</Button>
              <Button onClick={() => openAuth('register')}>Crear cuenta</Button>
            </div>
          )}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg text-fg hover:bg-subtle md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" className="border-t border-line md:hidden" aria-label="Principal">
          <div className="container-page flex flex-col py-4">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={clsx('rounded-lg px-3 py-3 text-base font-medium', isActive(l.href) ? 'bg-subtle text-fg' : 'text-muted')}
              >
                {l.label}
              </Link>
            ))}
            {user && (
              <Link href="/mi-progreso" className="rounded-lg px-3 py-3 text-base font-medium text-muted">Mi progreso</Link>
            )}
            {!loading && !user && (
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4">
                <Button variant="secondary" onClick={() => openAuth('login')}>Iniciar sesión</Button>
                <Button onClick={() => openAuth('register')}>Crear cuenta</Button>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
