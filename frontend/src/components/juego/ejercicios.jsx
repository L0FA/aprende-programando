'use client';
// Los tipos de paso del camino (cuatro de práctica y la tarjeta de teoría). Cada uno avisa su respuesta con onCambio (null = incompleta)
// y `corregir` decide si está bien. Mezclan opciones y fichas al montarse (solo en el navegador).
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { motion } from 'motion/react';
import { Loader2, Play, RotateCcw } from 'lucide-react';
import { ejecutar, pythonListo } from '@/lib/runCode';

export function mezclar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const pareceCodigo = (s) => /[<>{}()[\];=$#*&|!]|^\w+$/.test(s) && !/\s\w+\s\w+\s/.test(s);

const normalizar = (s) => String(s ?? '').replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trim();

/** ¿Está bien? Para código ejecuta el programa y compara la salida. */
export async function corregir(ej, respuesta) {
  switch (ej.tipo) {
    case 'elegir': return { correcto: respuesta === ej.correcta };
    case 'completar': return { correcto: respuesta.every((r, i) => r === ej.respuesta[i]) };
    case 'ordenar': return { correcto: respuesta.every((l, i) => l === ej.lineas[i]) };
    case 'codigo': {
      const r = await ejecutar(ej.ejecuta, respuesta);
      return { correcto: !r.error && normalizar(r.output) === normalizar(ej.salida), consola: r };
    }
    default: return { correcto: false };
  }
}

/** Cómo se ve la respuesta correcta en la barra de corrección. */
export function respuestaCorrecta(ej) {
  switch (ej.tipo) {
    case 'elegir': return { texto: ej.opciones[ej.correcta] };
    case 'completar': {
      let i = 0;
      return { codigo: ej.codigo.replace(/__/g, () => ej.respuesta[i++]) };
    }
    case 'ordenar': return { codigo: ej.lineas.join('\n') };
    case 'codigo': return { codigo: ej.solucion };
    default: return {};
  }
}

/** Texto con `código` entre backticks. */
export function ConCodigo({ texto }) {
  return texto.split(/(`[^`]+`)/g).map((p, i) =>
    p.startsWith('`') ? <code key={i} className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[0.9em]">{p.slice(1, -1)}</code> : p,
  );
}

/** Tarjeta de teoría: se lee y se sigue, no se corrige. Párrafos separados por una línea en blanco. */
export function Teoria({ ej }) {
  return (
    <motion.div
      className="rounded-2xl border-2 border-accent/25 bg-accent-soft/50 p-5 sm:p-6"
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
    >
      <div className="space-y-4 text-lg leading-8 text-fg">
        {ej.texto.split(/\n\n+/).map((p, i) => <p key={i}><ConCodigo texto={p} /></p>)}
      </div>
      {ej.codigo && (
        <motion.pre
          className="mt-5 overflow-x-auto rounded-xl border border-line bg-surface p-4 font-mono text-sm leading-6 text-fg"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.3 }}
        >
          {ej.codigo}
        </motion.pre>
      )}
    </motion.div>
  );
}

function Elegir({ ej, onCambio, bloqueado }) {
  const [orden] = useState(() => mezclar(ej.opciones.map((_, i) => i)));
  const [elegida, setElegida] = useState(null);
  const elegir = (i) => {
    if (bloqueado) return;
    setElegida(i);
    onCambio(i);
  };

  // Atajo: teclas 1 a 4
  useEffect(() => {
    const onKey = (e) => {
      const n = Number(e.key);
      if (n >= 1 && n <= orden.length && !(e.target instanceof HTMLTextAreaElement)) elegir(orden[n - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <>
      {ej.codigo && <pre className="mb-6 overflow-x-auto rounded-lg border border-line bg-subtle p-4 font-mono text-sm leading-6">{ej.codigo}</pre>}
      <div className="grid gap-3" role="radiogroup" aria-label="Opciones">
        {orden.map((i, pos) => {
          // Ya corregido: la correcta en verde y, si te equivocaste, la tuya en rojo
          const tono = bloqueado ? (i === ej.correcta ? 'bien' : i === elegida ? 'mal' : 'apagada') : elegida === i ? 'elegida' : null;
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={elegida === i}
              aria-disabled={bloqueado || undefined}
              tabIndex={bloqueado ? -1 : undefined}
              onClick={() => elegir(i)}
              className={clsx(
                'ficha flex items-center gap-3 px-4 py-3 text-left font-sans text-base',
                bloqueado && 'pointer-events-none',
                tono === 'elegida' && 'border-accent bg-accent-soft text-accent-text',
                tono === 'bien' && 'border-exito bg-exito-soft text-exito-text',
                tono === 'mal' && 'border-danger bg-danger-soft text-danger',
                tono === 'apagada' && 'opacity-50',
              )}
              style={tono ? { boxShadow: `0 3px 0 rgb(var(--${{ elegida: 'accent', bien: 'exito', mal: 'danger' }[tono] ?? 'line'}))` } : undefined}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current font-mono text-xs opacity-70" aria-hidden>{pos + 1}</span>
              <span className={pareceCodigo(ej.opciones[i]) ? 'font-mono text-sm' : undefined}>{ej.opciones[i]}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Completar({ ej, onCambio, bloqueado }) {
  const partes = ej.codigo.split('__');
  const [fichas] = useState(() => mezclar(ej.fichas));
  const [huecos, setHuecos] = useState(() => Array(partes.length - 1).fill(null));

  const actualizar = (h) => {
    setHuecos(h);
    onCambio(h.every(Boolean) ? h : null);
  };
  const poner = (f) => {
    const i = huecos.indexOf(null);
    if (i === -1 || bloqueado) return;
    actualizar(huecos.map((x, j) => (j === i ? f : x)));
  };
  const sacar = (i) => !bloqueado && actualizar(huecos.map((x, j) => (j === i ? null : x)));

  return (
    <>
      <pre className="overflow-x-auto rounded-lg border border-line bg-subtle p-4 font-mono text-sm leading-9">
        {partes.map((p, i) => (
          <span key={i}>
            {p}
            {i < huecos.length && (
              <button
                type="button"
                onClick={() => sacar(i)}
                disabled={bloqueado || !huecos[i]}
                aria-label={huecos[i] ? `Hueco ${i + 1}: ${huecos[i]}. Tocá para sacarlo` : `Hueco ${i + 1} vacío`}
                className={clsx(
                  'mx-0.5 inline-flex min-w-12 items-center justify-center rounded-md border-b-2 px-2 align-middle leading-7',
                  huecos[i] ? 'border-accent bg-surface text-fg' : 'border-muted/50 text-transparent',
                )}
              >
                {huecos[i] ?? '___'}
              </button>
            )}
          </span>
        ))}
      </pre>
      <div className="mt-6 flex flex-wrap gap-3" aria-label="Fichas">
        {fichas.map((f) => (
          <button key={f} type="button" className="ficha" disabled={bloqueado || huecos.includes(f)} onClick={() => poner(f)}>
            {f}
          </button>
        ))}
      </div>
    </>
  );
}

function Ordenar({ ej, onCambio, bloqueado }) {
  const [banco] = useState(() => {
    let m = mezclar(ej.lineas);
    for (let n = 0; n < 5 && m.every((l, i) => l === ej.lineas[i]); n++) m = mezclar(ej.lineas);
    return m;
  });
  const [elegidas, setElegidas] = useState([]);
  const actualizar = (e) => {
    setElegidas(e);
    onCambio(e.length === ej.lineas.length ? e : null);
  };

  return (
    <>
      <ol className="min-h-32 space-y-2 rounded-lg border-2 border-dashed border-line p-3" aria-label="Tu programa">
        {elegidas.length === 0 && <li className="px-2 py-1 text-sm text-muted">Tocá las líneas en el orden correcto.</li>}
        {elegidas.map((l, i) => (
          <li key={l}>
            <button type="button" className="ficha w-full whitespace-pre text-left" disabled={bloqueado} onClick={() => actualizar(elegidas.filter((_, j) => j !== i))} aria-label={`Línea ${i + 1}: ${l}. Tocá para sacarla`}>
              {l}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap gap-2" aria-label="Líneas disponibles">
        {banco.map((l) => (
          <button key={l} type="button" className="ficha whitespace-pre" disabled={bloqueado || elegidas.includes(l)} onClick={() => actualizar([...elegidas, l])}>
            {l.trim()}
          </button>
        ))}
      </div>
    </>
  );
}

function Codigo({ ej, onCambio, bloqueado }) {
  const [codigo, setCodigo] = useState(ej.inicial);
  const [consola, setConsola] = useState(null);
  const [corriendo, setCorriendo] = useState(false);
  const archivo = ej.ejecuta === 'python' ? 'main.py' : 'script.js';

  useEffect(() => onCambio(ej.inicial), []); // eslint-disable-line react-hooks/exhaustive-deps

  const cambiar = (v) => {
    setCodigo(v);
    onCambio(v);
  };
  const probar = async () => {
    setCorriendo(true);
    setConsola(await ejecutar(ej.ejecuta, codigo));
    setCorriendo(false);
  };
  // Tab inserta dos espacios; Shift+Tab sigue moviendo el foco para no atrapar al teclado
  const onKeyDown = (e) => {
    if (e.key !== 'Tab' || e.shiftKey) return;
    e.preventDefault();
    const { selectionStart: s, selectionEnd: f } = e.target;
    const sangria = ej.ejecuta === 'python' ? '    ' : '  ';
    cambiar(`${codigo.slice(0, s)}${sangria}${codigo.slice(f)}`);
    requestAnimationFrame(() => e.target.setSelectionRange(s + sangria.length, s + sangria.length));
  };
  const lineas = codigo.split('\n').length;

  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <div className="flex items-center justify-between border-b border-line bg-subtle px-4 py-2">
        <span className="font-mono text-xs text-muted">{archivo}</span>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => { cambiar(ej.inicial); setConsola(null); }} disabled={bloqueado} className="inline-flex items-center gap-1 text-xs text-muted hover:text-fg">
            <RotateCcw className="h-3 w-3" aria-hidden /> Reiniciar
          </button>
          <button type="button" onClick={probar} disabled={corriendo} className="inline-flex items-center gap-1 text-xs font-medium text-accent-text hover:underline">
            {corriendo ? <Loader2 className="h-3 w-3 animate-spin" aria-hidden /> : <Play className="h-3 w-3" aria-hidden />} Probar
          </button>
        </div>
      </div>
      <div className="flex bg-surface font-mono text-sm leading-6">
        <div className="select-none border-r border-line px-3 py-3 text-right text-muted/60" aria-hidden>
          {Array.from({ length: lineas }, (_, i) => <div key={i}>{i + 1}</div>)}
        </div>
        <textarea
          value={codigo}
          onChange={(e) => cambiar(e.target.value)}
          onKeyDown={onKeyDown}
          readOnly={bloqueado}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          rows={Math.max(lineas, 5)}
          aria-label="Editor de código"
          className="flex-1 resize-none bg-transparent px-3 py-3 text-fg focus:outline-none"
        />
      </div>
      {(consola || corriendo) && (
        <div className="border-t border-line bg-subtle px-4 py-3">
          <p className="mb-1 text-xs font-medium text-muted">Consola</p>
          {corriendo && ej.ejecuta === 'python' && !pythonListo() ? (
            <p className="text-sm text-muted">Cargando Python por primera vez…</p>
          ) : consola && (
            <pre className={clsx('whitespace-pre-wrap font-mono text-sm', consola.error ? 'text-danger' : 'text-fg')}>
              {consola.error ?? (consola.output || '(sin salida)')}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

export const WIDGETS = { elegir: Elegir, completar: Completar, ordenar: Ordenar, codigo: Codigo, teoria: Teoria };
