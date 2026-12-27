'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Terminal } from 'lucide-react';
import { useJuego } from '../JuegoProvider';
import { ProgressBar } from '../ui';
import { CLAVE_LENGUAJE } from './Camino';
import { textoSobre } from '@/lib/color';

export function Insignia({ lenguaje, className = 'h-10 w-10 text-xs' }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-lg font-mono font-bold ${className}`}
      style={{ backgroundColor: lenguaje.color, color: textoSobre(lenguaje.color) }}
      aria-hidden
    >
      {lenguaje.corto}
    </span>
  );
}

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
          <Insignia lenguaje={seguir} />
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">Seguir con</p>
            <p className="font-semibold group-hover:text-accent-text">{seguir.nombre}</p>
          </div>
          <ArrowRight className="h-5 w-5 text-muted" aria-hidden />
        </Link>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lenguajes.map((l) => {
          const n = hechas(l);
          return (
            <li key={l.id}>
              <Link href={`/aprender/${l.id}`} className="card-link group flex h-full flex-col p-5">
                <div className="flex items-center gap-3">
                  <Insignia lenguaje={l} />
                  <div className="min-w-0">
                    <p className="font-semibold group-hover:text-accent-text">{l.nombre}</p>
                    <p className="text-xs text-muted">
                      {l.lecciones.length} lecciones
                      {l.ejecuta && <span className="ml-2 inline-flex items-center gap-1"><Terminal className="h-3 w-3" aria-hidden />ejecuta código</span>}
                    </p>
                  </div>
                </div>
                <p className="mt-3 flex-1 text-sm text-muted">{l.descripcion}</p>
                {n > 0 && <ProgressBar value={(n / l.lecciones.length) * 100} label={`Avance en ${l.nombre}`} className="mt-4" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
