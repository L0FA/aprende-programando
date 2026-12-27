import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'c',
  nombre: 'C',
  corto: 'C',
  color: '#5b7bb0',
  ejecuta: null,
  descripcion: 'La base de casi todo: sistemas operativos, microcontroladores y programas muy rápidos.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'printf, tipos y punteros.',
      lecciones: [
        {
          titulo: 'Hola, C',
          intro: 'Un programa en C arranca en `main`. `printf` viene de la librería `stdio.h`.',
          ejercicios: [
            completar('Terminá el mensaje con un salto de línea.', 'printf("Hola mundo__");', ['\\n', '/n', '\\t', 'nl'], ['\\n']),
            completar('Incluí la librería de entrada y salida.', '#include <__>', ['stdio.h', 'iostream', 'stdlib', 'print.h'], ['stdio.h']),
            ordenar('Ordená el programa.', ['#include <stdio.h>', 'int main(void) {', '    printf("Hola\\n");', '    return 0;', '}']),
            elegir('¿Qué devuelve `main` cuando todo salió bien?', ['0', '1', '-1', 'true']),
            elegir('¿Cómo se ejecuta un programa en C?', ['Se compila a código de máquina y después se corre', 'Lo interpreta el navegador', 'Se ejecuta dentro de Python', 'No hace falta compilarlo']),
          ],
        },
        {
          titulo: 'Tipos y printf',
          intro: '`int`, `double` y `char` son tipos básicos. En `printf`, `%d` muestra un entero y `%f` un decimal.',
          ejercicios: [
            elegir('¿Qué tipo guarda un número entero?', ['int', 'integer', 'num', 'whole']),
            completar('Mostrá la edad.', 'int edad = 30;\nprintf("%__\\n", edad);', ['d', 's', 'f', 'c'], ['d']),
            elegir('¿Qué formato de printf muestra un double?', ['%f', '%d', '%s', '%c']),
            elegir("¿Qué tipo guarda un solo carácter como 'a'?", ['char', 'string', 'letter', 'byte']),
            completar('Declará una constante.', '__ int MAXIMO = 100;', ['const', 'final', 'let', 'fixed'], ['const']),
          ],
        },
        {
          titulo: 'Bucles y punteros',
          intro: 'Un puntero guarda la dirección de memoria de otra variable. `&x` es la dirección de x.',
          ejercicios: [
            ordenar('Ordená el bucle que muestra 0, 1 y 2.', ['for (int i = 0; i < 3; i++) {', '    printf("%d\\n", i);', '}']),
            elegir('¿Qué guarda un puntero?', ['Una dirección de memoria', 'Un texto', 'Una función nueva', 'Un número decimal']),
            completar('Guardá en `p` la dirección de `x`.', 'int x = 5;\nint *p = __x;', ['&', '*', '#', '@'], ['&']),
            elegir('¿Cómo se marca el final de un texto en C?', ["Con el carácter '\\0'", 'Con un punto', 'Con punto y coma', 'No se marca']),
            completar('Restale 1 a `n` en cada vuelta.', 'while (n > 0) {\n    n__;\n}', ['--', '++', '**', '//'], ['--']),
          ],
        },
      ],
    },
  ],
};
