import Perfil from '@/components/juego/Perfil';
import { resumenLenguajes } from '@/lib/camino';

export const metadata = { title: 'Tu progreso', robots: { index: false } };

export default function PerfilPage() {
  return <Perfil lenguajes={resumenLenguajes()} />;
}
