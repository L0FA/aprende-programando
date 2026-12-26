const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const SESSION_KEY = 'user';

function getToken() {
  if (typeof window === 'undefined') return null;
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY))?.token ?? null;
  } catch {
    return null;
  }
}

async function fetchAPI(endpoint, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}/api${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || `Error ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return data;
}

const post = (endpoint, body) => fetchAPI(endpoint, { method: 'POST', body: JSON.stringify(body ?? {}) });

export const api = {
  tracks: {
    getAll: () => fetchAPI('/tracks'),
    getBySlug: (slug) => fetchAPI(`/tracks/${slug}`),
  },
  categories: {
    getAll: () => fetchAPI('/categories'),
    getBySlug: (slug) => fetchAPI(`/categories/${slug}`),
  },
  courses: {
    getAll: () => fetchAPI('/courses'),
    getBySlug: (slug) => fetchAPI(`/courses/${slug}`),
  },
  lessons: {
    getAll: () => fetchAPI('/lessons'),
    getBySlug: (slug) => fetchAPI(`/lessons/${slug}`),
  },
  auth: {
    login: (credentials) => post('/auth/login', credentials),
    register: (data) => post('/auth/register', data),
  },
  progress: {
    stats: () => fetchAPI('/progress/stats'),
    overview: () => fetchAPI('/progress/overview'),
    course: (courseId) => fetchAPI(`/progress/progress/${courseId}`),
    completeLesson: (lessonId) => post(`/progress/lesson/${lessonId}/complete`),
    checkExercise: (exerciseId, answer) => post(`/progress/exercise/${exerciseId}/check`, { answer }),
  },
};
