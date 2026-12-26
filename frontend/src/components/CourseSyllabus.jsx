'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { Check, ChevronRight } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { ButtonLink, ProgressBar, Skeleton } from './ui';
import { api } from '@/lib/api';
import { plural } from '@/lib/format';

export default function CourseSyllabus({ course }) {
  const { user, loading: authLoading, openAuth } = useAuth();
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return setProgress(null);
    setLoading(true);
    api.progress.course(course.id)
      .then(setProgress)
      .catch(() => setProgress(null))
      .finally(() => setLoading(false));
  }, [user, course.id]);

  const done = new Set(progress?.completedLessonIds ?? []);
  const next = course.lessons.find((l) => !done.has(l.id)) ?? course.lessons[0];
  const started = done.size > 0;
  const exercises = course.lessons.reduce((n, l) => n + l._count.exercises, 0);

  return (
    <div className="grid gap-12 lg:grid-cols-3">
      <section className="lg:col-span-2" aria-labelledby="temario">
        <h2 id="temario" className="text-xl font-semibold">Temario</h2>
        <p className="mt-1 text-sm text-muted">
          {plural(course.lessons.length, 'capítulo', 'capítulos')}
          {exercises > 0 && ` · ${plural(exercises, 'ejercicio', 'ejercicios')}`}
        </p>
        <ol className="mt-6 space-y-3">
          {course.lessons.map((lesson, i) => {
            const isDone = done.has(lesson.id);
            return (
              <li key={lesson.id}>
                <Link href={`/lesson/${lesson.slug}`} className="card-link group flex items-center gap-4 p-4">
                  <span
                    className={clsx(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-sm',
                      isDone ? 'border-accent bg-accent text-accent-fg' : 'border-line text-muted'
                    )}
                  >
                    {isDone ? <Check className="h-4 w-4" aria-label="Completado" /> : i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-muted">Capítulo {i + 1}</p>
                    <p className="font-medium group-hover:text-accent-text">{lesson.title}</p>
                  </div>
                  {lesson._count.exercises > 0 && (
                    <span className="hidden text-xs text-muted sm:inline">{plural(lesson._count.exercises, 'ejercicio', 'ejercicios')}</span>
                  )}
                  <ChevronRight className="h-4 w-4 text-muted" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card p-6">
          {authLoading || loading ? (
            <div className="space-y-3">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <>
              {progress && (
                <div className="mb-6">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-muted">Tu progreso</span>
                    <span className="font-medium tabular-nums">{progress.progress}%</span>
                  </div>
                  <ProgressBar value={progress.progress} label="Progreso del curso" />
                  <p className="mt-2 text-xs text-muted">
                    {progress.completedLessons} de {progress.totalLessons} capítulos completados
                  </p>
                </div>
              )}
              {next && (
                <ButtonLink href={`/lesson/${next.slug}`} className="w-full">
                  {started ? `Continuar: capítulo ${course.lessons.indexOf(next) + 1}` : 'Empezar curso'}
                </ButtonLink>
              )}
              {!user && (
                <p className="mt-4 text-center text-xs text-muted">
                  <button onClick={() => openAuth('register')} className="font-medium text-accent-text hover:underline">
                    Creá una cuenta
                  </button>{' '}
                  para guardar tu progreso y sumar XP.
                </p>
              )}
            </>
          )}

          {course.tracks?.length > 0 && (
            <div className="mt-6 border-t border-line pt-6">
              <p className="eyebrow mb-3">Forma parte de</p>
              <ul className="space-y-2">
                {course.tracks.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/carreras/${t.slug}`} className="text-sm font-medium text-fg hover:text-accent-text">
                      {t.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
