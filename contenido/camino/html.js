import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'html',
  nombre: 'HTML',
  corto: 'HTML',
  color: '#e34f26',
  ejecuta: null,
  descripcion: 'La estructura de toda página web: títulos, textos, enlaces, imágenes y formularios.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Tu primera página',
      descripcion: 'Etiquetas, enlaces, imágenes y formularios.',
      lecciones: [
        {
          titulo: 'Etiquetas',
          intro: 'HTML marca el contenido con etiquetas: `<p>` abre un párrafo y `</p>` lo cierra.',
          ejercicios: [
            elegir('¿Qué es HTML?', ['El lenguaje que estructura el contenido de una página', 'Un lenguaje para programar servidores', 'Una hoja de estilos', 'Una base de datos']),
            completar('Cerrá el párrafo.', '<p>Hola</__>', ['p', '/p', '<p>', 'br'], ['p']),
            elegir('¿Qué etiqueta es el título más importante?', ['<h1>', '<h6>', '<title>', '<head>']),
            ordenar('Ordená la estructura básica de una página.', ['<!DOCTYPE html>', '<html>', '<body>', '<h1>Hola</h1>', '</body>', '</html>']),
            elegir('¿Dónde va el contenido que se ve en la página?', ['Dentro de <body>', 'Dentro de <head>', 'Antes de <!DOCTYPE html>', 'Dentro de <title>']),
          ],
        },
        {
          titulo: 'Enlaces e imágenes',
          intro: 'Los atributos dan datos extra a una etiqueta: `href` es el destino de un enlace y `src` la ruta de una imagen.',
          ejercicios: [
            completar('Completá el enlace.', '<a __="https://example.com">Ir</a>', ['href', 'src', 'link', 'url'], ['href']),
            completar('Completá la imagen con su ruta y su texto alternativo.', '<img __="gato.jpg" __="Un gato durmiendo">', ['src', 'alt', 'href', 'link'], ['src', 'alt']),
            elegir('¿Para qué sirve el atributo `alt`?', ['Describe la imagen para quien no puede verla', 'Cambia el tamaño', 'Le agrega un borde', 'La convierte en enlace']),
            elegir('¿Qué atributo abre un enlace en otra pestaña?', ['target="_blank"', 'new="tab"', 'open="blank"', 'href="_new"']),
            elegir('¿Cuál de estas etiquetas no lleva cierre?', ['<img>', '<p>', '<a>', '<div>']),
          ],
        },
        {
          titulo: 'Listas y formularios',
          intro: '`<ul>` es una lista con viñetas y `<ol>` una numerada; cada ítem es un `<li>`. Los formularios usan `<input>`.',
          ejercicios: [
            elegir('¿Qué etiqueta crea una lista con viñetas?', ['<ul>', '<ol>', '<li>', '<list>']),
            ordenar('Ordená la lista numerada: primero "Prender el horno", después "Hornear".', ['<ol>', '  <li>Prender el horno</li>', '  <li>Hornear</li>', '</ol>']),
            completar('Hacé que el campo sea de email.', '<input __="email" placeholder="tu@mail.com">', ['type', 'name', 'kind', 'value'], ['type']),
            elegir('¿Qué etiqueta conecta un texto con su campo?', ['<label>', '<span>', '<legend>', '<caption>']),
            elegir('¿Qué botón envía un formulario?', ['<button type="submit">', '<button type="reset">', '<input type="text">', '<a href="#">']),
          ],
        },
      ],
    },
  ],
};
