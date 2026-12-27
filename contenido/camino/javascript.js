// En `elegir` la opción correcta se escribe primero (correcta: 0); la app mezcla opciones y fichas al mostrarlas.
export default {
  id: 'javascript',
  nombre: 'JavaScript',
  corto: 'JS',
  color: '#f0db4f',
  ejecuta: 'js',
  descripcion: 'El lenguaje de la web: le da vida a las páginas y también corre en servidores.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'Mostrar mensajes, guardar datos y conocer los tipos.',
      lecciones: [
        {
          titulo: 'Hola, consola',
          intro: '`console.log(...)` muestra en la consola lo que le pases. Los textos van entre comillas.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Qué hace `console.log("Hola")`?', opciones: ['Muestra Hola en la consola', 'Crea una variable llamada Hola', 'Borra la consola', 'Abre una ventana nueva'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Completá para mostrar el mensaje.', codigo: '__("Hola mundo");', fichas: ['console.log', 'print', 'echo', 'console'], respuesta: ['console.log'] },
            { tipo: 'ordenar', enunciado: 'Ordená las líneas para que muestre Uno, Dos y Tres.', lineas: ['console.log("Uno");', 'console.log("Dos");', 'console.log("Tres");'] },
            { tipo: 'codigo', enunciado: 'Mostrá en la consola el texto `Hola mundo`.', inicial: '// Escribí tu código acá\n', solucion: 'console.log("Hola mundo");', salida: 'Hola mundo', pista: 'console.log("Hola mundo");' },
            { tipo: 'elegir', enunciado: '¿Cuál de estos es un texto (string) válido?', opciones: ['"Hola"', 'Hola', '(Hola)', '<Hola>'], correcta: 0, explicacion: 'Los textos se escriben entre comillas dobles, simples o invertidas.' },
          ],
        },
        {
          titulo: 'Variables',
          intro: 'Una variable es un nombre que guarda un valor. `let` permite cambiarlo después; `const` no.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Qué palabra crea una variable que no se puede reasignar?', opciones: ['const', 'let', 'var', 'fixed'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Declará la variable `edad`.', codigo: '__ edad = 30;\nconsole.log(edad);', fichas: ['let', 'print', 'edad', '=='], respuesta: ['let'] },
            { tipo: 'codigo', enunciado: 'Creá una variable `nombre` con el valor `"Ada"` y mostrala.', inicial: 'let nombre = \nconsole.log(nombre);\n', solucion: 'let nombre = "Ada";\nconsole.log(nombre);', salida: 'Ada', pista: 'Los textos van entre comillas: let nombre = "Ada";' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'let x = 5;\nx = x + 2;\nconsole.log(x);', opciones: ['7', '5', 'x + 2', '52'], correcta: 0 },
            { tipo: 'ordenar', enunciado: 'Ordená para que muestre 20.', lineas: ['let total = 10;', 'total = total * 2;', 'console.log(total);'] },
          ],
        },
        {
          titulo: 'Tipos de datos',
          intro: 'Los valores tienen tipo: números (`42`), textos (`"hola"`), booleanos (`true`/`false`) y más.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿De qué tipo es `true`?', opciones: ['boolean', 'string', 'number', 'undefined'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Mostrá el tipo del valor 42.', codigo: 'console.log(__ 42);', fichas: ['typeof', 'type', 'tipo', 'typeOf'], respuesta: ['typeof'] },
            { tipo: 'codigo', enunciado: 'Mostrá el resultado de sumar el número 10 y el número 5.', inicial: 'console.log();\n', solucion: 'console.log(10 + 5);', salida: '15' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'console.log("5" + 3);', opciones: ['53', '8', 'Error', 'NaN'], correcta: 0, explicacion: 'Si uno de los dos lados es texto, `+` los concatena.' },
            { tipo: 'elegir', enunciado: '¿Cuál es un número decimal válido en JavaScript?', opciones: ['3.14', '3,14', '3:14', 'tres coma catorce'], correcta: 0, explicacion: 'Los decimales se escriben con punto.' },
          ],
        },
      ],
    },
    {
      id: 'decisiones',
      titulo: 'Decisiones',
      descripcion: 'Comparar valores y elegir qué camino sigue el programa.',
      lecciones: [
        {
          titulo: 'Comparaciones',
          intro: 'Comparar devuelve `true` o `false`. Usá `===` para igual y `!==` para distinto.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Qué devuelve `5 > 3`?', opciones: ['true', 'false', '5', '3'], correcta: 0 },
            { tipo: 'elegir', enunciado: '¿Qué operador compara valor y tipo a la vez?', opciones: ['===', '=', '=>', '=<'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Mostrá si la edad es mayor o igual a 18.', codigo: 'const edad = 20;\nconsole.log(edad __ 18);', fichas: ['>=', '=', '=>', '+'], respuesta: ['>='] },
            { tipo: 'codigo', enunciado: 'Mostrá si 7 es distinto de 3 (debe imprimir `true`).', inicial: 'console.log(7  3);\n', solucion: 'console.log(7 !== 3);', salida: 'true', pista: 'El operador "distinto" es !==' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'console.log(10 === "10");', opciones: ['false', 'true', '10', 'Error'], correcta: 0, explicacion: 'Un número y un texto nunca son estrictamente iguales.' },
          ],
        },
        {
          titulo: 'if y else',
          intro: '`if (condición) { ... }` ejecuta el bloque solo si la condición es verdadera. `else` cubre el otro caso.',
          ejercicios: [
            { tipo: 'ordenar', enunciado: 'Ordená el programa que dice si aprobaste.', lineas: ['const nota = 8;', 'if (nota >= 6) {', '  console.log("Aprobado");', '} else {', '  console.log("Desaprobado");', '}'] },
            { tipo: 'completar', enunciado: 'Completá la condición.', codigo: 'const n = 4;\n__ (n > 0) {\n  console.log("positivo");\n}', fichas: ['if', 'for', 'when', 'else'], respuesta: ['if'] },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'const x = 2;\nif (x > 5) {\n  console.log("grande");\n} else {\n  console.log("chico");\n}', opciones: ['chico', 'grande', 'nada', 'x'], correcta: 0 },
            { tipo: 'codigo', enunciado: 'Si `temperatura` es mayor a 25 mostrá `Calor`; si no, `Fresco`.', inicial: 'const temperatura = 30;\n\n', solucion: 'const temperatura = 30;\nif (temperatura > 25) {\n  console.log("Calor");\n} else {\n  console.log("Fresco");\n}', salida: 'Calor' },
            { tipo: 'elegir', enunciado: '¿Qué bloque se ejecuta cuando la condición del `if` es falsa?', opciones: ['El del else', 'El del if', 'Los dos', 'Ninguno: da error'], correcta: 0 },
          ],
        },
        {
          titulo: 'Lógica',
          intro: '`&&` es "y" (las dos cosas), `||` es "o" (alguna) y `!` da vuelta un booleano.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Qué devuelve `true && false`?', opciones: ['false', 'true'], correcta: 0 },
            { tipo: 'elegir', enunciado: '¿Qué devuelve `true || false`?', opciones: ['true', 'false'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Puede entrar solo si tiene entrada y además es mayor.', codigo: 'const tieneEntrada = true;\nconst esMayor = true;\nconsole.log(tieneEntrada __ esMayor);', fichas: ['&&', '||', '!', '+'], respuesta: ['&&'] },
            { tipo: 'codigo', enunciado: 'Mostrá lo contrario de `llueve` usando `!` (debe imprimir `false`).', inicial: 'const llueve = true;\nconsole.log(llueve);\n', solucion: 'const llueve = true;\nconsole.log(!llueve);', salida: 'false' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'console.log(!(3 > 1));', opciones: ['false', 'true', '3', 'Error'], correcta: 0 },
          ],
        },
      ],
    },
    {
      id: 'bucles',
      titulo: 'Repetir',
      descripcion: 'Bucles for y while, y listas de valores.',
      lecciones: [
        {
          titulo: 'El bucle for',
          intro: '`for (inicio; condición; paso)` repite un bloque mientras la condición sea verdadera.',
          ejercicios: [
            { tipo: 'ordenar', enunciado: 'Ordená el bucle que muestra 1, 2 y 3.', lineas: ['for (let i = 1; i <= 3; i++) {', '  console.log(i);', '}'] },
            { tipo: 'elegir', enunciado: '¿Cuántas veces muestra "hola"?', codigo: 'for (let i = 0; i < 3; i++) {\n  console.log("hola");\n}', opciones: ['3', '2', '4', 'Infinitas'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Completá el paso del bucle.', codigo: 'for (let i = 0; i < 5; __) {\n  console.log(i);\n}', fichas: ['i++', 'i--', 'i = 0', 'i < 5'], respuesta: ['i++'] },
            { tipo: 'codigo', enunciado: 'Usá un `for` para mostrar los números del 1 al 5, uno por línea.', inicial: '// for (let i = ...; ...; ...) { ... }\n', solucion: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}', salida: '1\n2\n3\n4\n5' },
            { tipo: 'elegir', enunciado: '¿Qué significa `i++`?', opciones: ['Suma 1 a i', 'Resta 1 a i', 'Duplica i', 'Compara i con otro valor'], correcta: 0 },
          ],
        },
        {
          titulo: 'El bucle while',
          intro: '`while (condición)` repite mientras la condición se cumpla. Acordate de cambiar algo adentro para que termine.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Cuándo se detiene un `while`?', opciones: ['Cuando la condición es falsa', 'Después de 10 vueltas', 'Cuando la condición es verdadera', 'Nunca'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Completá el bucle.', codigo: 'let n = 3;\n__ (n > 0) {\n  console.log(n);\n  n--;\n}', fichas: ['while', 'if', 'repeat', 'loop'], respuesta: ['while'] },
            { tipo: 'codigo', enunciado: 'Con un `while`, mostrá una cuenta regresiva de 3 a 1.', inicial: 'let n = 3;\n', solucion: 'let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n--;\n}', salida: '3\n2\n1' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'let x = 1;\nwhile (x < 20) {\n  x = x * 2;\n}\nconsole.log(x);', opciones: ['32', '16', '20', '64'], correcta: 0 },
            { tipo: 'ordenar', enunciado: 'Ordená el programa para que muestre 1, 2 y 3.', lineas: ['let i = 1;', 'while (i <= 3) {', '  console.log(i);', '  i++;', '}'] },
          ],
        },
        {
          titulo: 'Arrays',
          intro: 'Un array es una lista ordenada: `["a", "b"]`. El primer elemento está en la posición 0.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Cómo se crea un array?', opciones: ['[1, 2, 3]', '{1, 2, 3}', '(1, 2, 3)', '<1, 2, 3>'], correcta: 0 },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'const frutas = ["pera", "uva", "kiwi"];\nconsole.log(frutas[0]);', opciones: ['pera', 'uva', 'kiwi', 'undefined'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Agregá el 10 al final de la lista.', codigo: 'const notas = [7, 9];\nnotas.__(10);\nconsole.log(notas.length);', fichas: ['push', 'add', 'append', 'insert'], respuesta: ['push'] },
            { tipo: 'codigo', enunciado: 'Mostrá cuántos elementos tiene el array `colores`.', inicial: 'const colores = ["rojo", "verde", "azul", "negro"];\nconsole.log(colores);\n', solucion: 'const colores = ["rojo", "verde", "azul", "negro"];\nconsole.log(colores.length);', salida: '4', pista: 'Todos los arrays tienen .length' },
            { tipo: 'codigo', enunciado: 'Recorré `nombres` con `for...of` y mostrá cada uno.', inicial: 'const nombres = ["Ana", "Luis", "Sol"];\n', solucion: 'const nombres = ["Ana", "Luis", "Sol"];\nfor (const n of nombres) {\n  console.log(n);\n}', salida: 'Ana\nLuis\nSol' },
          ],
        },
      ],
    },
    {
      id: 'funciones',
      titulo: 'Funciones',
      descripcion: 'Agrupar pasos con nombre, recibir datos y devolver resultados.',
      lecciones: [
        {
          titulo: 'Declarar y llamar',
          intro: 'Una función agrupa pasos bajo un nombre. Se ejecuta recién cuando la llamás con `()`.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Qué pasa si declarás una función y nunca la llamás?', opciones: ['No se ejecuta', 'Se ejecuta al cargar la página', 'Da un error', 'Se ejecuta dos veces'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Declará la función.', codigo: '__ saludar() {\n  console.log("Hola");\n}\nsaludar();', fichas: ['function', 'def', 'func', 'fn'], respuesta: ['function'] },
            { tipo: 'ordenar', enunciado: 'Ordená: declarar la función y después llamarla.', lineas: ['function saludar() {', '  console.log("Hola");', '}', 'saludar();'] },
            { tipo: 'codigo', enunciado: 'Creá una función `aplaudir` que muestre `👏` y llamala dos veces.', inicial: 'function aplaudir() {\n  \n}\n', solucion: 'function aplaudir() {\n  console.log("👏");\n}\naplaudir();\naplaudir();', salida: '👏\n👏' },
            { tipo: 'elegir', enunciado: '¿Qué indican los paréntesis en `saludar()`?', opciones: ['Que se llama a la función', 'Un comentario', 'Una variable', 'Un array vacío'], correcta: 0 },
          ],
        },
        {
          titulo: 'Parámetros y return',
          intro: 'Los parámetros son datos de entrada. `return` devuelve un resultado a quien llamó la función.',
          ejercicios: [
            { tipo: 'completar', enunciado: 'Hacé que la función devuelva el doble.', codigo: 'function doble(n) {\n  __ n * 2;\n}\nconsole.log(doble(4));', fichas: ['return', 'print', 'console.log', 'give'], respuesta: ['return'] },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'function sumar(a, b) {\n  return a + b;\n}\nconsole.log(sumar(2, 3));', opciones: ['5', '23', 'a + b', 'undefined'], correcta: 0 },
            { tipo: 'codigo', enunciado: 'Escribí `cuadrado(n)` que devuelva n por n, y mostrá `cuadrado(6)`.', inicial: 'function cuadrado(n) {\n  \n}\nconsole.log(cuadrado(6));\n', solucion: 'function cuadrado(n) {\n  return n * n;\n}\nconsole.log(cuadrado(6));', salida: '36' },
            { tipo: 'elegir', enunciado: '¿Qué devuelve una función que no tiene `return`?', opciones: ['undefined', '0', 'null', 'Un error'], correcta: 0 },
            { tipo: 'ordenar', enunciado: 'Ordená la función que saluda por nombre.', lineas: ['function saludo(nombre) {', '  return "Hola " + nombre;', '}', 'console.log(saludo("Ada"));'] },
          ],
        },
        {
          titulo: 'Flechas y arrays',
          intro: 'Las funciones flecha (`(x) => x + 1`) son cortas y se usan mucho con `map`, `filter` y `reduce`.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Cuál es una función flecha válida?', opciones: ['const f = (x) => x + 1;', 'const f = x -> x + 1;', 'function => f(x)', 'const f = [x] => x + 1;'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Completá la función flecha.', codigo: 'const triple = (n) __ n * 3;\nconsole.log(triple(3));', fichas: ['=>', '->', '==', '>='], respuesta: ['=>'] },
            { tipo: 'codigo', enunciado: 'Usá `map` para obtener el doble de cada número y mostrá el array.', inicial: 'const numeros = [1, 2, 3];\nconst dobles = numeros;\nconsole.log(dobles);\n', solucion: 'const numeros = [1, 2, 3];\nconst dobles = numeros.map((n) => n * 2);\nconsole.log(dobles);', salida: '[2,4,6]' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'const pares = [1, 2, 3, 4].filter((n) => n % 2 === 0);\nconsole.log(pares);', opciones: ['[2,4]', '[1,3]', '[1,2,3,4]', '2'], correcta: 0 },
            { tipo: 'codigo', enunciado: 'Sumá todos los precios con `reduce` y mostrá el total.', inicial: 'const precios = [100, 250, 50];\nconst total = 0;\nconsole.log(total);\n', solucion: 'const precios = [100, 250, 50];\nconst total = precios.reduce((acc, p) => acc + p, 0);\nconsole.log(total);', salida: '400', pista: 'precios.reduce((acc, p) => acc + p, 0)' },
          ],
        },
      ],
    },
  ],
};
