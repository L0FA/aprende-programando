'use client';
import clsx from 'clsx';
import { AnimatePresence, motion } from 'motion/react';
import { Flame, Zap } from 'lucide-react';
import { useJuego } from '../JuegoProvider';
import { Popover, PopoverContent, PopoverTrigger } from '../shadcn/popover';
import { COSTO_LECCION, ENERGIA_MAX, recompensaEnergia } from '@/lib/juego';

const chip = 'inline-flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-sm font-bold tabular-nums';

/** Número que, al cambiar, entra desde abajo: deja ver que algo sumó o restó. */
function Cifra({ valor }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={valor}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        >
          {valor}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Racha({ valor, className }) {
  return (
    <span className={clsx(chip, valor > 0 ? 'text-fuego' : 'text-muted', className)} title={`Racha de ${valor} día${valor === 1 ? '' : 's'}`}>
      <Flame className="h-[18px] w-[18px]" fill={valor > 0 ? 'currentColor' : 'none'} aria-hidden />
      <Cifra valor={valor} />
      <span className="sr-only">días de racha</span>
    </span>
  );
}

const hora = (t) => new Date(t).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });

/** Barra y número de energía. Con `explicar`, al tocarla abre cómo funciona. */
export function Energia({ valor, llena, explicar = false, className }) {
  const vacia = valor < COSTO_LECCION;
  const contenido = (
    <>
      <Zap className={clsx('h-[18px] w-[18px]', vacia ? 'text-muted' : 'text-sol')} fill="currentColor" aria-hidden />
      <span className="hidden h-2 w-12 overflow-hidden rounded-full bg-subtle sm:block" aria-hidden>
        <motion.span
          className="block h-full rounded-full bg-sol"
          initial={false}
          animate={{ width: `${(valor / ENERGIA_MAX) * 100}%` }}
          transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        />
      </span>
      <Cifra valor={valor} />
      <span className="sr-only">de {ENERGIA_MAX} de energía</span>
    </>
  );
  if (!explicar) return <span className={clsx(chip, vacia ? 'text-muted' : 'text-sol-text', className)}>{contenido}</span>;

  return (
    <Popover>
      <PopoverTrigger className={clsx(chip, 'transition-colors hover:bg-subtle', vacia ? 'text-muted' : 'text-sol-text', className)} aria-label={`Energía: ${valor} de ${ENERGIA_MAX}`}>
        {contenido}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72 rounded-xl p-5">
        <p className="flex items-center gap-2 font-display text-lg font-semibold">
          <Zap className="h-5 w-5 text-sol" fill="currentColor" aria-hidden /> {valor} de {ENERGIA_MAX}
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          <li>Cada lección usa <strong className="text-fg">{COSTO_LECCION}</strong> de energía al empezar.</li>
          <li>Al terminarla recuperás un poco: <strong className="text-fg">+{recompensaEnergia(0)}</strong> si no te equivocaste, menos si hubo errores.</li>
          <li>Se recarga sola, un punto cada 3 minutos{llena ? `: llena a las ${hora(llena)}` : '.'}</li>
        </ul>
      </PopoverContent>
    </Popover>
  );
}

/** Anillo de la meta diaria: se completa al llegar al XP elegido. */
export function Meta({ hoy, meta, className }) {
  const pct = Math.min(1, hoy / meta);
  const r = 7;
  const c = 2 * Math.PI * r;
  return (
    <span className={clsx(chip, pct >= 1 ? 'text-exito-text' : 'text-muted', className)} title={`Meta del día: ${hoy} de ${meta} XP`}>
      <svg viewBox="0 0 18 18" className="h-[18px] w-[18px] -rotate-90" aria-hidden>
        <circle cx="9" cy="9" r={r} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
        <motion.circle
          cx="9" cy="9" r={r} fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray={c} strokeLinecap="round"
          initial={false} animate={{ strokeDashoffset: c * (1 - pct) }} transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </svg>
      {hoy}/{meta}
      <span className="sr-only">XP de la meta del día</span>
    </span>
  );
}

export default function Hud() {
  const { estado } = useJuego();
  if (!estado) return <div className="h-9 w-32" aria-hidden />;
  return (
    <div className="flex items-center" aria-label="Tu día">
      <Racha valor={estado.racha} />
      <Meta hoy={estado.xpHoy} meta={estado.meta} className="hidden xl:inline-flex" />
      <Energia valor={estado.energia} llena={estado.energiaLlena} explicar />
    </div>
  );
}
