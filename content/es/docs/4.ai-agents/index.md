---
title: Agentes de IA
fullTitle: Agentes de IA en Antares SQL
author: Fabio Di Stasio
description: Usa tu propio agente de IA (un modelo local con Ollama, Claude o GitHub Copilot) para leer la estructura de tus bases de datos y escribir consultas en Antares SQL. El agente nunca ejecuta SQL.
head:
   title: Agentes de IA | Antares SQL
---

Antares puede trabajar con el agente de IA que elijas: lee la estructura de tu base de datos y escribe SQL en pestañas de consulta. **El agente nunca ejecuta una consulta**: tú lees lo que ha escrito y decides si ejecutarlo.

La función es opcional y experimental. Está disponible en las versiones beta y nightly, y no se envía nada a un agente hasta que escribes un mensaje.

Las etiquetas de esta función en la app todavía están en inglés: esta guía las cita tal como las ves.

## Elige un agente

Antares no tiene un servicio de IA propio: usas un agente que ya tienes, con su propia cuenta y sus propios límites.

| Agente | Se ejecuta en | Coste | Guía |
|---|---|---|---|
| **Ollama** (integrado) | tu ordenador | gratis | [Modelos locales con Ollama](/es/docs/ai-agents/ollama/) |
| **Claude** | la nube de Anthropic | tu suscripción de Claude | [Claude](/es/docs/ai-agents/claude/) |
| **GitHub Copilot** | la nube de GitHub | tu plan de Copilot | [GitHub Copilot](/es/docs/ai-agents/copilot/) |

Si tus datos no deben salir de tu ordenador, usa Ollama: el modelo se ejecuta en local y Antares habla con él directamente.

## Actívalo

1. Abre **Configuración → AI agents** y activa **Enable AI agents**.
2. En **Add an agent**, elige uno y pulsa **Añadir**. Su guía explica qué instalar antes.
3. Pulsa **Test**: Antares inicia el agente y comprueba que puede usar las herramientas de Antares.
4. Permite el agente en una conexión: abre la conexión (desconectada), ve a la pestaña **AI** y activa **Allow AI agent**.
5. Conéctate y abre el chat con el botón de la barra de título o con <kbd>Ctrl</kbd>+<kbd>Mayús</kbd>+<kbd>A</kbd>.

![Los ajustes de los agentes de IA, con Ollama y Claude](/images/docs/ai-settings.webp){width="1320" height="900"}

Cada conexión empieza con el agente desactivado: tú eliges dónde puede mirar.

## Flatpak y Snap

En Linux, Claude, GitHub Copilot y los agentes personalizados son programas instalados en tu sistema, fuera de la sandbox de las versiones Flatpak y Snap de Antares. El agente Ollama integrado funciona en todas las versiones sin pasos adicionales.

- **Flatpak**: Antares inicia el agente en tu sistema, pero el Flatpak solo puede hacerlo después de que lo permitas. Ejecuta esto una vez en un terminal y reinicia Antares:

  ```bash
  flatpak override --user --talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

  Con [Flatseal](https://flathub.org/apps/com.github.tchx84.Flatseal){:target="_blank"}: selecciona Antares SQL y añade `org.freedesktop.Flatpak` en **Session Bus → Talks**. Sin este permiso, **Test** y el chat se detienen con "The agent command was not found".

  El permiso deja a Antares iniciar cualquier programa de tu sistema, no solo el agente: añádelo solo si usas Claude, Copilot o un agente personalizado. Para quitarlo:

  ```bash
  flatpak override --user --no-talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

- **Snap**: su sandbox no puede iniciar programas instalados en tu sistema, así que solo está disponible el agente Ollama. Para usar Claude, Copilot o un agente personalizado, instala la [versión Flatpak, deb o AppImage](/es/docs/installation/linux/).

## Qué ve el agente

- **La estructura** de la conexión: esquemas, tablas, vistas, columnas, índices, claves foráneas y comentarios.
- **Nunca los datos**: no tiene ninguna herramienta que lea filas.
- **Tus pestañas de consulta**, solo cuando le das acceso: las pestañas que abrió él, las que permites desde el menú de la pestaña (**Allow AI agent access**) o cuando te lo pide, y la pestaña activa o las pestañas que añades al contexto del chat.
- **Los planes de consulta**, desde la próxima versión: el plan estimado de una consulta, sin los valores de sus filtros y condiciones. Consulta [Preguntar al agente de IA](/es/docs/query-plans/compare/#preguntar-al-agente-de-ia).
- **Nada más**, en la medida en que Antares puede imponerlo: rechaza cualquier petición del agente de usar una herramienta que no sea suya. El agente Ollama integrado solo tiene las herramientas de Antares, y Claude y Copilot se inician con sus propias herramientas (shell, archivos, web) desactivadas.

Nunca se envía al agente ninguna contraseña ni credencial de conexión.

### Ocultar tablas

Algunas tablas es mejor dejarlas fuera, por ejemplo usuarios, tokens o hashes de contraseñas. Una tabla oculta no existe para el agente, ni siquiera su estructura.

- En la pestaña **AI** de la conexión, elige tablas en **Hidden tables**: la lista se lee de la base de datos la primera vez que la abres. Quita una tabla de la lista para volver a mostrarla.
- Con la conexión abierta, haz clic derecho en una tabla del explorador y elige **Hide from the AI agent** (o **Show to the AI agent**).

![La pestaña de IA de una conexión, con el agente permitido](/images/docs/ai-connection.webp){width="1290" height="539"}

## Usar el chat

- Pregunta sobre la base de datos o pide una consulta: el agente la escribe en una pestaña de consulta marcada como pestaña de IA.
- Escribe `@` para añadir un esquema, una tabla u otra pestaña de consulta al contexto de tu mensaje, y `/` para los comandos del agente.
- Las etiquetas sobre el mensaje muestran el contexto que se envía: el esquema actual y la pestaña de consulta activa. Quita una para dejarla fuera.
- Elige el modelo bajo el cuadro del mensaje, cuando el agente ofrece más de uno.
- Los chats anteriores están en el historial, una lista por conexión; guardarlos se puede desactivar en la configuración.

![El chat con el agente, junto a la consulta que escribió y sus resultados](/images/docs/ai-chat.webp){width="1920" height="1080"}

### Quién ejecuta el SQL

Tú. Cuando ejecutas SQL escrito por el agente, Antares muestra primero un resumen de las sentencias. Las sentencias que destruyen datos o estructura (`DROP`, `TRUNCATE`, `DELETE` o `UPDATE` sin `WHERE`) deben confirmarse escribiendo el nombre del objeto.

Un agente que quiere cambiar algo usa un cambio propuesto: espera en una pestaña hasta que lo revises.

Mientras el agente tiene acceso a una pestaña, una barra en la parte superior lo indica; **Revoke access** te devuelve la pestaña. Si el agente la necesita de nuevo, te lo pide, y tú decides.

## Agentes personalizados

Cualquier agente que hable el [Agent Client Protocol](https://agentclientprotocol.com){:target="_blank"} (ACP) se puede añadir con **Add an agent → Custom agent**: indica su comando, sus argumentos y sus variables de entorno.

Antares no puede impedir que un agente personalizado use sus propias herramientas (shell, archivos, web): usa uno solo si confías en su configuración. Los requisitos, riesgos y la configuración están en [Agentes personalizados](/es/docs/ai-agents/custom/).

## Privacidad

- Los mensajes, la estructura que lee el agente y el SQL de las pestañas de su contexto van al agente que elegiste, según las condiciones de su proveedor. Con Ollama, nada sale de tu ordenador.
- El agente nunca lee el contenido de tus tablas, pero puede haber datos en el SQL de las pestañas (p. ej., valores en un `WHERE`) y en los comentarios de tablas y columnas. Los valores citados en los errores de la base de datos (p. ej., un correo duplicado) se enmascaran antes de que el agente los vea.
- Si tratas datos personales para una empresa, usa un proveedor cubierto por un acuerdo de tratamiento de datos con tu organización, o un modelo local con Ollama.
- Los chats guardados se quedan en tu ordenador (los últimos 50). **Clear history** en la configuración los borra.
