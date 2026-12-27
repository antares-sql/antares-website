---
title: Gráficos
fullTitle: Gráficos de resultados de consultas
author: Fabio Di Stasio
description: "Convierte los resultados de una consulta en un gráfico de líneas, barras, dispersión o circular, o en un único número grande, con Antares SQL. Sin exportar ni hojas de cálculo: el gráfico dibuja las filas ya cargadas."
head:
   title: Gráficos de resultados de consultas | Antares SQL
---

Antares puede dibujar los resultados de una consulta como **gráfico**: líneas, barras, dispersión, un gráfico circular o un único número grande. El gráfico es una segunda vista de las filas que ya tienes, junto a la cuadrícula: cambiar entre las dos nunca vuelve a ejecutar la consulta, y nada sale de tu ordenador.

Usa los gráficos para:

- ver una tendencia en el tiempo, como pedidos por día o registros por mes;
- comparar categorías, como ingresos por país o tickets por estado;
- comprobar de un vistazo un número que consultas cada día.

## Tu primer gráfico

1. Abre una pestaña de consulta y escribe una consulta que devuelva una etiqueta y un número, por ejemplo:

   ```sql
   SELECT category, COUNT(*) AS products
   FROM products
   GROUP BY category
   ORDER BY products DESC;
   ```

2. Ejecútala y pulsa **Chart** sobre los resultados, junto a **Grid**.
3. Antares propone un gráfico a partir de las columnas, aquí una barra por categoría. Cambia el tipo, las columnas o las opciones desde la barra sobre el gráfico.

**Grid** vuelve a la tabla. La pestaña recuerda la vista en la que estabas.

![Los resultados de una consulta como gráfico de barras](/images/docs/chart-bar.webp){width="1920" height="1200"}

## Guías

- [Crear un gráfico](/es/docs/charts/create/): tipos de gráfico, ejes, series a partir de una columna, barras apiladas y horizontales, zoom.
- [Guardar y compartir un gráfico](/es/docs/charts/save-share/): pestañas, notas y archivos `.sql` conservan el gráfico; cópialo o guárdalo como imagen.

## Conviene saber

- **Las agregaciones van en el SQL.** El gráfico dibuja las filas tal como las devuelve la consulta: usa `GROUP BY`, `SUM()`, `COUNT()` y `ORDER BY` para darles forma.
- **Las primeras 1.000 filas.** Un gráfico usa como máximo las primeras 1.000 filas del resultado; la barra sobre el gráfico lo indica cuando hay más.
- **Todos los motores.** Los gráficos funcionan igual en MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server y DuckDB.
- **Los agentes de IA** pueden poner un gráfico en una pestaña de consulta por ti, sin ver nunca los valores: consulta [Guardar y compartir](/es/docs/charts/save-share/#agentes-de-ia).
