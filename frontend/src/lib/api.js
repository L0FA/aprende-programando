// La API vive en el mismo servidor que el sitio (/api); la sesión viaja en una cookie httpOnly.
// El contenido estático (biblioteca y camino) está en lib/catalogo.js y lib/camino.js.

async function pedir(ruta, { method = 'GET', body } = {}) {
  const res = await fetch(`/api${ruta}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || `Error ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return data;
}

const post = (ruta, body) => pedir(ruta, { method: 'POST', body: body ?? {} });

export const api = {
  cuenta: {
    yo: () => pedir('/cuenta/yo'),
    ingreso: (datos) => post('/cuenta/ingreso', datos),
    registro: (datos) => post('/cuenta/registro', datos),
    salida: () => post('/cuenta/salida'),
    borrar: (password) => pedir('/cuenta/yo', { method: 'DELETE', body: { password } }),
  },
  juego: {
    estado: () => pedir('/juego/estado'),
    empezar: (leccion) => post('/juego/empezar', { leccion }),
    leccion: (datos) => post('/juego/leccion', datos),
    meta: (meta) => pedir('/juego/meta', { method: 'PUT', body: { meta } }),
    importar: (datos) => post('/juego/importar', datos),
    liga: () => pedir('/juego/liga'),
  },
  progress: {
    stats: () => pedir('/progress/stats'),
    overview: () => pedir('/progress/overview'),
    course: (courseId) => pedir(`/progress/progress/${courseId}`),
    completeLesson: (lessonId) => post(`/progress/lesson/${lessonId}/complete`),
    checkExercise: (exerciseId, answer) => post(`/progress/exercise/${exerciseId}/check`, { answer }),
  },
};
