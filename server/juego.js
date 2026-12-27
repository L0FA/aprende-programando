// Progreso del camino con cuenta: energía, racha, meta diaria, XP y liga semanal.
// Las reglas están en compartido/juego.js (las mismas que usa el modo invitado en el navegador).
import express from 'express';
import { db } from './db.js';
import { leccionPorId } from '../contenido/camino/index.js';
import {
  alcanzaParaLeccion, cambiarEnergia, COSTO_LECCION, dia, energiaActual, finDeSemana, LIGAS, METAS, movimientoLiga, nivelDeXP,
  rachaVigente, recompensaEnergia, registrarDia, semana, semanaAnterior, XP_LECCION, xpDeLeccion,
} from '../compartido/juego.js';

async function leerUsuario(id) {
  const [[u]] = await db.execute('SELECT id, xp, energia, energia_desde, en_curso, racha, ultimo_dia, meta FROM usuarios WHERE id = ?', [id]);
  return u;
}
const energiaDe = (u) => ({ energia: u.energia, energiaDesde: Number(u.energia_desde) });

/** Liga que le toca a un usuario en la semana `s`, según cómo le fue en la anterior. */
async function nivelDeLiga(usuarioId, s) {
  const [[actual]] = await db.execute('SELECT nivel FROM liga WHERE usuario_id = ? AND semana = ?', [usuarioId, s]);
  if (actual) return { nivel: actual.nivel, guardado: true };
  const [[previa]] = await db.execute('SELECT semana, nivel FROM liga WHERE usuario_id = ? AND semana < ? ORDER BY semana DESC LIMIT 1', [usuarioId, s]);
  if (!previa) return { nivel: 0, guardado: false };
  if (previa.semana !== semanaAnterior(s)) return { nivel: previa.nivel, guardado: false }; // faltó una semana: queda donde estaba
  const tabla = await ranking(previa.semana, previa.nivel);
  const posicion = tabla.findIndex((r) => r.id === usuarioId);
  return { nivel: previa.nivel + movimientoLiga(posicion, tabla.length, previa.nivel), guardado: false };
}

// shortcut: una sola tabla por nivel y semana, sin dividir en grupos de 30; dividir cuando haya muchos usuarios por nivel.
async function ranking(s, nivel, limite = 1000) {
  const [rows] = await db.query(
    `SELECT u.id, u.nombre, COALESCE(SUM(e.xp), 0) AS xp
       FROM liga l JOIN usuarios u ON u.id = l.usuario_id
       LEFT JOIN xp_eventos e ON e.usuario_id = l.usuario_id AND e.semana = l.semana
      WHERE l.semana = ? AND l.nivel = ?
      GROUP BY u.id, u.nombre
      ORDER BY xp DESC, u.id
      LIMIT ?`,
    [s, nivel, limite],
  );
  return rows.map((r) => ({ ...r, xp: Number(r.xp) }));
}

/** Suma XP: total, racha, evento del día (meta y liga) y lugar en la liga de esta semana. */
export async function sumarXP(usuarioId, xp, ahora = Date.now()) {
  if (!xp) return;
  const u = await leerUsuario(usuarioId);
  const racha = registrarDia({ racha: u.racha, ultimoDia: u.ultimo_dia }, ahora);
  const s = semana(ahora);
  await db.execute('UPDATE usuarios SET xp = xp + ?, racha = ?, ultimo_dia = ? WHERE id = ?', [xp, racha.racha, racha.ultimoDia, usuarioId]);
  await db.execute('INSERT INTO xp_eventos (usuario_id, xp, dia, semana) VALUES (?, ?, ?, ?)', [usuarioId, xp, dia(ahora), s]);
  const liga = await nivelDeLiga(usuarioId, s);
  if (!liga.guardado) await db.execute('INSERT IGNORE INTO liga (usuario_id, semana, nivel) VALUES (?, ?, ?)', [usuarioId, s, liga.nivel]);
}

async function estado(usuarioId, ahora = Date.now()) {
  const u = await leerUsuario(usuarioId);
  const e = energiaActual(energiaDe(u), ahora);
  const [[hoy]] = await db.execute('SELECT COALESCE(SUM(xp), 0) AS xp FROM xp_eventos WHERE usuario_id = ? AND dia = ?', [usuarioId, dia(ahora)]);
  const [camino] = await db.execute('SELECT leccion, veces FROM camino WHERE usuario_id = ?', [usuarioId]);
  const { nivel } = await nivelDeLiga(usuarioId, semana(ahora));
  return {
    xp: u.xp,
    nivel: nivelDeXP(u.xp),
    energia: e.energia,
    proximaEnergia: e.proxima,
    energiaLlena: e.llena,
    enCurso: u.en_curso,
    racha: rachaVigente({ racha: u.racha, ultimoDia: u.ultimo_dia }, ahora),
    xpHoy: Number(hoy.xp),
    meta: u.meta,
    completadas: Object.fromEntries(camino.map((c) => [c.leccion, c.veces])),
    liga: { nivel, nombre: LIGAS[nivel] },
  };
}

const enteroEntre = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;

export function rutasJuego(conUsuario) {
  const r = express.Router();
  r.use(conUsuario);

  r.get('/estado', async (req, res) => res.json(await estado(req.usuario.id)));

  // Empezar una lección cobra la energía. Si ya estaba empezada (recargó la página), no se cobra de nuevo.
  r.post('/empezar', async (req, res) => {
    const { leccion } = req.body ?? {};
    if (!leccionPorId.has(leccion)) return res.status(404).json({ error: 'Esa lección no existe.' });
    const ahora = Date.now();
    const u = await leerUsuario(req.usuario.id);
    if (u.en_curso !== leccion) {
      if (!alcanzaParaLeccion(energiaDe(u), ahora)) return res.status(409).json({ error: 'No te alcanza la energía. Se recarga sola con el tiempo.' });
      const e = cambiarEnergia(energiaDe(u), -COSTO_LECCION, ahora);
      // La condición en el WHERE evita cobrar dos veces si llegan dos pedidos juntos
      await db.execute('UPDATE usuarios SET energia = ?, energia_desde = ?, en_curso = ? WHERE id = ? AND energia = ? AND NOT (en_curso <=> ?)',
        [e.energia, e.energiaDesde, leccion, req.usuario.id, u.energia, leccion]);
    }
    res.json(await estado(req.usuario.id, ahora));
  });

  // Termina la lección empezada. La corrección pasa en el navegador para que sea instantánea;
  // acá se valida que la lección esté en curso y se acotan errores, XP y energía.
  // shortcut: el servidor confía en la cantidad de errores que manda el navegador; validar respuestas acá si la liga lo necesita.
  r.post('/leccion', async (req, res) => {
    const { leccion, errores } = req.body ?? {};
    if (!leccionPorId.has(leccion)) return res.status(404).json({ error: 'Esa lección no existe.' });
    if (!enteroEntre(errores, 0, 100)) return res.status(400).json({ error: 'Datos inválidos.' });

    const ahora = Date.now();
    const u = await leerUsuario(req.usuario.id);
    // Cerrar en_curso con la condición hace que la misma lección no se pueda cobrar dos veces
    const [cierre] = await db.execute('UPDATE usuarios SET en_curso = NULL WHERE id = ? AND en_curso = ?', [req.usuario.id, leccion]);
    if (!cierre.affectedRows) return res.status(409).json({ error: 'Esa lección no está empezada.' });

    const [[previa]] = await db.execute('SELECT veces FROM camino WHERE usuario_id = ? AND leccion = ?', [req.usuario.id, leccion]);
    const xp = xpDeLeccion({ yaCompletada: Boolean(previa), errores });
    const energia = recompensaEnergia(errores);
    const e = cambiarEnergia(energiaDe(u), energia, ahora);
    await db.execute('UPDATE usuarios SET energia = ?, energia_desde = ? WHERE id = ?', [e.energia, e.energiaDesde, req.usuario.id]);
    await db.execute(
      'INSERT INTO camino (usuario_id, leccion, completada, veces) VALUES (?, ?, ?, 1) ON DUPLICATE KEY UPDATE veces = veces + 1',
      [req.usuario.id, leccion, ahora],
    );
    await sumarXP(req.usuario.id, xp, ahora);
    res.json({ xp, energia, estado: await estado(req.usuario.id, ahora) });
  });

  r.put('/meta', async (req, res) => {
    const { meta } = req.body ?? {};
    if (!METAS.includes(meta)) return res.status(400).json({ error: 'Meta inválida.' });
    await db.execute('UPDATE usuarios SET meta = ? WHERE id = ?', [meta, req.usuario.id]);
    res.json(await estado(req.usuario.id));
  });

  // Trae lo que hizo como invitado: suma las lecciones nuevas con su XP base, sin contar para la liga ni la meta del día.
  r.post('/importar', async (req, res) => {
    const { completadas, meta } = req.body ?? {};
    if (typeof completadas !== 'object' || completadas === null || Array.isArray(completadas)) return res.status(400).json({ error: 'Datos inválidos.' });
    const ids = Object.keys(completadas).filter((id) => leccionPorId.has(id)).slice(0, 2000);
    let nuevas = 0;
    for (const id of ids) {
      const [r2] = await db.execute('INSERT IGNORE INTO camino (usuario_id, leccion, completada, veces) VALUES (?, ?, ?, 1)', [req.usuario.id, id, Date.now()]);
      nuevas += r2.affectedRows;
    }
    if (nuevas) await db.execute('UPDATE usuarios SET xp = xp + ? WHERE id = ?', [nuevas * XP_LECCION, req.usuario.id]);
    if (METAS.includes(meta)) await db.execute('UPDATE usuarios SET meta = ? WHERE id = ?', [meta, req.usuario.id]);
    // La racha del invitado se conserva si sigue viva y la cuenta no tiene una
    const { racha, ultimoDia } = req.body;
    if (enteroEntre(racha, 1, 3650) && rachaVigente({ racha, ultimoDia }) > 0) {
      const u = await leerUsuario(req.usuario.id);
      if (rachaVigente({ racha: u.racha, ultimoDia: u.ultimo_dia }) === 0) {
        await db.execute('UPDATE usuarios SET racha = ?, ultimo_dia = ? WHERE id = ?', [racha, ultimoDia, req.usuario.id]);
      }
    }
    res.json({ importadas: nuevas, estado: await estado(req.usuario.id) });
  });

  r.get('/liga', async (req, res) => {
    const ahora = Date.now();
    const s = semana(ahora);
    const { nivel, guardado } = await nivelDeLiga(req.usuario.id, s);
    const tabla = await ranking(s, nivel, 100);
    const total = tabla.length;
    res.json({
      semana: s,
      termina: finDeSemana(s),
      nivel,
      nombre: LIGAS[nivel],
      participa: guardado,
      sube: nivel < LIGAS.length - 1 ? Math.max(1, Math.round(total * 0.2)) : 0,
      baja: total >= 5 && nivel > 0 ? Math.round(total * 0.2) : 0,
      tabla: tabla.map((f) => ({ nombre: f.nombre, xp: f.xp, yo: f.id === req.usuario.id })),
    });
  });

  return r;
}
