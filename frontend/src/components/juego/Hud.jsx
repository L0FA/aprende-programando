'use client';
import clsx from 'clsx';
import { Flame, Heart } from 'lucide-react';
import { useJuego } from '../JuegoProvider';

const chip = 'inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold tabular-nums';

export function Racha({ valor, className }) {
  return (
    <span className={clsx(chip, valor > 0 ? 'text-fuego' : 'text-muted', className)} title={`Racha de ${valor} día${valor === 1 ? '' : 's'}`}>
      <Flame className="h-4 w-4" fill={valor > 0 ? 'currentColor' : 'none'} aria-hidden />
      {valor}
      <span className="sr-only">días de racha</span>
    </span>
  );
}

export function Vidas({ valor, className }) {
  return (
    <span className={clsx(chip, valor > 0 ? 'text-danger' : 'text-muted', className)} title={`${valor} vidas`}>
      <Heart className="h-4 w-4" fill={valor > 0 ? 'currentColor' : 'none'} aria-hidden />
      {valor}
      <span className="sr-only">vidas</span>
    </span>
  );
}

/** Anillo de la meta diaria: se completa al llegar al XP elegido. */
export function Meta({ hoy, meta, className }) {
  const pct = Math.min(1, hoy / meta);
  const r = 7;
  const c = 2 * Math.PI * r;
  return (
    <span className={clsx(chip, pct >= 1 ? 'text-accent-text' : 'text-muted', className)} title={`Meta del día: ${hoy} de ${meta} XP`}>
      <svg viewBox="0 0 18 18" className="h-4 w-4 -rotate-90" aria-hidden>
        <circle cx="9" cy="9" r={r} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
        <circle cx="9" cy="9" r={r} fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} strokeLinecap="round" />
      </svg>
      {hoy}/{meta}
      <span className="sr-only">XP de la meta del día</span>
    </span>
  );
}

export default function Hud() {
  const { estado } = useJuego();
  if (!estado) return <div className="h-9 w-40" aria-hidden />;
  return (
    <div className="flex items-center" aria-label="Tu día">
      <Racha valor={estado.racha} />
      <Meta hoy={estado.xpHoy} meta={estado.meta} className="hidden lg:inline-flex" />
      <Vidas valor={estado.vidas} />
    </div>
  );
}
