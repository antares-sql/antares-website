---
title: Instalación
fullTitle: Instalar Antares SQL
author: Fabio Di Stasio
description: Descarga e instala Antares SQL, el cliente SQL libre y de código abierto, en Windows, macOS y Linux. Qué paquete elegir, versiones estables y beta, y cómo funcionan las actualizaciones.
head:
   title: Instalar Antares SQL en Windows, macOS y Linux | Antares SQL
---

Antares SQL es gratuito y de código abierto, sin versión de pago ni cuenta que crear. Funciona en Windows, macOS y Linux, y cada paquete contiene la misma app con las mismas funciones.

![Antares SQL con una tabla de MySQL abierta: a la izquierda las conexiones, después el explorador y los datos](/images/docs/main-window.webp){width="1920" height="1200"}

Descárgalo desde la [página de descargas](/es/downloads/): resalta los archivos adecuados para tu sistema.

## Elige un paquete

| Sistema | Paquetes | Guía |
|---|---|---|
| **Windows** 10 y 11 (x64; ARM64 desde la próxima versión) | Instalador (`.exe`), `.exe` portable, Microsoft Store | [Windows](/es/docs/installation/windows/) |
| **macOS** (Apple Silicon e Intel) | `.dmg` | [macOS](/es/docs/installation/macos/) |
| **Linux** (x64 y ARM64) | Flatpak, Snap, AUR, repositorio APT, `.deb`, AppImage | [Linux](/es/docs/installation/linux/) |

Antares no tiene presupuesto para certificados de firma de código, así que fuera de Microsoft Store tu sistema puede mostrar un aviso la primera vez que lo abras. Las guías de arriba explican cómo superarlo.

## Estable, beta y nightly

- **Estable**: la versión recomendada.
- **Beta**: las novedades de la próxima versión estable, unas semanas antes. Las versiones beta están en la [página de descargas](/es/downloads/) y en [GitHub](https://github.com/antares-sql/antares/releases){:target="_blank"}.
- **Nightly**: compilada cada noche desde la rama de desarrollo, solo para pruebas. Puede fallar.

Las conexiones y la configuración se comparten entre la versión estable y la beta: puedes pasar de una a otra.

## Actualizaciones

| Paquete | Cómo se actualiza |
|---|---|
| Instalador de Windows, AppImage | Antares busca actualizaciones y las instala al reiniciar (**Configuración → Actualizar**) |
| Microsoft Store, Flatpak, Snap | Desde la tienda, como las demás apps |
| Repositorio APT, AUR | Con tu gestor de paquetes (`apt upgrade`, tu helper de AUR) |
| macOS, Windows portable, `.deb` descargado a mano | Descarga la nueva versión e instálala sobre la anterior |

Para recibir las versiones beta con el actualizador, activa **Incluir actualizaciones en fase beta** en **Configuración → Actualizar**.

## Requisitos

- Un sistema de 64 bits. En ARM, Antares funciona en macOS (Apple Silicon) y Linux (ARM64), y desde la próxima versión también en Windows (ARM64).
- Nada más: SQLite está integrado y los controladores de las demás bases de datos forman parte de la app. Solo necesitas acceso a un servidor de base de datos.

Siguiente paso: [crea tu primera conexión](/es/docs/connections/).
