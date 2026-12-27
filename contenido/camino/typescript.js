import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'typescript',
  nombre: 'TypeScript',
  corto: 'TS',
  color: '#3178c6',
  ejecuta: null,
  descripcion: 'JavaScript con tipos: encuentra errores antes de ejecutar y hace el código más fácil de mantener.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Tipos',
      descripcion: 'Tipos básicos, interfaces y funciones tipadas.',
      lecciones: [
        {
          titulo: 'Tipos básicos',
          intro: 'El tipo va después del nombre y dos puntos: `let edad: number = 30;`.',
          ejercicios: [
            elegir('¿Qué le agrega TypeScript a JavaScript?', ['Tipos que se revisan antes de ejecutar', 'Un navegador nuevo', 'Una base de datos', 'Estilos']),
            completar('Indicá que `edad` es un número.', 'let edad__ number = 30;', [':', '=', '->', 'as'], [':']),
            elegir('¿De qué tipo es `"hola"`?', ['string', 'String[]', 'text', 'char']),
            elegir('¿Qué pasa con `let n: number = "5";`?', ['Error de tipos al compilar', 'Funciona igual', 'n vale 5', 'Se convierte a número solo']),
            completar('Declará una lista de números.', 'const notas: __ = [7, 9, 10];', ['number[]', 'number', 'array', 'list'], ['number[]']),
          ],
        },
        {
          titulo: 'Interfaces y tipos',
          intro: 'Una `interface` describe la forma de un objeto. `type` crea alias y uniones como `"a" | "b"`.',
          ejercicios: [
            ordenar('Ordená: definí la interfaz y después usala.', ['interface Usuario {', '  nombre: string;', '}', 'const u: Usuario = { nombre: "Ada" };']),
            completar('Hacé opcional el teléfono.', 'interface Contacto {\n  nombre: string;\n  telefono__: string;\n}', ['?', '!', '*', '#'], ['?']),
            elegir('¿Para qué sirve una interface?', ['Describe la forma de un objeto', 'Crea un objeto nuevo', 'Importa un módulo', 'Define un estilo']),
            elegir('¿Qué palabra define un alias de tipo?', ['type', 'alias', 'def', 'typedef']),
            completar('Un estado que solo puede tener uno de tres valores.', 'type Estado = "activo" __ "pausado" | "baja";', ['|', '&', '||', 'or'], ['|']),
          ],
        },
        {
          titulo: 'Funciones tipadas',
          intro: 'Se tipan los parámetros y lo que devuelve: `function f(a: number): number`. Los genéricos (`<T>`) reciben un tipo.',
          ejercicios: [
            completar('Indicá qué devuelve la función.', 'function sumar(a: number, b: number)__ number {\n  return a + b;\n}', [':', '=>', '->', '='], [':']),
            elegir('¿Qué tipo de retorno tiene una función que no devuelve nada?', ['void', 'null', 'never', 'empty']),
            elegir('¿Qué es un genérico como `Array<T>`?', ['Un tipo que recibe otro tipo como parámetro', 'Una clase abstracta', 'Un error', 'Un tipo que no se revisa']),
            completar('Devolvé el mismo tipo que tienen los elementos.', 'function primero<T>(lista: T[]): __ {\n  return lista[0];\n}', ['T', 'T[]', 'any[]', 'void'], ['T']),
            elegir('¿Qué tipo apaga la revisión y conviene evitar?', ['any', 'unknown', 'never', 'object']),
          ],
        },
      ],
    },
  ],
};
