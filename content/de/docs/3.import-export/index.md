---
title: Import und Export
fullTitle: SQL-Dumps importieren und exportieren
author: Fabio Di Stasio
description: "Datenbanken sichern, kopieren und umziehen mit Antares SQL: Schemas und Tabellen als SQL-Dumps exportieren und SQL-Skripte importieren, unter MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server und DuckDB."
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
| SQLite, Firebird SQL, SQL Server | Ja | Ja |
| DuckDB | Nächste Version | Nächste Version |

Antares importiert auch Dumps von `mysqldump`, `mariadb-dump`, `pg_dump` (Plain-Format) und pgAdmin.

Einige Bezeichnungen der Export- und Importfenster sind in der App noch nicht ins Deutsche übersetzt: Diese Anleitungen geben sie so wieder, wie du sie siehst.

## Anleitungen

- [Ein Schema oder eine Tabelle exportieren](/de/docs/import-export/export/): Tabellen, Struktur und Daten, Dateiformat wählen.
- [Ein SQL-Skript importieren](/de/docs/import-export/import/): einen Dump auf einem Schema ausführen, was bei Fehlern passiert.
- [CSV-, JSON- und Parquet-Dateien importieren](/de/docs/import-export/files/): die Zeilen einer Datendatei zu einer Tabelle hinzufügen oder eine Tabelle daraus erstellen (nächste Version).
- [Ein Schema in eine andere Verbindung kopieren](/de/docs/import-export/copy/): ohne Datei, auch zu einer anderen Engine (nächste Version).

## Andere Arten von Export

- **Abfrageergebnisse**: Der Button **Export** über den Ergebnissen eines Abfrage-Tabs speichert sie als JSON, CSV, PHP-Array oder SQL-`INSERT`-Anweisungen. Ab der nächsten Version fragt ein Dialog, wenn das Raster nicht alle Zeilen der Tabelle oder der Abfrage enthält, ob nur die angezeigten oder alle Zeilen exportiert werden sollen. Ebenfalls ab der nächsten Version kann der Export als `INSERT` die Auto-Increment-Spalten weglassen.
- **Gespeicherte Verbindungen**: **Einstellungen → Data** exportiert deine Verbindungen, nicht die Datenbanken, in eine mit Passwort verschlüsselte Datei. Ab der nächsten Version kann sie auch Notizen, gespeicherte Abfragen, offene Tabs, Einstellungen und das Theme enthalten.

Export und Import laufen im Hintergrund in einem eigenen Prozess: Du kannst währenddessen in Antares weiterarbeiten. Ab der nächsten Version listet das Symbol **Tasks** in der Leiste links die laufenden und beendeten mit ihrem Fortschritt auf.
