import Sesion from '@/components/juego/Sesion';
import { leccionesDe, lenguajePorId, leccionPorId } from '@/lib/camino';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...leccionPorId.keys()].map((id) => ({ id }));
}

export function generateMetadata({ params }) {
  const lec = leccionPorId.get(params.id);
  const l = lenguajePorId.get(lec.lenguaje);
  return { title: `${lec.titulo} · ${l.nombre}`, robots: { index: false } };
}

export default function LeccionPage({ params }) {
  const leccion = leccionPorId.get(params.id);
  const l = lenguajePorId.get(leccion.lenguaje);
  const lista = leccionesDe(l);
  const anterior = lista[lista.findIndex((x) => x.id === leccion.id) - 1]?.id ?? null;
  return <Sesion leccion={leccion} lenguaje={{ id: l.id, nombre: l.nombre, color: l.color }} anterior={anterior} />;
}
