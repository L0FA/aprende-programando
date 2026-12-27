// Comprueba que cada enlace de "fuentes" del camino responda. Usa la red, por eso no está en `npm test`:
// correrlo con `npm run fuentes` después de agregar contenido.
import { lenguajes } from '../contenido/camino/index.js';

const urls = [...new Set(lenguajes.flatMap((l) => l.unidades.flatMap((u) => u.lecciones.flatMap((lec) => lec.fuentes.map((f) => f.url)))))];
const caidas = [];
let i = 0;
async function revisar() {
  while (i < urls.length) {
    const url = urls[i++];
    try {
      const r = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (revisor de enlaces de L0FA Academy)' }, signal: AbortSignal.timeout(20000) });
      if (!r.ok) caidas.push(`${r.status} ${url}`);
    } catch (e) {
      caidas.push(`ERROR ${url} (${e.cause?.code ?? e.message})`);
    }
  }
}
await Promise.all(Array.from({ length: 8 }, revisar));
console.log(`${urls.length} enlaces revisados, ${caidas.length} con problemas`);
for (const c of caidas) console.log(c);
process.exit(caidas.length ? 1 : 0);
