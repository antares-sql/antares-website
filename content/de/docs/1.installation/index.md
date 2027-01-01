---
title: Installation
fullTitle: Antares SQL installieren
author: Fabio Di Stasio
description: Lade Antares SQL, den freien Open-Source-SQL-Client, für Windows, macOS und Linux herunter und installiere ihn. Welches Paket, stabile und Beta-Versionen, wie Updates funktionieren.
head:
   title: Antares SQL unter Windows, macOS und Linux installieren | Antares SQL
---

Antares SQL ist kostenlos und Open Source, ohne kostenpflichtige Version und ohne Konto. Es läuft unter Windows, macOS und Linux, und jedes Paket enthält dieselbe App mit denselben Funktionen.

![Antares SQL mit einer geöffneten MySQL-Tabelle: links die Verbindungen, daneben der Explorer und die Daten](/images/docs/main-window.webp){width="1920" height="1200"}

Lade es von der [Download-Seite](/de/downloads/) herunter: Sie hebt die passenden Dateien für dein System hervor.

## Paket wählen

| System | Pakete | Anleitung |
|---|---|---|
| **Windows** 10 und 11 (x64; ARM64 ab der nächsten Version) | Installer (`.exe`), portable `.exe`, Microsoft Store | [Windows](/de/docs/installation/windows/) |
| **macOS** (Apple Silicon und Intel) | `.dmg` | [macOS](/de/docs/installation/macos/) |
| **Linux** (x64 und ARM64) | Flatpak, Snap, AUR, APT-Repository, `.deb`, AppImage | [Linux](/de/docs/installation/linux/) |

Antares hat kein Budget für Code-Signing-Zertifikate. Außerhalb des Microsoft Store kann dein System daher beim ersten Start eine Warnung zeigen. Die Anleitungen oben zeigen, wie du sie umgehst.

## Stabil, Beta und Nightly

- **Stabil**: die empfohlene Version.
- **Beta**: die Neuerungen der nächsten stabilen Version, einige Wochen früher. Beta-Versionen findest du auf der [Download-Seite](/de/downloads/) und auf [GitHub](https://github.com/antares-sql/antares/releases){:target="_blank"}.
- **Nightly**: jede Nacht aus dem Entwicklungszweig gebaut, nur zum Testen. Sie kann fehlerhaft sein.

Verbindungen und Einstellungen teilen sich die stabile und die Beta-Version: Du kannst zwischen beiden wechseln.

## Updates

| Paket | Wie es aktualisiert wird |
|---|---|
| Windows-Installer, AppImage | Antares sucht nach Updates und installiert sie beim Neustart (**Einstellungen → Aktualisierung**) |
| Microsoft Store, Flatpak, Snap | Über den Store, wie andere Apps |
| APT-Repository, AUR | Mit deinem Paketmanager (`apt upgrade`, dein AUR-Helper) |
| macOS, Windows portable, manuell geladenes `.deb` | Neue Version herunterladen und über die alte installieren |

Um Beta-Versionen über die automatische Aktualisierung zu erhalten, aktiviere **Beta-Aktualisierungen berücksichtigen** unter **Einstellungen → Aktualisierung**.

## Voraussetzungen

- Ein 64-Bit-System. Auf ARM läuft Antares unter macOS (Apple Silicon) und Linux (ARM64), ab der nächsten Version auch unter Windows (ARM64).
- Sonst nichts: SQLite ist eingebaut, und die Treiber der anderen Datenbanken sind Teil der App. Du brauchst nur Zugriff auf einen Datenbankserver.

Nächster Schritt: [erstelle deine erste Verbindung](/de/docs/connections/).
