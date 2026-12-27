import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  dia, semana, semanaAnterior, finDeSemana, energiaActual, cambiarEnergia, alcanzaParaLeccion, recompensaEnergia, rachaVigente,
  registrarDia, xpDeLeccion, movimientoLiga, RECARGA_MS, ENERGIA_MAX, COSTO_LECCION,
} from './juego.js';

const T = (iso) => Date.parse(iso);

test('el día cambia a la medianoche argentina', () => {
  assert.equal(dia(T('2026-12-27T02:59:00Z')), '2026-12-26');
  assert.equal(dia(T('2026-12-27T03:00:00Z')), '2026-12-27');
});

test('la semana arranca el lunes', () => {
  assert.equal(semana(T('2026-12-28T12:00:00Z')), '2026-12-28'); // lunes
  assert.equal(semana(T('2027-01-03T12:00:00Z')), '2026-12-28'); // domingo
  assert.equal(semana(T('2026-12-27T12:00:00Z')), '2026-12-21'); // domingo anterior
  assert.equal(semanaAnterior('2026-12-28'), '2026-12-21');
  assert.equal(finDeSemana('2026-12-28'), T('2027-01-04T03:00:00Z'));
});

test('la energía se recarga de a un punto y no pasa del máximo', () => {
  const t0 = T('2026-12-26T00:00:00Z');
  const gastada = cambiarEnergia({ energia: ENERGIA_MAX, energiaDesde: 0 }, -30, t0);
  assert.deepEqual(gastada, { energia: 70, energiaDesde: t0 });
  assert.equal(energiaActual(gastada, t0 + RECARGA_MS - 1).energia, 70);
  const uno = energiaActual(gastada, t0 + RECARGA_MS + 5);
  assert.equal(uno.energia, 71);
  assert.equal(uno.proxima, t0 + 2 * RECARGA_MS);
  assert.equal(uno.llena, t0 + 30 * RECARGA_MS);
  assert.equal(energiaActual(gastada, t0 + 1000 * RECARGA_MS).energia, ENERGIA_MAX);
  assert.equal(cambiarEnergia({ energia: 5, energiaDesde: t0 }, -20, t0).energia, 0);
  assert.equal(cambiarEnergia({ energia: 98, energiaDesde: t0 }, 5, t0).energia, ENERGIA_MAX);
});

test('la energía llena rinde 10 lecciones como máximo, aun con todas las recompensas', () => {
  for (const errores of [0, 1, 3]) assert.ok(recompensaEnergia(errores) < COSTO_LECCION);
  const t0 = T('2026-12-26T00:00:00Z');
  const contar = (errores) => {
    let e = { energia: ENERGIA_MAX, energiaDesde: t0 };
    let n = 0;
    while (alcanzaParaLeccion(e, t0)) {
      e = cambiarEnergia(cambiarEnergia(e, -COSTO_LECCION, t0), recompensaEnergia(errores), t0);
      n += 1;
    }
    return n;
  };
  assert.equal(contar(0), 10); // todas perfectas
  assert.ok(contar(5) >= 7 && contar(5) < 10);
});

test('racha: sigue con días seguidos, se corta si saltás uno', () => {
  const lunes = T('2026-12-28T15:00:00Z');
  assert.deepEqual(registrarDia({ racha: 0, ultimoDia: null }, lunes), { racha: 1, ultimoDia: '2026-12-28' });
  assert.deepEqual(registrarDia({ racha: 1, ultimoDia: '2026-12-28' }, lunes), { racha: 1, ultimoDia: '2026-12-28' });
  assert.deepEqual(registrarDia({ racha: 4, ultimoDia: '2026-12-27' }, lunes), { racha: 5, ultimoDia: '2026-12-28' });
  assert.deepEqual(registrarDia({ racha: 4, ultimoDia: '2026-12-26' }, lunes), { racha: 1, ultimoDia: '2026-12-28' });
  assert.equal(rachaVigente({ racha: 4, ultimoDia: '2026-12-27' }, lunes), 4);
  assert.equal(rachaVigente({ racha: 4, ultimoDia: '2026-12-26' }, lunes), 0);
});

test('XP de una lección', () => {
  assert.equal(xpDeLeccion({ yaCompletada: false, errores: 0 }), 15);
  assert.equal(xpDeLeccion({ yaCompletada: false, errores: 2 }), 10);
  assert.equal(xpDeLeccion({ yaCompletada: true, errores: 0 }), 5);
});

test('liga: sube el 20 % de arriba y baja el de abajo', () => {
  assert.equal(movimientoLiga(0, 1, 0), 1); // solo en la liga y con XP: sube
  assert.equal(movimientoLiga(0, 10, 0), 1);
  assert.equal(movimientoLiga(1, 10, 0), 1);
  assert.equal(movimientoLiga(2, 10, 3), 0);
  assert.equal(movimientoLiga(8, 10, 3), -1);
  assert.equal(movimientoLiga(9, 10, 0), 0); // Bronce no baja
  assert.equal(movimientoLiga(0, 3, 9), 0); // Diamante no sube
  assert.equal(movimientoLiga(3, 4, 2), 0); // con menos de 5 nadie baja
});
