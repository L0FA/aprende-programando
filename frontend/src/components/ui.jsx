import Link from 'next/link';
import clsx from 'clsx';
import { Loader2 } from 'lucide-react';
import { DIFFICULTY } from '@/lib/format';

const BUTTON = {
  base: 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60',
  size: { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4 text-sm', lg: 'h-12 px-6 text-base' },
  variant: {
    primary: 'bg-accent text-accent-fg hover:bg-accent/90',
    secondary: 'border border-line bg-surface text-fg hover:bg-subtle',
    ghost: 'text-muted hover:bg-subtle hover:text-fg',
  },
};

export function buttonClass({ variant = 'primary', size = 'md', className } = {}) {
  return clsx(BUTTON.base, BUTTON.size[size], BUTTON.variant[variant], className);
}

export function Button({ variant, size, loading = false, className, children, disabled, ...props }) {
  return (
    <button
      className={buttonClass({ variant, size, className })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

export function ButtonLink({ href, variant, size, className, children, ...props }) {
  return (
    <Link href={href} className={buttonClass({ variant, size, className })} {...props}>
      {children}
    </Link>
  );
}

export function Badge({ children, tone = 'neutral', className }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-medium',
        tone === 'accent' ? 'bg-accent-soft text-accent-text' : 'bg-subtle text-muted',
        className
      )}
    >
      {children}
    </span>
  );
}

/** Nivel como barras en lugar de un arcoíris de colores. */
export function Difficulty({ value }) {
  const d = DIFFICULTY[value] ?? DIFFICULTY.BEGINNER;
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
      <span className="flex items-end gap-0.5" aria-hidden>
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={clsx('w-1 rounded-full', n <= d.level ? 'bg-accent' : 'bg-line')} style={{ height: 4 + n * 2 }} />
        ))}
      </span>
      {d.label}
    </span>
  );
}

export function ProgressBar({ value = 0, label, className }) {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div
      className={clsx('h-2 w-full overflow-hidden rounded-full bg-subtle', className)}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Skeleton({ className }) {
  return <div className={clsx('animate-pulse rounded-lg bg-subtle', className)} aria-hidden />;
}

export function PageHeader({ eyebrow, title, description, children }) {
  return (
    <header className="border-b border-line bg-surface">
      <div className="container-page py-12 md:py-16">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="max-w-3xl text-3xl font-semibold md:text-4xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>}
        {children}
      </div>
    </header>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="card flex flex-col items-center px-6 py-12 text-center">
      {Icon && <Icon className="mb-4 h-6 w-6 text-muted" aria-hidden />}
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && <p className="mt-2 max-w-md text-sm text-muted">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function Stat({ value, label }) {
  return (
    <div>
      <p className="font-display text-2xl font-semibold text-fg">{value}</p>
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}
