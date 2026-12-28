---
title: Conexiones
fullTitle: Conectarse a una base de datos
author: Fabio Di Stasio
description: Crea una conexión en Antares SQL a MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server o DuckDB. Opciones comunes, modo solo lectura, credenciales guardadas y carpetas.
head:
   title: Conectarse a una base de datos | Antares SQL
---

Una conexión guarda todo lo que Antares necesita para llegar a una base de datos: motor, dirección, credenciales y opciones. Las conexiones se guardan en tu equipo y aparecen en la barra de la izquierda; puedes tener varias abiertas a la vez, cada una en su propio espacio de trabajo.

## Crear una conexión

1. Haz clic en el botón **+** (**Añadir conexión**) de la barra de la izquierda.
2. Ponle un **Nombre de la conexión** y elige el **Cliente**, es decir, el motor de base de datos.
3. Rellena la dirección y las credenciales. Cada motor tiene su página más abajo.
4. Pulsa **Comprobar** para verificar que Antares puede conectarse y luego **Guardar**.

![Una conexión nueva: la lista de los motores de base de datos](/images/docs/new-connection.webp){width="1920" height="1200"}

La conexión aparece en la barra de la izquierda. Selecciónala y pulsa **Conectar**.

| Motor | Puerto por defecto | Guía |
|---|---|---|
| MySQL y MariaDB | 3306 | [MySQL y MariaDB](/es/docs/connections/mysql/) |
| PostgreSQL | 5432 | [PostgreSQL](/es/docs/connections/postgresql/) |
| SQLite | (un archivo) | [SQLite](/es/docs/connections/sqlite/) |
| Firebird SQL | 3050 | [Firebird SQL](/es/docs/connections/firebird/) |
| SQL Server y Azure SQL | 1433 | [SQL Server](/es/docs/connections/sqlserver/) |
| DuckDB | (un archivo) | [DuckDB](/es/docs/connections/duckdb/) |

A una base de datos que no es accesible directamente, por ejemplo detrás de un firewall, se puede llegar con un [túnel SSH](/es/docs/connections/ssh-tunnel/). Las conexiones cifradas se configuran en la pestaña [SSL](/es/docs/connections/ssl/).

## Opciones comunes

**Preguntar credenciales**: Antares no guarda el usuario ni la contraseña, y los pide cada vez que te conectas. Útil en equipos compartidos o para cuentas de producción.

**Solo lectura** (MySQL, MariaDB, PostgreSQL, SQLite, DuckDB): la propia base de datos abre la sesión en modo de solo lectura, así que ninguna de tus consultas puede cambiar datos o estructura, ni siquiera una escrita por error. Ideal para consultar una base de datos de producción.

**Conexión única** (MySQL, MariaDB, SQL Server): Antares usa una sola conexión al servidor en lugar de un pequeño pool. Actívala cuando el servidor permite pocas conexiones por usuario.

## Editar una conexión

Selecciona una conexión cerrada en la barra de la izquierda: en lugar de las pestañas se muestra su configuración. Cámbiala, pulsa **Guardar** y luego **Conectar**. Si la conexión está abierta, haz clic derecho sobre ella y elige primero **Desconectar**.

## Organizar las conexiones

- **Carpetas**: arrastra una conexión sobre otra para crear una carpeta, o haz clic derecho en una conexión y elige **Crear nueva carpeta** o **Mover a**. Haz clic derecho en una carpeta para cambiar su nombre y color.
- **Apariencia**: haz clic derecho en una conexión y elige **Apariencia** para darle una etiqueta y un icono, también uno propio. Un icono distinto para las bases de datos de producción ayuda a evitar errores.
- **Duplicar**: haz clic derecho en una conexión y elige **Duplicar** para partir de una copia.
- **Pasar a otro equipo**: **Configuración → Datos** exporta tus conexiones a un archivo cifrado con una contraseña y las importa en el otro equipo. Desde la próxima versión también puede incluir notas, consultas guardadas, pestañas abiertas, ajustes y tema.

## Dónde se guardan las contraseñas

Las conexiones y contraseñas se quedan en tu equipo, cifradas con una clave protegida por el sistema operativo. Nunca se envían a ningún sitio, ni siquiera a un [agente de IA](/es/docs/ai-agents/).

## Cuando la conexión falla

| Mensaje | Causa probable |
|---|---|
| `ECONNREFUSED` | Nada escucha en ese host y puerto: revisa el puerto y que el servidor acepte conexiones remotas. |
| `ETIMEDOUT` o una larga espera | Un firewall bloquea el puerto: ábrelo o usa un [túnel SSH](/es/docs/connections/ssh-tunnel/). |
| `ENOTFOUND` | El nombre del host no se resuelve: revísalo o usa la dirección IP. |
| Acceso denegado, autenticación fallida | Usuario o contraseña incorrectos, o el usuario no tiene permiso desde tu dirección. |
| Errores de certificado | Ver [SSL](/es/docs/connections/ssl/). |

La consola de la parte inferior de la ventana (<kbd>Ctrl</kbd>+<kbd>F12</kbd>, <kbd>Cmd</kbd>+<kbd>F12</kbd> en macOS) muestra las consultas que ejecuta Antares y los errores completos.
