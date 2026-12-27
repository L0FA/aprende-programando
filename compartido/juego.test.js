import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dia, semana, semanaAnterior, finDeSemana, vidasActuales, perderVidas, ganarVida, rachaVigente, registrarDia, xpDeLeccion, movimientoLiga, RECARGA_MS, VIDAS_MAX } from './juego.js';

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

test('las vidas se recargan de a una y no pasan del máximo', () => {
  const t0 = T('2026-12-26T00:00:00Z');
  const perdidas = perderVidas({ vidas: VIDAS_MAX, vidasDesde: 0 }, 3, t0);
  assert.deepEqual(perdidas, { vidas: 2, vidasDesde: t0 });
  assert.equal(vidasActuales(perdidas, t0 + RECARGA_MS - 1).vidas, 2);
  const una = vidasActuales(perdidas, t0 + RECARGA_MS + 5);
  assert.equal(una.vidas, 3);
  assert.equal(una.proxima, t0 + 2 * RECARGA_MS);
  assert.equal(vidasActuales(perdidas, t0 + 10 * RECARGA_MS).vidas, VIDAS_MAX);
  assert.equal(perderVidas({ vidas: 1, vidasDesde: t0 }, 4, t0).vidas, 0);
  assert.equal(ganarVida({ vidas: 4, vidasDesde: t0 }, t0).vidas, 5);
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
