'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { Check } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { Difficulty, ProgressBar } from './ui';
import { api } from '@/lib/api';
import { plural } from '@/lib/format';

/** Lista ordenada de cursos de una carrera; con sesión iniciada muestra el avance de cada uno. */
export default function TrackCourseList({ courses }) {
  const { user } = useAuth();
  const [progress, setProgress] = useState({});

  useEffect(() => {
    if (!user) return setProgress({});
    api.progress.overview()
      .then((list) => setProgress(Object.fromEntries(list.map((c) => [c.slug, c.progress]))))
      .catch(() => setProgress({}));
  }, [user]);

  return (
    <ol className="mt-6 space-y-3">
      {courses.map((course, i) => {
        const pct = progress[course.slug];
        const done = pct === 100;
        return (
          <li key={course.slug}>
            <Link href={`/courses/${course.slug}`} className="card-link group flex gap-4 p-4 sm:p-6">
              <span
                className={clsx(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-sm',
                  done ? 'border-accent bg-accent text-accent-fg' : 'border-line text-muted'
                )}
                aria-label={done ? 'Completado' : `Paso ${i + 1}`}
              >
                {done ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold group-hover:text-accent-text">{course.title}</h3>
                  <Difficulty value={course.difficulty} />
                </div>
                <p className="mt-1 text-sm text-muted">{course.description}</p>
                <p className="mt-3 text-xs text-muted">
                  {plural(course._count.lessons, 'capítulo', 'capítulos')}
                  {course.exerciseCount > 0 && ` · ${plural(course.exerciseCount, 'ejercicio', 'ejercicios')}`}
                  {course.duration && ` · ${course.duration}`}
                </p>
                {pct !== undefined && !done && (
                  <div className="mt-3 flex items-center gap-3">
                    <ProgressBar value={pct} label={`Progreso en ${course.title}`} />
                    <span className="text-xs tabular-nums text-muted">{pct}%</span>
                  </div>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
