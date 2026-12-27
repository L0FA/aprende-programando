import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'rust',
  nombre: 'Rust',
  corto: 'Rs',
  color: '#ce422b',
  ejecuta: null,
  descripcion: 'Rápido como C pero seguro: el compilador te frena los errores de memoria.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'Macros, mutabilidad y propiedad.',
      lecciones: [
        {
          titulo: 'Hola, Rust',
          intro: 'El programa arranca en `fn main()`. `println!` es una macro (por eso lleva `!`).',
          ejercicios: [
            completar('Mostrá el mensaje.', '__("Hola mundo");', ['println!', 'println', 'print', 'echo!'], ['println!']),
            elegir('¿Qué indica el `!` en `println!`?', ['Que es una macro', 'Que es urgente', 'Que niega el valor', 'Que es privado']),
            ordenar('Ordená el programa.', ['fn main() {', '    println!("Hola");', '}']),
            elegir('¿Con qué herramienta se crea y compila un proyecto de Rust?', ['cargo', 'npm', 'pip', 'gradle']),
            elegir('¿Qué promete Rust?', ['Seguridad de memoria sin recolector de basura', 'Correr solo en navegadores', 'No tener tipos', 'Ser interpretado']),
          ],
        },
        {
          titulo: 'Variables',
          intro: 'Las variables son inmutables salvo que uses `mut`. El tipo se escribe después de `:`.',
          ejercicios: [
            elegir('¿Las variables en Rust se pueden cambiar por defecto?', ['No, son inmutables', 'Sí, siempre', 'Solo los números', 'Solo dentro de main']),
            completar('Hacé que el contador se pueda cambiar.', 'let __ contador = 0;\ncontador += 1;', ['mut', 'var', 'const', 'muta'], ['mut']),
            completar('Indicá el tipo.', 'let edad__ u32 = 30;', [':', '=', '->', 'as'], [':']),
            elegir('¿Qué muestra `{}` en `println!("Hola {}", nombre)`?', ['El valor de nombre', 'Un objeto vacío', 'Un error', 'Las llaves tal cual']),
            elegir('¿Qué tipo es un texto propio que puede crecer?', ['String', '&str', 'char', 'text']),
          ],
        },
        {
          titulo: 'Propiedad y match',
          intro: 'Cada valor tiene un dueño. Con `&` lo prestás sin cederlo. `match` cubre todos los casos.',
          ejercicios: [
            elegir('Después de `let b = a;` con un String, ¿qué pasa con `a`?', ['Ya no se puede usar: el valor pasó a b', 'Sigue igual, se copió el texto', 'Se vacía pero se puede usar', 'Es un error de sintaxis']),
            completar('Prestá el valor sin cederlo.', 'mostrar(__nombre);', ['&', '*', 'mut', '@'], ['&']),
            completar('Cubrí el resto de los casos.', 'match numero {\n    1 => println!("uno"),\n    __ => println!("otro"),\n}', ['_', 'default', 'else', '*'], ['_']),
            elegir('¿Qué tipo representa un valor que puede faltar?', ['Option', 'Maybe', 'Null', 'Nullable']),
            ordenar('Ordená el bucle que muestra 1, 2 y 3.', ['for i in 1..4 {', '    println!("{}", i);', '}']),
          ],
        },
      ],
    },
  ],
};
