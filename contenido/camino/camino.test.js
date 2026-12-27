// Revisa todo el contenido del camino: forma de cada ejercicio y, en los de código, que la solución
// realmente imprima la salida esperada (JavaScript con vm; Python con el intérprete local si está).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { lenguajes, leccionPorId, estadoDeLecciones, siguienteLeccion } from './index.js';

// Igual que el worker del navegador (frontend/src/lib/runCode.js)
const fmt = (v) => (typeof v === 'string' ? v : v === undefined ? 'undefined' : typeof v === 'function' ? v.toString() : JSON.stringify(v));
async function correrJS(codigo) {
  const lineas = [];
  const log = (...a) => lineas.push(a.map(fmt).join(' '));
  vm.runInNewContext(codigo, { console: { log, error: log, warn: log, info: log }, setTimeout }, { timeout: 2000 });
  await new Promise((r) => setTimeout(r, 30));
  return lineas.join('\n');
}
const hayPython = spawnSync('python', ['--version']).status === 0;
const correrPython = (codigo) => {
  const r = spawnSync('python', ['-c', codigo], { encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
  return r.status === 0 ? r.stdout : `ERROR: ${r.stderr}`;
};
const normalizar = (s) => String(s).replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trim();

test('ids únicos y lecciones con al menos 3 ejercicios', () => {
  const total = lenguajes.flatMap((l) => l.unidades.flatMap((u) => u.lecciones));
  assert.equal(leccionPorId.size, total.length, 'hay ids de lección repetidos');
  for (const l of lenguajes) {
    assert.ok(l.id && l.nombre && l.corto && /^#[0-9a-f]{6}$/i.test(l.color) && l.descripcion, `faltan datos en ${l.id}`);
    assert.ok(l.unidades.length > 0, `${l.id} no tiene unidades`);
    for (const u of l.unidades) {
      assert.ok(u.titulo && u.lecciones.length, `${l.id}/${u.id} vacía`);
      for (const lec of u.lecciones) assert.ok(lec.titulo && lec.ejercicios.length >= 3, `${lec.id}: menos de 3 ejercicios`);
    }
  }
});

for (const l of lenguajes) {
  test(`ejercicios de ${l.nombre}`, async (t) => {
    for (const lec of l.unidades.flatMap((u) => u.lecciones)) {
      for (const [i, e] of lec.ejercicios.entries()) {
        const donde = `${lec.id} #${i + 1}`;
        assert.ok(e.enunciado, `${donde}: sin enunciado`);
        switch (e.tipo) {
          case 'elegir':
            assert.ok(e.opciones.length >= 2, `${donde}: pocas opciones`);
            assert.equal(new Set(e.opciones).size, e.opciones.length, `${donde}: opciones repetidas`);
            assert.ok(Number.isInteger(e.correcta) && e.correcta >= 0 && e.correcta < e.opciones.length, `${donde}: correcta fuera de rango`);
            break;
          case 'completar': {
            const huecos = e.codigo.split('__').length - 1;
            assert.ok(huecos >= 1, `${donde}: sin huecos`);
            assert.equal(e.respuesta.length, huecos, `${donde}: respuestas ≠ huecos`);
            assert.ok(e.fichas.length > huecos, `${donde}: faltan fichas de distracción`);
            assert.equal(new Set(e.fichas).size, e.fichas.length, `${donde}: fichas repetidas`);
            for (const r of e.respuesta) assert.ok(e.fichas.includes(r), `${donde}: la respuesta "${r}" no está entre las fichas`);
            // Cada ficha se usa una sola vez en la pantalla
            assert.equal(new Set(e.respuesta).size, e.respuesta.length, `${donde}: la misma ficha en dos huecos`);
            break;
          }
          case 'ordenar':
            assert.ok(e.lineas.length >= 3, `${donde}: pocas líneas`);
            assert.equal(new Set(e.lineas).size, e.lineas.length, `${donde}: líneas repetidas (el orden sería ambiguo)`);
            break;
          case 'codigo': {
            assert.ok(l.ejecuta, `${donde}: ${l.id} no ejecuta código`);
            assert.ok(typeof e.inicial === 'string' && e.solucion && typeof e.salida === 'string', `${donde}: faltan inicial/solucion/salida`);
            if (l.ejecuta === 'js') {
              assert.equal(normalizar(await correrJS(e.solucion)), normalizar(e.salida), `${donde}: la solución no imprime la salida`);
              const inicial = await correrJS(e.inicial).catch(() => '');
              assert.notEqual(normalizar(inicial), normalizar(e.salida), `${donde}: el código inicial ya resuelve el ejercicio`);
            } else if (l.ejecuta === 'python') {
              if (!hayPython) { t.diagnostic('sin python local: no se ejecutan los de Python'); break; }
              assert.equal(normalizar(correrPython(e.solucion)), normalizar(e.salida), `${donde}: la solución no imprime la salida`);
              assert.notEqual(normalizar(correrPython(e.inicial)), normalizar(e.salida), `${donde}: el código inicial ya resuelve el ejercicio`);
            }
            break;
          }
          case 'teoria':
            assert.ok(typeof e.texto === 'string' && e.texto.length >= 40, `${donde}: teoría sin texto`);
            break;
          default:
            assert.fail(`${donde}: tipo desconocido ${e.tipo}`);
        }
      }
    }
  });
}

// Documentación oficial de cada lenguaje, MDN y DevDocs: nada de blogs ni sitios que copian.
const FUENTES_OK = [
  'developer.mozilla.org', 'devdocs.io', 'docs.python.org', 'www.typescriptlang.org', 'go.dev', 'pkg.go.dev', 'doc.rust-lang.org',
  'www.php.net', 'docs.ruby-lang.org', 'www.ruby-lang.org', 'kotlinlang.org', 'docs.swift.org', 'www.swift.org',
  'www.gnu.org', 'learn.microsoft.com', 'dev.java', 'docs.oracle.com', 'en.cppreference.com', 'www.postgresql.org',
  'sqlite.org', 'www.sqlite.org', 'html.spec.whatwg.org', 'nodejs.org',
];

for (const l of lenguajes) {
  test(`${l.nombre}: 75 % práctica y 25 % teoría, proyectos y fuentes`, () => {
    const pasos = l.unidades.flatMap((u) => u.lecciones.flatMap((lec) => lec.ejercicios));
    const teoria = pasos.filter((e) => e.tipo === 'teoria').length / pasos.length;
    assert.ok(teoria >= 0.2 && teoria <= 0.3, `${l.id}: teoría en ${Math.round(teoria * 100)} % (tiene que estar entre 20 y 30 %)`);
    assert.ok(l.unidades.length >= 4, `${l.id}: tiene ${l.unidades.length} unidades, se esperan al menos 4`);
    for (const u of l.unidades) {
      assert.ok(u.lecciones.at(-1).proyecto, `${l.id}/${u.id}: la unidad tiene que terminar con un proyecto`);
      for (const lec of u.lecciones) {
        const practica = lec.ejercicios.filter((e) => e.tipo !== 'teoria').length;
        assert.ok(practica >= 3, `${lec.id}: menos de 3 ejercicios de práctica`);
        assert.ok(lec.fuentes.length >= 1, `${lec.id}: sin fuentes`);
        for (const f of lec.fuentes) {
          const url = new URL(f.url);
          assert.ok(f.titulo && url.protocol === 'https:' && FUENTES_OK.includes(url.hostname), `${lec.id}: fuente no permitida ${f.url}`);
        }
      }
    }
  });
}

test('desbloqueo en orden', () => {
  const js = lenguajes[0];
  const [a, b, c] = js.unidades[0].lecciones;
  const estados = estadoDeLecciones(js, { [a.id]: 1 });
  assert.equal(estados[a.id], 'hecha');
  assert.equal(estados[b.id], 'actual');
  assert.equal(estados[c.id], 'bloqueada');
  assert.equal(siguienteLeccion(js, { [a.id]: 1 }).id, b.id);
});
