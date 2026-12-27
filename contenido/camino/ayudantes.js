// Atajos para escribir ejercicios. En `elegir` la primera opción es la correcta (la app las mezcla al mostrarlas).
export const elegir = (enunciado, opciones, extra = {}) => ({ tipo: 'elegir', enunciado, opciones, correcta: 0, ...extra });
export const completar = (enunciado, codigo, fichas, respuesta, extra = {}) => ({ tipo: 'completar', enunciado, codigo, fichas, respuesta, ...extra });
export const ordenar = (enunciado, lineas) => ({ tipo: 'ordenar', enunciado, lineas });
