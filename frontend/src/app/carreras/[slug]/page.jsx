import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { catalogo } from '@/lib/catalogo';
import { ButtonLink, EmptyState, PageHeader, Stat } from '@/components/ui';
import TrackCourseList from '@/components/TrackCourseList';
import { totalHours } from '@/lib/format';

const getTrack = (slug) => catalogo.tracks.getBySlug(slug).catch(() => null);

export async function generateStaticParams() {
  const tracks = await catalogo.tracks.getAll().catch(() => []);
  return tracks.length ? tracks.map((t) => ({ slug: t.slug })) : [{ slug: 'empty' }];
}

export async function generateMetadata({ params }) {
  const track = await getTrack(params.slug);
  return track ? { title: `Carrera ${track.title}`, description: track.description } : { title: 'Carrera no encontrada' };
}

export default async function TrackPage({ params }) {
  const track = await getTrack(params.slug);
  if (!track) {
    return (
      <div className="container-page py-16">
        <EmptyState title="Carrera no encontrada" action={<ButtonLink href="/carreras">Ver carreras</ButtonLink>} />
      </div>
    );
  }

  const lessons = track.courses.reduce((n, c) => n + c._count.lessons, 0);
  const exercises = track.courses.reduce((n, c) => n + c.exerciseCount, 0);
  const hours = totalHours(track.courses);

  return (
    <>
      <PageHeader eyebrow="Carrera" title={track.title} description={track.description}>
        <Link href="/carreras" className="mt-6 inline-flex items-center gap-1 text-sm text-muted hover:text-fg">
          <ChevronLeft className="h-4 w-4" aria-hidden /> Todas las carreras
        </Link>
      </PageHeader>

      <div className="container-page grid gap-12 py-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold">Cursos de la carrera</h2>
          <p className="mt-1 text-sm text-muted">Están en el orden recomendado. Podés saltar los que ya domines.</p>
          <TrackCourseList courses={track.courses} />
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            {track.outcome && (
              <>
                <p className="eyebrow">Al terminar vas a poder</p>
                <p className="mt-2 text-sm">{track.outcome}</p>
              </>
            )}
            <div className="mt-6 grid grid-cols-2 gap-6 border-t border-line pt-6">
              <Stat value={track.courses.length} label="cursos" />
              <Stat value={lessons} label="capítulos" />
              <Stat value={exercises} label="ejercicios" />
              {hours > 0 && <Stat value={`≈ ${hours} h`} label="de contenido" />}
            </div>
            <ButtonLink href={`/courses/${track.courses[0]?.slug}`} className="mt-6 w-full">
              Empezar por {track.courses[0]?.title}
            </ButtonLink>
          </div>
        </aside>
      </div>
    </>
  );
}
