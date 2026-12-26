'use client';
import { useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import clsx from 'clsx';
import { Search, SearchX } from 'lucide-react';
import { CourseCard } from './CourseCard';
import { Button, EmptyState } from './ui';
import { DIFFICULTY, plural } from '@/lib/format';

const LEVELS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXTREME'];

const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function CourseExplorer({ courses, categories }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const category = params.get('category') ?? '';
  const level = params.get('level') ?? '';
  const q = params.get('q') ?? '';

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const filtered = useMemo(() => {
    const term = normalize(q.trim());
    return courses.filter((c) =>
      (!category || c.category?.slug === category) &&
      (!level || c.difficulty === level || (level === 'EXTREME' && c.difficulty === 'TECH_LEAD')) &&
      (!term || normalize(`${c.title} ${c.description}`).includes(term))
    );
  }, [courses, category, level, q]);

  const chip = (active) =>
    clsx(
      'h-8 shrink-0 rounded-lg border px-3 text-sm transition-colors',
      active ? 'border-fg bg-fg text-bg' : 'border-line bg-surface text-muted hover:text-fg'
    );

  return (
    <div className="container-page py-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            className="input pl-10"
            placeholder="Buscar por tema o tecnología"
            aria-label="Buscar cursos"
            defaultValue={q}
            onChange={(e) => update('q', e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar por nivel">
          <button className={chip(!level)} onClick={() => update('level', '')} aria-pressed={!level}>Todos los niveles</button>
          {LEVELS.map((l) => (
            <button key={l} className={chip(level === l)} onClick={() => update('level', level === l ? '' : l)} aria-pressed={level === l}>
              {DIFFICULTY[l].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar por categoría">
        <button className={chip(!category)} onClick={() => update('category', '')} aria-pressed={!category}>Todas</button>
        {categories.map((c) => (
          <button key={c.slug} className={chip(category === c.slug)} onClick={() => update('category', c.slug)} aria-pressed={category === c.slug}>
            {c.name}
          </button>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted" aria-live="polite">{plural(filtered.length, 'curso', 'cursos')}</p>

      {filtered.length ? (
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => <CourseCard key={c.slug} course={c} />)}
        </div>
      ) : (
        <div className="mt-4">
          <EmptyState
            icon={SearchX}
            title="Ningún curso coincide con esos filtros"
            action={<Button variant="secondary" onClick={() => router.replace(pathname, { scroll: false })}>Limpiar filtros</Button>}
          />
        </div>
      )}
    </div>
  );
}
