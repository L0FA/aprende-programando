'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, TrendingUp } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { CourseCard } from '@/components/CourseCard';
import { Button, ButtonLink, EmptyState, ProgressBar, Skeleton, Stat } from '@/components/ui';
import { api } from '@/lib/api';

export default function ProgressPage() {
  const { user, loading: authLoading, openAuth } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Mi progreso · Aprende Programando';
  }, []);

  useEffect(() => {
    if (!user) return setData(null);
    setError('');
    Promise.all([api.progress.stats(), api.progress.overview()])
      .then(([stats, courses]) => setData({ stats, courses }))
      .catch((e) => setError(e.message || 'No se pudo cargar tu progreso'));
  }, [user]);

  if (!authLoading && !user) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={TrendingUp}
          title="Iniciá sesión para ver tu progreso"
          description="Guardamos los capítulos que completás, los ejercicios que resolvés y la experiencia que vas sumando."
          action={<Button onClick={() => openAuth('login')}>Iniciar sesión</Button>}
        />
      </div>
    );
  }

  const loading = authLoading || (!data && !error);
  const { stats, courses = [] } = data ?? {};
  const inProgress = courses.filter((c) => c.progress < 100);
  const finished = courses.filter((c) => c.progress === 100);
  const resume = inProgress.find((c) => c.completedLessons > 0) ?? inProgress[0];
  const rankSpan = stats?.xpToNextRank ? stats.xp + stats.xpToNextRank : null;

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="container-page py-12">
          <p className="eyebrow mb-3">Mi progreso</p>
          <h1 className="text-3xl font-semibold md:text-4xl">Hola, {user?.name || 'estudiante'}</h1>
          {error && <p className="mt-4 text-sm text-danger" role="alert">{error}</p>}
          {loading ? (
            <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
              {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-14" />)}
            </div>
          ) : stats && (
            <>
              <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
                <Stat value={stats.xp} label="XP total" />
                <Stat value={stats.rank} label={`Rango · nivel ${stats.level}`} />
                <Stat value={stats.completedLessons} label="capítulos completados" />
                <Stat value={stats.solvedExercises} label="ejercicios resueltos" />
              </div>
              {rankSpan && (
                <div className="mt-8 max-w-md">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-muted">Próximo rango: {stats.nextRankName}</span>
                    <span className="tabular-nums text-muted">faltan {stats.xpToNextRank} XP</span>
                  </div>
                  <ProgressBar value={(stats.xp / rankSpan) * 100} label="Avance hacia el próximo rango" />
                </div>
              )}
            </>
          )}
        </div>
      </header>

      <div className="container-page space-y-12 py-12">
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-56" />)}
          </div>
        ) : courses.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="Todavía no empezaste ningún curso"
            description="Elegí una carrera y completá tu primer capítulo; tu avance va a aparecer acá."
            action={<ButtonLink href="/carreras">Ver carreras</ButtonLink>}
          />
        ) : (
          <>
            {resume?.nextLesson && (
              <Link href={`/lesson/${resume.nextLesson.slug}`} className="card-link group flex items-center justify-between gap-4 p-6">
                <div>
                  <p className="eyebrow">Seguir donde quedaste</p>
                  <p className="mt-2 font-semibold group-hover:text-accent-text">{resume.nextLesson.title}</p>
                  <p className="text-sm text-muted">{resume.title}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-muted" aria-hidden />
              </Link>
            )}
            {inProgress.length > 0 && (
              <section>
                <h2 className="mb-6 text-xl font-semibold">En curso</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {inProgress.map((c) => <CourseCard key={c.slug} course={c} progress={c.progress} />)}
                </div>
              </section>
            )}
            {finished.length > 0 && (
              <section>
                <h2 className="mb-6 text-xl font-semibold">Terminados</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {finished.map((c) => <CourseCard key={c.slug} course={c} progress={100} />)}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </>
  );
}
