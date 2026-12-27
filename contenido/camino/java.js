import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'java',
  nombre: 'Java',
  corto: 'Java',
  color: '#e76f00',
  ejecuta: null,
  descripcion: 'Robusto y muy pedido en empresas: sistemas grandes, servidores y Android.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'Estructura, variables y control de flujo.',
      lecciones: [
        {
          titulo: 'Hola, Java',
          intro: 'Todo programa Java vive en una clase y arranca en el método `main`. Cada instrucción termina con `;`.',
          ejercicios: [
            completar('Mostrá el mensaje con salto de línea.', 'System.out.__("Hola mundo");', ['println', 'print_line', 'log', 'echo'], ['println']),
            elegir('¿Con qué termina cada instrucción en Java?', ['Punto y coma', 'Punto', 'Dos puntos', 'Con nada']),
            ordenar('Ordená el programa.', ['public class Main {', '  public static void main(String[] args) {', '    System.out.println("Hola");', '  }', '}']),
            elegir('¿Dónde empieza a ejecutarse un programa Java?', ['En el método main', 'En la primera clase del archivo', 'En el constructor', 'En el import']),
            elegir('¿Java distingue mayúsculas de minúsculas?', ['Sí: Main y main son distintos', 'No', 'Solo en los textos', 'Solo en los números']),
          ],
        },
        {
          titulo: 'Variables y tipos',
          intro: 'En Java cada variable tiene un tipo: `int`, `double`, `boolean`, `String`…',
          ejercicios: [
            completar('Declará un entero.', '__ edad = 30;', ['int', 'let', 'integer', 'número'], ['int']),
            elegir('¿Qué tipo guarda texto?', ['String', 'char', 'text', 'str']),
            completar('Escribí el precio con decimales.', 'double precio = 19__99;', ['.', ',', ':', ';'], ['.']),
            elegir('¿De qué tipo es `true`?', ['boolean', 'bool', 'bit', 'Bool']),
            elegir('¿Qué palabra hace que una variable no se pueda cambiar?', ['final', 'const', 'static', 'fixed']),
          ],
        },
        {
          titulo: 'Condiciones y bucles',
          intro: '`if`/`else`, `for`, `while` y `switch` funcionan parecido a JavaScript, pero con tipos.',
          ejercicios: [
            completar('Completá la alternativa.', 'if (nota >= 6) {\n  System.out.println("Aprobado");\n} __ {\n  System.out.println("Desaprobado");\n}', ['else', 'elif', 'otherwise', 'then'], ['else']),
            ordenar('Ordená el bucle que muestra 1, 2 y 3.', ['for (int i = 1; i <= 3; i++) {', '  System.out.println(i);', '}']),
            elegir('¿Cómo se comparan dos String por su contenido?', ['a.equals(b)', 'a == b', 'a = b', 'a.same(b)']),
            completar('Repetí mientras queden intentos.', '__ (intentos > 0) {\n  intentos--;\n}', ['while', 'loop', 'until', 'repeat'], ['while']),
            elegir('¿Qué estructura elige entre muchos casos de un mismo valor?', ['switch', 'select', 'case-of', 'match-all']),
          ],
        },
      ],
    },
  ],
};
