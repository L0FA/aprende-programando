// Progreso del camino con cuenta: vidas, racha, meta diaria, XP y liga semanal.
// Las reglas están en compartido/juego.js (las mismas que usa el modo invitado en el navegador).
import express from 'express';
import { db } from './db.js';
import { leccionPorId } from '../contenido/camino/index.js';
import {
  dia, finDeSemana, ganarVida, LIGAS, METAS, movimientoLiga, nivelDeXP, perderVidas, rachaVigente, registrarDia,
  semana, semanaAnterior, vidasActuales, XP_LECCION, xpDeLeccion,
} from '../compartido/juego.js';

async function leerUsuario(id) {
  const [[u]] = await db.execute('SELECT id, xp, vidas, vidas_desde, racha, ultimo_dia, meta FROM usuarios WHERE id = ?', [id]);
  return u;
}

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
  const v = vidasActuales({ vidas: u.vidas, vidasDesde: Number(u.vidas_desde) }, ahora);
  const [[hoy]] = await db.execute('SELECT COALESCE(SUM(xp), 0) AS xp FROM xp_eventos WHERE usuario_id = ? AND dia = ?', [usuarioId, dia(ahora)]);
  const [camino] = await db.execute('SELECT leccion, veces FROM camino WHERE usuario_id = ?', [usuarioId]);
  const { nivel } = await nivelDeLiga(usuarioId, semana(ahora));
  return {
    xp: u.xp,
    nivel: nivelDeXP(u.xp),
    vidas: v.vidas,
    proximaVida: v.proxima,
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

  // Termina (o pierde) una lección del camino. La corrección pasa en el navegador para que sea instantánea;
  // acá se valida la lección y se acotan errores y XP.
  // shortcut: el servidor confía en la cantidad de errores que manda el navegador; validar respuestas acá si la liga lo necesita.
  r.post('/leccion', async (req, res) => {
    const { leccion, errores, completada } = req.body ?? {};
    const datos = leccionPorId.get(leccion);
    if (!datos) return res.status(404).json({ error: 'Esa lección no existe.' });
    if (!enteroEntre(errores, 0, 100) || typeof completada !== 'boolean') return res.status(400).json({ error: 'Datos inválidos.' });

    const ahora = Date.now();
    const u = await leerUsuario(req.usuario.id);
    const [[previa]] = await db.execute('SELECT veces FROM camino WHERE usuario_id = ? AND leccion = ?', [req.usuario.id, leccion]);
    const yaCompletada = Boolean(previa);
    const antes = { vidas: u.vidas, vidasDesde: Number(u.vidas_desde) };

    // Repasar lecciones hechas no cuesta vidas y, si la terminás, devuelve una
    let vidas = antes;
    if (!yaCompletada) {
      if (vidasActuales(antes, ahora).vidas === 0) return res.status(409).json({ error: 'Te quedaste sin vidas. Repasá una lección hecha o esperá a que se recarguen.' });
      vidas = perderVidas(antes, errores, ahora);
    } else if (completada) {
      vidas = ganarVida(antes, ahora);
    }
    // Con más errores que vidas no se pudo haber terminado
    const termino = completada && (yaCompletada || vidasActuales(antes, ahora).vidas > errores);
    await db.execute('UPDATE usuarios SET vidas = ?, vidas_desde = ? WHERE id = ?', [vidas.vidas, vidas.vidasDesde, req.usuario.id]);

    let xp = 0;
    if (termino) {
      xp = xpDeLeccion({ yaCompletada, errores });
      await db.execute(
        'INSERT INTO camino (usuario_id, leccion, completada, veces) VALUES (?, ?, ?, 1) ON DUPLICATE KEY UPDATE veces = veces + 1',
        [req.usuario.id, leccion, ahora],
      );
      await sumarXP(req.usuario.id, xp, ahora);
    }
    res.json({ xp, completada: termino, estado: await estado(req.usuario.id, ahora) });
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
