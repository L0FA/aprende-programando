'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';

const COLUMNS = [
  {
    title: 'Aprender',
    links: [
      { href: '/aprender', label: 'Lenguajes' },
      { href: '/liga', label: 'Liga semanal' },
      { href: '/perfil', label: 'Mi progreso' },
    ],
  },
  {
    title: 'Biblioteca',
    links: [
      { href: '/carreras', label: 'Carreras' },
      { href: '/courses', label: 'Cursos' },
      { href: '/categories', label: 'Categorías' },
    ],
  },
  {
    title: 'Creador',
    links: [
      { href: 'https://portfolioslf.com', label: 'Portfolio', external: true },
      { href: 'https://github.com/L0FA', label: 'GitHub', external: true },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/leccion/')) return null;
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="container-page grid gap-8 py-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted">
            Aprendé a programar gratis y en español con lecciones cortas, energía, rachas y una liga semanal.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="eyebrow mb-4">{col.title}</p>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  {l.external ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-fg">{l.label}</a>
                  ) : (
                    <Link href={l.href} className="text-sm text-muted hover:text-fg">{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="container-page py-6 text-xs text-muted">
          © {new Date().getFullYear()} L0FA Academy. Contenido gratuito bajo licencia MIT.
        </p>
      </div>
      {/* Lugar para la barra de pestañas fija del celular (Navbar) */}
      <div className="h-[calc(4rem+env(safe-area-inset-bottom))] md:hidden" aria-hidden />
    </footer>
  );
}
