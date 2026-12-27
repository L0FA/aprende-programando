'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { motion } from 'motion/react';
import { ArrowRight, Terminal } from 'lucide-react';
import { useJuego } from '../JuegoProvider';
import { ProgressBar } from '../ui';
import { CLAVE_LENGUAJE } from './Camino';

/** Logo del lenguaje sobre una ficha blanca, así se ve igual en tema claro y oscuro. */
export function Insignia({ lenguaje, className = 'h-11 w-11 p-2' }) {
  return (
    <span className={clsx('flex shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-inset ring-black/5', className)} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element -- export estático: sin optimizador de imágenes */}
      <img src={`/lenguajes/${lenguaje.id}.svg`} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" />
    </span>
  );
}

const MotionLink = motion.create(Link);

/** Grilla de lenguajes con el avance de cada uno. `lenguajes` viene de resumenLenguajes(). */
export default function Lenguajes({ lenguajes, mostrarSeguir = true }) {
  const { estado } = useJuego();
  const [ultimo, setUltimo] = useState(null);
  useEffect(() => {
    try { setUltimo(localStorage.getItem(CLAVE_LENGUAJE)); } catch {}
  }, []);

  const hechas = (l) => l.lecciones.filter((id) => estado?.completadas[id]).length;
  const seguir = lenguajes.find((l) => l.id === ultimo);

  return (
    <>
      {mostrarSeguir && seguir && (
        <Link href={`/aprender/${seguir.id}`} className="card-link group mb-8 flex items-center gap-4 p-5">
          <Insignia lenguaje={seguir} className="h-14 w-14 p-2.5" />
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">Seguir donde quedaste</p>
            <p className="font-display text-lg font-semibold group-hover:text-accent-text">{seguir.nombre}</p>
            <ProgressBar value={(hechas(seguir) / seguir.lecciones.length) * 100} label={`Avance en ${seguir.nombre}`} className="mt-2 max-w-xs" />
          </div>
          <ArrowRight className="h-5 w-5 text-muted transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      )}
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {lenguajes.map((l, i) => {
          const n = hechas(l);
          return (
            <motion.li
              key={l.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.07 }}
            >
              <MotionLink
                href={`/aprender/${l.id}`}
                className="card-link group flex h-full flex-col p-5"
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 600, damping: 30 }}
              >
                <div className="flex items-center gap-4">
                  <Insignia lenguaje={l} className="h-14 w-14 p-2.5" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-semibold leading-6 group-hover:text-accent-text">{l.nombre}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-muted">
                      <span>{l.lecciones.length} lecciones</span>
                      {l.ejecuta && <span className="inline-flex items-center gap-1"><Terminal className="h-3.5 w-3.5" aria-hidden />Corre código</span>}
                    </p>
                  </div>
                  {n > 0 && <span className="shrink-0 rounded-lg bg-exito-soft px-2 py-0.5 text-xs font-bold tabular-nums text-exito-text">{n}/{l.lecciones.length}</span>}
                </div>
                <p className="mt-4 flex-1 text-sm leading-6 text-muted">{l.descripcion}</p>
                {n > 0 && <ProgressBar value={(n / l.lecciones.length) * 100} label={`Avance en ${l.nombre}`} className="mt-4" />}
              </MotionLink>
            </motion.li>
          );
        })}
      </ul>
    </>
  );
}
