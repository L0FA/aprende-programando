// Ejercicios por lección (clave = slug de la lección).
// CHOICE: `answer` es el índice (0-based) de la opción correcta.
// CODE:   JavaScript que corre en el navegador; `answer` es la salida exacta de console.log
//         (una línea por llamada; los valores no-string se imprimen con JSON.stringify).
export const exercises = {
  // ── Conceptos Básicos ───────────────────────────────
  'que-es-programar': [
    { type: 'CHOICE', prompt: '¿Qué es un programa?', options: ['Un archivo de imagen', 'Una lista de instrucciones que la computadora ejecuta en orden', 'Un tipo de hardware', 'Una página web'], answer: 1, explanation: 'Un programa es una secuencia de instrucciones escritas en un lenguaje que la computadora puede ejecutar.' },
    { type: 'CODE', prompt: 'Escribí tu primer programa: mostrá en consola el texto `Hola Mundo`.', starterCode: '// Usá console.log para mostrar texto\n', answer: 'Hola Mundo', hint: 'console.log("Hola Mundo");' },
  ],
  'var-basico': [
    { type: 'CODE', prompt: 'Creá una variable `nombre` con el valor `"Ada"` y mostrala en consola.', starterCode: 'let nombre = \n\nconsole.log(nombre);\n', answer: 'Ada', hint: 'Los textos van entre comillas: let nombre = "Ada";' },
    { type: 'CHOICE', prompt: '¿Qué tipo de dato guarda `let activo = true;`?', options: ['Número', 'Texto', 'Booleano (verdadero/falso)', 'Lista'], answer: 2, explanation: '`true` y `false` son los dos valores del tipo booleano.' },
  ],
  'func-basico': [
    { type: 'CODE', prompt: 'Completá la función `saludar` para que muestre `Hola!` y llamala una vez.', starterCode: 'function saludar() {\n  // tu código\n}\n\n', answer: 'Hola!', hint: 'Dentro de la función: console.log("Hola!"); y afuera: saludar();' },
    { type: 'CHOICE', prompt: '¿Qué pasa si declarás una función pero nunca la llamás?', options: ['Se ejecuta igual al cargar', 'No se ejecuta', 'Da un error', 'Se ejecuta dos veces'], answer: 1, explanation: 'Declarar una función solo la define; su código corre recién cuando la invocás con ().' },
  ],

  // ── Sintaxis Básica ─────────────────────────────────
  'sintaxis-tipos': [
    { type: 'CHOICE', prompt: 'En JavaScript, ¿qué símbolo se usa para crear un array?', options: ['{ }', '( )', '[ ]', '< >'], answer: 2, explanation: 'Los corchetes crean arrays: [1, 2, 3]. Las llaves crean objetos o bloques.' },
  ],
  'sintaxis-punto-coma': [
    { type: 'CHOICE', prompt: '¿Para qué sirve el punto y coma en JavaScript?', options: ['Para comentar código', 'Para marcar el final de una instrucción', 'Para crear variables', 'Para separar elementos de un array'], answer: 1, explanation: 'El punto y coma termina una instrucción. JS puede insertarlo solo, pero escribirlo evita ambigüedades.' },
  ],
  'sintaxis-comas': [
    { type: 'CODE', prompt: 'Corregí el array: le falta una coma entre los elementos. Debe imprimir `3`.', starterCode: 'const frutas = ["manzana", "pera" "uva"];\nconsole.log(frutas.length);\n', answer: '3', hint: 'Cada elemento se separa con una coma: "pera", "uva"' },
  ],

  // ── Operadores ──────────────────────────────────────
  'op-aritmeticos': [
    { type: 'CODE', prompt: 'Mostrá en consola el resto de dividir 17 entre 5.', starterCode: 'console.log( );\n', answer: '2', hint: 'El operador % devuelve el resto: 17 % 5' },
    { type: 'CHOICE', prompt: '¿Cuánto vale `2 + 3 * 4`?', options: ['20', '14', '24', '9'], answer: 1, explanation: 'La multiplicación se evalúa antes que la suma: 3 * 4 = 12, más 2 = 14.' },
  ],
  'op-comparacion': [
    { type: 'CHOICE', prompt: '¿Qué devuelve `5 === "5"`?', options: ['true', 'false', 'Error', 'undefined'], answer: 1, explanation: '=== compara valor y tipo. Un número y un string nunca son estrictamente iguales.' },
    { type: 'CODE', prompt: 'Mostrá si `edad` es mayor o igual a 18 (debe imprimir `true`).', starterCode: 'const edad = 21;\nconsole.log( );\n', answer: 'true', hint: 'edad >= 18' },
  ],
  'op-logicos': [
    { type: 'CHOICE', prompt: '¿Qué devuelve `true && false`?', options: ['true', 'false'], answer: 1, explanation: '&& solo es true si ambos lados son true.' },
    { type: 'CODE', prompt: 'Un usuario puede entrar si tiene cuenta Y la contraseña es correcta. Mostrá `puedeEntrar`.', starterCode: 'const tieneCuenta = true;\nconst passOk = true;\nconst puedeEntrar = ;\nconsole.log(puedeEntrar);\n', answer: 'true', hint: 'tieneCuenta && passOk' },
  ],

  // ── Variables ───────────────────────────────────────
  'var-let-const': [
    { type: 'CHOICE', prompt: '¿Qué pasa al hacer `const x = 1; x = 2;`?', options: ['x pasa a valer 2', 'TypeError: no se puede reasignar una constante', 'x vale 1 y no pasa nada', 'x vale 3'], answer: 1, explanation: 'const impide reasignar la variable. Usá let si el valor va a cambiar.' },
    { type: 'CODE', prompt: 'Usá `let` para un contador que arranca en 0, sumale 1 dos veces y mostralo.', starterCode: '// declarar contador\n\ncontador = contador + 1;\ncontador = contador + 1;\nconsole.log(contador);\n', answer: '2', hint: 'let contador = 0;' },
  ],
  'tipos-datos': [
    { type: 'CODE', prompt: 'Mostrá el tipo de dato de `42` usando `typeof`.', starterCode: 'console.log( );\n', answer: 'number', hint: 'typeof 42' },
    { type: 'CHOICE', prompt: '¿Qué devuelve `typeof "hola"`?', options: ['"text"', '"string"', '"char"', '"word"'], answer: 1 },
  ],

  // ── JSON ────────────────────────────────────────────
  'json-sintaxis': [
    { type: 'CHOICE', prompt: '¿Cuál es JSON válido?', options: ["{ nombre: 'Ana' }", '{ "nombre": "Ana" }', "{ 'nombre': 'Ana' }", '{ "nombre": "Ana", }'], answer: 1, explanation: 'En JSON las claves y los strings van con comillas dobles y no se permiten comas finales.' },
    { type: 'CODE', prompt: 'Convertí el texto JSON a objeto y mostrá la ciudad.', starterCode: 'const texto = \'{"nombre":"Juan","direccion":{"ciudad":"Madrid"}}\';\nconst datos = ;\nconsole.log(datos.direccion.ciudad);\n', answer: 'Madrid', hint: 'JSON.parse(texto)' },
  ],

  // ── Colores Web ─────────────────────────────────────
  'colores-hex': [
    { type: 'CHOICE', prompt: '¿Qué color es `#00FF00`?', options: ['Rojo', 'Verde', 'Azul', 'Blanco'], answer: 1, explanation: 'El formato es #RRGGBB: 00 de rojo, FF de verde, 00 de azul.' },
    { type: 'CHOICE', prompt: '¿Qué representa el cuarto valor en `rgba(255, 0, 0, 0.5)`?', options: ['Brillo', 'Saturación', 'Opacidad', 'Tono'], answer: 2 },
  ],

  // ── HTML5 Junior ────────────────────────────────────
  'html-que-es': [
    { type: 'CHOICE', prompt: '¿Qué es HTML?', options: ['Un lenguaje de programación', 'Un lenguaje de marcado que define la estructura de una página', 'Una base de datos', 'Un framework de CSS'], answer: 1, explanation: 'HTML marca el contenido (títulos, párrafos, enlaces). La lógica la pone JavaScript y el estilo CSS.' },
    { type: 'CHOICE', prompt: '¿Dónde va el contenido visible de la página?', options: ['<head>', '<body>', '<meta>', '<title>'], answer: 1 },
  ],
  'html-encabezados': [
    { type: 'CHOICE', prompt: '¿Cuántos `<h1>` conviene tener por página?', options: ['Ninguno', 'Uno', 'Uno por sección', 'Todos los que quieras'], answer: 1, explanation: 'Un único h1 describe el tema principal; las secciones usan h2, h3, etc. Ayuda a la accesibilidad y al SEO.' },
  ],
  'html-listas': [
    { type: 'CHOICE', prompt: '¿Qué etiqueta crea una lista numerada?', options: ['<ul>', '<ol>', '<li>', '<dl>'], answer: 1, explanation: '<ol> es ordered list (numerada); <ul> es unordered (viñetas). Cada ítem va en <li>.' },
  ],
  'html-enlaces': [
    { type: 'CHOICE', prompt: '¿Qué atributo abre un enlace en una pestaña nueva?', options: ['href="_blank"', 'target="_blank"', 'rel="new"', 'open="tab"'], answer: 1, explanation: 'target="_blank" abre otra pestaña. Sumá rel="noopener noreferrer" por seguridad.' },
  ],

  // ── HTML5 Senior ────────────────────────────────────
  'html-semantico': [
    { type: 'CHOICE', prompt: '¿Qué etiqueta usarías para el menú principal de navegación?', options: ['<div class="menu">', '<nav>', '<aside>', '<section>'], answer: 1, explanation: '<nav> le indica a lectores de pantalla y buscadores que ese bloque es navegación.' },
  ],
  'html-formularios': [
    { type: 'CHOICE', prompt: '¿Qué atributo hace que un campo sea obligatorio sin JavaScript?', options: ['mandatory', 'required', 'needed', 'validate'], answer: 1 },
  ],

  // ── CSS3 Junior ─────────────────────────────────────
  'css-selectores': [
    { type: 'CHOICE', prompt: '¿Qué selecciona `.boton`?', options: ['El elemento con id "boton"', 'Todos los elementos con clase "boton"', 'Todas las etiquetas <boton>', 'Nada, es inválido'], answer: 1, explanation: 'El punto selecciona por clase; # selecciona por id.' },
  ],
  'css-caja': [
    { type: 'CHOICE', prompt: 'Con `box-sizing: border-box`, ¿qué incluye el `width`?', options: ['Solo el contenido', 'Contenido + padding + borde', 'Contenido + margin', 'Todo, incluido el margin'], answer: 1, explanation: 'border-box suma padding y borde dentro del ancho declarado; el margin siempre queda afuera.' },
  ],
  'css-colores': [
    { type: 'CHOICE', prompt: '¿Qué propiedad cambia el color del texto?', options: ['font-color', 'text-color', 'color', 'background'], answer: 2 },
  ],
  'css-display': [
    { type: 'CHOICE', prompt: '¿Qué valor de `display` oculta el elemento y no ocupa espacio?', options: ['hidden', 'none', 'invisible', 'block'], answer: 1, explanation: 'display: none lo quita del flujo. visibility: hidden lo oculta pero conserva su espacio.' },
  ],

  // ── CSS3 Senior ─────────────────────────────────────
  'css-flexbox': [
    { type: 'CHOICE', prompt: 'En un contenedor flex en fila, ¿qué propiedad centra los hijos horizontalmente?', options: ['align-items: center', 'justify-content: center', 'text-align: center', 'flex-center: true'], answer: 1, explanation: 'justify-content trabaja sobre el eje principal (horizontal en fila); align-items sobre el eje cruzado.' },
  ],
  'css-grid': [
    { type: 'CHOICE', prompt: '¿Qué crea `grid-template-columns: repeat(3, 1fr)`?', options: ['3 filas iguales', '3 columnas de igual ancho', '1 columna de 3px', 'Un grid de 3x3'], answer: 1 },
  ],

  // ── JavaScript Junior ───────────────────────────────
  'js-variables': [
    { type: 'CODE', prompt: 'Usá un template string para imprimir `Hola, Ana`.', starterCode: 'const nombre = "Ana";\nconsole.log(`Hola, ${ }`);\n', answer: 'Hola, Ana', hint: '${nombre} dentro de backticks' },
  ],
  'js-operadores': [
    { type: 'CODE', prompt: 'Usá el operador ternario para imprimir `par` o `impar` según `n`.', starterCode: 'const n = 7;\nconsole.log( );\n', answer: 'impar', hint: 'n % 2 === 0 ? "par" : "impar"' },
  ],
  'js-funciones': [
    { type: 'CODE', prompt: 'Escribí una arrow function `doble` que devuelva el número multiplicado por 2.', starterCode: 'const doble = \n\nconsole.log(doble(21));\n', answer: '42', hint: 'const doble = (n) => n * 2;' },
    { type: 'CHOICE', prompt: '¿Qué devuelve una función sin `return`?', options: ['null', '0', 'undefined', 'false'], answer: 2 },
  ],
  'js-arrays': [
    { type: 'CODE', prompt: 'Usá `map` para obtener los cuadrados de los números.', starterCode: 'const numeros = [1, 2, 3, 4];\nconst cuadrados = ;\nconsole.log(cuadrados);\n', answer: '[1,4,9,16]', hint: 'numeros.map(n => n * n)' },
    { type: 'CODE', prompt: 'Usá `filter` para quedarte solo con los mayores a 10 y mostrá cuántos son.', starterCode: 'const valores = [4, 12, 8, 30, 15];\nconst grandes = ;\nconsole.log(grandes.length);\n', answer: '3', hint: 'valores.filter(v => v > 10)' },
  ],

  // ── JavaScript Senior ───────────────────────────────
  'js-async': [
    { type: 'CHOICE', prompt: '¿Qué devuelve siempre una función `async`?', options: ['Un callback', 'Una Promise', 'undefined', 'El valor directamente'], answer: 1, explanation: 'Una función async envuelve su resultado en una Promise; await la "desenvuelve".' },
    { type: 'CODE', prompt: 'Esperá la promesa con `await` y mostrá su valor.', starterCode: 'const obtener = () => Promise.resolve("datos listos");\n\nasync function main() {\n  const r = ;\n  console.log(r);\n}\nmain();\n', answer: 'datos listos', hint: 'const r = await obtener();' },
  ],
  'js-destructuring': [
    { type: 'CODE', prompt: 'Extraé `nombre` y `edad` del objeto con destructuring.', starterCode: 'const persona = { nombre: "Lu", edad: 30 };\nconst { } = persona;\nconsole.log(nombre, edad);\n', answer: 'Lu 30', hint: 'const { nombre, edad } = persona;' },
  ],
  'js-closures': [
    { type: 'CODE', prompt: 'Completá `crearContador` para que cada llamada a `sumar()` devuelva el siguiente número.', starterCode: 'function crearContador() {\n  let cuenta = 0;\n  return () => {\n    // tu código\n  };\n}\nconst sumar = crearContador();\nsumar();\nsumar();\nconsole.log(sumar());\n', answer: '3', hint: 'return ++cuenta;' },
  ],

  // ── TypeScript Junior ───────────────────────────────
  'ts-tipos': [
    { type: 'CHOICE', prompt: '¿Qué error marca TypeScript en `let edad: number = "25";`?', options: ['Ninguno', 'Type \'string\' is not assignable to type \'number\'', 'edad no está definida', 'Falta punto y coma'], answer: 1 },
  ],
  'ts-interfaces': [
    { type: 'CHOICE', prompt: 'En una interface, ¿qué significa `rol?: string`?', options: ['rol es obligatorio', 'rol es opcional', 'rol puede ser cualquier tipo', 'rol es de solo lectura'], answer: 1 },
  ],

  // ── React Junior ────────────────────────────────────
  'react-jsx': [
    { type: 'CHOICE', prompt: 'En JSX, ¿cómo se escribe el atributo `class` de HTML?', options: ['class', 'className', 'cssClass', 'styleClass'], answer: 1, explanation: 'class es palabra reservada en JavaScript, por eso JSX usa className.' },
  ],
  'react-usestate': [
    { type: 'CHOICE', prompt: '¿Cuál es la forma correcta de incrementar `count`?', options: ['count++', 'count = count + 1', 'setCount(count + 1)', 'useState(count + 1)'], answer: 2, explanation: 'El estado solo se actualiza con su setter; así React sabe que tiene que volver a renderizar.' },
  ],

  // ── Python Junior ───────────────────────────────────
  'python-intro': [
    { type: 'CHOICE', prompt: '¿Cómo se muestra texto en Python?', options: ['console.log("Hola")', 'print("Hola")', 'echo "Hola"', 'System.out.println("Hola")'], answer: 1 },
  ],
  'python-variables': [
    { type: 'CHOICE', prompt: '¿Qué define los bloques de código en Python?', options: ['Llaves { }', 'La indentación', 'Punto y coma', 'begin / end'], answer: 1, explanation: 'Python usa la indentación (normalmente 4 espacios) en lugar de llaves.' },
  ],
  'python-funciones': [
    { type: 'CHOICE', prompt: '¿Qué palabra clave define una función en Python?', options: ['function', 'func', 'def', 'fn'], answer: 2 },
  ],

  // ── Node.js Junior ──────────────────────────────────
  'node-intro': [
    { type: 'CHOICE', prompt: '¿Qué es Node.js?', options: ['Un framework de CSS', 'Un entorno para ejecutar JavaScript fuera del navegador', 'Una base de datos', 'Un navegador'], answer: 1 },
  ],
  'node-modulos': [
    { type: 'CHOICE', prompt: 'Con ES Modules, ¿cómo importás una función exportada por defecto?', options: ['require("./mod")', 'import fn from "./mod.js"', 'include "./mod.js"', 'using mod'], answer: 1 },
  ],
  'node-http': [
    { type: 'CHOICE', prompt: '¿Qué código de estado indica que la petición salió bien?', options: ['404', '500', '200', '301'], answer: 2 },
  ],

  // ── API REST ────────────────────────────────────────
  'api-concepts': [
    { type: 'CHOICE', prompt: '¿Qué método HTTP usarías para crear un recurso nuevo?', options: ['GET', 'POST', 'DELETE', 'HEAD'], answer: 1, explanation: 'POST crea, GET lee, PUT/PATCH actualizan y DELETE borra.' },
    { type: 'CHOICE', prompt: '¿Qué código devuelve una API cuando el recurso no existe?', options: ['200', '201', '404', '500'], answer: 2 },
  ],

  // ── MySQL Junior ────────────────────────────────────
  'mysql-select': [
    { type: 'CHOICE', prompt: '¿Qué consulta trae solo los usuarios mayores de 18?', options: ['SELECT * FROM usuarios IF edad > 18', 'SELECT * FROM usuarios WHERE edad > 18', 'GET usuarios WHERE edad > 18', 'SELECT usuarios > 18'], answer: 1 },
  ],
};
