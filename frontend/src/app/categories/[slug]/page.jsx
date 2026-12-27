import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { catalogo } from '@/lib/catalogo';
import { CourseCard } from '@/components/CourseCard';
import { ButtonLink, EmptyState, PageHeader } from '@/components/ui';

const getCategory = (slug) => catalogo.categories.getBySlug(slug).catch(() => null);

export async function generateStaticParams() {
  const categories = await catalogo.categories.getAll().catch(() => []);
  return categories.length ? categories.map((c) => ({ slug: c.slug })) : [{ slug: 'empty' }];
}

export async function generateMetadata({ params }) {
  const category = await getCategory(params.slug);
  return category ? { title: `Cursos de ${category.name}`, description: category.description } : { title: 'Categoría no encontrada' };
}

export default async function CategoryPage({ params }) {
  const category = await getCategory(params.slug);
  if (!category) {
    return (
      <div className="container-page py-16">
        <EmptyState title="Categoría no encontrada" action={<ButtonLink href="/categories">Ver categorías</ButtonLink>} />
      </div>
    );
  }

  const courses = category.courses.map((c) => ({ ...c, category: { name: category.name, slug: category.slug } }));

  return (
    <>
      <PageHeader eyebrow="Categoría" title={category.name} description={category.description}>
        <Link href="/categories" className="mt-6 inline-flex items-center gap-1 text-sm text-muted hover:text-fg">
          <ChevronLeft className="h-4 w-4" aria-hidden /> Todas las categorías
        </Link>
      </PageHeader>
      <div className="container-page py-12">
        {courses.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => <CourseCard key={c.slug} course={c} />)}
          </div>
        ) : (
          <EmptyState
            title="Todavía no hay cursos en esta categoría"
            action={<ButtonLink href="/courses" variant="secondary">Ver todos los cursos</ButtonLink>}
          />
        )}
      </div>
    </>
  );
}
