import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'php',
  nombre: 'PHP',
  corto: 'PHP',
  color: '#777bb4',
  ejecuta: null,
  descripcion: 'Arma páginas en el servidor: detrás de WordPress y de muchísimos sitios.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Primeros pasos',
      descripcion: 'echo, variables, arrays y funciones.',
      lecciones: [
        {
          titulo: 'Hola, PHP',
          intro: 'El código va dentro de `<?php`. Las variables empiezan con `$` y `.` une textos.',
          ejercicios: [
            completar('Mostrá el mensaje.', '<?php\n__ "Hola mundo";', ['echo', 'print_line', 'console.log', 'say'], ['echo']),
            elegir('¿Con qué empieza el nombre de una variable en PHP?', ['$', '@', '#', '&']),
            completar('Uní los textos.', '$nombre = "Ada";\necho "Hola " __ $nombre;', ['.', '+', '&', '*'], ['.']),
            ordenar('Ordená el script.', ['<?php', '$edad = 30;', 'echo $edad;']),
            elegir('¿Dónde se ejecuta PHP?', ['En el servidor', 'En el navegador', 'En la base de datos', 'En la impresora']),
          ],
        },
        {
          titulo: 'Arrays',
          intro: 'Un array guarda varios valores. `foreach ($lista as $item)` los recorre.',
          ejercicios: [
            completar('Creá el array.', '$frutas = __("pera", "uva");', ['array', 'list', 'new Array', 'set'], ['array']),
            elegir('¿Cómo se cuentan los elementos de un array?', ['count($frutas)', '$frutas.length', 'len($frutas)', 'size($frutas)']),
            completar('Recorré las frutas.', 'foreach ($frutas __ $f) {\n    echo $f;\n}', ['as', 'in', 'of', '=>'], ['as']),
            elegir('¿Qué comillas reemplazan las variables que tienen adentro?', ['Las dobles: "Hola $nombre"', "Las simples: 'Hola $nombre'", 'Ninguna', 'Las dos por igual']),
            elegir('¿Qué operador compara valor y tipo?', ['===', '==', '=', '=>']),
          ],
        },
        {
          titulo: 'Funciones y formularios',
          intro: 'Las funciones se declaran con `function`. Los datos de un formulario llegan en `$_POST`.',
          ejercicios: [
            completar('Declará la función.', '__ saludar($nombre) {\n    return "Hola $nombre";\n}', ['function', 'def', 'func', 'method'], ['function']),
            ordenar('Ordená la función y su uso.', ['function doble($n) {', '    return $n * 2;', '}', 'echo doble(4);']),
            elegir('¿Qué variable trae los datos de un formulario enviado por POST?', ['$_POST', '$POST', '$_FORM', '$request']),
            completar('Completá la alternativa.', 'if ($edad >= 18) {\n    echo "Mayor";\n} __ {\n    echo "Menor";\n}', ['else', 'elif', 'otherwise', 'then'], ['else']),
            elegir('¿Para qué se usan las consultas preparadas (PDO)?', ['Para evitar la inyección SQL', 'Para acelerar el CSS', 'Para mandar emails', 'Para crear imágenes']),
          ],
        },
      ],
    },
  ],
};
