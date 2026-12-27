// Biblioteca (cursos con teoría y ejercicios) armada desde archivos estáticos, con la misma forma que
// devolvía la API vieja. La usan el build del frontend (páginas estáticas) y el servidor (corrección y progreso).
import { categories, courses as cursosCrudos } from './cursos.js';
import { tracks } from './carreras.js';
import { exercises } from './ejercicios.js';

const xpDe = (ej) => (ej.type === 'CODE' ? 10 : 5);

const categoriaPorSlug = new Map(categories.map((c) => [c.slug, { ...c, id: c.slug }]));

const cursos = cursosCrudos
  .map(({ lessons, categorySlug, ...c }) => {
    const capitulos = [...lessons]
      .sort((a, b) => a.order - b.order)
      .map((l) => ({
        ...l,
        id: l.slug,
        courseId: c.slug,
        exercises: (exercises[l.slug] ?? []).map((e, i) => ({ ...e, id: `${l.slug}-${i + 1}`, order: i + 1, xp: xpDe(e) })),
      }));
    return { ...c, id: c.slug, featured: c.order === 1, categorySlug, lessons: capitulos };
  })
  .sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order);

const cursoPorSlug = new Map(cursos.map((c) => [c.slug, c]));
const capituloPorSlug = new Map(cursos.flatMap((c) => c.lessons.map((l) => [l.slug, l])));
const ejercicioPorId = new Map([...capituloPorSlug.values()].flatMap((l) => l.exercises.map((e) => [e.id, e])));

for (const slug of Object.keys(exercises)) {
  if (!capituloPorSlug.has(slug)) throw new Error(`Ejercicio apunta a un capítulo inexistente: ${slug}`);
}
for (const t of tracks) {
  for (const s of t.courses) if (!cursoPorSlug.has(s)) throw new Error(`Carrera ${t.slug} apunta a un curso inexistente: ${s}`);
}

const categoriaCorta = (slug) => {
  const { name, icon } = categoriaPorSlug.get(slug);
  return { name, slug, icon };
};

// Lo que muestra una tarjeta de curso
const resumen = (c) => ({
  id: c.id, title: c.title, slug: c.slug, description: c.description, difficulty: c.difficulty, duration: c.duration,
  featured: c.featured, order: c.order, category: categoriaCorta(c.categorySlug), _count: { lessons: c.lessons.length },
});

// Sin `answer`: la respuesta la corrige el servidor
const ejercicioPublico = ({ answer, ...e }) => ({ ...e, options: e.options ?? null, starterCode: e.starterCode ?? null, hint: e.hint ?? null });

const carrerasOrdenadas = [...tracks].sort((a, b) => a.order - b.order);

export const biblioteca = {
  tracks: {
    getAll: () => carrerasOrdenadas.map((t) => ({ ...t, id: t.slug, courses: t.courses.map((s) => resumen(cursoPorSlug.get(s))) })),
    getBySlug: (slug) => {
      const t = tracks.find((x) => x.slug === slug);
      if (!t) return null;
      return {
        ...t,
        id: t.slug,
        courses: t.courses.map((s) => {
          const c = cursoPorSlug.get(s);
          return { ...resumen(c), exerciseCount: c.lessons.reduce((n, l) => n + l.exercises.length, 0) };
        }),
      };
    },
  },
  categories: {
    getAll: () => [...categoriaPorSlug.values()]
      .sort((a, b) => a.order - b.order)
      .map((c) => ({ ...c, courseCount: cursos.filter((x) => x.categorySlug === c.slug).length })),
    getBySlug: (slug) => {
      const c = categoriaPorSlug.get(slug);
      if (!c) return null;
      return { ...c, courses: cursos.filter((x) => x.categorySlug === slug).sort((a, b) => a.order - b.order).map(resumen) };
    },
  },
  courses: {
    getAll: () => cursos.map(resumen),
    getBySlug: (slug) => {
      const c = cursoPorSlug.get(slug);
      if (!c) return null;
      return {
        ...resumen(c),
        category: categoriaPorSlug.get(c.categorySlug),
        lessons: c.lessons.map((l) => ({ id: l.id, title: l.title, slug: l.slug, duration: l.duration ?? null, order: l.order, _count: { exercises: l.exercises.length } })),
        tracks: tracks.filter((t) => t.courses.includes(slug)).map((t) => ({ title: t.title, slug: t.slug })),
      };
    },
  },
  lessons: {
    getAll: () => [...capituloPorSlug.keys()].map((slug) => ({ slug })),
    getBySlug: (slug) => {
      const l = capituloPorSlug.get(slug);
      if (!l) return null;
      const c = cursoPorSlug.get(l.courseId);
      const lista = c.lessons.map(({ id, title, slug: s, order }) => ({ id, title, slug: s, order }));
      const i = lista.findIndex((x) => x.id === l.id);
      return {
        ...l,
        exercises: l.exercises.map(ejercicioPublico),
        course: { id: c.id, title: c.title, slug: c.slug, lessons: lista },
        prevLesson: lista[i - 1] ?? null,
        nextLesson: lista[i + 1] ?? null,
      };
    },
  },
};

// Para el servidor
export { cursoPorSlug, capituloPorSlug, ejercicioPorId, resumen as resumenCurso };
