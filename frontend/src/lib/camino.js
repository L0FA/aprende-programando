// Contenido del camino para páginas que se generan en el build (componentes de servidor).
// A los componentes de cliente pasales solo lo que necesitan por props, no importes esto.
export { lenguajes, lenguajePorId, leccionPorId, leccionesDe } from '../../../contenido/camino/index.js';
import { lenguajes, leccionesDe } from '../../../contenido/camino/index.js';

/** Lo mínimo para listar lenguajes con su avance: ids de lecciones en orden. */
export const resumenLenguajes = () =>
  lenguajes.map((l) => ({
    id: l.id,
    nombre: l.nombre,
    corto: l.corto,
    color: l.color,
    descripcion: l.descripcion,
    ejecuta: l.ejecuta,
    unidades: l.unidades.length,
    lecciones: leccionesDe(l).map((lec) => lec.id),
  }));
