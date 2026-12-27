import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Usado por los componentes de shadcn (components/shadcn)
export const cn = (...inputs) => twMerge(clsx(inputs));
