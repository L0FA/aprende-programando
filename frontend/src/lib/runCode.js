// Ejecuta el código del alumno en Web Workers: fuera del hilo principal, sin acceso al DOM
// ni a localStorage, y con terminate() para cortar bucles infinitos.

// ---------- JavaScript ----------
const WORKER_JS = `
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

let urlJS;

export function runJavaScript(code, timeoutMs = 3000) {
  urlJS ??= URL.createObjectURL(new Blob([WORKER_JS], { type: 'text/javascript' }));
  const worker = new Worker(urlJS);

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

// ---------- Python (Pyodide) ----------
// Pyodide pesa unos MB: se baja la primera vez y el worker queda vivo para las siguientes.
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
const WORKER_PY = `
importScripts('${PYODIDE}pyodide.js');
const listo = loadPyodide({ indexURL: '${PYODIDE}' });
self.onmessage = async (e) => {
  const py = await listo;
  const lineas = [];
  py.setStdout({ batched: (s) => lineas.push(s) });
  py.setStderr({ batched: (s) => lineas.push(s) });
  let error = null;
  const globales = py.globals.get('dict')();
  try { py.runPython(e.data, { globals: globales }); }
  catch (err) { error = String(err.message).trim().split('\\n').pop(); }
  finally { globales.destroy(); }
  self.postMessage({ output: lineas.join('\\n'), error });
};
`;

let workerPy = null;
let pyCargado = false;
let urlPy;

export const pythonListo = () => pyCargado;

export function runPython(code, timeoutMs = 5000) {
  urlPy ??= URL.createObjectURL(new Blob([WORKER_PY], { type: 'text/javascript' }));
  workerPy ??= new Worker(urlPy);
  const worker = workerPy;
  // La primera vez hay que esperar la descarga de Pyodide
  const limite = pyCargado ? timeoutMs : 60000;

  return new Promise((resolve) => {
    const finish = (result, matar = false) => {
      clearTimeout(timer);
      if (matar) {
        worker.terminate();
        workerPy = null;
        pyCargado = false;
      }
      resolve(result);
    };
    const timer = setTimeout(
      () => finish({ output: '', error: pyCargado ? 'El código tardó demasiado. ¿Hay un bucle infinito?' : 'No se pudo cargar Python. Revisá tu conexión.' }, true),
      limite
    );
    worker.onmessage = (e) => { pyCargado = true; finish(e.data); };
    worker.onerror = (e) => { e.preventDefault(); finish({ output: '', error: 'No se pudo cargar Python. Revisá tu conexión.' }, true); };
    worker.postMessage(code);
  });
}

export const ejecutar = (lenguaje, code) => (lenguaje === 'python' ? runPython(code) : runJavaScript(code));
