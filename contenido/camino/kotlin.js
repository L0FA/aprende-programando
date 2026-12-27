import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'kotlin',
  nombre: 'Kotlin',
  corto: 'Kt',
  color: '#7f52ff',
  ejecuta: null,
  descripcion: 'Moderno y conciso, el lenguaje oficial para apps de Android.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'Funciones, val/var y nulos.',
      lecciones: [
        {
          titulo: 'Hola, Kotlin',
          intro: 'El programa arranca en `fun main()`. `$nombre` mete una variable dentro de un texto.',
          ejercicios: [
            completar('Mostrá el mensaje.', 'fun main() {\n    __("Hola mundo")\n}', ['println', 'print_line', 'System.out', 'echo'], ['println']),
            elegir('¿Con qué palabra se declara una función?', ['fun', 'func', 'function', 'def']),
            elegir('¿Para qué se usa mucho Kotlin?', ['Apps de Android', 'Hojas de estilo', 'Bases de datos', 'Macros de Excel']),
            completar('Meté el nombre en el saludo.', 'val nombre = "Ada"\nprintln("Hola __nombre")', ['$', '#', '@', '&'], ['$']),
            ordenar('Ordená el programa.', ['fun main() {', '    val edad = 30', '    println(edad)', '}']),
          ],
        },
        {
          titulo: 'val, var y nulos',
          intro: '`val` no se reasigna; `var` sí. Un tipo con `?` acepta `null`.',
          ejercicios: [
            elegir('¿Qué diferencia hay entre `val` y `var`?', ['val no se puede reasignar; var sí', 'Ninguna', 'var no se puede reasignar', 'val es solo para números']),
            completar('Declará un contador que va a cambiar.', '__ contador = 0\ncontador += 1', ['var', 'val', 'let', 'const'], ['var']),
            completar('Permití que el apodo sea nulo.', 'var apodo: String__ = null', ['?', '!', '*', '#'], ['?']),
            elegir('¿Qué hace `apodo ?: "anónimo"`?', ['Usa "anónimo" si apodo es nulo', 'Compara apodo con "anónimo"', 'Lanza un error', 'Convierte apodo en texto']),
            completar('Creá una lista.', 'val notas = __(7, 9, 10)', ['listOf', 'list', 'newList', 'makeList'], ['listOf']),
          ],
        },
        {
          titulo: 'Control y clases',
          intro: '`when` reemplaza al switch y los rangos se escriben `1..3`. Las `data class` guardan datos.',
          ejercicios: [
            ordenar('Ordená el bucle que muestra 1, 2 y 3.', ['for (i in 1..3) {', '    println(i)', '}']),
            completar('Cubrí el resto de los casos.', 'when (dia) {\n    1 -> println("Lunes")\n    __ -> println("Otro")\n}', ['else', 'default', '_', 'otherwise'], ['else']),
            elegir('¿Qué es una `data class`?', ['Una clase para guardar datos, con equals y toString ya hechos', 'Una base de datos', 'Una clase sin métodos', 'Un archivo JSON']),
            completar('Indicá el tipo que devuelve.', 'fun doble(n: Int)__ Int = n * 2', [':', '->', '=>', 'as'], [':']),
            elegir('¿Kotlin puede usar librerías de Java?', ['Sí', 'No', 'Solo en Android', 'Solo las de Google']),
          ],
        },
      ],
    },
  ],
};
