import '@/styles/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { AuthProvider } from '@/components/AuthProvider';
import { JuegoProvider } from '@/components/JuegoProvider';
import Movimiento from '@/components/Movimiento';
import { THEME_SCRIPT } from '@/components/ThemeToggle';
import { SITE_NAME, SITE_URL } from '@/lib/format';

// Loaded by the browser: next/font/google fails to fetch on Hostinger's build machine.
const FUENTES =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;700&family=Lexend:wght@400;500;600;700&display=swap';

const DESCRIPTION =
  'Aprendé a programar gratis y en español con lecciones cortas estilo Duolingo: JavaScript, Python, HTML, CSS, SQL, Java, C#, Go, Rust y más, con energía, racha y liga semanal.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} · Aprendé a programar de a poco, todos los días`, template: `%s · ${SITE_NAME}` },
  description: DESCRIPTION,
  keywords: ['programación', 'cursos gratis', 'aprender a programar', 'JavaScript', 'Python', 'desarrollo web', 'ejercicios de programación'],
  openGraph: {
    title: SITE_NAME,
    description: DESCRIPTION,
    url: '/',
    siteName: SITE_NAME,
    locale: 'es_AR',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: SITE_NAME, description: DESCRIPTION },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1b1838' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FUENTES} />
      </head>
      <body>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">
          Saltar al contenido
        </a>
        <Movimiento>
          <AuthProvider>
            <JuegoProvider>
              <Navbar />
              <main id="contenido" className="min-h-[60vh]">{children}</main>
              <Footer />
            </JuegoProvider>
          </AuthProvider>
        </Movimiento>
      </body>
    </html>
  );
}
