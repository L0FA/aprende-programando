// Ejecuta JavaScript del alumno en un Web Worker: fuera del hilo principal, sin acceso
// al DOM ni a localStorage, y con terminate() para cortar bucles infinitos.
const WORKER_SOURCE = `
const fmt = (v) => typeof v === 'string' ? v
  : v === undefined ? 'undefined'
  : typeof v === 'function' ? v.toString()
  : JSON.stringify(v);
const lines = [];
console.log = (...args) => lines.push(args.map(fmt).join(' '));
console.error = console.warn = console.info = console.log;
let error = null;
self.addEventListener('unhandledrejection', (e) => { error = String(e.reason); });
self.onmessage = (e) => {
  try { new Function(e.data)(); }
  catch (err) { error = err.name + ': ' + err.message; }
  // Deja correr promesas y timers cortos antes de devolver la salida
  setTimeout(() => self.postMessage({ output: lines.join('\\n'), error }), 150);
};
`;

let workerUrl;

export function runJavaScript(code, timeoutMs = 3000) {
  workerUrl ??= URL.createObjectURL(new Blob([WORKER_SOURCE], { type: 'text/javascript' }));
  const worker = new Worker(workerUrl);

  return new Promise((resolve) => {
    const finish = (result) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(result);
    };
    const timer = setTimeout(
      () => finish({ output: '', error: 'El código tardó más de 3 segundos. ¿Hay un bucle infinito?' }),
      timeoutMs
    );
    worker.onmessage = (e) => finish(e.data);
    worker.onerror = (e) => { e.preventDefault(); finish({ output: '', error: e.message }); };
    worker.postMessage(code);
  });
}
