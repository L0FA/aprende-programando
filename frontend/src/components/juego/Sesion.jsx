'use client';
// Una lección del camino: se paga con energía al empezar, ejercicios de a uno con corrección al instante,
// y al terminar devuelve un poco de energía. Un error vuelve a poner el ejercicio al final: para terminar hay que acertarlos todos.
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import clsx from 'clsx';
import { AnimatePresence, motion } from 'motion/react';
import { BatteryLow, BookOpen, Check, ExternalLink, Flame, Hammer, Lock, Play, RotateCcw, Sparkles, X, Zap } from 'lucide-react';
import { useJuego } from '../JuegoProvider';
import { useAuth } from '../AuthProvider';
import { Energia } from './Hud';
import Confeti from './Confeti';
import { Insignia } from './Lenguajes';
import { ConCodigo, corregir, pareceCodigo, respuestaCorrecta, WIDGETS } from './ejercicios';
import { Button, ButtonLink, ProgressBar, Skeleton } from '../ui';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../shadcn/dialog';
import { COSTO_LECCION, recompensaEnergia } from '@/lib/juego';

const hora = (t) => new Date(t).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
const resorte = { type: 'spring', stiffness: 420, damping: 34 };

function Pantalla({ icono: Icono, tono = 'accent', titulo, children }) {
  const tonos = { accent: 'bg-accent-soft text-accent-text', exito: 'bg-exito-soft text-exito-text', sol: 'bg-sol-soft text-sol-text', muted: 'bg-subtle text-muted' };
  return (
    <div className="relative mx-auto flex min-h-[80vh] max-w-md flex-col items-center justify-center px-4 py-10 text-center">
      <motion.span
        className={clsx('flex h-20 w-20 items-center justify-center rounded-full', tonos[tono])}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      >
        <Icono className="h-10 w-10" aria-hidden />
      </motion.span>
      <h1 className="mt-6 font-display text-2xl font-semibold sm:text-3xl">{titulo}</h1>
      {children}
    </div>
  );
}

function Dato({ etiqueta, valor, icono: Icono, tono, retraso }) {
  return (
    <motion.div className="card p-4" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...resorte, delay: retraso }}>
      <dt className="text-xs font-semibold text-muted">{etiqueta}</dt>
      <dd className={clsx('mt-1 flex items-center justify-center gap-1 font-display text-2xl font-semibold', tono)}>
        {Icono && <Icono className="h-5 w-5" fill="currentColor" aria-hidden />}
        {valor}
      </dd>
    </motion.div>
  );
}

export default function Sesion({ leccion, lenguaje, anterior }) {
  const router = useRouter();
  const { estado, empezarLeccion, terminarLeccion } = useJuego();
  const { user, openAuth } = useAuth();
  const ruta = `/aprender/${lenguaje.id}`;
  const total = leccion.ejercicios.length;
  const teorias = leccion.ejercicios.filter((e) => e.tipo === 'teoria').length;

  // Lo que había al entrar: define si es repaso y cómo venían la racha y la meta
  const inicio = useRef(null);
  if (estado && !inicio.current) {
    inicio.current = { practica: Boolean(estado.completadas[leccion.id]), racha: estado.racha, xpHoy: estado.xpHoy, meta: estado.meta };
  }
  const practica = inicio.current?.practica;

  const [fase, setFase] = useState('inicio');
  const [cola, setCola] = useState(() => leccion.ejercicios.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [aciertos, setAciertos] = useState(0);
  const [errores, setErrores] = useState(0);
  const [respuesta, setRespuesta] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [comprobando, setComprobando] = useState(false);
  const [empezando, setEmpezando] = useState(false);
  const [final, setFinal] = useState(null);
  const [falla, setFalla] = useState('');
  const [salirAbierto, setSalirAbierto] = useState(false);

  const ej = leccion.ejercicios[cola[pos]];
  const yaEmpezada = estado?.enCurso === leccion.id;

  const empezar = useCallback(async () => {
    setEmpezando(true);
    setFalla('');
    try {
      await empezarLeccion(leccion.id);
      setFase('ejercicio');
    } catch (e) {
      setFalla(e.message || 'No se pudo empezar la lección.');
    } finally {
      setEmpezando(false);
    }
  }, [empezarLeccion, leccion.id]);

  const comprobar = useCallback(async () => {
    if (respuesta === null || resultado || comprobando) return;
    setComprobando(true);
    const r = await corregir(ej, respuesta);
    setComprobando(false);
    setResultado(r);
    if (r.correcto) setAciertos((n) => n + 1);
    else setErrores((n) => n + 1);
  }, [ej, respuesta, resultado, comprobando]);

  const guardar = useCallback(async (erroresFinales) => {
    try {
      setFinal(await terminarLeccion({ leccion: leccion.id, errores: erroresFinales }));
    } catch (e) {
      setFalla(e.message || 'No se pudo guardar el progreso.');
    }
    setFase('fin');
  }, [terminarLeccion, leccion.id]);

  const avanzar = useCallback((correcto) => {
    const nuevaCola = correcto ? cola : [...cola, cola[pos]];
    setResultado(null);
    setRespuesta(null);
    if (pos + 1 >= nuevaCola.length) return void guardar(errores);
    setCola(nuevaCola);
    setPos(pos + 1);
  }, [guardar, errores, cola, pos]);

  const continuar = useCallback(() => {
    if (resultado) avanzar(resultado.correcto);
  }, [resultado, avanzar]);

  // La teoría no se corrige: leerla cuenta como paso hecho
  const entendido = useCallback(() => {
    setAciertos((n) => n + 1);
    avanzar(true);
  }, [avanzar]);
  const esTeoria = ej?.tipo === 'teoria';

  // Enter comprueba y continúa (salvo escribiendo código, donde Enter es salto de línea)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Enter' || e.target instanceof HTMLTextAreaElement || salirAbierto) return;
      if (fase !== 'ejercicio') return;
      e.preventDefault();
      if (esTeoria) entendido();
      else if (resultado) continuar();
      else comprobar();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fase, resultado, continuar, comprobar, salirAbierto, esTeoria, entendido]);

  if (!estado) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <Skeleton className="h-4" />
        <Skeleton className="mt-12 h-8 w-2/3" />
        <Skeleton className="mt-8 h-48" />
      </div>
    );
  }

  if (anterior && !estado.completadas[anterior] && !practica) {
    return (
      <Pantalla icono={Lock} tono="muted" titulo="Esta lección todavía está bloqueada">
        <p className="mt-3 text-muted">Completá la lección anterior del camino para desbloquearla.</p>
        <ButtonLink href={ruta} className="mt-8" size="lg">Volver al camino</ButtonLink>
      </Pantalla>
    );
  }

  if (fase === 'inicio') {
    const alcanza = yaEmpezada || estado.energia >= COSTO_LECCION;
    if (!alcanza) {
      return (
        <Pantalla icono={BatteryLow} tono="sol" titulo="Te quedaste sin energía">
          <p className="mt-3 text-muted">
            Cada lección usa {COSTO_LECCION} y tenés {estado.energia}. Se recarga sola, un punto cada 3 minutos
            {estado.energiaLlena && `: a las ${hora(estado.energiaLlena)} vas a tenerla llena`}.
          </p>
          <ButtonLink href={ruta} className="mt-8" size="lg">Volver al camino</ButtonLink>
        </Pantalla>
      );
    }
    return (
      <div className="flex min-h-screen flex-col">
        <div className="mx-auto flex w-full max-w-2xl items-center justify-between px-4 pt-5">
          <Link href={ruta} className="rounded-xl p-2 text-muted hover:bg-subtle hover:text-fg" aria-label="Volver al camino">
            <X className="h-6 w-6" />
          </Link>
          <Energia valor={estado.energia} />
        </div>
        <motion.section className="mx-auto w-full max-w-2xl flex-1 px-4 py-10" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={resorte}>
          <div className="flex items-center gap-3">
            <Insignia lenguaje={lenguaje} />
            <p className="font-semibold text-muted">{lenguaje.nombre}{practica && ' · repaso'}</p>
          </div>
          <h1 className="mt-5 font-display text-3xl font-semibold leading-tight sm:text-4xl">{leccion.titulo}</h1>
          {leccion.intro && <p className="mt-6 text-lg leading-8 text-fg/90"><ConCodigo texto={leccion.intro} /></p>}
          <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
            {leccion.proyecto && <li className="inline-flex items-center gap-1 rounded-xl bg-accent-soft px-3 py-1.5 text-accent-text"><Hammer className="h-4 w-4" aria-hidden /> Proyecto</li>}
            <li className="rounded-xl bg-subtle px-3 py-1.5 text-muted">{total - teorias} de práctica · {teorias} de teoría</li>
            <li className="inline-flex items-center gap-1 rounded-xl bg-sol-soft px-3 py-1.5 text-sol-text">
              <Zap className="h-4 w-4" fill="currentColor" aria-hidden />
              {yaEmpezada ? 'Ya pagada: retomala sin costo' : `Usa ${COSTO_LECCION}, devuelve hasta ${recompensaEnergia(0)}`}
            </li>
          </ul>
          {leccion.fuentes?.length > 0 && (
            <div className="mt-10">
              <h2 className="text-sm font-semibold text-muted">Para profundizar</h2>
              <ul className="mt-2 space-y-1.5">
                {leccion.fuentes.map((f) => (
                  <li key={f.url}>
                    <a href={f.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text hover:underline">
                      {f.titulo} <ExternalLink className="h-3.5 w-3.5" aria-hidden /><span className="sr-only">(se abre en otra pestaña)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {falla && <p className="mt-6 text-sm text-danger" role="alert">{falla}</p>}
        </motion.section>
        <div className="sticky bottom-0 border-t border-line bg-bg">
          <div className="mx-auto flex w-full max-w-2xl px-4 py-5 sm:justify-end">
            <button className="tecla w-full bg-accent text-accent-fg sm:w-auto sm:min-w-48" onClick={empezar} disabled={empezando} autoFocus>
              {yaEmpezada ? <><RotateCcw className="mr-2 h-5 w-5" aria-hidden /> Retomar</> : <><Play className="mr-2 h-5 w-5" fill="currentColor" aria-hidden /> Empezar</>}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (fase === 'fin') {
    const xp = final?.xp ?? 0;
    const metaAntes = inicio.current.xpHoy < inicio.current.meta;
    const metaAhora = estado.xpHoy >= estado.meta;
    const perfecta = errores === 0;
    return (
      <Pantalla icono={perfecta ? Sparkles : Check} tono="exito" titulo={perfecta ? '¡Lección perfecta!' : practica ? 'Repaso hecho' : 'Lección completa'}>
        {perfecta && !falla && <Confeti />}
        {falla ? (
          <p className="mt-3 text-sm text-danger" role="alert">{falla}</p>
        ) : (
          <>
            <dl className="mt-8 grid w-full grid-cols-3 gap-3">
              <Dato etiqueta="XP" valor={`+${xp}`} icono={Sparkles} tono="text-accent-text" retraso={0.1} />
              <Dato etiqueta="Energía" valor={`+${final?.energia ?? 0}`} icono={Zap} tono="text-sol-text" retraso={0.2} />
              <Dato etiqueta="Racha" valor={estado.racha} icono={Flame} tono="text-fuego" retraso={0.3} />
            </dl>
            <p className="mt-6 text-muted">
              {perfecta ? 'Sin errores: sumaste el bonus de XP y la mayor recarga de energía.' : `Te equivocaste ${errores} ${errores === 1 ? 'vez' : 'veces'}. Repasarla más adelante te ayuda a fijarla.`}
            </p>
            {metaAntes && metaAhora && <p className="mt-2 font-semibold text-exito-text">Cumpliste tu meta de hoy.</p>}
            {inicio.current.racha === 0 && estado.racha === 1 && <p className="mt-2 font-semibold text-fuego">Empezaste una racha. Volvé mañana para que crezca.</p>}
          </>
        )}
        {!user && (
          <p className="mt-6 text-sm text-muted">
            Tu progreso queda en este navegador.{' '}
            <button onClick={() => openAuth('register')} className="font-semibold text-accent-text hover:underline">Creá una cuenta</button>{' '}
            para guardarlo y entrar a la liga.
          </p>
        )}
        <ButtonLink href={ruta} className="mt-8 w-full" size="lg">Continuar</ButtonLink>
      </Pantalla>
    );
  }

  const Widget = WIDGETS[ej.tipo];
  const correcta = resultado && !resultado.correcto ? respuestaCorrecta(ej) : null;

  return (
    <div className="flex min-h-screen flex-col">
      <div className="mx-auto flex w-full max-w-2xl items-center gap-3 px-4 pt-5 sm:gap-4">
        <button onClick={() => setSalirAbierto(true)} className="rounded-xl p-2 text-muted hover:bg-subtle hover:text-fg" aria-label="Salir de la lección">
          <X className="h-6 w-6" />
        </button>
        <ProgressBar value={(aciertos / total) * 100} label="Avance de la lección" className="h-4" />
        {practica && <span className="shrink-0 text-sm font-semibold text-muted">Repaso</span>}
      </div>

      <section className="mx-auto w-full max-w-2xl flex-1 overflow-x-clip px-4 py-8 sm:py-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${pos}-${cola[pos]}`}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -40, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {esTeoria && <p className="mb-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text"><BookOpen className="h-4 w-4" aria-hidden /> Teoría</p>}
            <h1 className="mb-8 font-display text-xl font-semibold leading-8 md:text-2xl"><ConCodigo texto={ej.enunciado} /></h1>
            <motion.div
              animate={resultado && !resultado.correcto ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Widget ej={ej} onCambio={setRespuesta} bloqueado={Boolean(resultado)} />
            </motion.div>
            {resultado?.consola && (
              <pre className={clsx('mt-4 whitespace-pre-wrap rounded-xl bg-subtle px-4 py-3 font-mono text-sm', resultado.consola.error && 'text-danger')}>
                {resultado.consola.error ?? (resultado.consola.output || '(sin salida)')}
              </pre>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      <div className="sticky bottom-0">
        <div className="relative overflow-hidden border-t border-line bg-bg">
          <AnimatePresence>
            {resultado && (
              <motion.div
                key="tono"
                className={clsx('absolute inset-0', resultado.correcto ? 'bg-exito-soft' : 'bg-danger-soft')}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ opacity: 0 }}
                transition={resorte}
                aria-hidden
              />
            )}
          </AnimatePresence>
          <div className="relative mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div role="status" aria-live="polite" className="min-w-0">
              {resultado?.correcto && (
                <motion.div initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={resorte}>
                  <p className="flex items-center gap-2 font-display text-xl font-semibold text-exito-text"><Check className="h-6 w-6" strokeWidth={3} aria-hidden /> ¡Bien!</p>
                  {ej.explicacion && <p className="mt-1 text-sm text-fg/80"><ConCodigo texto={ej.explicacion} /></p>}
                </motion.div>
              )}
              {correcta && (
                <motion.div initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={resorte}>
                  <p className="font-display text-xl font-semibold text-danger">{ej.tipo === 'codigo' ? 'La salida no coincide' : 'Respuesta correcta:'}</p>
                  {ej.tipo === 'codigo' && <p className="text-sm text-fg/80">Se esperaba: <code className="font-mono">{ej.salida}</code>. Una solución posible:</p>}
                  {correcta.texto && <p className={clsx('text-fg', pareceCodigo(correcta.texto) && 'font-mono text-sm')}>{correcta.texto}</p>}
                  {correcta.codigo && <pre className="mt-1 max-h-40 overflow-auto whitespace-pre font-mono text-sm text-fg">{correcta.codigo}</pre>}
                  {ej.explicacion && <p className="mt-1 text-sm text-fg/80"><ConCodigo texto={ej.explicacion} /></p>}
                  <p className="mt-1 text-sm text-muted">Este ejercicio vuelve al final.</p>
                </motion.div>
              )}
            </div>
            {esTeoria ? (
              <button className="tecla shrink-0 bg-accent text-accent-fg sm:ml-auto sm:min-w-44" onClick={entendido} autoFocus>
                Entendido
              </button>
            ) : resultado ? (
              <button
                className={clsx('tecla shrink-0 sm:min-w-44', resultado.correcto ? 'bg-exito text-white dark:text-bg' : 'bg-danger text-white dark:text-bg')}
                onClick={continuar}
                autoFocus
              >
                Continuar
              </button>
            ) : (
              <button className="tecla shrink-0 bg-accent text-accent-fg sm:min-w-44" onClick={comprobar} disabled={respuesta === null || comprobando}>
                {comprobando ? 'Corriendo…' : 'Comprobar'}
              </button>
            )}
          </div>
        </div>
      </div>

      <Dialog open={salirAbierto} onOpenChange={setSalirAbierto}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display">¿Salir de la lección?</DialogTitle>
            <DialogDescription>
              Vas a perder lo que hiciste en esta lección. La energía que usaste no vuelve, pero podés retomarla sin pagar de nuevo mientras no empieces otra.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            <Button variant="secondary" onClick={() => router.push(ruta)}>Salir</Button>
            <Button onClick={() => setSalirAbierto(false)} autoFocus>Seguir aprendiendo</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
