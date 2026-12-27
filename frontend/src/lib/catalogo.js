// Biblioteca estática para las páginas que se generan en el build (componentes de servidor).
// No importarlo desde componentes de cliente: arrastraría toda la teoría al bundle del navegador.
import { biblioteca } from '../../../contenido/biblioteca/index.js';

// Las páginas esperan promesas (antes los datos venían de la API) y un error cuando algo no existe.
const promesa = (fn) => async (...a) => {
  const r = fn(...a);
  if (r === null) throw Object.assign(new Error('No encontrado'), { status: 404 });
  return r;
};

export const catalogo = Object.fromEntries(
  Object.entries(biblioteca).map(([k, v]) => [k, { getAll: promesa(v.getAll), getBySlug: promesa(v.getBySlug) }]),
);
