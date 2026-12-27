import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'css',
  nombre: 'CSS',
  corto: 'CSS',
  color: '#1572b6',
  ejecuta: null,
  descripcion: 'El estilo de la web: colores, tipografías, espacios y cómo se acomoda cada cosa.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Dar estilo',
      descripcion: 'Selectores, modelo de caja y Flexbox.',
      lecciones: [
        {
          titulo: 'Selectores',
          intro: 'Una regla CSS dice a qué elementos aplica (selector) y qué cambia: `p { color: red; }`.',
          ejercicios: [
            elegir('¿Para qué sirve CSS?', ['Para darle estilo a las páginas', 'Para guardar datos', 'Para programar el servidor', 'Para estructurar el contenido']),
            completar('Pintá de rojo el texto de los párrafos.', 'p {\n  __: red;\n}', ['color', 'background', 'font', 'text-color'], ['color']),
            elegir('¿Cómo se selecciona la clase "tarjeta"?', ['.tarjeta', '#tarjeta', 'tarjeta', '*tarjeta']),
            elegir('¿Cómo se selecciona el id "menu"?', ['#menu', '.menu', 'menu', '@menu']),
            ordenar('Ordená la regla.', ['h1 {', '  font-size: 32px;', '}']),
          ],
        },
        {
          titulo: 'Modelo de caja',
          intro: 'Todo elemento es una caja: contenido, `padding` (relleno), `border` (borde) y `margin` (separación).',
          ejercicios: [
            elegir('¿Qué propiedad agrega espacio por dentro del borde?', ['padding', 'margin', 'border', 'gap']),
            elegir('¿Qué propiedad separa un elemento de los que tiene alrededor?', ['margin', 'padding', 'outline', 'spacing']),
            completar('Redondeá las esquinas.', '.boton {\n  __: 8px;\n}', ['border-radius', 'border', 'corner', 'radius'], ['border-radius']),
            completar('Hacé que el ancho incluya el padding y el borde.', '* {\n  box-sizing: __;\n}', ['border-box', 'content-box', 'padding-box', 'auto'], ['border-box']),
            elegir('¿Qué unidad depende del tamaño de letra de la raíz?', ['rem', 'px', 'cm', 'pt']),
          ],
        },
        {
          titulo: 'Flexbox',
          intro: '`display: flex` pone a los hijos en fila (o columna) y deja alinearlos y separarlos fácil.',
          ejercicios: [
            completar('Poné los hijos en fila.', '.fila {\n  display: __;\n}', ['flex', 'block', 'inline', 'table'], ['flex']),
            elegir('¿Qué propiedad reparte los hijos en el eje principal?', ['justify-content', 'align-items', 'text-align', 'float']),
            elegir('¿Qué propiedad alinea los hijos en el eje cruzado?', ['align-items', 'justify-content', 'vertical-align', 'flex-wrap']),
            completar('Separá los hijos 16px entre sí.', '.fila {\n  display: flex;\n  __: 16px;\n}', ['gap', 'margin', 'space', 'padding'], ['gap']),
            elegir('¿Qué valor de `flex-direction` pone los hijos en columna?', ['column', 'row', 'vertical', 'stack']),
          ],
        },
      ],
    },
  ],
};
