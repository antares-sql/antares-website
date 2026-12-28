---
title: Datos de las tablas
fullTitle: Ver y editar los datos de las tablas
author: Fabio Di Stasio
description: "Edita los datos de una tabla con Antares SQL y revisa los cambios y su SQL antes de guardarlos. Tablas favoritas, búsqueda con expresiones regulares, recuento exacto de filas, columnas copiadas como lista SQL."
head:
   title: Ver y editar los datos de las tablas | Antares SQL
---

Haz doble clic en una tabla en el explorador para abrir sus datos. Esta guía muestra cómo cambiarlos con seguridad y algunas formas de llegar antes a las filas que necesitas.

Algunos textos aún no están traducidos en la aplicación: esta guía los cita tal como los ves.

## Revisar los cambios antes de guardar

Haz doble clic en una celda para editarla. El nuevo valor **aún no está guardado**: la celda se resalta y una barra bajo la cuadrícula cuenta los cambios.

![Dos celdas cambiadas, con la barra para revisarlas y guardarlas](/images/docs/table-changes.webp){width="1920" height="1200"}

- **Vista previa del SQL** muestra las instrucciones que se ejecutarán.
- **Guardar** escribe todos los cambios en una sola transacción: si uno se rechaza, no se guarda ninguno.
- **Descartar** los descarta todos. Para deshacer una sola celda, haz clic derecho en ella y elige **Restore original value**.

Las filas de las vistas no se pueden editar.

¿Prefieres que cada celda se guarde en cuanto sales de ella? Desactiva **Confirm data changes** en **Configuración → General**.

## Contar las filas

El número de filas es exacto hasta 100 000. Más allá, contar podría tardar, así que Antares muestra una estimación con **≈**, o **> 100 000**: pulsa el número (**Count all the rows**) para tener el exacto. El recuento sigue los filtros.

## De la tabla a una consulta

**Open as query** abre una pestaña de consulta con el `SELECT` de las filas que ves, con filtros, orden y columnas visibles. Útil para empezar por un filtro y seguir con un `JOIN`.

## Copiar una columna

Haz clic derecho en el encabezado de una columna y elige **Copy column**:

- **SQL list**: `1, 2, 3` o `'a', 'b'`, lista para un `IN (…)`;
- **One per line**: para un texto o una hoja de cálculo.

Para copiar solo algunos valores, selecciona sus filas y usa **Copiar** en el menú de las celdas.

## Encontrar antes las tablas

- **Favoritos**: haz clic derecho en una tabla o una vista y elige **Add to favorites**. Se queda al principio del explorador, también con su esquema cerrado.
- **Expresiones regulares**: el botón **.\*** en el campo de búsqueda del explorador. `^order` encuentra las tablas que empiezan por "order", `_log$` las que terminan en "_log".

## Ver también

- [Insertar filas](/es/docs/insert-rows/), también con datos ficticios.
- [Importar archivos CSV, JSON y Parquet](/es/docs/import-export/files/) en una tabla.
