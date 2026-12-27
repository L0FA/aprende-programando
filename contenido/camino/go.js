import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'go',
  nombre: 'Go',
  corto: 'Go',
  color: '#00add8',
  ejecuta: null,
  descripcion: 'Simple y rápido, pensado para servidores y herramientas en la nube.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'Paquetes, variables, slices y errores.',
      lecciones: [
        {
          titulo: 'Hola, Go',
          intro: 'Todo archivo pertenece a un paquete. El programa arranca en `func main()` del paquete `main`.',
          ejercicios: [
            completar('Mostrá el mensaje.', 'fmt.__("Hola mundo")', ['Println', 'println!', 'Print_line', 'log'], ['Println']),
            ordenar('Ordená el programa.', ['package main', 'import "fmt"', 'func main() {', '    fmt.Println("Hola")', '}']),
            elegir('¿De qué paquete es `Println`?', ['fmt', 'io', 'print', 'os']),
            elegir('¿Con qué palabra se declara una función en Go?', ['func', 'function', 'def', 'fn']),
            elegir('¿Hace falta escribir punto y coma al final de cada línea?', ['No, Go los agrega solo', 'Sí, siempre', 'Solo en main', 'Solo en los if']),
          ],
        },
        {
          titulo: 'Variables y slices',
          intro: '`x := valor` declara y asigna. Un slice (`[]int`) es una lista que crece con `append`.',
          ejercicios: [
            completar('Declará y asigná en un paso.', 'nombre __ "Ada"', [':=', '=', '==', '<-'], [':=']),
            elegir('¿Qué pasa si declarás una variable y no la usás?', ['No compila', 'Nada', 'Se borra sola', 'Avisa pero compila']),
            completar('Indicá el tipo entero.', 'var edad __ = 30', ['int', 'integer', 'number', 'Int'], ['int']),
            elegir('¿Cómo se crea un slice de enteros?', ['[]int{1, 2, 3}', 'int[]{1, 2, 3}', '[1, 2, 3]int', 'list(1, 2, 3)']),
            completar('Agregá el 10.', 'notas = __(notas, 10)', ['append', 'push', 'add', 'insert'], ['append']),
          ],
        },
        {
          titulo: 'Bucles y errores',
          intro: 'Go tiene un solo bucle, `for`. Los errores se devuelven como un valor más.',
          ejercicios: [
            elegir('¿Cuántos tipos de bucle tiene Go?', ['Uno: for', 'Dos: for y while', 'Tres', 'Ninguno']),
            ordenar('Ordená el bucle que muestra 0, 1 y 2.', ['for i := 0; i < 3; i++ {', '    fmt.Println(i)', '}']),
            completar('Recorré el slice.', 'for _, n := __ notas {\n    fmt.Println(n)\n}', ['range', 'in', 'of', 'each'], ['range']),
            elegir('¿Cómo avisa un error una función en Go?', ['Lo devuelve como último valor', 'Con throw', 'Con raise', 'Go no tiene errores']),
            completar('Revisá si hubo error.', 'if err __ nil {\n    return err\n}', ['!=', '==', '<>', 'is not'], ['!=']),
          ],
        },
      ],
    },
  ],
};
