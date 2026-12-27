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
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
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
        // Escalas heredadas que usa el panel de admin
        primary: {
          50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399',
          500: '#10b981', 600: '#059669', 700: '#047857', 800: '#065f46', 900: '#064e3b',
        },
        dark: { 100: '#16191e', 200: '#121418', 300: '#0e1013', 400: '#0a0b0d' },
      },
      boxShadow: {
        overlay: '0 8px 24px -4px rgb(0 0 0 / 0.16), 0 2px 6px -2px rgb(0 0 0 / 0.08)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};
