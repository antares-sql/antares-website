---
title: Installation
fullTitle: Install Antares SQL
author: Fabio Di Stasio
description: Download and install Antares SQL, the free and open source SQL client, on Windows, macOS and Linux. Which package to choose, stable and beta versions, and how updates work.
head:
   title: Install Antares SQL on Windows, macOS and Linux | Antares SQL
---

Antares SQL is free and open source, with no paid version and no account to create. It runs on Windows, macOS and Linux, and every package contains the same app with the same features.

![Antares SQL with a MySQL table open: connections on the left, then the explorer and the data](/images/docs/main-window.webp){width="1920" height="1200"}

Download it from the [downloads page](/downloads/): it highlights the right files for your system.

## Choose a package

| System | Packages | Guide |
|---|---|---|
| **Windows** 10 and 11 (x64; ARM64 from the next version) | Installer (`.exe`), portable `.exe`, Microsoft Store | [Windows](/docs/installation/windows/) |
| **macOS** (Apple Silicon and Intel) | `.dmg` | [macOS](/docs/installation/macos/) |
| **Linux** (x64 and ARM64) | Flatpak, Snap, AUR, APT repository, `.deb`, AppImage | [Linux](/docs/installation/linux/) |

Antares has no budget for code-signing certificates, so outside the Microsoft Store your system may warn you the first time you open it. The guides above show how to get past the warning.

## Stable, beta and nightly

- **Stable**: the recommended version.
- **Beta**: the new features of the next stable version, a few weeks early. Beta versions are on the [downloads page](/downloads/) and on [GitHub](https://github.com/antares-sql/antares/releases){:target="_blank"}.
- **Nightly**: built every night from the development branch, for testing only. It can break.

Your connections and settings are shared by the stable and beta versions: you can switch from one to the other.

## Updates

| Package | How it updates |
|---|---|
| Windows installer, AppImage | Antares checks for updates and installs them when you restart it (**Settings → Update**) |
| Microsoft Store, Flatpak, Snap | From the store, like the other apps |
| APT repository, AUR | With your package manager (`apt upgrade`, your AUR helper) |
| macOS, Windows portable, `.deb` downloaded by hand | Download the new version and install it over the old one |

To receive beta versions through the updater, switch on **Include beta updates** in **Settings → Update**.

## Requirements

- A 64-bit system. On ARM, Antares runs on macOS (Apple Silicon) and Linux (ARM64), and from the next version on Windows (ARM64) too.
- Nothing else: SQLite is built in, and the drivers of the other databases are part of the app. You only need access to a database server.

Next step: [create your first connection](/docs/connections/).
