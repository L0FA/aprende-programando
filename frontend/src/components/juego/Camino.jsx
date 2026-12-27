'use client';
// El camino de un lenguaje, como en Duolingo: una línea que serpentea por las lecciones, pintada
// hasta donde llegaste, con un "Estás acá" en la próxima y un trofeo al final de cada unidad.
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { motion } from 'motion/react';
import { Check, Flag, Hammer, Lock, Play, RotateCcw, Star, Trophy, Zap } from 'lucide-react';
import { useJuego } from '../JuegoProvider';
import { ButtonLink, ProgressBar, Skeleton } from '../ui';
import { Popover, PopoverContent, PopoverTrigger } from '../shadcn/popover';
import { Insignia } from './Lenguajes';
import { COSTO_LECCION, XP_LECCION, XP_PERFECTA, XP_PRACTICA } from '@/lib/juego';

export const CLAVE_LENGUAJE = 'aprende:lenguaje';

// Zigzag del camino: desvío horizontal de cada nodo desde el centro, en px
const DESVIO = [0, 52, 78, 52, 0, -52, -78, -52];
const PASO = 112; // distancia vertical entre nodos
const ANCHO = 320; // ancho del dibujo de la línea
const hora = (t) => new Date(t).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });

/** Curva suave que pasa por todos los puntos (x desde el centro, y desde arriba). */
function curva(puntos) {
  return puntos
    .map(([x, y], i) => {
      const cx = ANCHO / 2 + x;
      if (i === 0) return `M${cx} ${y}`;
      const [px, py] = puntos[i - 1];
      const mitad = (y - py) / 2;
      return `C${ANCHO / 2 + px} ${py + mitad} ${cx} ${y - mitad} ${cx} ${y}`;
    })
    .join(' ');
}

function DetalleLeccion({ leccion, numero, total, estado, alcanza, llena }) {
  if (estado === 'bloqueada') {
    return (
      <>
        <p className="font-display font-semibold">{leccion.titulo}</p>
        <p className="mt-1 text-sm text-muted">Completá las lecciones anteriores para desbloquearla.</p>
      </>
    );
  }
  const repaso = estado === 'hecha';
  return (
    <>
      <p className="text-xs font-semibold text-muted">{leccion.proyecto ? 'Proyecto de la unidad' : `Lección ${numero} de ${total}`}{repaso && ' · hecho'}</p>
      <p className="mt-1 font-display text-lg font-semibold leading-6">{leccion.titulo}</p>
      <p className="mt-2 flex items-center gap-3 text-sm text-muted">
        <span className="inline-flex items-center gap-1"><Zap className="h-4 w-4 text-sol" fill="currentColor" aria-hidden />usa {COSTO_LECCION}</span>
        <span>+{repaso ? XP_PRACTICA : `${XP_LECCION}–${XP_LECCION + XP_PERFECTA}`} XP</span>
      </p>
      {alcanza ? (
        <ButtonLink href={`/leccion/${leccion.id}`} className="mt-4 w-full" size="lg">
          {repaso ? <><RotateCcw className="h-4 w-4" aria-hidden /> Repasar</> : <><Play className="h-4 w-4" fill="currentColor" aria-hidden /> Empezar</>}
        </ButtonLink>
      ) : (
        <p className="mt-4 rounded-xl bg-sol-soft px-3 py-2 text-sm text-sol-text">
          No te alcanza la energía.{llena && ` Se llena a las ${hora(llena)}.`}
        </p>
      )}
    </>
  );
}

function Nodo({ leccion, numero, total, estado, x, y, alcanza, llena, refActual }) {
  const hecha = estado === 'hecha';
  const actual = estado === 'actual';
  const etiqueta = `${leccion.proyecto ? 'Proyecto' : `Lección ${numero}`}: ${leccion.titulo}${hecha ? ', hecha' : actual ? ', estás acá' : ', bloqueada'}`;
  return (
    <div className="absolute left-1/2" style={{ top: y, transform: `translate(calc(-50% + ${x}px), -50%)` }} ref={actual ? refActual : undefined}>
      {actual && (
        <motion.span
          className="absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-xl border-2 border-accent bg-surface px-3 py-1 font-display text-sm font-semibold text-accent-text"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden
        >
          Estás acá
          <span className="absolute left-1/2 top-full h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b-2 border-r-2 border-accent bg-surface" />
        </motion.span>
      )}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      >
      <Popover>
        <PopoverTrigger
          aria-label={etiqueta}
          className={clsx(
            'nodo relative flex h-[72px] w-[72px] items-center justify-center rounded-full outline-none focus-visible:ring-4 focus-visible:ring-accent/40',
            hecha && 'bg-exito text-white dark:text-bg',
            actual && 'bg-accent text-accent-fg',
            !hecha && !actual && 'bg-subtle text-muted',
          )}
        >
          {actual && (
            <motion.span
              className="absolute -inset-2 rounded-full border-4 border-accent/30"
              animate={{ scale: [1, 1.08, 1], opacity: [0.9, 0.4, 0.9] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden
            />
          )}
          {hecha ? <Check className="h-8 w-8" strokeWidth={3} aria-hidden /> : leccion.proyecto ? <Hammer className="h-8 w-8" aria-hidden /> : actual ? <Star className="h-8 w-8" fill="currentColor" aria-hidden /> : <Lock className="h-7 w-7" aria-hidden />}
        </PopoverTrigger>
        <PopoverContent side="bottom" className="w-72 rounded-xl p-4">
          <DetalleLeccion leccion={leccion} numero={numero} total={total} estado={estado} alcanza={alcanza} llena={llena} />
        </PopoverContent>
      </Popover>
      </motion.div>
    </div>
  );
}

function Hito({ icono: Icono, logrado, titulo, x, y }) {
  return (
    <div className="absolute left-1/2 flex flex-col items-center" style={{ top: y, transform: `translate(calc(-50% + ${x}px), -36px)` }}>
      <motion.span
        className={clsx('flex h-[72px] w-[72px] items-center justify-center rounded-2xl', logrado ? 'bg-sol text-[#5c3b00]' : 'border-2 border-dashed border-line bg-surface text-muted')}
        style={logrado ? { boxShadow: '0 6px 0 rgb(var(--sol-text) / 0.6)' } : undefined}
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={logrado ? { scale: [0.6, 1.15, 1], opacity: 1, rotate: [0, -10, 10, -5, 0] } : { scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: logrado ? 0.8 : 0.3 }}
      >
        <Icono className="h-8 w-8" fill={logrado ? 'currentColor' : 'none'} aria-hidden />
      </motion.span>
      <span className={clsx('mt-2 max-w-44 text-center text-sm font-semibold', logrado ? 'text-sol-text' : 'text-muted')}>{titulo}</span>
    </div>
  );
}

function Unidad({ unidad, estadoDe, ultima, lenguaje, alcanza, llena, refActual }) {
  const n = unidad.lecciones.length;
  const hechas = unidad.lecciones.filter((l) => estadoDe(l.id) === 'hecha').length;
  const completa = hechas === n;
  // Puntos: las lecciones y, al final, el trofeo (y la meta del lenguaje en la última unidad)
  const hitos = ultima ? 2 : 1;
  const puntos = Array.from({ length: n + hitos }, (_, i) => [DESVIO[i % DESVIO.length], 56 + i * PASO]);
  const hastaDonde = Math.min(puntos.length, hechas + 1); // la línea se pinta hasta la próxima lección
  const alto = puntos.at(-1)[1] + 90;
  const faltan = n - hechas;

  return (
    <section aria-labelledby={`unidad-${unidad.id}`} className="mt-10 first:mt-0">
      <div className="sticky top-16 z-20 -mx-4 bg-bg/90 px-4 py-3 backdrop-blur sm:mx-0 sm:px-0">
        <div className={clsx('flex items-center gap-4 rounded-2xl px-5 py-4', completa ? 'bg-exito text-white dark:text-bg' : 'bg-accent text-accent-fg')}>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold opacity-80">Unidad {unidad.numero}</p>
            <h2 id={`unidad-${unidad.id}`} className="truncate font-display text-xl font-semibold text-current">{unidad.titulo}</h2>
          </div>
          <p className="shrink-0 text-right text-sm font-semibold leading-5">
            {completa ? 'Trofeo ganado' : <>{faltan} {faltan === 1 ? 'lección' : 'lecciones'}<br className="sm:hidden" /> para el trofeo</>}
          </p>
        </div>
      </div>
      <p className="mt-2 text-center text-sm text-muted">{unidad.descripcion}</p>

      <div className="relative mx-auto" style={{ height: alto, maxWidth: ANCHO + 80 }}>
        <svg className="absolute left-1/2 top-0 -translate-x-1/2 overflow-visible" width={ANCHO} height={alto} aria-hidden>
          <path d={curva(puntos)} fill="none" stroke="rgb(var(--line))" strokeWidth="12" strokeLinecap="round" strokeDasharray="1 22" />
          {hastaDonde > 1 && (
            <motion.path
              d={curva(puntos.slice(0, hastaDonde))}
              fill="none"
              stroke="rgb(var(--exito))"
              strokeWidth="12"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          )}
        </svg>
        {unidad.lecciones.map((l, i) => (
          <Nodo
            key={l.id}
            leccion={l}
            numero={i + 1}
            total={n}
            estado={estadoDe(l.id)}
            x={puntos[i][0]}
            y={puntos[i][1]}
            alcanza={alcanza}
            llena={llena}
            refActual={refActual}
          />
        ))}
        <Hito icono={Trophy} logrado={completa} titulo={`Trofeo de ${unidad.titulo}`} x={puntos[n][0]} y={puntos[n][1]} />
        {ultima && <Hito icono={Flag} logrado={completa} titulo={`Meta: terminar ${lenguaje.nombre}`} x={puntos[n + 1][0]} y={puntos[n + 1][1]} />}
      </div>
    </section>
  );
}

export default function Camino({ lenguaje }) {
  const { estado } = useJuego();
  const refActual = useRef(null);

  useEffect(() => {
    try { localStorage.setItem(CLAVE_LENGUAJE, lenguaje.id); } catch {}
  }, [lenguaje.id]);

  const lecciones = lenguaje.unidades.flatMap((u) => u.lecciones);
  const completadas = estado?.completadas ?? {};
  const hechas = lecciones.filter((l) => completadas[l.id]).length;
  const siguiente = lecciones.find((l) => !completadas[l.id]);
  const estadoDe = (id) => (!estado ? 'bloqueada' : completadas[id] ? 'hecha' : id === siguiente?.id ? 'actual' : 'bloqueada');
  const alcanza = estado ? estado.energia >= COSTO_LECCION : false;

  // Al volver al camino, lo deja centrado en donde estás
  const yaHizo = hechas > 0;
  useEffect(() => {
    if (!estado || !yaHizo || !refActual.current) return;
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    refActual.current.scrollIntoView({ block: 'center', behavior: suave ? 'smooth' : 'auto' });
  }, [estado, yaHizo]);

  return (
    <div className="container-page max-w-2xl py-8 md:py-10">
      <header className="card p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <Insignia lenguaje={lenguaje} className="h-16 w-16 p-3" />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-semibold sm:text-3xl">{lenguaje.nombre}</h1>
            <p className="mt-1 text-sm leading-6 text-muted">{lenguaje.descripcion}</p>
          </div>
        </div>
        {estado ? (
          <div className="mt-6">
            <div className="mb-2 flex justify-between text-sm font-semibold text-muted">
              <span>{hechas} de {lecciones.length} lecciones</span>
              {lenguaje.ejecuta && <span>Con código que corre de verdad</span>}
            </div>
            <ProgressBar value={(hechas / lecciones.length) * 100} label={`Avance en ${lenguaje.nombre}`} className="h-3" />
            <div className="mt-5">
              {!siguiente ? (
                <p className="text-sm font-semibold text-exito-text">Terminaste todo {lenguaje.nombre}. Podés repasar cualquier lección.</p>
              ) : alcanza ? (
                <ButtonLink href={`/leccion/${siguiente.id}`} size="lg" className="w-full sm:w-auto">
                  <Play className="h-4 w-4" fill="currentColor" aria-hidden /> {hechas ? 'Continuar' : 'Empezar'}: {siguiente.titulo}
                </ButtonLink>
              ) : (
                <p className="rounded-xl bg-sol-soft px-4 py-3 text-sm text-sol-text">
                  Te quedaste sin energía por ahora. Se recarga sola{estado.energiaLlena && ` y se llena a las ${hora(estado.energiaLlena)}`}.
                </p>
              )}
            </div>
          </div>
        ) : (
          <Skeleton className="mt-6 h-24" />
        )}
      </header>

      <div className="mt-8">
        {lenguaje.unidades.map((u, i) => (
          <Unidad
            key={u.id}
            unidad={u}
            estadoDe={estadoDe}
            ultima={i === lenguaje.unidades.length - 1}
            lenguaje={lenguaje}
            alcanza={alcanza}
            llena={estado?.energiaLlena}
            refActual={refActual}
          />
        ))}
      </div>
    </div>
  );
}
