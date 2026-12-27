'use client';
// Estado del juego (XP, vidas, racha, meta del día, lecciones hechas). Con cuenta lo guarda el servidor;
// sin cuenta, el navegador, con las mismas reglas (lib/juego.js). Al iniciar sesión se importa lo del invitado.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useAuth } from './AuthProvider';
import { api } from '@/lib/api';
import {
  dia, ganarVida, META_INICIAL, nivelDeXP, perderVidas, rachaVigente, registrarDia, vidasActuales, VIDAS_MAX, xpDeLeccion,
} from '@/lib/juego';

const CLAVE = 'aprende:invitado';
const vacio = () => ({ xp: 0, vidas: VIDAS_MAX, vidasDesde: Date.now(), racha: 0, ultimoDia: null, meta: META_INICIAL, completadas: {}, xpPorDia: {} });

function leerInvitado() {
  try {
    return { ...vacio(), ...JSON.parse(localStorage.getItem(CLAVE)) };
  } catch {
    return vacio();
  }
}
const guardarInvitado = (d) => {
  try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch { /* modo privado: queda en memoria */ }
};

function estadoInvitado(d, ahora = Date.now()) {
  const v = vidasActuales(d, ahora);
  return {
    xp: d.xp,
    nivel: nivelDeXP(d.xp),
    vidas: v.vidas,
    proximaVida: v.proxima,
    racha: rachaVigente(d, ahora),
    xpHoy: d.xpPorDia[dia(ahora)] ?? 0,
    meta: d.meta,
    completadas: d.completadas,
    liga: null,
  };
}

/** La misma cuenta que hace el servidor en POST /api/juego/leccion. */
function terminarComoInvitado(d, { leccion, errores, completada }, ahora = Date.now()) {
  const yaCompletada = Boolean(d.completadas[leccion]);
  const antes = { vidas: d.vidas, vidasDesde: d.vidasDesde };
  if (!yaCompletada && vidasActuales(antes, ahora).vidas === 0) throw new Error('Te quedaste sin vidas. Repasá una lección hecha o esperá a que se recarguen.');
  const vidas = !yaCompletada ? perderVidas(antes, errores, ahora) : completada ? ganarVida(antes, ahora) : antes;
  const termino = completada && (yaCompletada || vidasActuales(antes, ahora).vidas > errores);
  const nuevo = { ...d, ...vidas };
  let xp = 0;
  if (termino) {
    xp = xpDeLeccion({ yaCompletada, errores });
    const hoy = dia(ahora);
    nuevo.xp = d.xp + xp;
    nuevo.completadas = { ...d.completadas, [leccion]: (d.completadas[leccion] ?? 0) + 1 };
    Object.assign(nuevo, registrarDia(d, ahora));
    // Solo hace falta el XP de los últimos días (meta diaria)
    nuevo.xpPorDia = Object.fromEntries(Object.entries({ ...d.xpPorDia, [hoy]: (d.xpPorDia[hoy] ?? 0) + xp }).sort().slice(-7));
  }
  return { datos: nuevo, xp, completada: termino };
}

const JuegoContext = createContext(null);

export function JuegoProvider({ children }) {
  const { user, loading } = useAuth();
  const [estado, setEstado] = useState(null);
  const [error, setError] = useState('');
  const importado = useRef(false);

  const recargar = useCallback(async () => {
    if (loading) return;
    if (!user) return setEstado(estadoInvitado(leerInvitado()));
    try {
      setEstado(await api.juego.estado());
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }, [user, loading]);

  // Al entrar con cuenta, sube una sola vez lo que hizo como invitado
  useEffect(() => {
    if (loading) return;
    if (!user) {
      importado.current = false;
      recargar();
      return;
    }
    if (importado.current) return;
    importado.current = true;
    const invitado = leerInvitado();
    if (Object.keys(invitado.completadas).length === 0 && invitado.racha === 0) return void recargar();
    api.juego
      .importar({ completadas: invitado.completadas, meta: invitado.meta, racha: invitado.racha, ultimoDia: invitado.ultimoDia })
      .then((r) => {
        localStorage.removeItem(CLAVE);
        setEstado(r.estado);
      })
      .catch(() => recargar());
  }, [user, loading, recargar]);

  // Las vidas se recargan con el tiempo: cuando toca, se vuelve a pedir el estado
  useEffect(() => {
    if (!estado?.proximaVida) return;
    const espera = Math.max(1000, estado.proximaVida - Date.now() + 500);
    const t = setTimeout(recargar, Math.min(espera, 2 ** 31 - 1));
    return () => clearTimeout(t);
  }, [estado?.proximaVida, recargar]);

  const terminarLeccion = useCallback(async (datos) => {
    if (user) {
      const r = await api.juego.leccion(datos);
      setEstado(r.estado);
      return { xp: r.xp, completada: r.completada };
    }
    const r = terminarComoInvitado(leerInvitado(), datos);
    guardarInvitado(r.datos);
    setEstado(estadoInvitado(r.datos));
    return { xp: r.xp, completada: r.completada };
  }, [user]);

  const cambiarMeta = useCallback(async (meta) => {
    if (user) return setEstado(await api.juego.meta(meta));
    const d = { ...leerInvitado(), meta };
    guardarInvitado(d);
    setEstado(estadoInvitado(d));
  }, [user]);

  return (
    <JuegoContext.Provider value={{ estado, error, invitado: !user, terminarLeccion, cambiarMeta, recargar }}>
      {children}
    </JuegoContext.Provider>
  );
}

export const useJuego = () => useContext(JuegoContext);
