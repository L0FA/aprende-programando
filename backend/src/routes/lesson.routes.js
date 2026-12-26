import { Router } from 'express';
import { prisma } from '../config/prisma.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const lessons = await prisma.lesson.findMany({
      where: { published: true },
      select: { slug: true }
    });
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:slug', async (req, res) => {
  try {
    const lesson = await prisma.lesson.findUnique({
      where: { slug: req.params.slug },
      include: {
        course: {
          select: { 
            id: true, 
            title: true, 
            slug: true, 
            lessons: { 
              where: { published: true }, 
              orderBy: { order: 'asc' }, 
              select: { id: true, title: true, slug: true, order: true } 
            } 
          }
        },
        exercises: {
          orderBy: { order: 'asc' },
          select: { id: true, order: true, type: true, prompt: true, options: true, starterCode: true, hint: true, xp: true }
        }
      }
    });
    if (!lesson) return res.status(404).json({ error: 'Lección no encontrada' });
    
    const idx = lesson.course.lessons.findIndex(l => l.id === lesson.id);
    res.json({
      ...lesson,
      exercises: lesson.exercises.map((e) => ({ ...e, options: e.options ? JSON.parse(e.options) : null })),
      prevLesson: idx > 0 ? lesson.course.lessons[idx - 1] : null,
      nextLesson: idx < lesson.course.lessons.length - 1 ? lesson.course.lessons[idx + 1] : null
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
