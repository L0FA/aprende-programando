// Contraseñas, sesiones y freno a la fuerza bruta (mismo enfoque que ArgenPelis y L0FAChat).
// Contraseñas con scrypt (node:crypto) en formato "scrypt$N$sal$hash". Sesiones: token aleatorio en una cookie
// httpOnly; en la base solo se guarda su SHA-256, así una filtración de la base no sirve para entrar.
import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { Buffer } from 'node:buffer';
import { db } from './db.js';

const scrypt = promisify(scryptCb);
const N = 16384;
export const DIAS_SESION = 30;

export async function hashear(password) {
  const sal = randomBytes(16);
  const hash = await scrypt(password, sal, 64, { N });
  return `scrypt$${N}$${sal.toString('base64')}$${hash.toString('base64')}`;
}

export async function verificar(password, guardado) {
  if (typeof guardado !== 'string' || !guardado.startsWith('scrypt$')) return false;
  const [, n, sal, hash] = guardado.split('$');
  const esperado = Buffer.from(hash, 'base64');
  const calculado = await scrypt(password, Buffer.from(sal, 'base64'), esperado.length, { N: Number(n) });
  return timingSafeEqual(calculado, esperado);
}

// Para que una cuenta inexistente tarde lo mismo que una contraseña equivocada.
// Sin await de nivel superior: el servidor de Hostinger (LiteSpeed) carga la app con require().
let hashFalso = null;
export const hashDeRelleno = () => (hashFalso ??= hashear(randomBytes(16).toString('hex')));

const sha = (t) => createHash('sha256').update(t).digest('hex');

export async function crearSesion(usuarioId) {
  const token = randomBytes(32).toString('base64url');
  await db.execute('INSERT INTO sesiones (token_hash, usuario_id, expira) VALUES (?, ?, ?)', [sha(token), usuarioId, Date.now() + DIAS_SESION * 864e5]);
  return token;
}

export async function usuarioDeSesion(token) {
  if (typeof token !== 'string' || token.length < 20 || token.length > 100) return null;
  const [rows] = await db.execute('SELECT u.id, u.email, u.nombre, s.expira FROM sesiones s JOIN usuarios u ON u.id = s.usuario_id WHERE s.token_hash = ?', [sha(token)]);
  if (!rows.length) return null;
  if (Number(rows[0].expira) < Date.now()) {
    await revocarSesion(token);
    return null;
  }
  const { id, email, nombre } = rows[0];
  return { id, email, nombre };
}

export async function revocarSesion(token) {
  if (typeof token === 'string') await db.execute('DELETE FROM sesiones WHERE token_hash = ?', [sha(token)]);
}

export const emailValido = (e) => typeof e === 'string' && e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
export const passwordValida = (p) => typeof p === 'string' && p.length >= 8 && p.length <= 200;
export const nombreValido = (n) => typeof n === 'string' && n.trim().length >= 2 && n.trim().length <= 40;

// 5 fallos por (IP, email) bloquean ese par 10 minutos. Por par, para que nadie deje afuera a otra persona a propósito.
const fallos = new Map();
const VENTANA = 10 * 60e3;
export function bloqueado(clave) {
  const f = fallos.get(clave);
  if (f && Date.now() - f.desde > VENTANA) fallos.delete(clave);
  return (fallos.get(clave)?.n ?? 0) >= 5;
}
export function anotarFallo(clave) {
  if (fallos.size > 5000) for (const [k, v] of fallos) if (Date.now() - v.desde > VENTANA) fallos.delete(k); // tope de memoria
  const f = fallos.get(clave);
  if (!f || Date.now() - f.desde > VENTANA) fallos.set(clave, { n: 1, desde: Date.now() });
  else f.n++;
}
export const limpiarFallos = (clave) => fallos.delete(clave);
