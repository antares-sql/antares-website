---
title: Comparación de esquemas
fullTitle: Comparar dos esquemas
author: Fabio Di Stasio
description: "Mira las diferencias entre dos esquemas de base de datos con Antares SQL, como staging y producción: tablas, columnas, índices, vistas y rutinas lado a lado, en MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server y DuckDB."
head:
   title: Comparar dos esquemas de base de datos | Antares SQL
---

¿A la base de datos de producción le falta una columna que está en staging? Antares compara la **estructura** de dos esquemas y muestra lo que es distinto: tablas con sus columnas, índices y claves, vistas, triggers y rutinas. A partir de las diferencias puede escribir el [script que los iguala](/es/docs/schema-comparison/migration-script/).

La comparación solo lee: no cambia nada y no lee las filas.

Los textos de esta pestaña aún no están traducidos en la aplicación: esta guía los cita tal como los ves.

## Comparar

1. Haz clic derecho en un esquema en el explorador y elige **Compare with…**. Se abre una pestaña con ese esquema como **Source** (origen): cómo deberían ser las cosas.
2. En **Destination** (destino) elige la conexión y el esquema con el que compararlo. Si la conexión está cerrada, Antares la abre.
3. Pulsa **Compare**.

![Dos esquemas comparados: la lista de diferencias y una vista lado a lado](/images/docs/schema-comparison.webp){width="1920" height="1200"}

Los dos esquemas pueden estar en la misma conexión o en dos distintas, pero deben ser del **mismo motor**. MySQL y MariaDB cuentan como el mismo.

La flecha entre los dos lados los intercambia. **Compare again** (<kbd>F5</kbd>) vuelve a leer ambos esquemas.

## Leer las diferencias

La lista de la izquierda tiene todos los objetos, con un color y un icono:

| | Significado |
|---|---|
| Verde | **Only in the source**: el destino no lo tiene |
| Amarillo | **Different**: distinto en los dos esquemas |
| Rojo | **Only in the destination**: solo está en el destino |

Los objetos iguales están ocultos: el botón **=** sobre la lista los muestra. Selecciona un objeto para ver sus detalles: las propiedades que cambian en una tabla, las dos definiciones lado a lado en una vista o una rutina.

Un triángulo señala lo que merece atención si igualas el destino al origen: un cambio que **puede fallar** por las filas que ya hay, o uno que **pierde datos**.

## Comparar también

Algunas diferencias rara vez importan: Antares las deja fuera y te dice cuántas son. En el **Resumen**, al principio de la lista, **Compare also** las añade:

- orden de las columnas;
- comentarios;
- juegos de caracteres y collations;
- definers;
- opciones de almacenamiento de las tablas.

El resumen también indica lo que **no se compara**, por ejemplo particiones o extensiones, si los esquemas las tienen.

## Guías

- [Generar el script de migración](/es/docs/schema-comparison/migration-script/): elegir las diferencias, comprobar los datos, ejecutar el script.

## Conviene saber

- **Después de reiniciar**, la pestaña sigue ahí con los dos esquemas elegidos: pulsa **Compare** para volver a leerlos.
- **Para llevar también las filas**, [copia el esquema](/es/docs/import-export/copy/).
