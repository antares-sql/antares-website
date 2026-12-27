---
title: Planes de consulta
fullTitle: Planes de consulta
author: Fabio Di Stasio
description: "Mira cómo ejecuta la base de datos una consulta con Antares SQL: el plan como árbol de pasos, los más costosos resaltados, los tiempos reales medidos a petición, en MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server y DuckDB."
head:
   title: Planes de consulta | Antares SQL
---

Antes de ejecutar una consulta, la base de datos decide **cómo** ejecutarla: qué tablas leer primero, si usar un índice o leer la tabla entera, cómo unir las filas. Esa decisión es el **plan de la consulta**. Antares lo muestra como un árbol de pasos, con los más costosos resaltados, para que una consulta lenta te diga dónde se le va el tiempo.

Usa el plan para:

- entender por qué una consulta es lenta;
- comprobar que un índice nuevo se usa de verdad;
- comparar dos formas de escribir la misma consulta.

## Explicar una consulta

En una pestaña de consulta, pon el cursor en la consulta, o selecciónala, y:

- pulsa <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> (<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> en macOS);
- o abre la flecha junto a **Ejecutar** y elige **Explain query**. La misma opción está en el menú del clic derecho del editor y en la paleta de comandos.

Antares explica una consulta cada vez: con varias seleccionadas, te pide que selecciones solo una. La consulta **no se ejecuta**: la base de datos solo la planifica, así que explicar un `DELETE` no borra nada.

El resultado se abre en la vista **Plan**, junto a **Cuadrícula**. Un `EXPLAIN` escrito por ti también se abre ahí, cuando Antares sabe leer su formato: por ejemplo `EXPLAIN (FORMAT JSON)` en PostgreSQL o `EXPLAIN FORMAT=JSON` en MySQL.

![El plan de una consulta: el paso más costoso es la lectura completa de una tabla](/images/docs/query-plan.webp){width="1920" height="1200"}

## Leer el plan

Cada fila del árbol es un paso: qué hace (**Seq Scan**, **Index lookup**, **Hash join**…), la tabla o el índice que usa y cuántas filas espera. Los pasos dentro de un paso le pasan sus filas: lee el árbol desde los pasos más internos hacia arriba.

- La barra de la derecha muestra la parte de cada paso en el coste total, o en el tiempo total cuando los tiempos están medidos.
- Los pasos más costosos, hasta tres, llevan la marca **#1**, **#2** y **#3**. **Go to the costliest step** selecciona el primero.
- Selecciona un paso para ver todos sus detalles en el panel **Step details**: objeto, índice, filas estimadas y reales, bucles, coste, tiempo y lo que añade el motor, como el filtro o la condición del join.

El árbol funciona con el teclado: <kbd>↑</kbd> y <kbd>↓</kbd> se mueven entre los pasos, <kbd>←</kbd> y <kbd>→</kbd> (o <kbd>Intro</kbd>) los cierran y los abren, y los detalles siguen al paso seleccionado.

Qué buscar:

- **Un recorrido completo de una tabla grande** (**Seq Scan**, **Full table scan**, **Table Scan**) cuando la consulta lee solo unas pocas filas: a menudo falta un índice en las columnas filtradas o unidas. Consulta [Acelerar una consulta](/es/docs/query-plans/compare/).
- **Filas estimadas muy lejos de las reales**: la base de datos planificó con estadísticas erróneas. Actualizarlas (`ANALYZE` en PostgreSQL, `ANALYZE TABLE` en MySQL) puede cambiar el plan.
- **Un paso repetido miles de veces** (**Loops**): normalmente un join hecho fila a fila.

## Tiempos reales

El plan que se muestra primero es una **estimación**: el coste es un número del motor, no un tiempo. **Measure real timings** ejecuta la consulta y muestra, para cada paso, las filas reales y el tiempo empleado. **Measure again** lo repite.

Medir **ejecuta la consulta**. Si modifica datos (`INSERT`, `UPDATE`, `DELETE`…), Antares pregunta antes; en las conexiones de solo lectura solo mide las consultas que no modifican datos. Para medir un cambio sin conservarlo, usa una pestaña con commit manual y haz rollback después.

## Motores

| Motor | Plan estimado | Tiempos reales |
|---|---|---|
| PostgreSQL | Sí | Sí |
| MySQL | Sí | Desde MySQL 8.0.18 |
| MariaDB | Sí | Sí |
| SQL Server | Sí | Sí |
| DuckDB | Sí | Sí |
| SQLite | Sí, solo los pasos | No |
| Firebird SQL | Sí, solo los pasos | No |

SQLite y Firebird SQL dan los pasos y los índices que usan, sin filas ni costes.

## Guías

- [Acelerar una consulta](/es/docs/query-plans/compare/): compara un plan con el anterior, abre los índices de una tabla, pregunta al agente de IA.
