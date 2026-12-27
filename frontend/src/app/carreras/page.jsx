import { Route } from 'lucide-react';
import { catalogo } from '@/lib/catalogo';
import { TrackCard } from '@/components/CourseCard';
import { EmptyState, PageHeader } from '@/components/ui';

export const metadata = {
  title: 'Carreras',
  description: 'Rutas de aprendizaje completas: Fundamentos, Frontend, Backend con Node.js, Python y Videojuegos, con los cursos en el orden recomendado.',
};

export default async function TracksPage() {
  const tracks = await catalogo.tracks.getAll().catch(() => []);

  return (
    <>
      <PageHeader
        eyebrow="Carreras"
        title="Elegí qué querés llegar a hacer"
        description="Cada carrera reúne los cursos necesarios para un rol, en el orden en que conviene cursarlos. Tu avance se guarda curso por curso."
      />
      <div className="container-page py-12">
        {tracks.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tracks.map((t) => <TrackCard key={t.slug} track={t} />)}
          </div>
        ) : (
          <EmptyState icon={Route} title="No pudimos cargar las carreras" description="El servidor no respondió. Probá de nuevo en unos minutos." />
        )}
      </div>
    </>
  );
}
