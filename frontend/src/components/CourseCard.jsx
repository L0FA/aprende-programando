import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Difficulty, ProgressBar } from './ui';
import { plural, totalHours } from '@/lib/format';

export function CourseCard({ course, progress }) {
  return (
    <Link href={`/courses/${course.slug}`} className="card-link group flex h-full flex-col p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="eyebrow">{course.category?.name}</span>
        <Difficulty value={course.difficulty} />
      </div>
      <h3 className="text-lg font-semibold group-hover:text-accent-text">{course.title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted">{course.description}</p>
      <div className="mt-6 flex items-center gap-3 text-xs text-muted">
        <span>{plural(course._count?.lessons ?? 0, 'capítulo', 'capítulos')}</span>
        {course.duration && <><span aria-hidden>·</span><span>{course.duration}</span></>}
      </div>
      {progress !== undefined && (
        <div className="mt-4 flex items-center gap-3">
          <ProgressBar value={progress} label={`Progreso en ${course.title}`} />
          <span className="text-xs font-medium tabular-nums text-muted">{progress}%</span>
        </div>
      )}
    </Link>
  );
}

export function TrackCard({ track }) {
  const hours = totalHours(track.courses);
  return (
    <Link href={`/carreras/${track.slug}`} className="card-link group flex h-full flex-col p-6">
      <p className="eyebrow mb-4">Carrera</p>
      <h3 className="text-xl font-semibold group-hover:text-accent-text">{track.title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted">{track.description}</p>
      <ol className="mt-6 flex flex-wrap gap-2" aria-label="Cursos de la carrera">
        {track.courses.slice(0, 4).map((c) => (
          <li key={c.slug} className="rounded-lg bg-subtle px-2 py-1 text-xs text-muted">{c.title}</li>
        ))}
        {track.courses.length > 4 && (
          <li className="rounded-lg px-2 py-1 text-xs text-muted">+{track.courses.length - 4} más</li>
        )}
      </ol>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
        <span className="text-muted">
          {plural(track.courses.length, 'curso', 'cursos')}{hours > 0 && ` · ≈ ${hours} h`}
        </span>
        <ArrowRight className="h-4 w-4 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent-text" aria-hidden />
      </div>
    </Link>
  );
}
