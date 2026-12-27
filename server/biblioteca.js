// Progreso de la biblioteca (cursos con teoría): misma API que antes (/api/progress/...), ahora sobre MySQL
// y con el contenido estático de contenido/biblioteca.
import express from 'express';
import { db } from './db.js';
import { capituloPorSlug, cursoPorSlug, ejercicioPorId, resumenCurso } from '../contenido/biblioteca/index.js';
import { nivelDeXP, rachaVigente } from '../compartido/juego.js';

const XP_CAPITULO = 10;

const RANGOS = [
  { name: 'Novato', minXP: 0 },
  { name: 'Aprendiz', minXP: 100 },
  { name: 'Junior', minXP: 300 },
  { name: 'Intermedio', minXP: 600 },
  { name: 'Senior', minXP: 1000 },
  { name: 'Avanzado', minXP: 2000 },
  { name: 'Experto', minXP: 3500 },
  { name: 'Maestro', minXP: 5000 },
  { name: 'Guru', minXP: 8000 },
  { name: 'Legend', minXP: 12000 },
];
const rango = (xp) => [...RANGOS].reverse().find((r) => xp >= r.minXP).name;

const normalizarSalida = (s) => String(s ?? '').replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trim();

const enLista = (ids) => (ids.length ? ids : ['']); // IN () vacío no es SQL válido

export function rutasBiblioteca(conUsuario, conUsuarioOpcional, sumarXP) {
  const r = express.Router();

  // Corregir no requiere cuenta; con sesión, además suma XP una sola vez
  r.post('/exercise/:exerciseId/check', conUsuarioOpcional, async (req, res) => {
    const ej = ejercicioPorId.get(req.params.exerciseId);
    if (!ej) return res.status(404).json({ error: 'Ejercicio no encontrado' });
    const { answer } = req.body ?? {};
    if (answer === undefined || answer === null || String(answer).length > 20000) return res.status(400).json({ error: 'Respuesta inválida' });
    const correcto = ej.type === 'CODE' ? normalizarSalida(answer) === normalizarSalida(ej.answer) : String(answer) === String(ej.answer);
    const resultado = { correct: correcto, explanation: ej.explanation ?? null, xpEarned: 0 };
    if (!correcto) {
      if (ej.type === 'CODE') resultado.expected = String(ej.answer);
      return res.json(resultado);
    }
    if (req.usuario) {
      // La clave primaria evita sumar XP dos veces aunque lleguen dos envíos a la vez
      const [nuevo] = await db.execute('INSERT IGNORE INTO ejercicios (usuario_id, ejercicio) VALUES (?, ?)', [req.usuario.id, ej.id]);
      if (nuevo.affectedRows) {
        await sumarXP(req.usuario.id, ej.xp);
        resultado.xpEarned = ej.xp;
      }
    }
    res.json(resultado);
  });

  r.use(conUsuario);

  r.get('/progress/:courseId', async (req, res) => {
    const curso = cursoPorSlug.get(req.params.courseId);
    if (!curso) return res.status(404).json({ error: 'Curso no encontrado' });
    const u = req.usuario.id;
    const capitulos = curso.lessons.map((l) => l.id);
    const ejercicios = curso.lessons.flatMap((l) => l.exercises.map((e) => e.id));
    const [hechos] = await db.query('SELECT capitulo FROM capitulos WHERE usuario_id = ? AND capitulo IN (?)', [u, enLista(capitulos)]);
    const [resueltos] = await db.query('SELECT ejercicio FROM ejercicios WHERE usuario_id = ? AND ejercicio IN (?)', [u, enLista(ejercicios)]);
    const [[inscripto]] = await db.execute('SELECT 1 AS si FROM inscripciones WHERE usuario_id = ? AND curso = ?', [u, curso.slug]);
    const total = capitulos.length;
    res.json({
      totalLessons: total,
      completedLessons: hechos.length,
      progress: total ? Math.round((hechos.length / total) * 100) : 0,
      completedLessonIds: hechos.map((h) => h.capitulo),
      solvedExerciseIds: resueltos.map((x) => x.ejercicio),
      isEnrolled: Boolean(inscripto),
    });
  });

  r.post('/lesson/:lessonId/complete', async (req, res) => {
    const capitulo = capituloPorSlug.get(req.params.lessonId);
    if (!capitulo) return res.status(404).json({ error: 'Lección no encontrada' });
    const u = req.usuario.id;
    const [nuevo] = await db.execute('INSERT IGNORE INTO capitulos (usuario_id, capitulo, completado) VALUES (?, ?, ?)', [u, capitulo.id, Date.now()]);
    await db.execute('INSERT IGNORE INTO inscripciones (usuario_id, curso, creado) VALUES (?, ?, ?)', [u, capitulo.courseId, Date.now()]);
    // Volver a completar un capítulo no suma XP
    if (!nuevo.affectedRows) return res.json({ completed: true, xpEarned: 0 });
    await sumarXP(u, XP_CAPITULO);
    res.json({ completed: true, xpEarned: XP_CAPITULO });
  });

  r.get('/stats', async (req, res) => {
    const u = req.usuario.id;
    const [[usr]] = await db.execute('SELECT xp, racha, ultimo_dia FROM usuarios WHERE id = ?', [u]);
    const [[c]] = await db.execute(
      `SELECT (SELECT COUNT(*) FROM capitulos WHERE usuario_id = ?) AS capitulos,
              (SELECT COUNT(*) FROM ejercicios WHERE usuario_id = ?) AS ejercicios,
              (SELECT COUNT(*) FROM inscripciones WHERE usuario_id = ?) AS cursos`,
      [u, u, u],
    );
    const siguiente = RANGOS.find((x) => x.minXP > usr.xp);
    res.json({
      xp: usr.xp,
      level: nivelDeXP(usr.xp),
      rank: rango(usr.xp),
      streakDays: rachaVigente({ racha: usr.racha, ultimoDia: usr.ultimo_dia }),
      completedLessons: Number(c.capitulos),
      solvedExercises: Number(c.ejercicios),
      enrolledCourses: Number(c.cursos),
      xpToNextRank: siguiente ? siguiente.minXP - usr.xp : 0,
      nextRankName: siguiente?.name ?? null,
    });
  });

  // Cursos empezados, con avance real
  r.get('/overview', async (req, res) => {
    const u = req.usuario.id;
    const [ins] = await db.execute('SELECT curso FROM inscripciones WHERE usuario_id = ? ORDER BY creado DESC', [u]);
    const [hechos] = await db.execute('SELECT capitulo FROM capitulos WHERE usuario_id = ?', [u]);
    const hecho = new Set(hechos.map((h) => h.capitulo));
    res.json(ins.map(({ curso }) => cursoPorSlug.get(curso)).filter(Boolean).map((c) => {
      const completos = c.lessons.filter((l) => hecho.has(l.id)).length;
      const proximo = c.lessons.find((l) => !hecho.has(l.id));
      return {
        ...resumenCurso(c),
        completedLessons: completos,
        progress: c.lessons.length ? Math.round((completos / c.lessons.length) * 100) : 0,
        nextLesson: proximo ? { slug: proximo.slug, title: proximo.title } : null,
      };
    }));
  });

  return r;
}
