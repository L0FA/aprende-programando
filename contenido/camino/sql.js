import { completar, elegir, ordenar } from './ayudantes.js';

export default {
  id: 'sql',
  nombre: 'SQL',
  corto: 'SQL',
  color: '#00758f',
  ejecuta: null,
  descripcion: 'El idioma de las bases de datos: consultar, guardar y resumir información.',
  unidades: [
    {
      id: 'basicos',
      titulo: 'Consultas',
      descripcion: 'Leer, modificar y agrupar datos.',
      lecciones: [
        {
          titulo: 'SELECT',
          intro: '`SELECT columnas FROM tabla` lee datos. `WHERE` filtra y `ORDER BY` ordena.',
          ejercicios: [
            elegir('¿Qué hace SELECT?', ['Lee datos de una tabla', 'Borra una tabla', 'Crea una base de datos', 'Cambia una contraseña']),
            completar('Traé todas las columnas de `usuarios`.', 'SELECT __ FROM usuarios;', ['*', 'ALL', 'todo', '%'], ['*']),
            ordenar('Ordená la consulta.', ['SELECT nombre', 'FROM clientes', "WHERE ciudad = 'Córdoba';"]),
            elegir('¿Qué cláusula filtra filas?', ['WHERE', 'FROM', 'ORDER BY', 'GROUP BY']),
            completar('Ordená por precio de mayor a menor.', 'SELECT * FROM productos ORDER BY precio __;', ['DESC', 'ASC', 'DOWN', 'MAYOR'], ['DESC']),
          ],
        },
        {
          titulo: 'Insertar y actualizar',
          intro: '`INSERT INTO` agrega filas, `UPDATE ... SET` las cambia y `DELETE` las borra. Siempre con `WHERE`.',
          ejercicios: [
            completar('Agregá un producto.', "INSERT __ productos (nombre, precio) VALUES ('Yerba', 3500);", ['INTO', 'TO', 'IN', 'ON'], ['INTO']),
            elegir('¿Qué sentencia modifica filas que ya existen?', ['UPDATE', 'INSERT', 'ALTER', 'SELECT']),
            completar('Cambiá el precio del producto 1.', 'UPDATE productos __ precio = 4000 WHERE id = 1;', ['SET', 'PUT', 'VALUES', 'TO'], ['SET']),
            elegir('¿Qué pasa con `DELETE FROM productos;` sin WHERE?', ['Borra todas las filas', 'No hace nada', 'Borra solo la primera fila', 'Siempre da error']),
            ordenar('Ordená la sentencia que desactiva al cliente 7.', ['UPDATE clientes', 'SET activo = 0', 'WHERE id = 7;']),
          ],
        },
        {
          titulo: 'Agrupar y unir',
          intro: '`COUNT`, `SUM` y `AVG` resumen datos; `GROUP BY` los agrupa y `JOIN` combina tablas.',
          ejercicios: [
            elegir('¿Qué función cuenta filas?', ['COUNT', 'SUM', 'TOTAL', 'NUM']),
            completar('Contá clientes por ciudad.', 'SELECT ciudad, COUNT(*) FROM clientes __ ciudad;', ['GROUP BY', 'ORDER BY', 'WHERE', 'JOIN'], ['GROUP BY']),
            elegir('¿Qué función calcula el promedio?', ['AVG', 'MEAN', 'PROM', 'MID']),
            completar('Uní los pedidos con sus clientes.', 'SELECT * FROM pedidos __ clientes ON pedidos.cliente_id = clientes.id;', ['JOIN', 'UNION', 'WITH', 'LINK'], ['JOIN']),
            ordenar('Ordená la consulta.', ['SELECT ciudad, COUNT(*)', 'FROM clientes', 'GROUP BY ciudad', 'ORDER BY ciudad;']),
          ],
        },
      ],
    },
  ],
};
