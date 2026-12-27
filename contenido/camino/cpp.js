import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'cpp',
  nombre: 'C++',
  corto: 'C++',
  color: '#00599c',
  ejecuta: null,
  descripcion: 'Potencia y control: motores de videojuegos, programas de escritorio y sistemas exigentes.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'Salida, tipos modernos y clases.',
      lecciones: [
        {
          titulo: 'Hola, C++',
          intro: '`std::cout << ...` muestra datos y `std::cin >> ...` los lee del teclado.',
          ejercicios: [
            completar('Mostrá el mensaje.', 'std::cout __ "Hola mundo" << std::endl;', ['<<', '>>', '->', '::'], ['<<']),
            completar('Incluí la librería de entrada y salida.', '#include <__>', ['iostream', 'stdio', 'console', 'print'], ['iostream']),
            elegir('¿Qué hace `std::endl`?', ['Termina la línea', 'Termina el programa', 'Borra la pantalla', 'Lee del teclado']),
            elegir('¿Qué operador se usa con `std::cin` para leer?', ['>>', '<<', '=>', '<-']),
            ordenar('Ordená el programa.', ['#include <iostream>', 'int main() {', '    std::cout << "Hola";', '    return 0;', '}']),
          ],
        },
        {
          titulo: 'Tipos modernos',
          intro: '`std::string` guarda textos, `std::vector` es una lista que crece y `auto` deduce el tipo.',
          ejercicios: [
            completar('Declará un texto.', 'std::__ nombre = "Ada";', ['string', 'text', 'str', 'char'], ['string']),
            elegir('¿Qué palabra deduce el tipo automáticamente?', ['auto', 'var', 'let', 'any']),
            completar('Agregá el 10 al final del vector.', 'std::vector<int> notas;\nnotas.__(10);', ['push_back', 'push', 'append', 'add'], ['push_back']),
            elegir('¿Qué es `int& r = x;`?', ['Otro nombre para la misma variable x', 'Una copia de x', 'Un puntero nulo', 'Un error']),
            elegir('¿C++ puede usar código escrito en C?', ['Sí, en gran medida', 'No, nunca', 'Solo en Windows', 'Solo a través de Python']),
          ],
        },
        {
          titulo: 'Clases',
          intro: 'Una clase agrupa datos y funciones. Al crear un objeto se ejecuta su constructor.',
          ejercicios: [
            ordenar('Ordená la clase.', ['class Perro {', 'public:', '    void ladrar() { std::cout << "Guau"; }', '};']),
            elegir('¿Con qué termina la definición de una clase?', ['}; (llave y punto y coma)', '} (solo la llave)', 'end;', 'Un punto']),
            completar('Llamá al método del objeto.', 'Perro p;\np__ladrar();', ['.', '->', '::', '#'], ['.']),
            elegir('¿Qué se ejecuta al crear un objeto?', ['El constructor', 'El destructor', 'main', 'Nada']),
            completar('Recorré el vector.', 'for (int n __ notas) {\n    std::cout << n;\n}', [':', 'in', 'of', '='], [':']),
          ],
        },
      ],
    },
  ],
};
