import Link from 'next/link';
import { catalogo } from '@/lib/catalogo';
import { PageHeader } from '@/components/ui';
import { plural } from '@/lib/format';

export const metadata = {
  title: 'Categorías',
  description: 'Cursos de programación agrupados por tema: fundamentos, frontend, backend, bases de datos, herramientas y videojuegos.',
};

export default async function CategoriesPage() {
  const categories = (await catalogo.categories.getAll().catch(() => [])).filter((c) => c.courseCount > 0);

  return (
    <>
      <PageHeader eyebrow="Categorías" title="Cursos por tema" description="Si ya sabés qué tecnología querés aprender, empezá por acá." />
      <div className="container-page grid gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <Link key={c.slug} href={`/categories/${c.slug}`} className="card-link group p-6">
            <h2 className="text-lg font-semibold group-hover:text-accent-text">{c.name}</h2>
            <p className="mt-2 text-sm text-muted">{c.description}</p>
            <p className="mt-6 text-xs text-muted">{plural(c.courseCount, 'curso', 'cursos')}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
