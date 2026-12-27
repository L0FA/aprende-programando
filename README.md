# L0FA Academy

Aprendé a programar gratis y en español con lecciones cortas estilo Duolingo.

## Qué tiene

- **Camino por lenguaje**: 17 lenguajes (JavaScript, Python, HTML, CSS, SQL, TypeScript, Java, C#, C, C++, Go, Rust, PHP, Ruby, Kotlin, Swift y Bash). Cada lenguaje tiene unidades con lecciones de unos cinco minutos, que se desbloquean en orden.
- **Cuatro tipos de ejercicio**: elegir la opción, completar huecos con fichas, ordenar líneas y escribir código. En JavaScript (Web Worker) y Python (Pyodide) el código se ejecuta en el navegador.
- **Energía**: 100 puntos. Cada lección usa 14 al empezar y devuelve un poco al terminarla (5 sin errores, 3 con uno o dos, 1 con más). La recompensa siempre es menor que el costo: con la energía llena alcanza para 10 lecciones como máximo. Se recarga un punto cada 3 minutos.
- **Caminito**: la línea del camino se pinta hasta donde llegaste, con un "Estás acá" en la próxima lección, un trofeo por unidad y la meta al final del lenguaje.
- **Racha y meta diaria**: elegís cuánto XP querés sumar por día (10, 20, 30 o 50).
- **Liga semanal** (con cuenta): de Bronce a Diamante. Al cerrar la semana, el 20 % de arriba sube y el de abajo baja.
- **Biblioteca**: carreras y cursos con teoría en markdown y ejercicios.
- **Sin cuenta también se juega**: el progreso queda en el navegador y se importa al crear la cuenta.

## Stack

- **Frontend**: Next.js 14 exportado como sitio estático (`frontend/out`), Tailwind, shadcn/ui (en `src/components/shadcn`) y Motion.
- **Íconos de lenguajes**: [Devicon](https://devicon.dev) (MIT), en `frontend/public/lenguajes`.
- **Servidor**: Express 5 y MySQL (`mysql2`). Sirve el sitio y la API (`/api`).
- **Cuentas**: contraseñas con scrypt y sesión en una cookie httpOnly. En la base solo se guarda el hash del token.
- **Contenido**: archivos JS en `contenido/`, compartidos por el build y el servidor.

## Estructura

```
contenido/
  camino/        lenguajes del camino (un archivo por lenguaje) + test que ejecuta cada solución
  biblioteca/    cursos, capítulos, carreras y ejercicios de la biblioteca
compartido/      reglas del juego (energía, racha, meta, XP, liga), con tests
server/          Express: cuentas, juego, progreso de la biblioteca; sirve frontend/out
frontend/        Next.js (páginas en src/app, componentes del juego en src/components/juego)
```

## Correrlo

```bash
npm install                 # dependencias del servidor
npm run build               # instala y exporta el frontend
cp .env.example .env        # completá DB_* para tener cuentas (sin ellas, modo invitado)
npm run server              # http://localhost:3001
```

Para desarrollo con recarga: `npm run server` en una terminal y `npm run dev` en otra (Next en http://localhost:3000, que reenvía `/api` al 3001).

`npm test` revisa las reglas del juego y todo el contenido del camino. Corre cada solución de JavaScript y, si hay `python` instalado, cada solución de Python.

## Agregar contenido

Cada lenguaje está en `contenido/camino/<lenguaje>.js`. El id de una lección es `lenguaje-unidad-n`. Agregá unidades y lecciones al final, para no mover ids que ya tienen progreso guardado. Corré `npm test` antes de publicar.

## Deploy

App Node.js en Hostinger con auto-deploy desde `main`:
- build `build`;
- entry `server/index.js`;
- variables `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD`.

## Licencia

MIT
