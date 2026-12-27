// MySQL de Hostinger. Desde la app desplegada se conecta a 127.0.0.1 (no "localhost": puede resolver a IPv6).
import process from 'node:process';
import mysql from 'mysql2/promise';

export const hayBase = Boolean(process.env.DB_NAME && process.env.DB_USER);

export const db = hayBase
  ? mysql.createPool({
      host: process.env.DB_HOST || '127.0.0.1',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectionLimit: 5,
      charset: 'utf8mb4',
    })
  : null;

const deUsuario = 'usuario_id INT UNSIGNED NOT NULL, FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE';

const TABLAS = [
  `usuarios (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(254) NOT NULL UNIQUE,
    nombre VARCHAR(40) NOT NULL,
    hash VARCHAR(255) NOT NULL,
    creado BIGINT NOT NULL,
    xp INT UNSIGNED NOT NULL DEFAULT 0,
    energia TINYINT UNSIGNED NOT NULL DEFAULT 100,
    energia_desde BIGINT NOT NULL DEFAULT 0,
    en_curso VARCHAR(80) NULL,
    racha INT UNSIGNED NOT NULL DEFAULT 0,
    ultimo_dia CHAR(10) NULL,
    meta SMALLINT UNSIGNED NOT NULL DEFAULT 20
  )`,
  `sesiones (token_hash CHAR(64) PRIMARY KEY, expira BIGINT NOT NULL, ${deUsuario}, INDEX (usuario_id))`,
  // Cada suma de XP: alimenta la meta del día y la liga de la semana
  `xp_eventos (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, xp SMALLINT UNSIGNED NOT NULL, dia CHAR(10) NOT NULL, semana CHAR(10) NOT NULL,
    ${deUsuario}, INDEX (usuario_id, dia), INDEX (semana, usuario_id))`,
  // En qué liga jugó cada semana (solo semanas con XP)
  `liga (semana CHAR(10) NOT NULL, nivel TINYINT UNSIGNED NOT NULL, ${deUsuario}, PRIMARY KEY (usuario_id, semana), INDEX (semana, nivel))`,
  // Lecciones del camino
  `camino (leccion VARCHAR(80) NOT NULL, completada BIGINT NOT NULL, veces INT UNSIGNED NOT NULL DEFAULT 1, ${deUsuario}, PRIMARY KEY (usuario_id, leccion))`,
  // Biblioteca: capítulos leídos, ejercicios resueltos y cursos empezados
  `capitulos (capitulo VARCHAR(80) NOT NULL, completado BIGINT NOT NULL, ${deUsuario}, PRIMARY KEY (usuario_id, capitulo))`,
  `ejercicios (ejercicio VARCHAR(100) NOT NULL, ${deUsuario}, PRIMARY KEY (usuario_id, ejercicio))`,
  `inscripciones (curso VARCHAR(80) NOT NULL, creado BIGINT NOT NULL, ${deUsuario}, PRIMARY KEY (usuario_id, curso))`,
];

export async function crearTablas() {
  if (!db) return;
  for (const t of TABLAS) await db.query(`CREATE TABLE IF NOT EXISTS ${t} CHARACTER SET utf8mb4`);
  // Columnas que se agregaron después de crear la tabla (las vidas viejas quedan sin uso)
  const [cols] = await db.query("SELECT COLUMN_NAME AS c FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'usuarios'");
  const hay = new Set(cols.map((r) => r.c));
  for (const [nombre, def] of COLUMNAS_NUEVAS) if (!hay.has(nombre)) await db.query(`ALTER TABLE usuarios ADD COLUMN ${nombre} ${def}`);
}

const COLUMNAS_NUEVAS = [
  ['energia', 'TINYINT UNSIGNED NOT NULL DEFAULT 100'],
  ['energia_desde', 'BIGINT NOT NULL DEFAULT 0'],
  ['en_curso', 'VARCHAR(80) NULL'],
];
