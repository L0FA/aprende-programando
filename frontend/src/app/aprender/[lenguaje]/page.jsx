import Camino from '@/components/juego/Camino';
import { lenguajePorId, lenguajes } from '@/lib/camino';

export const dynamicParams = false;

export function generateStaticParams() {
  return lenguajes.map((l) => ({ lenguaje: l.id }));
}

export function generateMetadata({ params }) {
  const l = lenguajePorId.get(params.lenguaje);
  return { title: `Aprender ${l.nombre}`, description: `${l.descripcion} Lecciones cortas con ejercicios que se corrigen al instante.` };
}

export default function CaminoPage({ params }) {
  const l = lenguajePorId.get(params.lenguaje);
  // Al cliente solo le llega la estructura del camino, sin los ejercicios
  const lenguaje = {
    id: l.id, nombre: l.nombre, corto: l.corto, color: l.color, descripcion: l.descripcion, ejecuta: l.ejecuta,
    unidades: l.unidades.map((u) => ({ id: u.id, numero: u.numero, titulo: u.titulo, descripcion: u.descripcion, lecciones: u.lecciones.map(({ id, titulo, proyecto }) => ({ id, titulo, proyecto })) })),
  };
  return <Camino lenguaje={lenguaje} />;
}
