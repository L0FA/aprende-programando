import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'ruby',
  nombre: 'Ruby',
  corto: 'Rb',
  color: '#cc342d',
  ejecuta: null,
  descripcion: 'Pensado para que programar sea agradable; famoso por Ruby on Rails.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'puts, colecciones y métodos.',
      lecciones: [
        {
          titulo: 'Hola, Ruby',
          intro: '`puts` muestra un texto con salto de línea. `#{...}` mete un valor dentro de un texto.',
          ejercicios: [
            completar('Mostrá el mensaje.', '__ "Hola mundo"', ['puts', 'print_line', 'echo', 'console.log'], ['puts']),
            elegir('¿Qué agrega `puts` al final del texto?', ['Un salto de línea', 'Un punto', 'Nada', 'Un espacio']),
            completar('Meté el nombre en el saludo.', 'nombre = "Ada"\nputs "Hola #{__}"', ['nombre', '$nombre', '@@nombre', '{nombre}'], ['nombre']),
            ordenar('Ordená para que muestre 31.', ['edad = 30', 'edad += 1', 'puts edad']),
            elegir('¿Hace falta punto y coma al final de cada línea en Ruby?', ['No', 'Sí, siempre', 'Solo en los métodos', 'Solo al final del archivo']),
          ],
        },
        {
          titulo: 'Colecciones',
          intro: 'Arrays (`[1, 2]`) y hashes (`{ nombre: "Ada" }`). `each` los recorre con un bloque.',
          ejercicios: [
            elegir('¿Cómo se crea un array?', ['[1, 2, 3]', '{1, 2, 3}', 'array(1, 2, 3)', '(1 2 3)']),
            completar('Agregá el 10 al final.', 'notas = [7, 9]\nnotas __ 10', ['<<', '>>', '+', '=='], ['<<']),
            completar('Recorré el array.', '[1, 2, 3].__ do |n|\n  puts n\nend', ['each', 'for', 'loop', 'all'], ['each']),
            elegir('¿Qué es `:nombre`?', ['Un símbolo', 'Un comentario', 'Un texto vacío', 'Un error']),
            elegir('¿Cómo se crea un hash?', ['{ nombre: "Ada" }', '[nombre: "Ada"]', '(nombre => "Ada")', '<nombre="Ada">']),
          ],
        },
        {
          titulo: 'Métodos y condiciones',
          intro: 'Los métodos se definen con `def` y terminan en `end`. Devuelven su última expresión.',
          ejercicios: [
            completar('Definí el método.', '__ saludar(nombre)\n  "Hola #{nombre}"\nend', ['def', 'function', 'fn', 'method'], ['def']),
            elegir('¿Qué devuelve un método de Ruby que no tiene `return`?', ['El valor de su última expresión', 'Siempre nil', '0', 'Un error']),
            ordenar('Ordená la condición.', ['if nota >= 6', '  puts "Aprobado"', 'else', '  puts "Desaprobado"', 'end']),
            elegir('¿Qué framework web hizo famoso a Ruby?', ['Ruby on Rails', 'Django', 'Laravel', 'Spring']),
            completar('Repetí tres veces.', '3.__ { puts "hola" }', ['times', 'each', 'repeat', 'loop'], ['times']),
          ],
        },
      ],
    },
  ],
};
