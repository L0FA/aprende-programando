// ============================================
// Aprende Programando — servidor: sirve el sitio estático de Next (frontend/out), las cuentas
// y el progreso del juego (camino, vidas, racha, meta diaria y liga) y de la biblioteca.
// ============================================
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { crearTablas, db, hayBase } from './db.js';
import {
  anotarFallo, bloqueado, crearSesion, DIAS_SESION, emailValido, hashDeRelleno, hashear, limpiarFallos,
  nombreValido, passwordValida, revocarSesion, usuarioDeSesion, verificar,
} from './cuentas.js';
import { rutasJuego, sumarXP } from './juego.js';
import { rutasBiblioteca } from './biblioteca.js';

const PUERTO = process.env.PORT || 3001;
const COOKIE = 'aprende_sesion';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1); // Hostinger está detrás de un proxy: req.ip es la IP real
app.use(express.json({ limit: '100kb' }));

// ---------- Cuentas ----------
const leerCookie = (req) =>
  Object.fromEntries((req.headers.cookie ?? '').split(';').map((c) => c.trim().split('=').map(decodeURIComponent)))[COOKIE];
// secure: con HTTPS detrás del proxy de Hostinger (trust proxy); en localhost va por http
const ponerCookie = (res, token) =>
  res.cookie(COOKIE, token, { httpOnly: true, secure: res.req.secure, sameSite: 'lax', maxAge: DIAS_SESION * 864e5, path: '/' });

const api = express.Router();
api.use((req, res, next) => {
  if (!hayBase) return res.status(503).json({ error: 'Las cuentas no están disponibles en este momento.' });
  // Contra CSRF: además de SameSite=Lax, todo lo que cambia datos tiene que venir como JSON (un formulario de otro sitio no puede)
  if (req.method !== 'GET' && !req.is('application/json')) return res.status(415).json({ error: 'Se espera JSON' });
  next();
});

const conUsuarioOpcional = async (req, res, next) => {
  req.usuario = await usuarioDeSesion(leerCookie(req));
  next();
};
const conUsuario = async (req, res, next) => {
  req.usuario = await usuarioDeSesion(leerCookie(req));
  if (!req.usuario) return res.status(401).json({ error: 'Tenés que iniciar sesión.' });
  next();
};

const cuenta = express.Router();
cuenta.post('/registro', async (req, res) => {
  const { nombre, email, password } = req.body ?? {};
  if (!nombreValido(nombre)) return res.status(400).json({ error: 'El nombre tiene que tener entre 2 y 40 caracteres.' });
  if (!emailValido(email)) return res.status(400).json({ error: 'Revisá el email.' });
  if (!passwordValida(password)) return res.status(400).json({ error: 'La contraseña tiene que tener al menos 8 caracteres.' });
  const freno = `registro:${req.ip}`;
  if (bloqueado(freno)) return res.status(429).json({ error: 'Creaste varias cuentas seguidas. Probá de nuevo en unos minutos.' });
  anotarFallo(freno);
  const correo = email.trim().toLowerCase();
  const [r] = await db.execute(
    'INSERT IGNORE INTO usuarios (email, nombre, hash, creado, vidas_desde) VALUES (?, ?, ?, ?, ?)',
    [correo, nombre.trim(), await hashear(password), Date.now(), Date.now()],
  );
  if (!r.affectedRows) return res.status(409).json({ error: 'Ya hay una cuenta con ese email. Probá iniciar sesión.' });
  ponerCookie(res, await crearSesion(r.insertId));
  res.status(201).json({ email: correo, nombre: nombre.trim() });
});

cuenta.post('/ingreso', async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!emailValido(email) || typeof password !== 'string') return res.status(400).json({ error: 'Completá email y contraseña.' });
  const correo = email.trim().toLowerCase();
  const freno = `${req.ip}|${correo}`;
  if (bloqueado(freno)) return res.status(429).json({ error: 'Demasiados intentos. Probá de nuevo en 10 minutos.' });
  const [rows] = await db.execute('SELECT id, nombre, hash FROM usuarios WHERE email = ?', [correo]);
  const ok = await verificar(password.slice(0, 200), rows[0]?.hash ?? (await hashDeRelleno()));
  if (!rows.length || !ok) {
    anotarFallo(freno);
    return res.status(401).json({ error: 'El email o la contraseña no coinciden.' });
  }
  limpiarFallos(freno);
  ponerCookie(res, await crearSesion(rows[0].id));
  res.json({ email: correo, nombre: rows[0].nombre });
});

cuenta.post('/salida', async (req, res) => {
  await revocarSesion(leerCookie(req));
  res.clearCookie(COOKIE, { path: '/' }).json({ ok: true });
});

cuenta.get('/yo', conUsuario, (req, res) => res.json({ email: req.usuario.email, nombre: req.usuario.nombre }));

// Borrar la cuenta: pide la contraseña otra vez. Todo lo demás se va por ON DELETE CASCADE.
cuenta.delete('/yo', conUsuario, async (req, res) => {
  const freno = `${req.ip}|${req.usuario.email}`;
  if (bloqueado(freno)) return res.status(429).json({ error: 'Demasiados intentos. Probá de nuevo en 10 minutos.' });
  const [rows] = await db.execute('SELECT hash FROM usuarios WHERE id = ?', [req.usuario.id]);
  if (!(await verificar(String(req.body?.password ?? '').slice(0, 200), rows[0].hash))) {
    anotarFallo(freno);
    return res.status(401).json({ error: 'La contraseña no coincide.' });
  }
  await db.execute('DELETE FROM usuarios WHERE id = ?', [req.usuario.id]);
  res.clearCookie(COOKIE, { path: '/' }).json({ ok: true });
});

api.use('/cuenta', cuenta);
api.use('/juego', rutasJuego(conUsuario));
api.use('/progress', rutasBiblioteca(conUsuario, conUsuarioOpcional, sumarXP));
app.use('/api', api);
app.use('/api', (req, res) => res.status(404).json({ error: 'No existe' }));

// ---------- Sitio ----------
const sitio = fileURLToPath(new URL('../frontend/out', import.meta.url));
app.use('/_next/static', express.static(`${sitio}/_next/static`, { maxAge: '1y', immutable: true }));
app.use(express.static(sitio, { extensions: ['html'], setHeaders: (res) => res.set('Cache-Control', 'no-cache') }));
app.use((req, res) => res.status(404).sendFile('404.html', { root: sitio }, (e) => e && res.end()));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Algo falló en el servidor. Probá de nuevo.' });
});

crearTablas()
  .catch((e) => console.error('No se pudieron crear las tablas:', e.message))
  .finally(() => app.listen(PUERTO, () => console.log(`Aprende Programando en http://localhost:${PUERTO}${hayBase ? '' : ' (sin base: cuentas desactivadas)'}`)));
