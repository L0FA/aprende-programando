'use client';
// El ejercicio de muestra de la portada, jugándose solo: la ficha vuela al hueco, aparece "¡Bien!"
// y la energía se recarga. Con "reducir movimiento" queda quieto en el resultado final.
import { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Check, Zap } from 'lucide-react';

const FICHAS = ['console.log', 'print', 'echo', 'console'];
// Pasos del bucle: 0 vacío, 1 ficha en el hueco, 2 corregido
const DURACION = [1600, 900, 2600];
const resorte = { type: 'spring', stiffness: 380, damping: 30 };

export default function Demo() {
  const quieto = useReducedMotion();
  const [paso, setPaso] = useState(2);

  useEffect(() => {
    if (quieto) return setPaso(2);
    const t = setTimeout(() => setPaso((p) => (p + 1) % 3), DURACION[paso]);
    return () => clearTimeout(t);
  }, [paso, quieto]);

  const puesta = paso >= 1;
  const bien = paso === 2;

  return (
    <div className="card overflow-hidden shadow-overlay" role="img" aria-label="Ejemplo de ejercicio: completar el código con console.log">
      <div className="flex items-center gap-3 px-6 pt-5" aria-hidden>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-subtle">
          <motion.div className="h-full rounded-full bg-accent" initial={false} animate={{ width: bien ? '80%' : '60%' }} transition={resorte} />
        </div>
        <span className="inline-flex items-center gap-1 text-sm font-bold tabular-nums text-sol-text">
          <Zap className="h-4 w-4 text-sol" fill="currentColor" />
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={bien ? 91 : 86} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={resorte}>
              {bien ? 91 : 86}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
      <LayoutGroup>
        <div className="px-6 py-6" aria-hidden>
          <p className="font-display text-lg font-semibold">Completá para mostrar el mensaje.</p>
          <pre className="mt-4 flex items-center rounded-xl border border-line bg-subtle p-4 font-mono text-sm leading-9">
            <span className="mr-0.5 inline-flex h-8 min-w-[7.5rem] items-center justify-center rounded-md border-b-2 border-muted/50">
              {puesta && (
                <motion.span layoutId="ficha-demo" transition={resorte} className="rounded-md bg-surface px-2 leading-7 text-fg">
                  console.log
                </motion.span>
              )}
            </span>
            {'("Hola mundo");'}
          </pre>
          <div className="mt-5 flex flex-wrap gap-3">
            {FICHAS.map((f) =>
              f === 'console.log' && !puesta ? (
                <motion.span key={f} layoutId="ficha-demo" transition={resorte} className="ficha">{f}</motion.span>
              ) : (
                <span key={f} className={f === 'console.log' ? 'ficha invisible' : 'ficha'}>{f}</span>
              ),
            )}
          </div>
        </div>
      </LayoutGroup>
      <div className="relative h-[72px] overflow-hidden border-t border-line" aria-hidden>
        <AnimatePresence initial={false}>
          {bien && (
            <motion.div
              className="absolute inset-0 flex items-center justify-between gap-4 bg-exito-soft px-6"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={resorte}
            >
              <p className="flex items-center gap-2 font-display text-lg font-semibold text-exito-text">
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...resorte, delay: 0.1 }}>
                  <Check className="h-5 w-5" strokeWidth={3} />
                </motion.span>
                ¡Bien!
              </p>
              <span className="tecla h-10 bg-exito px-5 text-sm text-white dark:text-bg">Continuar</span>
            </motion.div>
          )}
        </AnimatePresence>
        {!bien && (
          <div className="flex h-full items-center justify-end px-6">
            <span className={`tecla h-10 px-5 text-sm ${puesta ? 'bg-accent text-accent-fg' : 'bg-subtle text-muted shadow-none'}`}>Comprobar</span>
          </div>
        )}
      </div>
    </div>
  );
}
