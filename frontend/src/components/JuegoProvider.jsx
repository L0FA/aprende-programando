'use client';
// Estado del juego (XP, energía, racha, meta del día, lecciones hechas). Con cuenta lo guarda el servidor;
// sin cuenta, el navegador, con las mismas reglas (lib/juego.js). Al iniciar sesión se importa lo del invitado.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useAuth } from './AuthProvider';
import { api } from '@/lib/api';
import {
  alcanzaParaLeccion, cambiarEnergia, COSTO_LECCION, dia, energiaActual, ENERGIA_MAX, META_INICIAL, nivelDeXP, rachaVigente,
  recompensaEnergia, registrarDia, xpDeLeccion,
} from '@/lib/juego';

const CLAVE = 'aprende:invitado';
const vacio = () => ({
  xp: 0, energia: ENERGIA_MAX, energiaDesde: Date.now(), enCurso: null, racha: 0, ultimoDia: null, meta: META_INICIAL, completadas: {}, xpPorDia: {},
});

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
  const e = energiaActual(d, ahora);
  return {
    xp: d.xp,
    nivel: nivelDeXP(d.xp),
    energia: e.energia,
    proximaEnergia: e.proxima,
    energiaLlena: e.llena,
    enCurso: d.enCurso,
    racha: rachaVigente(d, ahora),
    xpHoy: d.xpPorDia[dia(ahora)] ?? 0,
    meta: d.meta,
    completadas: d.completadas,
    liga: null,
  };
}

/** La misma cuenta que hace el servidor en POST /api/juego/empezar. */
function empezarComoInvitado(d, leccion, ahora = Date.now()) {
  if (d.enCurso === leccion) return d;
  if (!alcanzaParaLeccion(d, ahora)) throw new Error('No te alcanza la energía. Se recarga sola con el tiempo.');
  return { ...d, ...cambiarEnergia(d, -COSTO_LECCION, ahora), enCurso: leccion };
}

/** La misma cuenta que hace el servidor en POST /api/juego/leccion. */
function terminarComoInvitado(d, { leccion, errores }, ahora = Date.now()) {
  if (d.enCurso !== leccion) throw new Error('Esa lección no está empezada.');
  const xp = xpDeLeccion({ yaCompletada: Boolean(d.completadas[leccion]), errores });
  const energia = recompensaEnergia(errores);
  const hoy = dia(ahora);
  const nuevo = {
    ...d,
    ...cambiarEnergia(d, energia, ahora),
    ...registrarDia(d, ahora),
    enCurso: null,
    xp: d.xp + xp,
    completadas: { ...d.completadas, [leccion]: (d.completadas[leccion] ?? 0) + 1 },
    // Solo hace falta el XP de los últimos días (meta diaria)
    xpPorDia: Object.fromEntries(Object.entries({ ...d.xpPorDia, [hoy]: (d.xpPorDia[hoy] ?? 0) + xp }).sort().slice(-7)),
  };
  return { datos: nuevo, xp, energia };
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

  // La energía se recarga sola: el invitado se recalcula en el navegador; con cuenta se pide cada tanto,
  // para no golpear al servidor cada 3 minutos.
  useEffect(() => {
    if (!estado?.proximaEnergia) return;
    const espera = Math.max(1000, estado.proximaEnergia - Date.now() + 500);
    const t = setTimeout(recargar, user ? Math.max(espera, 5 * 60e3) : espera);
    return () => clearTimeout(t);
  }, [estado?.proximaEnergia, recargar, user]);

  const empezarLeccion = useCallback(async (leccion) => {
    if (user) return setEstado(await api.juego.empezar(leccion));
    const d = empezarComoInvitado(leerInvitado(), leccion);
    guardarInvitado(d);
    setEstado(estadoInvitado(d));
  }, [user]);

  const terminarLeccion = useCallback(async (datos) => {
    if (user) {
      const r = await api.juego.leccion(datos);
      setEstado(r.estado);
      return { xp: r.xp, energia: r.energia };
    }
    const r = terminarComoInvitado(leerInvitado(), datos);
    guardarInvitado(r.datos);
    setEstado(estadoInvitado(r.datos));
    return { xp: r.xp, energia: r.energia };
  }, [user]);

  const cambiarMeta = useCallback(async (meta) => {
    if (user) return setEstado(await api.juego.meta(meta));
    const d = { ...leerInvitado(), meta };
    guardarInvitado(d);
    setEstado(estadoInvitado(d));
  }, [user]);

  return (
    <JuegoContext.Provider value={{ estado, error, invitado: !user, empezarLeccion, terminarLeccion, cambiarMeta, recargar }}>
      {children}
    </JuegoContext.Provider>
  );
}

export const useJuego = () => useContext(JuegoContext);
