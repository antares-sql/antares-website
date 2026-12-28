---
title: Schemavergleich
fullTitle: Zwei Schemas vergleichen
author: Fabio Di Stasio
description: "Sieh die Unterschiede zwischen zwei Datenbankschemas mit Antares SQL, zum Beispiel Staging und Produktion: Tabellen, Spalten, Indizes, Views und Routinen nebeneinander, für MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server und DuckDB."
head:
   title: Zwei Datenbankschemas vergleichen | Antares SQL
---

Fehlt der Produktivdatenbank eine Spalte, die es in Staging gibt? Antares vergleicht die **Struktur** zweier Schemas und zeigt, was sich unterscheidet: Tabellen mit Spalten, Indizes und Schlüsseln, Views, Trigger und Routinen. Aus den Unterschieden kann es das [Skript schreiben, das sie angleicht](/de/docs/schema-comparison/migration-script/).

Der Vergleich liest nur: Er ändert nichts und liest die Zeilen nicht.

Die Bezeichnungen dieses Tabs sind in der App noch nicht ins Deutsche übersetzt: Diese Anleitung gibt sie so wieder, wie du sie siehst.

## Vergleichen

1. Klicke im Explorer mit der rechten Maustaste auf ein Schema und wähle **Compare with…**. Es öffnet sich ein Tab mit diesem Schema als **Source** (Quelle): So soll es sein.
2. Wähle unter **Destination** (Ziel) die Verbindung und das Schema für den Vergleich. Ist die Verbindung geschlossen, öffnet Antares sie.
3. Klicke auf **Compare**.

![Zwei verglichene Schemas: die Liste der Unterschiede und eine View nebeneinander](/images/docs/schema-comparison.webp){width="1920" height="1200"}

Die beiden Schemas können in derselben Verbindung oder in zwei verschiedenen liegen, müssen aber zur **gleichen Engine** gehören. MySQL und MariaDB gelten als gleich.

Der Pfeil zwischen den beiden Seiten vertauscht sie. **Compare again** (<kbd>F5</kbd>) liest beide Schemas neu.

## Die Unterschiede lesen

Die Liste links enthält jedes Objekt mit einer Farbe und einem Symbol:

| | Bedeutung |
|---|---|
| Grün | **Only in the source**: Dem Ziel fehlt es |
| Gelb | **Different**: in den beiden Schemas verschieden |
| Rot | **Only in the destination**: nur im Ziel vorhanden |

Gleiche Objekte sind ausgeblendet: Die Schaltfläche **=** über der Liste zeigt sie an. Wähle ein Objekt, um die Details zu sehen: bei einer Tabelle die Eigenschaften, die sich ändern, bei einer View oder Routine die beiden Definitionen nebeneinander.

Ein Dreieck markiert, was Aufmerksamkeit verdient, wenn du das Ziel an die Quelle angleichst: eine Änderung, die wegen der vorhandenen Zeilen **scheitern kann**, oder eine, bei der **Daten verloren gehen**.

## Auch vergleichen

Manche Unterschiede sind selten wichtig. Antares lässt sie weg und sagt dir, wie viele es sind. In **Summary** (Zusammenfassung) ganz oben in der Liste fügt **Compare also** sie hinzu:

- Reihenfolge der Spalten;
- Kommentare;
- Zeichensätze und Kollationen;
- Definer;
- Speicheroptionen der Tabellen.

Die Zusammenfassung nennt auch, was **nicht verglichen** wird, zum Beispiel Partitionen oder Erweiterungen, falls die Schemas welche haben.

## Anleitungen

- [Das Migrationsskript erzeugen](/de/docs/schema-comparison/migration-script/): Unterschiede wählen, Daten prüfen, Skript ausführen.

## Gut zu wissen

- **Nach einem Neustart** ist der Tab mit den beiden gewählten Schemas noch da: Klicke auf **Compare**, um sie neu zu lesen.
- **Um auch die Zeilen zu übertragen**, [kopiere das Schema](/de/docs/import-export/copy/).
