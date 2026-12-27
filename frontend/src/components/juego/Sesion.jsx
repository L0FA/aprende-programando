'use client';
// Una lección del camino: ejercicios de a uno, corrección al instante y vidas.
// Un error vuelve a poner el ejercicio al final: para terminar hay que acertarlos todos.
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import clsx from 'clsx';
import { Check, Flame, HeartCrack, Lock, X, Zap } from 'lucide-react';
import { useJuego } from '../JuegoProvider';
import { useAuth } from '../AuthProvider';
import { Vidas } from './Hud';
import { ConCodigo, corregir, pareceCodigo, respuestaCorrecta, WIDGETS } from './ejercicios';
import { ButtonLink, ProgressBar, Skeleton } from '../ui';

function Pantalla({ icono: Icono, tono = 'accent', titulo, children }) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <span className={clsx('flex h-16 w-16 items-center justify-center rounded-full', tono === 'accent' ? 'bg-accent-soft text-accent-text' : tono === 'fuego' ? 'bg-fuego-soft text-fuego' : 'bg-danger-soft text-danger')}>
        <Icono className="h-8 w-8" aria-hidden />
      </span>
      <h1 className="mt-6 text-2xl font-semibold">{titulo}</h1>
      {children}
    </div>
  );
}

export default function Sesion({ leccion, lenguaje, anterior }) {
  const router = useRouter();
  const { estado, terminarLeccion } = useJuego();
  const { user, openAuth } = useAuth();
  const ruta = `/aprender/${lenguaje.id}`;
  const total = leccion.ejercicios.length;

  // Lo que había al empezar: define si es repaso y con cuántas vidas arranca
  const inicio = useRef(null);
  if (estado && !inicio.current) {
    inicio.current = { practica: Boolean(estado.completadas[leccion.id]), vidas: estado.vidas, racha: estado.racha, xpHoy: estado.xpHoy, meta: estado.meta };
  }
  const practica = inicio.current?.practica;

  const [fase, setFase] = useState(leccion.intro ? 'intro' : 'ejercicio');
  const [cola, setCola] = useState(() => leccion.ejercicios.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [aciertos, setAciertos] = useState(0);
  const [errores, setErrores] = useState(0);
  const [respuesta, setRespuesta] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [comprobando, setComprobando] = useState(false);
  const [final, setFinal] = useState(null);
  const [falla, setFalla] = useState('');

  const ej = leccion.ejercicios[cola[pos]];
  const vidasRestantes = practica ? null : (inicio.current?.vidas ?? 0) - errores;

  const comprobar = useCallback(async () => {
    if (respuesta === null || resultado || comprobando) return;
    setComprobando(true);
    const r = await corregir(ej, respuesta);
    setComprobando(false);
    setResultado(r);
    if (r.correcto) setAciertos((n) => n + 1);
    else setErrores((n) => n + 1);
  }, [ej, respuesta, resultado, comprobando]);

  const guardar = useCallback(async (completada, erroresFinales) => {
    try {
      const r = await terminarLeccion({ leccion: leccion.id, errores: erroresFinales, completada });
      setFinal(r);
      setFase(r.completada ? 'fin' : 'sinVidas');
    } catch (e) {
      setFalla(e.message || 'No se pudo guardar el progreso.');
      setFase(completada ? 'fin' : 'sinVidas');
    }
  }, [terminarLeccion, leccion.id]);

  const continuar = useCallback(() => {
    if (!resultado) return;
    if (!resultado.correcto && !practica && vidasRestantes <= 0) return void guardar(false, errores);
    const nuevaCola = resultado.correcto ? cola : [...cola, cola[pos]];
    setResultado(null);
    setRespuesta(null);
    if (pos + 1 >= nuevaCola.length) return void guardar(true, errores);
    setCola(nuevaCola);
    setPos(pos + 1);
  }, [resultado, practica, vidasRestantes, guardar, errores, cola, pos]);

  // Salir a la mitad: los errores ya cometidos cuestan vidas igual
  const salir = async () => {
    if (!practica && errores > 0 && fase === 'ejercicio') await terminarLeccion({ leccion: leccion.id, errores, completada: false }).catch(() => {});
    router.push(ruta);
  };

  // Enter comprueba y continúa (salvo escribiendo código, donde Enter es salto de línea)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Enter' || e.target instanceof HTMLTextAreaElement) return;
      if (fase === 'intro') return setFase('ejercicio');
      if (fase !== 'ejercicio') return;
      e.preventDefault();
      if (resultado) continuar();
      else comprobar();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fase, resultado, continuar, comprobar]);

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

  if (!practica && inicio.current.vidas === 0 && fase !== 'fin') {
    return (
      <Pantalla icono={HeartCrack} tono="danger" titulo="Te quedaste sin vidas">
        <p className="mt-3 text-muted">Se recarga una cada 4 horas. Mientras tanto, repasá una lección hecha: no gasta vidas y te devuelve una.</p>
        <ButtonLink href={ruta} className="mt-8" size="lg">Ir a repasar</ButtonLink>
      </Pantalla>
    );
  }

  if (fase === 'sinVidas') {
    return (
      <Pantalla icono={HeartCrack} tono="danger" titulo="Se terminaron las vidas">
        <p className="mt-3 text-muted">
          Llegaste a {aciertos} de {total} ejercicios. Repasá una lección que ya hiciste para recuperar vidas y volvé a intentarlo.
        </p>
        {falla && <p className="mt-3 text-sm text-danger" role="alert">{falla}</p>}
        <ButtonLink href={ruta} className="mt-8" size="lg">Volver al camino</ButtonLink>
      </Pantalla>
    );
  }

  if (fase === 'fin') {
    const xp = final?.xp ?? 0;
    const metaAntes = inicio.current.xpHoy < inicio.current.meta;
    const metaAhora = estado.xpHoy >= estado.meta;
    return (
      <Pantalla icono={Check} titulo={practica ? 'Repaso hecho' : 'Lección completa'}>
        {falla ? (
          <p className="mt-3 text-sm text-danger" role="alert">{falla}</p>
        ) : (
          <>
            <dl className="mt-8 grid w-full grid-cols-3 gap-3">
              <div className="card p-4">
                <dt className="text-xs text-muted">XP</dt>
                <dd className="mt-1 flex items-center justify-center gap-1 font-display text-2xl font-semibold text-accent-text"><Zap className="h-5 w-5" aria-hidden />+{xp}</dd>
              </div>
              <div className="card p-4">
                <dt className="text-xs text-muted">Errores</dt>
                <dd className="mt-1 font-display text-2xl font-semibold">{errores}</dd>
              </div>
              <div className="card p-4">
                <dt className="text-xs text-muted">Racha</dt>
                <dd className="mt-1 flex items-center justify-center gap-1 font-display text-2xl font-semibold text-fuego"><Flame className="h-5 w-5" fill="currentColor" aria-hidden />{estado.racha}</dd>
              </div>
            </dl>
            <p className="mt-6 text-muted">
              {errores === 0 && !practica ? 'Sin errores: sumaste el bonus de lección perfecta.' : practica ? 'Recuperaste una vida por repasar.' : 'Bien hecho. Repasarla más adelante te ayuda a fijarla.'}
            </p>
            {metaAntes && metaAhora && <p className="mt-2 font-semibold text-accent-text">Cumpliste tu meta de hoy.</p>}
            {inicio.current.racha === 0 && estado.racha === 1 && <p className="mt-2 font-semibold text-fuego">Empezaste una racha. Volvé mañana para que crezca.</p>}
          </>
        )}
        {!user && (
          <p className="mt-6 text-sm text-muted">
            Tu progreso queda en este navegador.{' '}
            <button onClick={() => openAuth('register')} className="font-medium text-accent-text hover:underline">Creá una cuenta</button>{' '}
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
      <div className="mx-auto flex w-full max-w-2xl items-center gap-4 px-4 pt-6">
        <button onClick={salir} className="rounded-lg p-2 text-muted hover:bg-subtle hover:text-fg" aria-label="Salir de la lección">
          <X className="h-5 w-5" />
        </button>
        <ProgressBar value={(aciertos / total) * 100} label="Avance de la lección" className="h-3" />
        {practica ? <span className="shrink-0 text-sm font-medium text-muted">Repaso</span> : <Vidas valor={Math.max(0, vidasRestantes)} />}
      </div>

      {fase === 'intro' ? (
        <section className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
          <p className="flex items-center gap-2 text-sm font-medium text-muted">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: lenguaje.color }} aria-hidden />
            {lenguaje.nombre}
          </p>
          <h1 className="mt-2 text-3xl font-semibold">{leccion.titulo}</h1>
          <p className="mt-6 text-lg leading-8 text-fg/90"><ConCodigo texto={leccion.intro} /></p>
          <button className="tecla mt-10 w-full bg-accent text-accent-fg sm:w-auto" onClick={() => setFase('ejercicio')} autoFocus>
            Empezar
          </button>
        </section>
      ) : (
        <>
          <section className="mx-auto w-full max-w-2xl flex-1 px-4 py-10">
            <h1 className="mb-8 text-xl font-semibold leading-8 md:text-2xl"><ConCodigo texto={ej.enunciado} /></h1>
            <Widget key={`${pos}-${cola[pos]}`} ej={ej} onCambio={setRespuesta} bloqueado={Boolean(resultado)} />
            {resultado?.consola && (
              <pre className={clsx('mt-4 whitespace-pre-wrap rounded-lg bg-subtle px-4 py-3 font-mono text-sm', resultado.consola.error && 'text-danger')}>
                {resultado.consola.error ?? (resultado.consola.output || '(sin salida)')}
              </pre>
            )}
          </section>

          <div
            className={clsx(
              'sticky bottom-0 border-t transition-colors',
              !resultado && 'border-line bg-bg',
              resultado?.correcto && 'border-transparent bg-accent-soft',
              resultado && !resultado.correcto && 'border-transparent bg-danger-soft',
            )}
          >
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div role="status" aria-live="polite" className="min-w-0">
                {resultado?.correcto && (
                  <>
                    <p className="text-lg font-semibold text-accent-text">¡Bien!</p>
                    {ej.explicacion && <p className="text-sm text-fg/80"><ConCodigo texto={ej.explicacion} /></p>}
                  </>
                )}
                {correcta && (
                  <>
                    <p className="text-lg font-semibold text-danger">{ej.tipo === 'codigo' ? 'La salida no coincide' : 'Respuesta correcta:'}</p>
                    {ej.tipo === 'codigo' && <p className="text-sm text-fg/80">Se esperaba: <code className="font-mono">{ej.salida}</code>. Una solución posible:</p>}
                    {correcta.texto && <p className={clsx('text-fg', pareceCodigo(correcta.texto) && 'font-mono text-sm')}>{correcta.texto}</p>}
                    {correcta.codigo && <pre className="mt-1 max-h-40 overflow-auto whitespace-pre font-mono text-sm text-fg">{correcta.codigo}</pre>}
                    {ej.explicacion && <p className="mt-1 text-sm text-fg/80"><ConCodigo texto={ej.explicacion} /></p>}
                  </>
                )}
              </div>
              {resultado ? (
                <button
                  className={clsx('tecla shrink-0 sm:min-w-40', resultado.correcto ? 'bg-accent text-accent-fg' : 'bg-danger text-white')}
                  onClick={continuar}
                  autoFocus
                >
                  Continuar
                </button>
              ) : (
                <button className="tecla shrink-0 bg-accent text-accent-fg sm:min-w-40" onClick={comprobar} disabled={respuesta === null || comprobando}>
                  {comprobando ? 'Corriendo…' : 'Comprobar'}
                </button>
              )}
            </div>
          </div>
        </>
      )}

      {fase === 'intro' && <div className="pb-6 text-center text-sm text-muted"><Link href={ruta} className="hover:text-fg">Volver al camino</Link></div>}
    </div>
  );
}
