'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { Check, Lock, Play, RotateCcw, Star } from 'lucide-react';
import { useJuego } from '../JuegoProvider';
import { ButtonLink, ProgressBar, Skeleton } from '../ui';
import { textoSobre } from '@/lib/color';

export const CLAVE_LENGUAJE = 'aprende:lenguaje';

// Zigzag suave del camino, en px desde el centro
const DESVIO = [0, 44, 72, 44, 0, -44, -72, -44];

function Nodo({ leccion, estado, indice, color, numero }) {
  const x = DESVIO[indice % DESVIO.length];
  const hecha = estado === 'hecha';
  const actual = estado === 'actual';
  const etiqueta = `Lección ${numero}: ${leccion.titulo}${hecha ? ' (hecha, repasar)' : actual ? ' (siguiente)' : ' (bloqueada)'}`;
  const cuerpo = (
    <span
      className={clsx(
        'nodo relative flex h-16 w-16 items-center justify-center rounded-full',
        !hecha && !actual && 'bg-subtle text-muted',
        actual && 'bg-accent text-accent-fg',
      )}
      style={hecha ? { backgroundColor: color, color: textoSobre(color) } : undefined}
    >
      {hecha ? <Check className="h-7 w-7" strokeWidth={3} aria-hidden /> : actual ? <Star className="h-7 w-7" fill="currentColor" aria-hidden /> : <Lock className="h-6 w-6" aria-hidden />}
    </span>
  );

  return (
    <li className="flex flex-col items-center" style={{ transform: `translateX(${x}px)` }}>
      {actual && (
        <span className="mb-3 rounded-lg border border-line bg-surface px-3 py-1 text-sm font-semibold text-accent-text">
          Empezar
        </span>
      )}
      {hecha || actual ? (
        <Link href={`/leccion/${leccion.id}`} aria-label={etiqueta} className="rounded-full">{cuerpo}</Link>
      ) : (
        <span role="img" aria-label={etiqueta}>{cuerpo}</span>
      )}
      <span className={clsx('mt-3 max-w-40 text-center text-sm', actual ? 'font-semibold text-fg' : 'text-muted')}>{leccion.titulo}</span>
    </li>
  );
}

export default function Camino({ lenguaje }) {
  const { estado } = useJuego();

  useEffect(() => {
    try { localStorage.setItem(CLAVE_LENGUAJE, lenguaje.id); } catch {}
  }, [lenguaje.id]);

  const lecciones = lenguaje.unidades.flatMap((u) => u.lecciones);
  const completadas = estado?.completadas ?? {};
  const hechas = lecciones.filter((l) => completadas[l.id]).length;
  const siguiente = lecciones.find((l) => !completadas[l.id]);
  const estadoDe = (id) => (completadas[id] ? 'hecha' : id === siguiente?.id ? 'actual' : 'bloqueada');
  const sinVidas = estado && estado.vidas === 0;

  let indice = 0;
  return (
    <div className="container-page max-w-2xl py-10">
      <header className="card p-6">
        <div className="flex items-start gap-4">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold"
            style={{ backgroundColor: lenguaje.color, color: textoSobre(lenguaje.color) }}
            aria-hidden
          >
            {lenguaje.corto}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-semibold">{lenguaje.nombre}</h1>
            <p className="mt-1 text-sm text-muted">{lenguaje.descripcion}</p>
          </div>
        </div>
        {estado ? (
          <div className="mt-6">
            <div className="mb-2 flex justify-between text-sm text-muted">
              <span>{hechas} de {lecciones.length} lecciones</span>
              {lenguaje.ejecuta && <span>Ejercicios con código real</span>}
            </div>
            <ProgressBar value={(hechas / lecciones.length) * 100} label={`Avance en ${lenguaje.nombre}`} />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {siguiente ? (
                sinVidas ? (
                  <p className="text-sm text-muted">
                    Te quedaste sin vidas. Repasá una lección hecha para recuperar una, o esperá a que se recarguen.
                  </p>
                ) : (
                  <ButtonLink href={`/leccion/${siguiente.id}`} size="lg">
                    <Play className="h-4 w-4" fill="currentColor" aria-hidden /> {hechas ? 'Continuar' : 'Empezar'}
                  </ButtonLink>
                )
              ) : (
                <p className="text-sm font-medium text-accent-text">Terminaste todo {lenguaje.nombre}. Podés repasar cualquier lección.</p>
              )}
            </div>
          </div>
        ) : (
          <Skeleton className="mt-6 h-20" />
        )}
      </header>

      {lenguaje.unidades.map((u) => (
        <section key={u.id} className="mt-12" aria-labelledby={`unidad-${u.id}`}>
          <div className="flex items-center gap-4 border-l-4 pl-4" style={{ borderColor: lenguaje.color }}>
            <div>
              <p className="text-sm text-muted">Unidad {u.numero}</p>
              <h2 id={`unidad-${u.id}`} className="text-xl font-semibold">{u.titulo}</h2>
              <p className="text-sm text-muted">{u.descripcion}</p>
            </div>
          </div>
          <ol className="mt-10 flex flex-col items-center gap-8">
            {u.lecciones.map((l, i) => (
              <Nodo key={l.id} leccion={l} numero={i + 1} indice={indice++} estado={estado ? estadoDe(l.id) : 'bloqueada'} color={lenguaje.color} />
            ))}
          </ol>
        </section>
      ))}

      {hechas > 0 && (
        <p className="mt-16 flex items-center justify-center gap-2 text-center text-sm text-muted">
          <RotateCcw className="h-4 w-4" aria-hidden /> Repasar una lección hecha no gasta vidas y te devuelve una.
        </p>
      )}
    </div>
  );
}
