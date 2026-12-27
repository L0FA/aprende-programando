import Lenguajes from '@/components/juego/Lenguajes';
import { PageHeader } from '@/components/ui';
import { resumenLenguajes } from '@/lib/camino';

export const metadata = {
  title: 'Elegí un lenguaje',
  description: 'Lecciones cortas de JavaScript, Python, HTML, CSS, SQL, Java, C#, C, C++, Go, Rust y más, con energía, racha y liga semanal.',
};

export default function AprenderPage() {
  const lenguajes = resumenLenguajes();
  return (
    <>
      <PageHeader
        title="¿Qué querés aprender?"
        description={`${lenguajes.length} lenguajes en lecciones de cinco minutos. Empezá por cualquiera: tu progreso queda guardado por lenguaje.`}
      />
      <div className="container-page py-12">
        <Lenguajes lenguajes={lenguajes} />
      </div>
    </>
  );
}
