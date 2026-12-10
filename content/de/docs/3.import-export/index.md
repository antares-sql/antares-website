---
title: Import und Export
fullTitle: SQL-Dumps importieren und exportieren
author: Fabio Di Stasio
description: "Datenbanken sichern, kopieren und umziehen mit Antares SQL: Schemas und Tabellen als SQL-Dumps exportieren und SQL-Skripte importieren, unter MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL und SQL Server."
head:
   title: SQL-Dumps importieren und exportieren | Antares SQL
---

Antares kann ein Schema oder einige seiner Tabellen in einem **SQL-Dump** speichern: einer Textdatei mit den Anweisungen, die die Struktur neu anlegen und die Daten einfügen. Es kann auch ein SQL-Skript auf einem Schema ausführen, z. B. einen Dump von Antares oder von `mysqldump` und `pg_dump`.

Nutze das, um:

- vor einer riskanten Änderung eine Datenbank zu sichern;
- eine Datenbank von der Produktion auf deinen Computer zu kopieren oder umgekehrt;
- eine Beispieldatenbank mit deinem Team zu teilen.

| Engine | Export | Import |
|---|---|---|
| MySQL und MariaDB | Ja | Ja |
| PostgreSQL | Ja | Ja |
| SQLite, Firebird SQL, SQL Server | Ab Antares 0.7.36 | Ab Antares 0.7.36 |

Antares 0.7.36 importiert auch Dumps von `mysqldump`, `mariadb-dump`, `pg_dump` (Plain-Format) und pgAdmin. Diese Version ist derzeit in der Beta: siehe [Installation](/de/docs/installation/#stabil-beta-und-nightly).

Einige Bezeichnungen der Export- und Importfenster sind in der App noch nicht ins Deutsche übersetzt: Diese Anleitungen geben sie so wieder, wie du sie siehst.

## Anleitungen

- [Ein Schema oder eine Tabelle exportieren](/de/docs/import-export/export/): Tabellen, Struktur und Daten, Dateiformat wählen.
- [Ein SQL-Skript importieren](/de/docs/import-export/import/): einen Dump auf einem Schema ausführen, was bei Fehlern passiert.

## Andere Arten von Export

- **Abfrageergebnisse**: Der Button **Export** über den Ergebnissen eines Abfrage-Tabs speichert sie als JSON, CSV, PHP-Array oder SQL-`INSERT`-Anweisungen.
- **Gespeicherte Verbindungen**: **Einstellungen → Data** exportiert deine Verbindungen, nicht die Datenbanken, in eine mit Passwort verschlüsselte Datei.

Export und Import laufen im Hintergrund in einem eigenen Prozess: Du kannst währenddessen in Antares weiterarbeiten.
