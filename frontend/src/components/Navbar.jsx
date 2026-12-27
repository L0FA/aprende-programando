'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { motion } from 'motion/react';
import { BookOpen, ChevronDown, LogOut, Map, Trophy, TrendingUp, UserRound } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { useJuego } from './JuegoProvider';
import ThemeToggle from './ThemeToggle';
import Hud from './juego/Hud';
import { Logo } from './Logo';
import { Button } from './ui';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from './shadcn/dropdown-menu';

const LINKS = [
  { href: '/aprender', label: 'Aprender', icono: Map },
  { href: '/liga', label: 'Liga', icono: Trophy },
  { href: '/carreras', label: 'Carreras', icono: BookOpen, soloEscritorio: true },
  { href: '/courses', label: 'Cursos', icono: BookOpen },
];

const nombreDe = (user) => user.nombre || user.email?.split('@')[0] || 'Usuario';

function Avatar({ nombre, className }) {
  return (
    <span className={clsx('flex items-center justify-center rounded-full bg-accent font-display text-sm font-semibold uppercase text-accent-fg', className)} aria-hidden>
      {nombre[0]}
    </span>
  );
}

function UserMenu({ user, logout }) {
  const { estado: stats } = useJuego();
  const name = nombreDe(user);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex h-10 items-center gap-2 rounded-xl px-1.5 text-sm font-medium text-fg outline-none hover:bg-subtle focus-visible:ring-2 focus-visible:ring-accent md:px-2">
        <Avatar nombre={name} className="h-8 w-8" />
        <span className="hidden max-w-28 truncate lg:inline">{name}</span>
        <ChevronDown className="hidden h-4 w-4 text-muted md:block" aria-hidden />
        <span className="sr-only">Menú de tu cuenta</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 rounded-xl p-1.5">
        <DropdownMenuLabel className="px-2.5 py-2 font-normal">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="truncate text-xs text-muted">{user.email}</p>
          {stats && (
            <p className="mt-2 text-xs text-muted">
              Nivel {stats.nivel} · {stats.xp} XP{stats.liga && ` · Liga ${stats.liga.nombre}`}
            </p>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="cursor-pointer gap-3 rounded-lg px-2.5 py-2">
          <Link href="/perfil"><TrendingUp className="h-4 w-4 text-muted" /> Mi perfil</Link>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={logout} className="cursor-pointer gap-3 rounded-lg px-2.5 py-2">
          <LogOut className="h-4 w-4 text-muted" /> Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Pestañas fijas abajo en celular. */
function BarraInferior({ activo }) {
  const pestañas = [...LINKS.filter((l) => !l.soloEscritorio), { href: '/perfil', label: 'Perfil', icono: UserRound }];
  return (
    // El espacio que ocupa abajo lo reserva el Footer
    <>
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
        aria-label="Principal"
      >
        <ul className="grid h-16 grid-cols-4">
          {pestañas.map(({ href, label, icono: Icono }) => {
            const actual = activo(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={actual ? 'page' : undefined}
                  className={clsx('relative flex h-full flex-col items-center justify-center gap-1 text-xs font-semibold', actual ? 'text-accent-text' : 'text-muted')}
                >
                  {actual && (
                    <motion.span layoutId="pestaña" className="absolute inset-x-3 inset-y-1.5 rounded-xl bg-accent-soft" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />
                  )}
                  <Icono className="relative h-5 w-5" strokeWidth={actual ? 2.5 : 2} aria-hidden />
                  <span className="relative">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

export default function Navbar() {
  const { user, loading, logout, openAuth } = useAuth();
  const pathname = usePathname();
  const activo = (href) => pathname === href || pathname?.startsWith(`${href}/`);
  // En una lección no hay distracciones: la lección tiene su propia barra
  if (pathname?.startsWith('/leccion/')) return null;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-surface">
        <div className="container-page flex h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-6">
            <Logo compacto />
            <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={activo(l.href) ? 'page' : undefined}
                  className={clsx('relative rounded-xl px-3 py-2 text-sm font-semibold transition-colors', activo(l.href) ? 'text-fg' : 'text-muted hover:text-fg')}
                >
                  {activo(l.href) && (
                    <motion.span layoutId="enlace" className="absolute inset-0 rounded-xl bg-subtle" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />
                  )}
                  <span className="relative">{l.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Hud />
            <ThemeToggle />
            {loading ? (
              <div className="h-10 w-10" aria-hidden />
            ) : user ? (
              <UserMenu user={user} logout={logout} />
            ) : (
              <>
                <Button variant="ghost" onClick={() => openAuth('login')} className="hidden lg:inline-flex">Iniciar sesión</Button>
                <Button onClick={() => openAuth('register')} className="hidden sm:inline-flex">Crear cuenta</Button>
                <Button onClick={() => openAuth('login')} size="sm" className="sm:hidden">Entrar</Button>
              </>
            )}
          </div>
        </div>
      </header>
      <BarraInferior activo={activo} />
    </>
  );
}
