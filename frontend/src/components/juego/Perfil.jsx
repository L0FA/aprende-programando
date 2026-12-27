'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { ArrowRight, Flame, Trophy, Zap } from 'lucide-react';
import { useAuth } from '../AuthProvider';
import { useJuego } from '../JuegoProvider';
import { CourseCard } from '../CourseCard';
import { Button, ProgressBar, Skeleton } from '../ui';
import { Insignia } from './Lenguajes';
import { api } from '@/lib/api';
import { METAS } from '@/lib/juego';

const NOMBRES_META = { 10: 'Tranqui', 20: 'Normal', 30: 'En serio', 50: 'A fondo' };

function Dato({ icono: Icono, valor, etiqueta, tono }) {
  return (
    <div className="card p-4">
      <p className={clsx('flex items-center gap-2 font-display text-2xl font-semibold', tono)}>
        <Icono className="h-5 w-5" aria-hidden /> {valor}
      </p>
      <p className="mt-1 text-sm text-muted">{etiqueta}</p>
    </div>
  );
}

function BorrarCuenta() {
  const { deleteAccount } = useAuth();
  const [abierto, setAbierto] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [borrando, setBorrando] = useState(false);

  const borrar = async (e) => {
    e.preventDefault();
    setBorrando(true);
    setError('');
    try {
      await deleteAccount(password);
    } catch (err) {
      setError(err.message);
      setBorrando(false);
    }
  };

  if (!abierto) {
    return <button onClick={() => setAbierto(true)} className="text-sm text-muted underline-offset-4 hover:text-danger hover:underline">Borrar mi cuenta</button>;
  }
  return (
    <form onSubmit={borrar} className="card max-w-md border-danger/40 p-5">
      <p className="font-medium">Borrar la cuenta</p>
      <p className="mt-1 text-sm text-muted">Se borran tu progreso, tu racha y tu lugar en la liga. No se puede deshacer.</p>
      <label htmlFor="borrar-pass" className="mt-4 block text-sm font-medium">Tu contraseña</label>
      <input id="borrar-pass" type="password" className="input mt-1" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
      {error && <p className="mt-2 text-sm text-danger" role="alert">{error}</p>}
      <div className="mt-4 flex gap-2">
        <Button type="submit" loading={borrando} className="bg-danger text-white hover:bg-danger/90">Borrar definitivamente</Button>
        <Button type="button" variant="ghost" onClick={() => setAbierto(false)}>Cancelar</Button>
      </div>
    </form>
  );
}

export default function Perfil({ lenguajes }) {
  const { user, loading, openAuth } = useAuth();
  const { estado, cambiarMeta } = useJuego();
  const [cursos, setCursos] = useState(null);

  useEffect(() => {
    if (!user) return setCursos(null);
    api.progress.overview().then(setCursos).catch(() => setCursos([]));
  }, [user]);

  const hechas = (l) => l.lecciones.filter((id) => estado?.completadas[id]).length;
  const empezados = lenguajes.filter((l) => hechas(l) > 0);

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="container-page py-12">
          <h1 className="text-3xl font-semibold md:text-4xl">{user ? `Hola, ${user.nombre}` : 'Tu progreso'}</h1>
          {!loading && !user && (
            <p className="mt-3 max-w-xl text-muted">
              Estás jugando sin cuenta: tu progreso queda solo en este navegador.{' '}
              <button onClick={() => openAuth('register')} className="font-medium text-accent-text hover:underline">Creá una cuenta</button>{' '}
              para guardarlo, usarlo en otros dispositivos y entrar a la liga.
            </p>
          )}
          {estado ? (
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              <Dato icono={Flame} valor={estado.racha} etiqueta={estado.racha === 1 ? 'día de racha' : 'días de racha'} tono="text-fuego" />
              <Dato icono={Zap} valor={estado.xp} etiqueta={`XP · nivel ${estado.nivel}`} tono="text-accent-text" />
              <Dato icono={Zap} valor={`${estado.xpHoy}/${estado.meta}`} etiqueta="XP de hoy" />
              {estado.liga ? (
                <Link href="/liga" className="card-link p-4">
                  <p className="flex items-center gap-2 font-display text-2xl font-semibold"><Trophy className="h-5 w-5" aria-hidden /> {estado.liga.nombre}</p>
                  <p className="mt-1 text-sm text-muted">tu liga esta semana</p>
                </Link>
              ) : (
                <Dato icono={Trophy} valor="—" etiqueta="liga (con cuenta)" />
              )}
            </div>
          ) : (
            <Skeleton className="mt-8 h-24" />
          )}
        </div>
      </header>

      <div className="container-page space-y-12 py-12">
        <section aria-labelledby="meta">
          <h2 id="meta" className="text-xl font-semibold">Meta diaria</h2>
          <p className="mt-1 text-sm text-muted">Cuánto XP querés sumar por día. Una lección da entre 10 y 15.</p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4" role="radiogroup" aria-label="Meta diaria">
            {METAS.map((m) => (
              <button
                key={m}
                role="radio"
                aria-checked={estado?.meta === m}
                onClick={() => cambiarMeta(m)}
                disabled={!estado}
                className={clsx('ficha flex flex-col items-start px-4 py-3 font-sans', estado?.meta === m && 'border-accent bg-accent-soft')}
              >
                <span className="font-semibold">{NOMBRES_META[m]}</span>
                <span className="text-sm text-muted">{m} XP por día</span>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="lenguajes">
          <h2 id="lenguajes" className="text-xl font-semibold">Lenguajes</h2>
          {estado && empezados.length === 0 ? (
            <p className="mt-2 text-sm text-muted">
              Todavía no hiciste ninguna lección. <Link href="/aprender" className="font-medium text-accent-text hover:underline">Elegí un lenguaje</Link>.
            </p>
          ) : (
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {empezados.map((l) => (
                <li key={l.id}>
                  <Link href={`/aprender/${l.id}`} className="card-link group flex items-center gap-4 p-4">
                    <Insignia lenguaje={l} />
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold group-hover:text-accent-text">{l.nombre}</span>
                        <span className="text-muted">{hechas(l)}/{l.lecciones.length}</span>
                      </div>
                      <ProgressBar value={(hechas(l) / l.lecciones.length) * 100} label={`Avance en ${l.nombre}`} className="mt-2" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {user && cursos && cursos.length > 0 && (
          <section aria-labelledby="biblioteca">
            <h2 id="biblioteca" className="text-xl font-semibold">Cursos de la biblioteca</h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cursos.map((c) => <CourseCard key={c.slug} course={c} progress={c.progress} />)}
            </div>
          </section>
        )}

        {user && (
          <section className="border-t border-line pt-8">
            <BorrarCuenta />
          </section>
        )}
      </div>
    </>
  );
}
