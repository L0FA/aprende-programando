import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'bash',
  nombre: 'Bash',
  corto: '$_',
  color: '#4eaa25',
  ejecuta: null,
  descripcion: 'La terminal: moverte entre carpetas, automatizar tareas y escribir scripts.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'La terminal',
      descripcion: 'Comandos, variables, redirecciones y scripts.',
      lecciones: [
        {
          titulo: 'Comandos básicos',
          intro: '`pwd` dice dónde estás, `ls` lista archivos, `cd` cambia de carpeta y `echo` muestra texto.',
          ejercicios: [
            completar('Mostrá el mensaje.', '__ "Hola mundo"', ['echo', 'print', 'puts', 'say'], ['echo']),
            elegir('¿Qué comando muestra la carpeta actual?', ['pwd', 'ls', 'cd', 'where']),
            elegir('¿Qué comando lista los archivos?', ['ls', 'pwd', 'cat', 'mkdir']),
            completar('Entrá a la carpeta proyectos.', '__ proyectos', ['cd', 'ls', 'go', 'open'], ['cd']),
            ordenar('Creá la carpeta, entrá y creá el archivo.', ['mkdir notas', 'cd notas', 'touch hoy.txt']),
          ],
        },
        {
          titulo: 'Variables y redirecciones',
          intro: '`nombre="Ada"` (sin espacios) crea una variable y `$nombre` la usa. `>` manda la salida a un archivo.',
          ejercicios: [
            completar('Usá la variable.', 'nombre="Ada"\necho "Hola __nombre"', ['$', '#', '@', '%'], ['$']),
            elegir('¿Por qué falla `nombre = "Ada"`?', ['Bash no acepta espacios alrededor del =', 'Falta el punto y coma', 'Las comillas están mal', 'Bash no tiene variables']),
            elegir('¿Qué hace el `|` en `ls | grep txt`?', ['Pasa la salida de un comando al siguiente', 'Ejecuta los dos en paralelo', 'Comenta la línea', 'Guarda en un archivo']),
            completar('Guardá la salida en un archivo (pisándolo).', 'ls __ lista.txt', ['>', '<', '|', '&'], ['>']),
            elegir('¿Qué hace `>>` en lugar de `>`?', ['Agrega al final del archivo', 'Borra el archivo', 'Lee el archivo', 'Duplica la salida en pantalla']),
          ],
        },
        {
          titulo: 'Scripts',
          intro: 'Un script es un archivo con comandos. Empieza con `#!/bin/bash` y necesita permiso de ejecución.',
          ejercicios: [
            ordenar('Ordená el bucle que muestra cada .txt.', ['for f in *.txt; do', '  echo "$f"', 'done']),
            completar('Completá la condición.', 'if [ -f notas.txt ]; __\n  echo "existe"\nfi', ['then', 'do', '{', ':'], ['then']),
            elegir('¿Con qué se cierra un `if` en Bash?', ['fi', 'end', 'endif', '}']),
            completar('Dale permiso de ejecución al script.', '__ +x script.sh', ['chmod', 'chown', 'exec', 'run'], ['chmod']),
            elegir('¿Qué va en la primera línea de un script de Bash?', ['#!/bin/bash', '// bash', '<?bash', 'import bash']),
          ],
        },
      ],
    },
  ],
};
