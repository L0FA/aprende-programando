'use client';
import { useState } from 'react';
import clsx from 'clsx';
import { Check, Lightbulb, Play, RotateCcw, X } from 'lucide-react';
import { Button } from './ui';
import { api } from '@/lib/api';
import { runJavaScript } from '@/lib/runCode';

function Feedback({ result }) {
  if (!result) return null;
  if (result.error && result.correct === undefined) {
    return <p className="mt-4 rounded-lg bg-danger-soft px-4 py-3 text-sm text-danger" role="alert">{result.error}</p>;
  }
  return (
    <div
      className={clsx('mt-4 rounded-lg px-4 py-3 text-sm', result.correct ? 'bg-accent-soft text-accent-text' : 'bg-danger-soft text-danger')}
      role="status"
    >
      <p className="flex items-center gap-2 font-medium">
        {result.correct ? <Check className="h-4 w-4" aria-hidden /> : <X className="h-4 w-4" aria-hidden />}
        {result.correct ? 'Correcto' : 'Todavía no. Revisalo y probá de nuevo.'}
        {result.xpEarned > 0 && <span className="ml-auto font-mono text-xs">+{result.xpEarned} XP</span>}
      </p>
      {result.correct && result.explanation && <p className="mt-2 text-fg/80">{result.explanation}</p>}
    </div>
  );
}

function Hint({ hint }) {
  const [open, setOpen] = useState(false);
  if (!hint) return null;
  return (
    <div className="mt-4">
      <button onClick={() => setOpen((o) => !o)} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg" aria-expanded={open}>
        <Lightbulb className="h-4 w-4" aria-hidden /> {open ? 'Ocultar pista' : 'Ver pista'}
      </button>
      {open && <p className="mt-2 rounded-lg bg-subtle px-4 py-3 font-mono text-sm">{hint}</p>}
    </div>
  );
}

function ChoiceExercise({ exercise, solved, onSolved }) {
  const [selected, setSelected] = useState(null);
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);

  const check = async () => {
    setChecking(true);
    try {
      const r = await api.progress.checkExercise(exercise.id, String(selected));
      setResult(r);
      if (r.correct) onSolved(exercise.id, r.xpEarned);
    } catch (e) {
      setResult({ error: e.message || 'No se pudo comprobar la respuesta' });
    } finally {
      setChecking(false);
    }
  };

  return (
    <>
      <div className="mt-4 space-y-2" role="radiogroup" aria-label="Opciones">
        {exercise.options.map((opt, i) => (
          <button
            key={i}
            role="radio"
            aria-checked={selected === i}
            onClick={() => { setSelected(i); setResult(null); }}
            className={clsx(
              'flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors',
              selected === i ? 'border-accent bg-accent-soft/60' : 'border-line hover:bg-subtle'
            )}
          >
            <span className={clsx('flex h-4 w-4 shrink-0 items-center justify-center rounded-full border', selected === i ? 'border-accent' : 'border-line')}>
              {selected === i && <span className="h-2 w-2 rounded-full bg-accent" />}
            </span>
            <span className="font-mono text-xs text-muted">{String.fromCharCode(65 + i)}</span>
            <span>{opt}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Button onClick={check} disabled={selected === null} loading={checking}>Comprobar</Button>
        {solved && !result && <span className="text-sm text-accent-text">Ya lo resolviste</span>}
      </div>
      <Feedback result={result} />
    </>
  );
}

function CodeExercise({ exercise, solved, onSolved }) {
  const [code, setCode] = useState(exercise.starterCode ?? '');
  const [run, setRun] = useState(null);
  const [busy, setBusy] = useState(null); // 'run' | 'submit'
  const [result, setResult] = useState(null);

  const execute = async () => {
    const r = await runJavaScript(code);
    setRun(r);
    return r;
  };

  const onRun = async () => {
    setBusy('run');
    setResult(null);
    await execute();
    setBusy(null);
  };

  const onSubmit = async () => {
    setBusy('submit');
    setResult(null);
    try {
      const r = await execute();
      if (r.error) {
        setResult({ correct: false, xpEarned: 0 });
      } else {
        const check = await api.progress.checkExercise(exercise.id, r.output);
        setResult(check);
        if (check.correct) onSolved(exercise.id, check.xpEarned);
      }
    } catch (e) {
      setResult({ error: e.message || 'No se pudo comprobar la respuesta' });
    } finally {
      setBusy(null);
    }
  };

  // Tab inserta dos espacios; Shift+Tab sigue moviendo el foco para no atrapar al teclado.
  const onKeyDown = (e) => {
    if (e.key !== 'Tab' || e.shiftKey) return;
    e.preventDefault();
    const { selectionStart: s, selectionEnd: end } = e.target;
    const next = `${code.slice(0, s)}  ${code.slice(end)}`;
    setCode(next);
    requestAnimationFrame(() => e.target.setSelectionRange(s + 2, s + 2));
  };

  const lines = code.split('\n').length;

  return (
    <>
      <div className="mt-4 overflow-hidden rounded-lg border border-line">
        <div className="flex items-center justify-between border-b border-line bg-subtle px-4 py-2">
          <span className="font-mono text-xs text-muted">script.js</span>
          <button
            onClick={() => { setCode(exercise.starterCode ?? ''); setRun(null); setResult(null); }}
            className="inline-flex items-center gap-1 text-xs text-muted hover:text-fg"
          >
            <RotateCcw className="h-3 w-3" aria-hidden /> Reiniciar
          </button>
        </div>
        <div className="flex bg-surface font-mono text-sm leading-6">
          <div className="select-none border-r border-line px-3 py-3 text-right text-muted/60" aria-hidden>
            {Array.from({ length: lines }, (_, i) => <div key={i}>{i + 1}</div>)}
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            rows={Math.max(lines, 4)}
            aria-label="Editor de código"
            className="flex-1 resize-none bg-transparent px-3 py-3 text-fg focus:outline-none"
          />
        </div>
        {run && (
          <div className="border-t border-line bg-subtle px-4 py-3">
            <p className="eyebrow mb-1">Consola</p>
            <pre className={clsx('whitespace-pre-wrap font-mono text-sm', run.error ? 'text-danger' : 'text-fg')}>
              {run.error ?? (run.output || '(sin salida)')}
            </pre>
          </div>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={onRun} loading={busy === 'run'} disabled={busy === 'submit'}>
          <Play className="h-4 w-4" aria-hidden /> Ejecutar
        </Button>
        <Button onClick={onSubmit} loading={busy === 'submit'} disabled={busy === 'run'}>Enviar respuesta</Button>
        {solved && !result && <span className="text-sm text-accent-text">Ya lo resolviste</span>}
      </div>
      {result && !result.correct && result.expected !== undefined && (
        <p className="mt-4 text-sm text-muted">
          Salida esperada: <code className="rounded-lg bg-subtle px-2 py-0.5 font-mono text-fg">{result.expected}</code>
        </p>
      )}
      <Feedback result={result} />
    </>
  );
}

export default function Exercise({ exercise, index, solved, onSolved }) {
  const Body = exercise.type === 'CODE' ? CodeExercise : ChoiceExercise;
  return (
    <article className="card p-6" aria-labelledby={`ej-${exercise.id}`}>
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">
          Ejercicio {index + 1} · {exercise.type === 'CODE' ? 'Código' : 'Opción múltiple'}
        </p>
        {solved ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-accent-text">
            <Check className="h-4 w-4" aria-hidden /> Resuelto
          </span>
        ) : (
          <span className="font-mono text-xs text-muted">{exercise.xp} XP</span>
        )}
      </div>
      <h3 id={`ej-${exercise.id}`} className="mt-3 font-sans text-base font-medium leading-7">
        <InlineCode text={exercise.prompt} />
      </h3>
      <Body exercise={exercise} solved={solved} onSolved={onSolved} />
      <Hint hint={exercise.hint} />
    </article>
  );
}

/** Renderiza `código` entre backticks dentro del enunciado. */
function InlineCode({ text }) {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') ? (
      <code key={i} className="rounded-lg bg-subtle px-1 py-0.5 font-mono text-[0.9em]">{part.slice(1, -1)}</code>
    ) : (
      part
    )
  );
}
