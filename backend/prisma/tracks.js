// Carreras: el orden de `courses` es el orden recomendado de cursada.
export const tracks = [
  {
    title: 'Fundamentos de Programación',
    slug: 'fundamentos-programacion',
    description: 'Para quien nunca escribió código: qué es programar, cómo se escribe, variables, operadores y formatos de datos.',
    outcome: 'Leer y escribir programas cortos y entender la sintaxis común a casi todos los lenguajes.',
    order: 1,
    courses: ['conceptos-basicos', 'sintaxis-basica', 'variables', 'operadores', 'json-junior', 'colores-web'],
  },
  {
    title: 'Desarrollador Frontend',
    slug: 'desarrollador-frontend',
    description: 'De la primera etiqueta HTML a una app con React y Next.js: estructura, estilos, JavaScript y componentes.',
    outcome: 'Construir y publicar interfaces web responsivas con HTML, CSS, JavaScript, React y Next.js.',
    order: 2,
    courses: ['conceptos-basicos', 'html-junior', 'css-junior', 'js-junior', 'html-senior', 'css-senior', 'js-senior', 'react-junior', 'tailwind-junior', 'react-senior', 'ts-junior', 'next-junior'],
  },
  {
    title: 'Desarrollador Backend con Node.js',
    slug: 'desarrollador-backend-node',
    description: 'JavaScript del lado del servidor: Node.js, APIs REST con Express, bases de datos SQL y NoSQL y seguridad.',
    outcome: 'Diseñar una API REST con Express, conectarla a MySQL o MongoDB y protegerla con JWT.',
    order: 3,
    courses: ['js-junior', 'js-senior', 'node-junior', 'api-rest', 'express-senior', 'mysql-junior', 'mongodb-junior', 'node-senior', 'ts-backend', 'express-master'],
  },
  {
    title: 'Programador Python',
    slug: 'programador-python',
    description: 'Python desde la sintaxis básica hasta decoradores, generadores y asincronía, con SQL como complemento.',
    outcome: 'Escribir scripts y programas en Python idiomático y consultar bases de datos relacionales.',
    order: 4,
    courses: ['conceptos-basicos', 'python-junior', 'python-senior', 'mysql-junior', 'python-master'],
  },
  {
    title: 'Desarrollador de Videojuegos',
    slug: 'desarrollador-videojuegos',
    description: 'Game loop, sprites, colisiones y física en JavaScript y Python, y después motores como Phaser y Godot.',
    outcome: 'Programar un juego 2D completo y elegir el motor adecuado para el siguiente.',
    order: 5,
    courses: ['js-junior', 'js-game-junior', 'js-game-senior', 'pygame-junior', 'phaser-junior', 'godot-junior'],
  },
];
