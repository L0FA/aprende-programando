// Reglas del juego (vidas, racha, meta diaria, XP y ligas). Funciones puras: las usan el servidor
// (cuentas) y el navegador (modo invitado), así las dos versiones nunca se contradicen.

export const VIDAS_MAX = 5;
export const RECARGA_MS = 4 * 3600e3; // una vida cada 4 horas
export const METAS = [10, 20, 30, 50];
export const META_INICIAL = 20;
export const XP_LECCION = 10;
export const XP_PERFECTA = 5; // bonus por terminar sin errores
export const XP_PRACTICA = 5; // repetir una lección ya hecha
export const LIGAS = ['Bronce', 'Plata', 'Oro', 'Zafiro', 'Rubí', 'Esmeralda', 'Amatista', 'Perla', 'Obsidiana', 'Diamante'];

// Argentina está fija en UTC-3 (sin horario de verano): el día cambia a la medianoche de acá.
const OFFSET_AR = 3 * 3600e3;
export const dia = (t = Date.now()) => new Date(t - OFFSET_AR).toISOString().slice(0, 10);
const sumarDias = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
// La semana de liga arranca el lunes; se identifica por la fecha de ese lunes.
export function semana(t = Date.now()) {
  const d = dia(t);
  const diaSemana = new Date(`${d}T00:00:00Z`).getUTCDay(); // 0 = domingo
  return sumarDias(d, -((diaSemana + 6) % 7));
}
export const semanaAnterior = (s) => sumarDias(s, -7);
export const finDeSemana = (s) => Date.parse(`${sumarDias(s, 7)}T00:00:00Z`) + OFFSET_AR;

/** Vidas recargadas a `ahora`. `desde` es cuándo empezó a contar la próxima recarga. */
export function vidasActuales({ vidas, vidasDesde }, ahora = Date.now()) {
  if (vidas >= VIDAS_MAX) return { vidas: VIDAS_MAX, vidasDesde: ahora, proxima: null };
  const recargas = Math.max(0, Math.floor((ahora - vidasDesde) / RECARGA_MS));
  const total = Math.min(VIDAS_MAX, vidas + recargas);
  if (total >= VIDAS_MAX) return { vidas: VIDAS_MAX, vidasDesde: ahora, proxima: null };
  const desde = vidasDesde + recargas * RECARGA_MS;
  return { vidas: total, vidasDesde: desde, proxima: desde + RECARGA_MS };
}

export function perderVidas(estado, n, ahora = Date.now()) {
  const v = vidasActuales(estado, ahora);
  const vidas = Math.max(0, v.vidas - n);
  // Si estaba llena, la recarga empieza a contar ahora
  return { vidas, vidasDesde: v.vidas >= VIDAS_MAX ? ahora : v.vidasDesde };
}

export function ganarVida(estado, ahora = Date.now()) {
  const v = vidasActuales(estado, ahora);
  const vidas = Math.min(VIDAS_MAX, v.vidas + 1);
  return { vidas, vidasDesde: vidas >= VIDAS_MAX ? ahora : v.vidasDesde };
}

/** Racha que se ve hoy: si el último día activo fue antes de ayer, se cortó. */
export function rachaVigente({ racha, ultimoDia }, ahora = Date.now()) {
  const hoy = dia(ahora);
  return ultimoDia === hoy || ultimoDia === sumarDias(hoy, -1) ? racha : 0;
}

/** Racha después de sumar XP hoy. */
export function registrarDia({ racha, ultimoDia }, ahora = Date.now()) {
  const hoy = dia(ahora);
  if (ultimoDia === hoy) return { racha, ultimoDia };
  return { racha: ultimoDia === sumarDias(hoy, -1) ? racha + 1 : 1, ultimoDia: hoy };
}

export function xpDeLeccion({ yaCompletada, errores }) {
  if (yaCompletada) return XP_PRACTICA;
  return XP_LECCION + (errores === 0 ? XP_PERFECTA : 0);
}

/**
 * Movimiento al cerrar la semana según la posición (0 = primero) entre `total` participantes.
 * Sube el 20 % de arriba (al menos 1); baja el 20 % de abajo si hubo 5 o más.
 */
export function movimientoLiga(posicion, total, nivel) {
  const cupo = Math.max(1, Math.round(total * 0.2));
  if (posicion < cupo && nivel < LIGAS.length - 1) return 1;
  if (total >= 5 && posicion >= total - Math.round(total * 0.2) && nivel > 0) return -1;
  return 0;
}

export const nivelDeXP = (xp) => Math.floor(xp / 500) + 1;
