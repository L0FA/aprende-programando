import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { catalogo } from '@/lib/catalogo';
import CourseSyllabus from '@/components/CourseSyllabus';
import { ButtonLink, Difficulty, EmptyState } from '@/components/ui';

const getCourse = (slug) => catalogo.courses.getBySlug(slug).catch(() => null);

export async function generateStaticParams() {
  const courses = await catalogo.courses.getAll().catch(() => []);
  return courses.length ? courses.map((c) => ({ slug: c.slug })) : [{ slug: 'empty' }];
}

export async function generateMetadata({ params }) {
  const course = await getCourse(params.slug);
  return course ? { title: course.title, description: course.description } : { title: 'Curso no encontrado' };
}

export default async function CoursePage({ params }) {
  const course = await getCourse(params.slug);
  if (!course) {
    return (
      <div className="container-page py-16">
        <EmptyState title="Curso no encontrado" action={<ButtonLink href="/courses">Ver cursos</ButtonLink>} />
      </div>
    );
  }

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="container-page py-12 md:py-16">
          <nav aria-label="Ruta" className="mb-6 flex items-center gap-1 text-sm text-muted">
            <ChevronLeft className="h-4 w-4" aria-hidden />
            <Link href={`/courses?category=${course.category?.slug}`} className="hover:text-fg">{course.category?.name}</Link>
          </nav>
          <div className="mb-4 flex flex-wrap items-center gap-4">
            <Difficulty value={course.difficulty} />
            {course.duration && <span className="text-xs text-muted">{course.duration}</span>}
          </div>
          <h1 className="max-w-3xl text-3xl font-semibold md:text-4xl">{course.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{course.description}</p>
        </div>
      </header>
      <div className="container-page py-12">
        <CourseSyllabus course={course} />
      </div>
    </>
  );
}
