import { Router } from 'express';
import { prisma } from '../config/prisma.js';

const router = Router();

const courseSelect = {
  id: true, title: true, slug: true, description: true, difficulty: true, duration: true,
  category: { select: { name: true, slug: true } },
  _count: { select: { lessons: { where: { published: true } } } },
};

router.get('/', async (req, res) => {
  try {
    const tracks = await prisma.track.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
      include: { courses: { orderBy: { order: 'asc' }, include: { course: { select: courseSelect } } } },
    });
    res.json(tracks.map(({ courses, ...t }) => ({
      ...t,
      courses: courses.map((tc) => tc.course),
    })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:slug', async (req, res) => {
  try {
    const track = await prisma.track.findUnique({
      where: { slug: req.params.slug },
      include: { courses: { orderBy: { order: 'asc' }, include: { course: { select: courseSelect } } } },
    });
    if (!track || !track.published) return res.status(404).json({ error: 'Carrera no encontrada' });

    // Ejercicios por curso en una sola consulta agrupada
    const courseIds = track.courses.map((tc) => tc.course.id);
    const lessons = await prisma.lesson.findMany({
      where: { courseId: { in: courseIds }, published: true },
      select: { courseId: true, _count: { select: { exercises: true } } },
    });
    const exerciseCount = {};
    for (const l of lessons) exerciseCount[l.courseId] = (exerciseCount[l.courseId] || 0) + l._count.exercises;

    res.json({
      ...track,
      courses: track.courses.map((tc) => ({ ...tc.course, exerciseCount: exerciseCount[tc.course.id] || 0 })),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
