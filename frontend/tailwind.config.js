/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: 'class',
  content: [
    './src/app/**/*.{js,jsx,mdx}',
    './src/components/**/*.{js,jsx,mdx}',
    './src/lib/**/*.js',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Atkinson Hyperlegible"', 'system-ui', 'sans-serif'],
        display: ['Lexend', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      // Tokens semánticos: cambian solos entre tema claro y oscuro (ver globals.css)
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        subtle: token('subtle'),
        line: token('line'),
        fg: token('fg'),
        muted: token('muted'),
        accent: { DEFAULT: token('accent'), fg: token('accent-fg'), soft: token('accent-soft'), text: token('accent-text') },
        danger: { DEFAULT: token('danger'), soft: token('danger-soft') },
        fuego: { DEFAULT: token('fuego'), soft: token('fuego-soft') },
        sol: { DEFAULT: token('sol'), soft: token('sol-soft'), text: token('sol-text') },
        exito: { DEFAULT: token('exito'), soft: token('exito-soft'), text: token('exito-text') },
      },
      // Los componentes de shadcn usan `border` sin color
      borderColor: { DEFAULT: token('line') },
      boxShadow: {
        overlay: '0 8px 24px -4px rgb(0 0 0 / 0.16), 0 2px 6px -2px rgb(0 0 0 / 0.08)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
