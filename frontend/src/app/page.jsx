import Link from 'next/link';
import { ArrowRight, Check, Flame, Github, Route, Trophy, Zap } from 'lucide-react';
import Lenguajes, { Insignia } from '@/components/juego/Lenguajes';
import { TrackCard } from '@/components/CourseCard';
import { ButtonLink } from '@/components/ui';
import { catalogo } from '@/lib/catalogo';
import { resumenLenguajes } from '@/lib/camino';

const MECANICAS = [
  { icono: Route, titulo: 'Un camino por lenguaje', texto: 'Lecciones de cinco minutos que se desbloquean en orden. Cada una mezcla elegir, completar, ordenar y escribir código.', tono: 'text-accent-text' },
  { icono: Zap, titulo: 'Energía', texto: 'Cada lección usa un poco y, al terminarla, te devuelve algo. Con la energía llena hacés hasta 10 lecciones seguidas; después se recarga sola.', tono: 'text-sol' },
  { icono: Flame, titulo: 'Racha y meta diaria', texto: 'Elegís cuánto XP querés sumar por día. Si practicás todos los días, la racha crece.', tono: 'text-fuego' },
  { icono: Trophy, titulo: 'Liga semanal', texto: 'Con cuenta competís por XP con gente de tu liga. Los primeros suben y los últimos bajan, de Bronce a Diamante.', tono: 'text-accent-text' },
];

// Muestra estática de un ejercicio, con la misma pinta que la lección real
function Muestra() {
  return (
    <div className="card overflow-hidden" aria-label="Ejemplo de ejercicio">
      <div className="flex items-center gap-3 px-6 pt-5">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-subtle"><div className="h-full w-3/5 rounded-full bg-accent" /></div>
        <span className="inline-flex items-center gap-1 text-sm font-bold text-sol-text"><Zap className="h-4 w-4 text-sol" fill="currentColor" aria-hidden />86</span>
      </div>
      <div className="px-6 py-6">
        <p className="font-display text-lg font-semibold">Completá para mostrar el mensaje.</p>
        <pre className="mt-4 rounded-xl border border-line bg-subtle p-4 font-mono text-sm leading-9">
          <span className="mr-0.5 inline-flex min-w-12 justify-center rounded-md border-b-2 border-accent bg-surface px-2 leading-7">console.log</span>
          {'("Hola mundo");'}
        </pre>
        <div className="mt-5 flex flex-wrap gap-3" aria-hidden>
          <span className="ficha opacity-30">console.log</span>
          <span className="ficha">print</span>
          <span className="ficha">echo</span>
          <span className="ficha">console</span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 bg-exito-soft px-6 py-4">
        <p className="flex items-center gap-2 font-display text-lg font-semibold text-exito-text"><Check className="h-5 w-5" strokeWidth={3} aria-hidden />¡Bien!</p>
        <span className="tecla h-10 bg-exito px-5 text-sm text-white dark:text-bg">Continuar</span>
      </div>
    </div>
  );
}

export default async function Home() {
  const lenguajes = resumenLenguajes();
  const carreras = await catalogo.tracks.getAll();
  const lecciones = lenguajes.reduce((n, l) => n + l.lecciones.length, 0);

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-page grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">Aprendé a programar de a poco, todos los días</h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              {lecciones} lecciones cortas en {lenguajes.length} lenguajes, gratis y en español. Elegís, completás, ordenás y escribís
              código que se corrige al instante; en JavaScript y Python, el código se ejecuta de verdad.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/aprender/javascript" size="lg">
                Empezar con JavaScript <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/aprender" size="lg" variant="secondary">Ver todos los lenguajes</ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted">No hace falta cuenta para empezar.</p>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Lenguajes disponibles">
              {lenguajes.map((l) => (
                <li key={l.id} title={l.nombre}>
                  <Link href={`/aprender/${l.id}`} className="block rounded-xl transition-transform hover:-translate-y-0.5">
                    <Insignia lenguaje={l} className="h-10 w-10 p-1.5" />
                    <span className="sr-only">{l.nombre}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Muestra />
        </div>
      </section>

      <section className="container-page py-16 md:py-24" aria-labelledby="lenguajes">
        <h2 id="lenguajes" className="text-2xl font-semibold md:text-3xl">Elegí por dónde empezar</h2>
        <p className="mt-2 max-w-2xl text-muted">Si nunca programaste, JavaScript o Python son buenas primeras opciones.</p>
        <div className="mt-8">
          <Lenguajes lenguajes={lenguajes} />
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="container-page py-16 md:py-24">
          <h2 className="text-2xl font-semibold md:text-3xl">Así se juega</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MECANICAS.map(({ icono: Icono, titulo, texto, tono }) => (
              <li key={titulo}>
                <Icono className={`h-6 w-6 ${tono}`} aria-hidden />
                <h3 className="mt-4 text-lg font-semibold">{titulo}</h3>
                <p className="mt-2 text-sm text-muted">{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {carreras.length > 0 && (
        <section className="container-page py-16 md:py-24">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">¿Preferís leer la teoría?</h2>
              <p className="mt-2 text-muted">La biblioteca ordena los cursos en carreras, con capítulos y ejercicios.</p>
            </div>
            <Link href="/carreras" className="hidden shrink-0 text-sm font-medium text-accent-text hover:underline sm:block">Ver carreras</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {carreras.slice(0, 3).map((t) => <TrackCard key={t.slug} track={t} />)}
          </div>
        </section>
      )}

      <section className="container-page">
        <div className="card flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold">Un proyecto abierto y sin costo</h2>
            <p className="mt-2 text-sm text-muted">
              L0FA Academy es un proyecto personal de código abierto. Podés ver el resto de mis proyectos en GitHub y en mi portfolio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="https://github.com/L0FA" variant="secondary" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" aria-hidden /> GitHub
            </ButtonLink>
            <ButtonLink href="https://portfolioslf.com" variant="ghost" target="_blank" rel="noopener noreferrer">Portfolio</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
