export default {
  id: 'python',
  nombre: 'Python',
  corto: 'Py',
  color: '#3776ab',
  ejecuta: 'python',
  descripcion: 'Claro y fácil de leer: ideal para empezar, automatizar tareas y trabajar con datos.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'Mostrar mensajes, guardar datos y conocer los tipos.',
      lecciones: [
        {
          titulo: 'Hola, Python',
          intro: '`print(...)` muestra en pantalla lo que le pases. Los textos van entre comillas.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Qué hace `print("Hola")`?', opciones: ['Muestra Hola en pantalla', 'Guarda Hola en un archivo', 'Lo imprime en papel', 'Crea una variable llamada Hola'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Completá para mostrar el mensaje.', codigo: '__("Hola mundo")', fichas: ['print', 'console.log', 'echo', 'mostrar'], respuesta: ['print'] },
            { tipo: 'ordenar', enunciado: 'Ordená las líneas para que muestre Uno, Dos y Tres.', lineas: ['print("Uno")', 'print("Dos")', 'print("Tres")'] },
            { tipo: 'codigo', enunciado: 'Mostrá en pantalla `Hola mundo`.', inicial: '# Escribí tu código acá\n', solucion: 'print("Hola mundo")', salida: 'Hola mundo', pista: 'print("Hola mundo")' },
            { tipo: 'elegir', enunciado: '¿Con qué empieza un comentario en Python?', opciones: ['#', '//', '--', '/*'], correcta: 0 },
          ],
        },
        {
          titulo: 'Variables',
          intro: 'En Python una variable se crea al asignarle un valor con `=`. No hace falta declarar el tipo.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Cómo se crea una variable en Python?', opciones: ['edad = 30', 'let edad = 30', 'int edad = 30;', 'var edad := 30'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Asigná el valor a la variable.', codigo: 'nombre __ "Ada"\nprint(nombre)', fichas: ['=', '==', ':', '->'], respuesta: ['='] },
            { tipo: 'codigo', enunciado: 'Guardá en `ciudad` el valor `"Rosario"` y mostrala.', inicial: 'ciudad = ""\nprint(ciudad)\n', solucion: 'ciudad = "Rosario"\nprint(ciudad)', salida: 'Rosario' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'x = 4\nx = x * 3\nprint(x)', opciones: ['12', '4', '7', 'x * 3'], correcta: 0 },
            { tipo: 'ordenar', enunciado: 'Ordená para que muestre 120.', lineas: ['precio = 100', 'precio = precio + 20', 'print(precio)'] },
          ],
        },
        {
          titulo: 'Tipos de datos',
          intro: 'Python tiene `int` (enteros), `float` (decimales), `str` (textos) y `bool` (`True`/`False`).',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿De qué tipo es `3.5`?', opciones: ['float', 'int', 'str', 'bool'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Mostrá el tipo del valor 42.', codigo: 'print(__(42))', fichas: ['type', 'typeof', 'tipo', 'kind'], respuesta: ['type'] },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'print("3" + "4")', opciones: ['34', '7', 'Error', '3 + 4'], correcta: 0, explicacion: 'Sumar dos textos los une.' },
            { tipo: 'codigo', enunciado: 'Convertí el texto `"25"` a número con `int` y mostrá ese número más 5.', inicial: 'edad = "25"\nprint(edad)\n', solucion: 'edad = "25"\nprint(int(edad) + 5)', salida: '30', pista: 'int(edad) + 5' },
            { tipo: 'elegir', enunciado: '¿Cuáles son los valores booleanos en Python?', opciones: ['True y False', 'true y false', 'yes y no', 'SI y NO'], correcta: 0 },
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
          intro: 'Comparar devuelve `True` o `False`: `==` igual, `!=` distinto, `>`, `<`, `>=`, `<=`.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Qué devuelve `5 > 3`?', opciones: ['True', 'False', '5', 'Error'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Mostrá si la edad es mayor o igual a 18.', codigo: 'edad = 20\nprint(edad __ 18)', fichas: ['>=', '=>', '=', '=<'], respuesta: ['>='] },
            { tipo: 'elegir', enunciado: '¿Qué operador significa "distinto de"?', opciones: ['!=', '<>', '=/=', '!=='], correcta: 0 },
            { tipo: 'codigo', enunciado: 'Mostrá si 10 es igual a 10 (debe imprimir `True`).', inicial: 'print(10)\n', solucion: 'print(10 == 10)', salida: 'True' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'print(3 == "3")', opciones: ['False', 'True', 'Error', '3'], correcta: 0, explicacion: 'Un número y un texto no son iguales.' },
          ],
        },
        {
          titulo: 'if, elif y else',
          intro: 'Después de la condición van dos puntos, y el bloque se marca con sangría (4 espacios).',
          ejercicios: [
            { tipo: 'ordenar', enunciado: 'Ordená el programa que dice si aprobaste.', lineas: ['nota = 8', 'if nota >= 6:', '    print("Aprobado")', 'else:', '    print("Desaprobado")'] },
            { tipo: 'completar', enunciado: 'Completá lo que va después de la condición.', codigo: 'n = 4\nif n > 0__\n    print("positivo")', fichas: [':', ';', '{', 'then'], respuesta: [':'] },
            { tipo: 'elegir', enunciado: '¿Qué marca el bloque de un `if` en Python?', opciones: ['La sangría', 'Las llaves { }', 'La palabra end', 'Los paréntesis'], correcta: 0 },
            { tipo: 'codigo', enunciado: 'Si `temperatura` es mayor a 25 mostrá `Calor`; si no, `Fresco`.', inicial: 'temperatura = 30\n', solucion: 'temperatura = 30\nif temperatura > 25:\n    print("Calor")\nelse:\n    print("Fresco")', salida: 'Calor' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'x = 7\nif x > 10:\n    print("A")\nelif x > 5:\n    print("B")\nelse:\n    print("C")', opciones: ['B', 'A', 'C', 'A y B'], correcta: 0 },
          ],
        },
        {
          titulo: 'Lógica',
          intro: 'En Python los operadores lógicos son palabras: `and`, `or` y `not`.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Cómo se escribe el "y" lógico en Python?', opciones: ['and', '&&', '&', 'y'], correcta: 0 },
            { tipo: 'elegir', enunciado: '¿Qué muestra `print(True or False)`?', opciones: ['True', 'False'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Entra solo si tiene entrada y además es mayor.', codigo: 'tiene_entrada = True\nes_mayor = True\nprint(tiene_entrada __ es_mayor)', fichas: ['and', 'or', 'not', '&&'], respuesta: ['and'] },
            { tipo: 'codigo', enunciado: 'Mostrá lo contrario de `llueve` usando `not`.', inicial: 'llueve = True\nprint(llueve)\n', solucion: 'llueve = True\nprint(not llueve)', salida: 'False' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'print(not (2 > 1))', opciones: ['False', 'True', 'Error', '1'], correcta: 0 },
          ],
        },
      ],
    },
    {
      id: 'bucles',
      titulo: 'Repetir',
      descripcion: 'Bucles for y while, y listas.',
      lecciones: [
        {
          titulo: 'for y range',
          intro: '`for i in range(3):` repite el bloque con i = 0, 1 y 2. `range(a, b)` no incluye b.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Cuántas veces muestra "hola"?', codigo: 'for i in range(3):\n    print("hola")', opciones: ['3', '2', '4', 'Infinitas'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Completá el bucle.', codigo: 'for i __ range(5):\n    print(i)', fichas: ['in', 'of', '=', 'from'], respuesta: ['in'] },
            { tipo: 'codigo', enunciado: 'Mostrá los números del 1 al 5 con `for` y `range`.', inicial: '# range(inicio, fin) no incluye el fin\n', solucion: 'for i in range(1, 6):\n    print(i)', salida: '1\n2\n3\n4\n5', pista: 'range(1, 6)' },
            { tipo: 'elegir', enunciado: '¿Qué números genera `range(2, 5)`?', opciones: ['2, 3, 4', '2, 3, 4, 5', '3, 4, 5', '2 y 5'], correcta: 0 },
            { tipo: 'ordenar', enunciado: 'Ordená el programa que suma 1 + 2 + 3.', lineas: ['total = 0', 'for n in range(1, 4):', '    total = total + n', 'print(total)'] },
          ],
        },
        {
          titulo: 'while',
          intro: '`while condición:` repite mientras se cumpla. Cambiá algo adentro para que termine.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Cuándo se detiene un `while`?', opciones: ['Cuando la condición es falsa', 'Cuando la condición es verdadera', 'Después de 10 vueltas', 'Nunca'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Completá el bucle.', codigo: 'n = 3\n__ n > 0:\n    print(n)\n    n -= 1', fichas: ['while', 'if', 'for', 'loop'], respuesta: ['while'] },
            { tipo: 'codigo', enunciado: 'Con `while`, mostrá una cuenta regresiva de 3 a 1.', inicial: 'n = 3\n', solucion: 'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1', salida: '3\n2\n1' },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'x = 1\nwhile x < 20:\n    x = x * 2\nprint(x)', opciones: ['32', '16', '20', '64'], correcta: 0 },
            { tipo: 'ordenar', enunciado: 'Ordená para que muestre 3.', lineas: ['intentos = 0', 'while intentos < 3:', '    intentos += 1', 'print(intentos)'] },
          ],
        },
        {
          titulo: 'Listas',
          intro: 'Una lista guarda varios valores en orden: `["a", "b"]`. El índice 0 es el primero y -1 el último.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Cómo se crea una lista?', opciones: ['[1, 2, 3]', '{1: 2, 3: 4}', '(1; 2; 3)', '<1, 2, 3>'], correcta: 0 },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'frutas = ["pera", "uva", "kiwi"]\nprint(frutas[-1])', opciones: ['kiwi', 'pera', 'uva', 'Error'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Agregá el 10 al final de la lista.', codigo: 'notas = [7, 9]\nnotas.__(10)\nprint(len(notas))', fichas: ['append', 'push', 'add', 'insert_end'], respuesta: ['append'] },
            { tipo: 'codigo', enunciado: 'Mostrá cuántos elementos tiene `colores` usando `len`.', inicial: 'colores = ["rojo", "verde", "azul", "negro"]\nprint(colores)\n', solucion: 'colores = ["rojo", "verde", "azul", "negro"]\nprint(len(colores))', salida: '4' },
            { tipo: 'codigo', enunciado: 'Recorré `nombres` y mostrá cada uno.', inicial: 'nombres = ["Ana", "Luis", "Sol"]\n', solucion: 'nombres = ["Ana", "Luis", "Sol"]\nfor n in nombres:\n    print(n)', salida: 'Ana\nLuis\nSol' },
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
          titulo: 'Definir con def',
          intro: '`def nombre():` define una función. Se ejecuta recién cuando la llamás con `nombre()`.',
          ejercicios: [
            { tipo: 'completar', enunciado: 'Definí la función.', codigo: '__ saludar():\n    print("Hola")\n\nsaludar()', fichas: ['def', 'function', 'func', 'fn'], respuesta: ['def'] },
            { tipo: 'ordenar', enunciado: 'Ordená: definir la función y después llamarla.', lineas: ['def saludar():', '    print("Hola")', 'saludar()'] },
            { tipo: 'elegir', enunciado: '¿Qué pasa si definís una función y no la llamás?', opciones: ['No se ejecuta', 'Se ejecuta sola', 'Da un error', 'Se ejecuta dos veces'], correcta: 0 },
            { tipo: 'codigo', enunciado: 'Definí `aplaudir()` que muestre `👏` y llamala dos veces.', inicial: 'def aplaudir():\n    pass\n', solucion: 'def aplaudir():\n    print("👏")\n\naplaudir()\naplaudir()', salida: '👏\n👏' },
            { tipo: 'elegir', enunciado: '¿Qué palabra deja un bloque vacío sin dar error?', opciones: ['pass', 'skip', 'empty', 'null'], correcta: 0 },
          ],
        },
        {
          titulo: 'Parámetros y return',
          intro: 'Los parámetros van entre paréntesis. `return` devuelve el resultado.',
          ejercicios: [
            { tipo: 'completar', enunciado: 'Hacé que la función devuelva el doble.', codigo: 'def doble(n):\n    __ n * 2\n\nprint(doble(4))', fichas: ['return', 'print', 'give', 'send'], respuesta: ['return'] },
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'def sumar(a, b):\n    return a + b\n\nprint(sumar(2, 3))', opciones: ['5', '23', 'a + b', 'None'], correcta: 0 },
            { tipo: 'codigo', enunciado: 'Escribí `cuadrado(n)` que devuelva n por n y mostrá `cuadrado(6)`.', inicial: 'def cuadrado(n):\n    pass\n\nprint(cuadrado(6))\n', solucion: 'def cuadrado(n):\n    return n * n\n\nprint(cuadrado(6))', salida: '36' },
            { tipo: 'elegir', enunciado: '¿Qué devuelve una función que no tiene `return`?', opciones: ['None', '0', 'False', 'Un error'], correcta: 0 },
            { tipo: 'ordenar', enunciado: 'Ordená la función que saluda por nombre.', lineas: ['def saludo(nombre):', '    return "Hola " + nombre', 'print(saludo("Ada"))'] },
          ],
        },
        {
          titulo: 'Comprensiones',
          intro: 'Una comprensión arma una lista en una línea: `[n * 2 for n in numeros]`.',
          ejercicios: [
            { tipo: 'elegir', enunciado: '¿Qué muestra este código?', codigo: 'print([n * 2 for n in [1, 2, 3]])', opciones: ['[2, 4, 6]', '[1, 2, 3]', '12', '[2, 4, 6, 8]'], correcta: 0 },
            { tipo: 'completar', enunciado: 'Quedate solo con los pares.', codigo: 'pares = [n for n in range(10) __ n % 2 == 0]\nprint(pares)', fichas: ['if', 'where', 'and', 'when'], respuesta: ['if'] },
            { tipo: 'codigo', enunciado: 'Con una comprensión, armá la lista de los cuadrados de 1 a 4 y mostrala.', inicial: 'cuadrados = []\nprint(cuadrados)\n', solucion: 'cuadrados = [n * n for n in range(1, 5)]\nprint(cuadrados)', salida: '[1, 4, 9, 16]' },
            { tipo: 'codigo', enunciado: 'Sumá los precios con `sum` y mostrá el total.', inicial: 'precios = [100, 250, 50]\ntotal = 0\nprint(total)\n', solucion: 'precios = [100, 250, 50]\nprint(sum(precios))', salida: '400' },
            { tipo: 'elegir', enunciado: '¿Qué devuelve `len("hola")`?', opciones: ['4', '"hola"', '3', 'None'], correcta: 0 },
          ],
        },
      ],
    },
  ],
};
