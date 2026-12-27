---
title: Insertar filas
fullTitle: Insertar filas en una tabla
author: Fabio Di Stasio
description: "Inserta una fila o hasta 1.000 a la vez con Antares SQL: elige para cada columna el valor por defecto de la base de datos, NULL, un valor o datos ficticios generados, duplica una fila, revisa la vista previa antes de insertar."
head:
   title: Insertar filas en una tabla | Antares SQL
---

Antares inserta filas en una tabla desde un único diálogo: una fila escrita a mano, la copia de una fila existente o hasta 1.000 filas de **datos ficticios** para llenar una base de datos de prueba. Tú decides, columna por columna, de dónde viene cada valor.

## Abrir el diálogo

- Abre una tabla y pulsa **Añadir filas** en la barra sobre los datos.
- O haz clic derecho en una fila y elige **Duplicar**: el diálogo se abre con los valores de esa fila, listos para cambiar e insertar.

![El diálogo para insertar filas en una tabla](/images/docs/insert-rows.webp){width="1920" height="1200"}

## El origen de cada columna

Cada columna de la tabla es una fila del diálogo, con su tipo, las etiquetas **PK**, **AI** (auto increment) y **FK**, y un origen (**Origin**):

| Origin | Qué se inserta |
|---|---|
| **Default** | Nada: la columna queda fuera del `INSERT` y la base de datos aplica su valor por defecto. El valor por defecto se muestra en gris, por ejemplo `auto_increment`, `CURRENT_TIMESTAMP` o `NULL`. |
| **NULL** | `NULL`. Solo se ofrece en las columnas que admiten NULL. |
| **Value** | El valor que escribes. Las fechas y horas tienen una máscara, las claves foráneas y los enums una lista de sus valores, las columnas binarias un botón **Explorar** para cargar un archivo. |
| **Generate** | Un valor ficticio, nuevo para cada fila. Consulta [Datos ficticios](/es/docs/insert-rows/fake-data/). |

Antares elige el origen inicial por ti: **Default** para las columnas que la base de datos llena sola (auto increment, columnas generadas, marcas de tiempo `ON UPDATE`) o que tienen un valor por defecto, **Value** para las demás. Las columnas generadas solo pueden dejarse a la base de datos.

Las columnas marcadas con un **\*** rojo son **obligatorias**: no tienen valor por defecto y no admiten `NULL`. Mientras una de ellas esté en **Default**, o una columna esté en **Generate** sin generador, el diálogo indica cuál e **Insert** sigue desactivado.

## Insertar

Indica cuántas filas en **Rows** (de 1 a 1.000) y pulsa **Insert N rows**. Todas las filas se escriben con un único `INSERT`: si la base de datos rechaza una, por ejemplo por una clave duplicada, no se inserta nada y el error dice por qué.

Cuando duplicas una fila, la copia conserva todos los valores excepto las columnas que la base de datos llena sola, que vuelven a **Default**: cambia la clave primaria, o cualquier columna única, antes de insertar.

## Guías

- [Datos ficticios](/es/docs/insert-rows/fake-data/): generadores, **Fill with fake data**, idioma de los datos, vista previa, claves foráneas.

## Bueno saberlo

- **Todos los motores.** El diálogo funciona igual en MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server y DuckDB.
- **Los triggers se ejecutan.** Un trigger puede cambiar lo que insertaste: en la base de datos de ejemplo Sakila, `customer.create_date` siempre recibe la hora actual.
- **Teclado.** <kbd>Tab</kbd> recorre orígenes y valores, las flechas eligen una opción, escribir en una lista de generadores la filtra, <kbd>Esc</kbd> cierra primero una lista abierta y luego el diálogo.
