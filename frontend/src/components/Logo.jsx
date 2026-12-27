import Link from 'next/link';
import clsx from 'clsx';

/**
 * Marca de L0FA Academy: el "0" de L0FA (el punto de partida) cruzado por la barra del cero
 * de las fuentes de código, en el amarillo de la energía. Formas redondas y sin figura humana
 * para que no hable de ninguna edad ni género en particular.
 */
export function Marca({ className }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="12" fill="rgb(var(--accent))" />
      <ellipse cx="20" cy="20" rx="8.5" ry="11" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M15 26.5 25 13.5" stroke="rgb(var(--sol))" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/** El cero del logotipo, dibujado como en la marca: en Lexend un "0" se confunde con una "O". */
function Cero() {
  return (
    <>
      <svg viewBox="0 0 14 20" className="mx-[0.04em] inline-block h-[0.74em] w-auto -translate-y-[0.02em] align-baseline" aria-hidden>
        <ellipse cx="7" cy="10" rx="5" ry="8" fill="none" stroke="currentColor" strokeWidth="3.4" />
        <path d="M3.6 14.6 10.4 5.4" stroke="rgb(var(--sol))" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="sr-only">0</span>
    </>
  );
}

export function Logo({ compacto = false, className }) {
  return (
    <Link href="/" className={clsx('flex shrink-0 items-center gap-2.5 rounded-xl', className)} aria-label="L0FA Academy, inicio">
      <Marca className="h-9 w-9" />
      <span className={clsx('whitespace-nowrap font-display text-lg leading-none tracking-tight text-fg', compacto && 'hidden lg:inline')}>
        <span className="font-bold">
          L<Cero />FA
        </span>{' '}
        <span className="font-normal">Academy</span>
      </span>
    </Link>
  );
}
