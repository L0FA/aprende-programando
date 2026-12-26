'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, ArrowRight, Check, ChevronLeft } from 'lucide-react';
import { useAuth } from './AuthProvider';
import Exercise from './Exercise';
import { Button, ButtonLink, ProgressBar } from './ui';
import { api } from '@/lib/api';
import { plural } from '@/lib/format';

export default function LessonContent({ lesson }) {
  const { user, openAuth } = useAuth();
  const [progress, setProgress] = useState(null);
  const [completing, setCompleting] = useState(false);
  const [notice, setNotice] = useState(null);

  const lessons = lesson.course.lessons;
  const index = lessons.findIndex((l) => l.id === lesson.id);

  useEffect(() => {
    setNotice(null);
    if (!user) return setProgress(null);
    api.progress.course(lesson.courseId).then(setProgress).catch(() => setProgress(null));
  }, [user, lesson.courseId, lesson.id]);

  const done = new Set(progress?.completedLessonIds ?? []);
  const solved = new Set(progress?.solvedExerciseIds ?? []);
  const isCompleted = done.has(lesson.id);
  const solvedHere = lesson.exercises.filter((e) => solved.has(e.id)).length;

  const markSolved = (id) =>
    setProgress((p) => p && { ...p, solvedExerciseIds: [...new Set([...p.solvedExerciseIds, id])] });

  const complete = async () => {
    setCompleting(true);
    setNotice(null);
    try {
      const r = await api.progress.completeLesson(lesson.id);
      const fresh = await api.progress.course(lesson.courseId);
      setProgress(fresh);
      setNotice(r.xpEarned ? { type: 'ok', text: `Capítulo completado · +${r.xpEarned} XP` } : null);
    } catch (e) {
      setNotice({ type: 'error', text: e.message || 'No se pudo guardar el progreso' });
    } finally {
      setCompleting(false);
    }
  };

  return (
    <div className="container-page py-8">
      <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-muted">
        <ChevronLeft className="h-4 w-4" aria-hidden />
        <Link href={`/courses/${lesson.course.slug}`} className="hover:text-fg">{lesson.course.title}</Link>
      </nav>

      <div className="mt-6 grid gap-12 lg:grid-cols-[16rem_1fr]">
        <aside className="hidden lg:block" aria-label="Capítulos del curso">
          <div className="sticky top-24">
            <p className="eyebrow mb-3">Capítulos</p>
            {progress && (
              <div className="mb-4">
                <ProgressBar value={progress.progress} label="Progreso del curso" />
                <p className="mt-2 text-xs text-muted">{progress.completedLessons} de {progress.totalLessons} completados</p>
              </div>
            )}
            <ol className="space-y-1">
              {lessons.map((l, i) => (
                <li key={l.id}>
                  <Link
                    href={`/lesson/${l.slug}`}
                    aria-current={l.id === lesson.id ? 'page' : undefined}
                    className={clsx(
                      'flex items-start gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                      l.id === lesson.id ? 'bg-subtle font-medium text-fg' : 'text-muted hover:text-fg'
                    )}
                  >
                    <span className="mt-0.5 w-4 shrink-0 font-mono text-xs">
                      {done.has(l.id) ? <Check className="h-4 w-4 text-accent-text" aria-label="Completado" /> : i + 1}
                    </span>
                    {l.title}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <div className="min-w-0 max-w-3xl">
          <p className="eyebrow">Capítulo {index + 1} de {lessons.length}</p>
          <article className="markdown mt-4">
            <ReactMarkdown>{lesson.content}</ReactMarkdown>
          </article>

          {lesson.exercises.length > 0 && (
            <section className="mt-12" aria-labelledby="ejercicios">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-t border-line pt-8">
                <div>
                  <h2 id="ejercicios" className="text-2xl font-semibold">Practicá</h2>
                  <p className="mt-1 text-sm text-muted">
                    {plural(lesson.exercises.length, 'ejercicio', 'ejercicios')}
                    {user && ` · ${solvedHere} resuelto${solvedHere === 1 ? '' : 's'}`}
                  </p>
                </div>
                {!user && (
                  <p className="text-sm text-muted">
                    <button onClick={() => openAuth('login')} className="font-medium text-accent-text hover:underline">Iniciá sesión</button>{' '}
                    para sumar XP.
                  </p>
                )}
              </div>
              <div className="space-y-6">
                {lesson.exercises.map((ex, i) => (
                  <Exercise key={ex.id} exercise={ex} index={i} solved={solved.has(ex.id)} onSolved={markSolved} />
                ))}
              </div>
            </section>
          )}

          <section className="card mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium">{isCompleted ? 'Capítulo completado' : '¿Terminaste el capítulo?'}</p>
              <p className="text-sm text-muted">
                {isCompleted ? 'Ya cuenta para tu progreso del curso.' : 'Marcalo para guardar tu avance y sumar 10 XP.'}
              </p>
              {notice && (
                <p className={clsx('mt-2 text-sm font-medium', notice.type === 'ok' ? 'text-accent-text' : 'text-danger')} role="status">
                  {notice.text}
                </p>
              )}
            </div>
            {user ? (
              isCompleted ? (
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent-text">
                  <Check className="h-4 w-4" aria-hidden /> Completado
                </span>
              ) : (
                <Button onClick={complete} loading={completing}>Marcar como completado</Button>
              )
            ) : (
              <Button variant="secondary" onClick={() => openAuth('register')}>Crear cuenta para guardar</Button>
            )}
          </section>

          <nav className="mt-8 flex items-center justify-between gap-4" aria-label="Capítulos">
            {lesson.prevLesson ? (
              <ButtonLink href={`/lesson/${lesson.prevLesson.slug}`} variant="ghost">
                <ArrowLeft className="h-4 w-4" aria-hidden /> Anterior
              </ButtonLink>
            ) : <span />}
            {lesson.nextLesson ? (
              <ButtonLink href={`/lesson/${lesson.nextLesson.slug}`} variant="secondary">
                <span className="max-w-48 truncate">{lesson.nextLesson.title}</span> <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            ) : (
              <ButtonLink href={`/courses/${lesson.course.slug}`} variant="secondary">Volver al curso</ButtonLink>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}
