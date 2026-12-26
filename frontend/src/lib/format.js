export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aprendeprogramando.portfolioslf.com';
export const SITE_NAME = 'Aprende Programando';

export const DIFFICULTY = {
  BEGINNER: { label: 'Principiante', level: 1 },
  INTERMEDIATE: { label: 'Intermedio', level: 2 },
  ADVANCED: { label: 'Avanzado', level: 3 },
  TECH_LEAD: { label: 'Tech Lead', level: 4 },
  EXTREME: { label: 'Experto', level: 4 },
};

// La duración se carga como texto libre ("8 horas"); para totales solo importa el número.
export const parseHours = (duration) => parseInt(duration, 10) || 0;

export const totalHours = (courses) => courses.reduce((sum, c) => sum + parseHours(c.duration), 0);

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
