import { Suspense } from 'react';
import { catalogo } from '@/lib/catalogo';
import CourseExplorer from '@/components/CourseExplorer';
import { PageHeader, Skeleton } from '@/components/ui';

export const metadata = {
  title: 'Cursos',
  description: 'Catálogo de cursos gratuitos de programación: filtrá por tema, nivel o tecnología.',
};

function ExplorerSkeleton() {
  return (
    <div className="container-page grid gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-56" />)}
    </div>
  );
}

export default async function CoursesPage() {
  const [courses, categories] = await Promise.all([
    catalogo.courses.getAll().catch(() => []),
    catalogo.categories.getAll().catch(() => []),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Cursos"
        title="Catálogo de cursos"
        description="Cada curso se divide en capítulos cortos con ejercicios. Si no sabés por dónde empezar, mirá las carreras."
      />
      {/* useSearchParams necesita un Suspense en la exportación estática */}
      <Suspense fallback={<ExplorerSkeleton />}>
        <CourseExplorer courses={courses} categories={categories.filter((c) => c.courseCount > 0)} />
      </Suspense>
    </>
  );
}
