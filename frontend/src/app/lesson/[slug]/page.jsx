import { catalogo } from '@/lib/catalogo';
import LessonContent from '@/components/LessonContent';
import { ButtonLink, EmptyState } from '@/components/ui';

const getLesson = (slug) => catalogo.lessons.getBySlug(slug).catch(() => null);

export async function generateStaticParams() {
  const lessons = await catalogo.lessons.getAll().catch(() => []);
  return lessons.length ? lessons.map((l) => ({ slug: l.slug })) : [{ slug: 'empty' }];
}

export async function generateMetadata({ params }) {
  const lesson = await getLesson(params.slug);
  return lesson
    ? { title: `${lesson.title} · ${lesson.course.title}`, description: `Capítulo de ${lesson.course.title} con ejercicios prácticos.` }
    : { title: 'Capítulo no encontrado' };
}

export default async function LessonPage({ params }) {
  const lesson = await getLesson(params.slug);
  if (!lesson) {
    return (
      <div className="container-page py-16">
        <EmptyState title="Capítulo no encontrado" action={<ButtonLink href="/courses">Ver cursos</ButtonLink>} />
      </div>
    );
  }
  return <LessonContent lesson={lesson} />;
}
