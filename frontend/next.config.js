/** @type {import('next').NextConfig} */
// En producción se exporta como sitio estático (frontend/out) y lo sirve server/index.js junto con la API.
// En desarrollo, `next dev` reenvía /api al servidor local (npm run server en la raíz, puerto 3001).
const enDesarrollo = process.env.NODE_ENV === 'development';

module.exports = {
  ...(enDesarrollo
    ? { rewrites: async () => [{ source: '/api/:ruta*', destination: 'http://localhost:3001/api/:ruta*' }] }
    : { output: 'export' }),
  trailingSlash: true,
  images: { unoptimized: true },
  // El contenido (camino, biblioteca) y las reglas del juego viven fuera de frontend/, compartidos con el servidor
  experimental: { externalDir: true },
};
