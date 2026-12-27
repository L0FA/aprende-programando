import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'csharp',
  nombre: 'C#',
  corto: 'C#',
  color: '#68217a',
  ejecuta: null,
  descripcion: 'El lenguaje de .NET y de Unity: aplicaciones, servidores y videojuegos.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'Salida, variables y control de flujo.',
      lecciones: [
        {
          titulo: 'Hola, C#',
          intro: '`Console.WriteLine(...)` muestra una línea. Cada instrucción termina con `;`.',
          ejercicios: [
            completar('Mostrá el mensaje.', 'Console.__("Hola mundo");', ['WriteLine', 'PrintLine', 'Log', 'Echo'], ['WriteLine']),
            elegir('¿Sobre qué plataforma corre C#?', ['.NET', 'La JVM de Java', 'Node.js', 'Solo navegadores']),
            elegir('¿Con qué termina cada instrucción?', ['Punto y coma', 'Coma', 'Dos puntos', 'Con nada']),
            ordenar('Ordená para que muestre Hola y después Chau.', ['using System;', 'Console.WriteLine("Hola");', 'Console.WriteLine("Chau");']),
            elegir('¿Qué motor de videojuegos muy usado se programa en C#?', ['Unity', 'Pygame', 'Phaser', 'Love2D']),
          ],
        },
        {
          titulo: 'Variables',
          intro: 'Podés escribir el tipo (`int`, `string`, `bool`) o usar `var` para que lo deduzca.',
          ejercicios: [
            completar('Declará un texto.', '__ nombre = "Ada";', ['string', 'str', 'text', 'let'], ['string']),
            elegir('¿Qué palabra deja que el compilador deduzca el tipo?', ['var', 'auto', 'let', 'any']),
            completar('Insertá la variable dentro del texto.', 'Console.WriteLine(__"Hola {nombre}");', ['$', '@', '#', '%'], ['$']),
            elegir('¿Qué tipo conviene para dinero, sin errores de redondeo?', ['decimal', 'int', 'float', 'char']),
            elegir('¿De qué tipo es `true`?', ['bool', 'boolean', 'bit', 'Bool[]']),
          ],
        },
        {
          titulo: 'Control y colecciones',
          intro: '`foreach` recorre colecciones como `List<int>`, que crecen al agregar elementos.',
          ejercicios: [
            completar('Recorré la lista.', 'foreach (var n __ numeros)\n{\n    Console.WriteLine(n);\n}', ['in', 'of', 'from', 'at'], ['in']),
            ordenar('Ordená el bucle que muestra 0, 1 y 2.', ['for (int i = 0; i < 3; i++)', '{', '    Console.WriteLine(i);', '}']),
            elegir('¿Qué colección crece a medida que agregás elementos?', ['List<int>', 'int[] de tamaño fijo', 'const int', 'string']),
            completar('Completá la alternativa.', 'if (edad >= 18)\n{\n    Console.WriteLine("Mayor");\n}\n__\n{\n    Console.WriteLine("Menor");\n}', ['else', 'elif', 'otherwise', 'default'], ['else']),
            elegir('¿Qué operador compara si dos valores son iguales?', ['==', '=', '===', 'equals']),
          ],
        },
      ],
    },
  ],
};
