// Camino de aprendizaje estilo Duolingo: lenguaje → unidades → lecciones cortas de ejercicios.
//
// Tipos de ejercicio:
//   elegir:    { enunciado, codigo?, opciones: [...], correcta: índice, explicacion? }
//   completar: { enunciado, codigo con "__" por hueco, fichas: [...], respuesta: [ficha por hueco], explicacion? }
//   ordenar:   { enunciado, lineas: [en el orden correcto] }  (se muestran mezcladas)
//   codigo:    { enunciado, inicial, solucion, salida, pista? }  (solo lenguajes con `ejecuta`)
//   teoria:    { enunciado (título), texto, codigo? }  (no se corrige: se lee y sigue)
//
// Cada lección lleva `fuentes: [[título, url], ...]` (documentación oficial, MDN o DevDocs) y cada
// unidad termina con una lección `proyecto: true` que arma un programa entero de a partes.
//
// El id de una lección es `${lenguaje}-${unidad}-${n}`: agregá unidades y lecciones al final para no
// mover ids que ya tienen progreso guardado.
import javascript from './javascript.js';
import python from './python.js';
import html from './html.js';
import css from './css.js';
import sql from './sql.js';
import typescript from './typescript.js';
import java from './java.js';
import csharp from './csharp.js';
import c from './c.js';
import cpp from './cpp.js';
import go from './go.js';
import rust from './rust.js';
import php from './php.js';
import ruby from './ruby.js';
import kotlin from './kotlin.js';
import swift from './swift.js';
import bash from './bash.js';

const crudos = [javascript, python, html, css, sql, typescript, java, csharp, c, cpp, go, rust, php, ruby, kotlin, swift, bash];

export const lenguajes = crudos.map((l) => ({
  ...l,
  unidades: l.unidades.map((u, ui) => ({
    ...u,
    numero: ui + 1,
    lecciones: u.lecciones.map((lec, li) => ({
      ...lec,
      id: `${l.id}-${u.id}-${li + 1}`,
      lenguaje: l.id,
      unidad: u.id,
      proyecto: Boolean(lec.proyecto),
      fuentes: (lec.fuentes ?? []).map(([titulo, url]) => ({ titulo, url })),
      ejercicios: lec.ejercicios.map((e) => ({ ...e, ejecuta: e.tipo === 'codigo' ? l.ejecuta : undefined })),
    })),
  })),
}));

export const lenguajePorId = new Map(lenguajes.map((l) => [l.id, l]));

/** Todas las lecciones de un lenguaje en orden de camino. */
export const leccionesDe = (l) => l.unidades.flatMap((u) => u.lecciones);

export const leccionPorId = new Map(lenguajes.flatMap((l) => leccionesDe(l).map((lec) => [lec.id, lec])));

/** Una lección se desbloquea cuando la anterior del mismo lenguaje está completa. */
export function estadoDeLecciones(l, completadas) {
  const lista = leccionesDe(l);
  const actual = lista.findIndex((lec) => !completadas[lec.id]);
  return Object.fromEntries(lista.map((lec, i) => [lec.id, completadas[lec.id] ? 'hecha' : i === actual ? 'actual' : 'bloqueada']));
}

/** Siguiente lección (la primera sin hacer) o null si terminó el lenguaje. */
export const siguienteLeccion = (l, completadas) => leccionesDe(l).find((lec) => !completadas[lec.id]) ?? null;
