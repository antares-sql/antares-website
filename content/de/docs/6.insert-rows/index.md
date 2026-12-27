---
title: Zeilen einfügen
fullTitle: Zeilen in eine Tabelle einfügen
author: Fabio Di Stasio
description: "Füge mit Antares SQL eine Zeile oder bis zu 1.000 auf einmal ein: Wähle für jede Spalte den Default der Datenbank, NULL, einen Wert oder generierte Fake-Daten, dupliziere eine Zeile, prüfe die Vorschau vor dem Einfügen."
head:
   title: Zeilen in eine Tabelle einfügen | Antares SQL
---

Antares fügt Zeilen über einen einzigen Dialog in eine Tabelle ein: eine von Hand eingegebene Zeile, die Kopie einer vorhandenen Zeile oder bis zu 1.000 Zeilen mit **Fake-Daten**, um eine Testdatenbank zu füllen. Du entscheidest Spalte für Spalte, woher jeder Wert kommt.

## Den Dialog öffnen

- Öffne eine Tabelle und drücke **Insert rows** in der Leiste über den Daten.
- Oder klicke mit der rechten Maustaste auf eine Zeile und wähle **Duplicate**: Der Dialog öffnet sich mit den Werten dieser Zeile, bereit zum Ändern und Einfügen.

![Der Dialog zum Einfügen von Zeilen in eine Tabelle](/images/docs/insert-rows.webp){width="1920" height="1200"}

## Die Herkunft jeder Spalte

Jede Spalte der Tabelle ist eine Zeile des Dialogs, mit ihrem Typ, den Badges **PK**, **AI** (Auto-Increment) und **FK** und einer Herkunft (**Origin**):

| Origin | Was eingefügt wird |
|---|---|
| **Default** | Nichts: Die Spalte bleibt aus dem `INSERT` heraus, und die Datenbank setzt ihren Default. Der Default wird grau angezeigt, zum Beispiel `auto_increment`, `CURRENT_TIMESTAMP` oder `NULL`. |
| **NULL** | `NULL`. Nur für Spalten angeboten, die NULL erlauben. |
| **Value** | Der Wert, den du eingibst. Datum und Uhrzeit haben eine Eingabemaske, Fremdschlüssel und Enums eine Liste ihrer Werte, binäre Spalten eine Schaltfläche **Suchen**, um eine Datei zu laden. |
| **Generate** | Ein Fake-Wert, neu für jede Zeile. Siehe [Fake-Daten](/de/docs/insert-rows/fake-data/). |

Antares wählt die Anfangsherkunft für dich: **Default** für Spalten, die die Datenbank selbst füllt (Auto-Increment, generierte Spalten, `ON UPDATE`-Zeitstempel) oder die einen Default haben, **Value** für die übrigen. Generierte Spalten können nur der Datenbank überlassen werden.

Mit einem roten **\*** markierte Spalten sind **Pflichtspalten**: Sie haben keinen Default und erlauben kein `NULL`. Solange eine davon auf **Default** steht oder eine Spalte auf **Generate** ohne Generator, nennt der Dialog sie, und **Insert** bleibt deaktiviert.

## Einfügen

Lege unter **Rows** fest, wie viele Zeilen (1 bis 1.000), und drücke **Insert N rows**. Alle Zeilen werden mit einem einzigen `INSERT` geschrieben: Lehnt die Datenbank eine davon ab, etwa wegen eines doppelten Schlüssels, wird nichts eingefügt, und die Fehlermeldung nennt den Grund.

Wenn du eine Zeile duplizierst, behält die Kopie alle Werte außer den Spalten, die die Datenbank selbst füllt; diese kehren auf **Default** zurück. Ändere vor dem Einfügen den Primärschlüssel und jede eindeutige Spalte.

## Anleitungen

- [Fake-Daten](/de/docs/insert-rows/fake-data/): Generatoren, **Fill with fake data**, Sprache der Daten, Vorschau, Fremdschlüssel.

## Gut zu wissen

- **Alle Engines.** Der Dialog funktioniert gleich unter MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server und DuckDB.
- **Trigger laufen weiter.** Ein Trigger kann ändern, was du eingefügt hast: In der Beispieldatenbank Sakila wird `customer.create_date` immer auf die aktuelle Zeit gesetzt.
- **Tastatur.** <kbd>Tab</kbd> wechselt zwischen Herkünften und Werten, die Pfeiltasten wählen eine Option, Tippen in einer Generatorliste filtert sie, <kbd>Esc</kbd> schließt zuerst eine offene Liste und dann den Dialog.
