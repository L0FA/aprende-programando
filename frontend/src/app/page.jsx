import Link from 'next/link';
import { ArrowRight, Check, Github } from 'lucide-react';
import { api } from '@/lib/api';
import { TrackCard } from '@/components/CourseCard';
import { ButtonLink } from '@/components/ui';
import { plural } from '@/lib/format';

async function load() {
  const [tracks, categories, courses] = await Promise.all([
    api.tracks.getAll().catch(() => []),
    api.categories.getAll().catch(() => []),
    api.courses.getAll().catch(() => []),
  ]);
  return { tracks, categories: categories.filter((c) => c.courseCount > 0), courses };
}

const STEPS = [
  { title: 'Elegí una carrera', text: 'Cada carrera ordena los cursos que necesitás para un rol concreto, como Frontend, Backend o Python.' },
  { title: 'Avanzá curso por curso', text: 'Los cursos se dividen en capítulos cortos con explicación y ejemplos de código listos para copiar.' },
  { title: 'Practicá con ejercicios', text: 'Al final de cada capítulo resolvés preguntas y escribís código que se ejecuta y corrige en el navegador.' },
];

export default async function Home() {
  const { tracks, categories, courses } = await load();
  const preview = tracks.find((t) => t.slug === 'desarrollador-frontend') ?? tracks[0];

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-page grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">Gratis y en español</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              Aprendé a programar con un camino claro y ejercicios reales
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              {plural(courses.length, 'curso', 'cursos')} de HTML, CSS, JavaScript, React, Node.js y Python organizados en{' '}
              {plural(tracks.length, 'carrera', 'carreras')}. Leés el capítulo, escribís código y lo corregís al instante.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/carreras" size="lg">
                Ver carreras <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/carreras/fundamentos-programacion" size="lg" variant="secondary">
                Nunca programé
              </ButtonLink>
            </div>
          </div>

          {preview && (
            <div className="card overflow-hidden" aria-label={`Vista previa de la carrera ${preview.title}`}>
              <div className="border-b border-line px-6 py-4">
                <p className="eyebrow">Carrera</p>
                <p className="mt-1 font-display text-lg font-semibold">{preview.title}</p>
              </div>
              <ol className="divide-y divide-line">
                {preview.courses.slice(0, 4).map((c, i) => (
                  <li key={c.slug} className="flex items-center gap-4 px-6 py-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line font-mono text-xs text-muted">
                      {i + 1}
                    </span>
                    <span className="flex-1 text-sm font-medium">{c.title}</span>
                    <span className="text-xs text-muted">{plural(c._count.lessons, 'capítulo', 'capítulos')}</span>
                  </li>
                ))}
              </ol>
              <div className="border-t border-line bg-subtle px-6 py-4">
                <p className="eyebrow mb-2">Ejercicio</p>
                <pre className="overflow-x-auto font-mono text-xs leading-6 text-fg">
{`const numeros = [1, 2, 3, 4];
const cuadrados = numeros.map(n => n * n);
console.log(cuadrados);`}
                </pre>
                <p className="mt-2 flex items-center gap-2 text-xs font-medium text-accent-text">
                  <Check className="h-4 w-4" aria-hidden /> Correcto · +10 XP
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <h2 className="text-2xl font-semibold md:text-3xl">Cómo funciona</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card p-6">
              <span className="font-mono text-sm text-accent-text">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {tracks.length > 0 && (
        <section className="container-page pb-16 md:pb-24">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">Carreras</h2>
              <p className="mt-2 text-muted">Rutas completas con los cursos en el orden recomendado.</p>
            </div>
            <Link href="/carreras" className="hidden shrink-0 text-sm font-medium text-accent-text hover:underline sm:block">
              Ver todas
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tracks.slice(0, 3).map((t) => <TrackCard key={t.slug} track={t} />)}
          </div>
        </section>
      )}

      {categories.length > 0 && (
        <section className="container-page pb-16 md:pb-24">
          <h2 className="text-2xl font-semibold md:text-3xl">Explorar por tema</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {categories.map((c) => (
              <Link key={c.slug} href={`/categories/${c.slug}`} className="card-link p-4">
                <p className="font-medium">{c.name}</p>
                <p className="mt-1 text-xs text-muted">{plural(c.courseCount, 'curso', 'cursos')}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="container-page">
        <div className="card flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold">Un proyecto abierto y sin costo</h2>
            <p className="mt-2 text-sm text-muted">
              Aprende Programando es un proyecto personal de código abierto. Podés ver el resto de mis proyectos en
              GitHub y en mi portfolio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="https://github.com/L0FA" variant="secondary" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" /> GitHub
            </ButtonLink>
            <ButtonLink href="https://portfolioslf.com" variant="ghost" target="_blank" rel="noopener noreferrer">
              Portfolio
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
