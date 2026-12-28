---
title: Importar y exportar
fullTitle: Importar y exportar volcados SQL
author: Fabio Di Stasio
description: "Haz copias de seguridad, copia y traslada bases de datos con Antares SQL: exporta esquemas y tablas a volcados SQL e importa scripts SQL en MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server y DuckDB."
head:
   title: Importar y exportar volcados SQL | Antares SQL
---

Antares puede guardar un esquema, o algunas de sus tablas, en un **volcado SQL** (dump): un archivo de texto con las instrucciones que recrean la estructura e insertan los datos. También puede ejecutar un script SQL sobre un esquema, por ejemplo un volcado hecho con Antares o con `mysqldump` y `pg_dump`.

Úsalos para:

- hacer una copia de seguridad antes de un cambio arriesgado;
- copiar una base de datos de producción a tu equipo, o al revés;
- compartir una base de datos de ejemplo con tu equipo.

| Motor | Exportar | Importar |
|---|---|---|
| MySQL y MariaDB | Sí | Sí |
| PostgreSQL | Sí | Sí |
| SQLite, Firebird SQL, SQL Server | Sí | Sí |
| DuckDB | Próxima versión | Próxima versión |

Antares también importa los volcados hechos con `mysqldump`, `mariadb-dump`, `pg_dump` (formato plano) y pgAdmin.

## Guías

- [Exportar un esquema o una tabla](/es/docs/import-export/export/): elige tablas, estructura y datos, formato del archivo.
- [Importar un script SQL](/es/docs/import-export/import/): ejecuta un volcado sobre un esquema, qué pasa si hay errores.
- [Importar archivos CSV, JSON y Parquet](/es/docs/import-export/files/): añade a una tabla las filas de un archivo de datos, o crea una tabla a partir de él (próxima versión).
- [Copiar un esquema a otra conexión](/es/docs/import-export/copy/): sin archivos, también a un motor distinto (próxima versión).

## Otros tipos de exportación

- **Resultados de consultas**: el botón **Exportar** sobre los resultados de una pestaña de consulta los guarda como JSON, CSV, array de PHP o instrucciones SQL `INSERT`. Desde la próxima versión, cuando la cuadrícula no contiene todas las filas de la tabla o de la consulta, un diálogo pregunta si exportar solo las filas mostradas o todas. También desde la próxima versión, la exportación a `INSERT` puede omitir las columnas autoincrementales.
- **Conexiones guardadas**: **Configuración → Datos** exporta tus conexiones, no las bases de datos, a un archivo cifrado con una contraseña. Desde la próxima versión también puede incluir notas, consultas guardadas, pestañas abiertas, ajustes y tema.

La exportación y la importación se ejecutan en segundo plano, en un proceso aparte: mientras tanto puedes seguir trabajando en Antares. Desde la próxima versión, el icono **Tasks** de la barra de la izquierda muestra las que están en curso y las terminadas, con su progreso.
