'use client';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { ArrowDown, ArrowUp, Trophy } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { useJuego } from '@/components/JuegoProvider';
import { Button, ButtonLink, EmptyState, PageHeader, Skeleton } from '@/components/ui';
import { api } from '@/lib/api';
import { LIGAS } from '@/lib/juego';

function faltan(ms) {
  const h = Math.max(0, Math.floor(ms / 3600e3));
  if (h >= 48) return `${Math.floor(h / 24)} días`;
  if (h >= 1) return `${h} h`;
  return 'menos de una hora';
}

export default function LigaPage() {
  const { user, loading, openAuth } = useAuth();
  const { estado } = useJuego();
  const [liga, setLiga] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Liga · Aprende Programando';
  }, []);

  // Se vuelve a pedir cuando cambia el XP (por ejemplo, al volver de una lección)
  useEffect(() => {
    if (!user) return setLiga(null);
    api.juego.liga().then(setLiga).catch((e) => setError(e.message));
  }, [user, estado?.xp]);

  if (!loading && !user) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={Trophy}
          title="La liga es para quienes tienen cuenta"
          description="Cada semana competís por XP con otras personas de tu misma liga. Los primeros suben, los últimos bajan."
          action={<Button onClick={() => openAuth('register')}>Crear cuenta</Button>}
        />
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title={liga ? `Liga ${liga.nombre}` : 'Liga'}
        description={liga ? `La semana cierra en ${faltan(liga.termina - Date.now())}. El 20 % de arriba sube de liga y el de abajo baja.` : undefined}
      >
        {liga && (
          <ol className="mt-8 flex gap-1.5" aria-label="Ligas">
            {LIGAS.map((n, i) => (
              <li key={n} title={n} className={clsx('h-2 flex-1 rounded-full', i < liga.nivel ? 'bg-accent/40' : i === liga.nivel ? 'bg-accent' : 'bg-subtle')}>
                <span className="sr-only">{n}{i === liga.nivel ? ' (tu liga)' : ''}</span>
              </li>
            ))}
          </ol>
        )}
      </PageHeader>
      <div className="container-page max-w-2xl py-12">
        {error && <p className="mb-6 text-sm text-danger" role="alert">{error}</p>}
        {!liga ? (
          <Skeleton className="h-64" />
        ) : (
          <>
            {!liga.participa && (
              <div className="card mb-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted">Todavía no sumaste XP esta semana. Terminá una lección para entrar a la tabla.</p>
                <ButtonLink href="/aprender" className="shrink-0">Hacer una lección</ButtonLink>
              </div>
            )}
            {liga.tabla.length > 0 && (
              <ol className="card divide-y divide-line">
                {liga.tabla.map((f, i) => {
                  const sube = i < liga.sube;
                  const baja = liga.baja > 0 && i >= liga.tabla.length - liga.baja;
                  return (
                    <li key={i} className={clsx('flex items-center gap-4 px-5 py-3', f.yo && 'bg-accent-soft')}>
                      <span className={clsx('w-6 text-right font-mono text-sm', sube ? 'text-accent-text' : baja ? 'text-danger' : 'text-muted')}>{i + 1}</span>
                      <span className={clsx('flex-1 truncate', f.yo && 'font-semibold')}>{f.nombre}{f.yo && ' (vos)'}</span>
                      {sube && <ArrowUp className="h-4 w-4 text-accent-text" aria-label="Zona de ascenso" />}
                      {baja && <ArrowDown className="h-4 w-4 text-danger" aria-label="Zona de descenso" />}
                      <span className="w-16 text-right text-sm tabular-nums text-muted">{f.xp} XP</span>
                    </li>
                  );
                })}
              </ol>
            )}
          </>
        )}
      </div>
    </>
  );
}
