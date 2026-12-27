// Atajos para escribir ejercicios. En `elegir` la primera opción es la correcta (la app las mezcla al mostrarlas).
export const elegir = (enunciado, opciones, extra = {}) => ({ tipo: 'elegir', enunciado, opciones, correcta: 0, ...extra });
export const completar = (enunciado, codigo, fichas, respuesta, extra = {}) => ({ tipo: 'completar', enunciado, codigo, fichas, respuesta, ...extra });
export const ordenar = (enunciado, lineas) => ({ tipo: 'ordenar', enunciado, lineas });
/** Escribir código que se ejecuta (solo lenguajes con `ejecuta`). */
export const programar = (enunciado, inicial, solucion, salida, pista) => ({ tipo: 'codigo', enunciado, inicial, solucion, salida, ...(pista && { pista }) });
/** Tarjeta de teoría: se lee y se pasa con "Entendido". Es el 25 % de cada lenguaje (lo controla camino.test.js). */
export const teoria = (titulo, texto, codigo) => ({ tipo: 'teoria', enunciado: titulo, texto, ...(codigo && { codigo }) });
