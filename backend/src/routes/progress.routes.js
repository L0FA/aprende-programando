import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma.js';
import { authenticate, JWT_SECRET } from './auth.routes.js';

const router = Router();

const LESSON_XP = 10;

const RANKS = [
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

const getRank = (xp) => [...RANKS].reverse().find((r) => xp >= r.minXP).name;

async function awardXP(userId, amount) {
  const { xp } = await prisma.user.update({
    where: { id: userId },
    data: { xp: { increment: amount }, lastActive: new Date() },
    select: { xp: true },
  });
  const level = Math.floor(xp / 500) + 1;
  const rank = getRank(xp);
  await prisma.user.update({ where: { id: userId }, data: { level, rank } });
  return { totalXP: xp, level, rank };
}

// Corregir un ejercicio no requiere cuenta; con sesión, además suma XP una sola vez.
const optionalAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (token) {
    try { req.user = jwt.verify(token, JWT_SECRET); } catch { /* sesión vencida: se corrige igual sin XP */ }
  }
  next();
};

const normalizeOutput = (s) => String(s ?? '').replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trim();

router.post('/enroll/:courseId', authenticate, async (req, res) => {
  try {
    const { courseId } = req.params;
    await prisma.enrollment.upsert({
      where: { userId_courseId: { userId: req.user.id, courseId } },
      update: {},
      create: { userId: req.user.id, courseId },
    });
    res.status(201).json({ message: 'Inscripción exitosa' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/progress/:courseId', authenticate, async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: { lessons: { where: { published: true }, select: { id: true, exercises: { select: { id: true } } } } },
    });
    if (!course) return res.status(404).json({ error: 'Curso no encontrado' });

    const lessonIds = course.lessons.map((l) => l.id);
    const exerciseIds = course.lessons.flatMap((l) => l.exercises.map((e) => e.id));

    const [done, solved, enrollment] = await Promise.all([
      prisma.lessonProgress.findMany({ where: { userId, lessonId: { in: lessonIds }, completed: true }, select: { lessonId: true } }),
      prisma.exerciseProgress.findMany({ where: { userId, exerciseId: { in: exerciseIds } }, select: { exerciseId: true } }),
      prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } }),
    ]);

    const totalLessons = lessonIds.length;
    res.json({
      totalLessons,
      completedLessons: done.length,
      progress: totalLessons > 0 ? Math.round((done.length / totalLessons) * 100) : 0,
      completedLessonIds: done.map((d) => d.lessonId),
      solvedExerciseIds: solved.map((s) => s.exerciseId),
      isEnrolled: Boolean(enrollment),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/lesson/:lessonId/complete', authenticate, async (req, res) => {
  try {
    const { lessonId } = req.params;
    const userId = req.user.id;

    const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) return res.status(404).json({ error: 'Lección no encontrada' });

    const previous = await prisma.lessonProgress.findUnique({ where: { userId_lessonId: { userId, lessonId } } });

    await prisma.lessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      update: { completed: true, completedAt: previous?.completedAt ?? new Date() },
      create: { userId, lessonId, completed: true, completedAt: new Date() },
    });
    await prisma.enrollment.upsert({
      where: { userId_courseId: { userId, courseId: lesson.courseId } },
      update: {},
      create: { userId, courseId: lesson.courseId },
    });

    // Re-completar una lección no vuelve a sumar XP
    if (previous?.completed) return res.json({ completed: true, xpEarned: 0 });
    res.json({ completed: true, xpEarned: LESSON_XP, ...(await awardXP(userId, LESSON_XP)) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/exercise/:exerciseId/check', optionalAuth, async (req, res) => {
  try {
    const exercise = await prisma.exercise.findUnique({ where: { id: req.params.exerciseId } });
    if (!exercise) return res.status(404).json({ error: 'Ejercicio no encontrado' });

    const { answer } = req.body ?? {};
    if (answer === undefined || answer === null || String(answer).length > 20000) {
      return res.status(400).json({ error: 'Respuesta inválida' });
    }

    const correct = exercise.type === 'CODE'
      ? normalizeOutput(answer) === normalizeOutput(exercise.answer)
      : String(answer) === exercise.answer;

    const result = { correct, explanation: exercise.explanation, xpEarned: 0 };
    if (!correct) {
      if (exercise.type === 'CODE') result.expected = exercise.answer;
      return res.json(result);
    }

    if (req.user) {
      // La restricción única evita sumar XP dos veces aunque lleguen dos envíos simultáneos
      const created = await prisma.exerciseProgress
        .create({ data: { userId: req.user.id, exerciseId: exercise.id } })
        .catch((e) => { if (e.code === 'P2002') return null; throw e; });
      if (created) Object.assign(result, { xpEarned: exercise.xp }, await awardXP(req.user.id, exercise.xp));
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/stats', authenticate, async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { xp: true, level: true, rank: true, streakDays: true },
    });
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

    const [completedLessons, solvedExercises, enrolledCourses] = await Promise.all([
      prisma.lessonProgress.count({ where: { userId, completed: true } }),
      prisma.exerciseProgress.count({ where: { userId } }),
      prisma.enrollment.count({ where: { userId } }),
    ]);

    const nextRank = RANKS.find((r) => r.minXP > user.xp);
    res.json({
      xp: user.xp,
      level: user.level,
      rank: user.rank,
      streakDays: user.streakDays,
      completedLessons,
      solvedExercises,
      enrolledCourses,
      xpToNextRank: nextRank ? nextRank.minXP - user.xp : 0,
      nextRankName: nextRank?.name || null,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cursos en los que el usuario está inscripto, con avance real
router.get('/overview', authenticate, async (req, res) => {
  try {
    const userId = req.user.id;
    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        course: {
          select: {
            id: true, title: true, slug: true, description: true, difficulty: true, duration: true,
            category: { select: { name: true, slug: true } },
            lessons: { where: { published: true }, orderBy: { order: 'asc' }, select: { id: true, slug: true, title: true } },
          },
        },
      },
    });

    const allLessonIds = enrollments.flatMap((e) => e.course.lessons.map((l) => l.id));
    const done = new Set((await prisma.lessonProgress.findMany({
      where: { userId, completed: true, lessonId: { in: allLessonIds } },
      select: { lessonId: true },
    })).map((d) => d.lessonId));

    res.json(enrollments.map(({ course: { lessons, ...course } }) => {
      const completed = lessons.filter((l) => done.has(l.id)).length;
      const next = lessons.find((l) => !done.has(l.id)) || null;
      return {
        ...course,
        _count: { lessons: lessons.length },
        completedLessons: completed,
        progress: lessons.length ? Math.round((completed / lessons.length) * 100) : 0,
        nextLesson: next && { slug: next.slug, title: next.title },
      };
    }));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
