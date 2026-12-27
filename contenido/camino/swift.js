import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'swift',
  nombre: 'Swift',
  corto: 'Sw',
  color: '#f05138',
  ejecuta: null,
  descripcion: 'El lenguaje de Apple para apps de iPhone, iPad y Mac.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'let/var, opcionales y funciones.',
      lecciones: [
        {
          titulo: 'Hola, Swift',
          intro: '`print(...)` muestra un texto. `\\(variable)` mete un valor dentro de un texto.',
          ejercicios: [
            completar('Mostrá el mensaje.', '__("Hola mundo")', ['print', 'println', 'echo', 'say'], ['print']),
            elegir('¿Para qué se usa principalmente Swift?', ['Apps de iPhone, iPad y Mac', 'Apps de Android', 'Hojas de estilo', 'Bases de datos']),
            completar('Meté el nombre en el saludo.', 'let nombre = "Ada"\nprint("Hola \\(__)")', ['nombre', '$nombre', '{nombre}', '#nombre'], ['nombre']),
            elegir('¿Qué diferencia hay entre `let` y `var`?', ['let es constante; var se puede cambiar', 'Ninguna', 'var es constante', 'let es solo para textos']),
            ordenar('Ordená para que muestre 2.', ['var vidas = 3', 'vidas -= 1', 'print(vidas)']),
          ],
        },
        {
          titulo: 'Tipos y opcionales',
          intro: 'Un opcional (`String?`) puede tener un valor o `nil`. `if let` lo abre de forma segura.',
          ejercicios: [
            completar('Indicá el tipo.', 'var edad__ Int = 30', [':', '=', '->', 'as'], [':']),
            completar('Permití que el apodo sea nil.', 'var apodo: String__ = nil', ['?', '!', '*', '&'], ['?']),
            elegir('¿Cómo se saca el valor de un opcional de forma segura?', ['if let valor = opcional { ... }', 'opcional!', 'opcional.value()', 'unwrap(opcional)']),
            completar('Agregá el 10 al final.', 'var notas = [7, 9]\nnotas.__(10)', ['append', 'push', 'add', 'insert'], ['append']),
            elegir('¿Qué es `[String: Int]`?', ['Un diccionario de textos a números', 'Un array de textos', 'Un error', 'Una tupla']),
          ],
        },
        {
          titulo: 'Control y funciones',
          intro: 'Las funciones indican lo que devuelven con `->`. `1...3` es un rango que incluye el 3.',
          ejercicios: [
            ordenar('Ordená el bucle que muestra 1, 2 y 3.', ['for i in 1...3 {', '    print(i)', '}']),
            completar('Indicá qué devuelve la función.', 'func doble(_ n: Int) __ Int {\n    return n * 2\n}', ['->', ':', '=>', 'as'], ['->']),
            elegir('¿Qué números incluye el rango `1...3`?', ['1, 2 y 3', '1 y 2', '2 y 3', 'Solo 1 y 3']),
            completar('Cubrí el resto de los casos.', 'switch dia {\ncase 1:\n    print("Lunes")\n__:\n    print("Otro")\n}', ['default', 'else', '_', 'otherwise'], ['default']),
            elegir('¿Con qué framework se arman interfaces modernas en Swift?', ['SwiftUI', 'React', 'Flutter', 'Tailwind']),
          ],
        },
      ],
    },
  ],
};
