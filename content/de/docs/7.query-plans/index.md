---
title: Abfragepläne
fullTitle: Abfragepläne
author: Fabio Di Stasio
description: "Sieh mit Antares SQL, wie die Datenbank eine Abfrage ausführt: der Plan als Baum von Schritten, die teuersten hervorgehoben, echte Zeiten auf Wunsch gemessen, auf MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server und DuckDB."
head:
   title: Abfragepläne | Antares SQL
---

Bevor sie eine Abfrage ausführt, entscheidet die Datenbank, **wie** sie sie ausführt: welche Tabellen sie zuerst liest, ob sie einen Index nutzt oder die ganze Tabelle liest, wie sie die Zeilen verknüpft. Diese Entscheidung ist der **Abfrageplan**. Antares zeigt ihn als Baum von Schritten, mit den teuersten hervorgehoben, damit eine langsame Abfrage verrät, wo ihre Zeit bleibt.

Nutze den Plan, um:

- zu verstehen, warum eine Abfrage langsam ist;
- zu prüfen, ob ein neuer Index wirklich verwendet wird;
- zwei Schreibweisen derselben Abfrage zu vergleichen.

## Eine Abfrage erklären

Setze in einem Abfrage-Tab den Cursor in die Abfrage oder markiere sie und:

- drücke <kbd>Strg</kbd>+<kbd>Umschalt</kbd>+<kbd>E</kbd> (<kbd>⌘</kbd>+<kbd>Umschalt</kbd>+<kbd>E</kbd> unter macOS);
- oder öffne den Pfeil neben **Ausführen** und wähle **Explain query**. Derselbe Eintrag steht im Rechtsklickmenü des Editors und in der Befehlspalette.

Antares erklärt eine Abfrage auf einmal: Sind mehrere markiert, bittet es dich, nur eine zu markieren. Die Abfrage wird **nicht ausgeführt**: Die Datenbank plant sie nur, ein `DELETE` zu erklären löscht also nichts.

Das Ergebnis öffnet sich in der Ansicht **Plan**, neben **Grid**. Auch ein `EXPLAIN`, das du selbst schreibst, öffnet sich dort, wenn Antares sein Format lesen kann: zum Beispiel `EXPLAIN (FORMAT JSON)` auf PostgreSQL oder `EXPLAIN FORMAT=JSON` auf MySQL.

![Der Plan einer Abfrage: Der teuerste Schritt ist das vollständige Lesen einer Tabelle](/images/docs/query-plan.webp){width="1920" height="1200"}

## Den Plan lesen

Jede Zeile des Baums ist ein Schritt: was er tut (**Seq Scan**, **Index lookup**, **Hash join**…), welche Tabelle oder welchen Index er nutzt und wie viele Zeilen er erwartet. Die Schritte innerhalb eines Schritts liefern ihm ihre Zeilen: Lies den Baum von den innersten Schritten nach oben.

- Der Balken rechts zeigt den Anteil jedes Schritts an den Gesamtkosten oder, wenn Zeiten gemessen sind, an der Gesamtzeit.
- Die teuersten Schritte, bis zu drei, sind mit **#1**, **#2** und **#3** markiert. **Go to the costliest step** wählt den ersten aus.
- Wähle einen Schritt, um alle seine Details im Bereich **Step details** zu sehen: Objekt, Index, geschätzte und echte Zeilen, Schleifen, Kosten, Zeit und was die Engine hinzufügt, etwa den Filter oder die Join-Bedingung.

Der Baum funktioniert mit der Tastatur: <kbd>↑</kbd> und <kbd>↓</kbd> wechseln zwischen den Schritten, <kbd>←</kbd> und <kbd>→</kbd> (oder <kbd>Enter</kbd>) klappen sie zu und auf, und die Details folgen dem gewählten Schritt.

Worauf du achten solltest:

- **Ein vollständiger Scan einer großen Tabelle** (**Seq Scan**, **Full table scan**, **Table Scan**), wo die Abfrage nur wenige Zeilen liest: Oft fehlt ein Index auf den gefilterten oder verknüpften Spalten. Siehe [Eine Abfrage beschleunigen](/de/docs/query-plans/compare/).
- **Geschätzte Zeilen weit weg von den echten**: Die Datenbank hat mit falschen Statistiken geplant. Sie zu aktualisieren (`ANALYZE` auf PostgreSQL, `ANALYZE TABLE` auf MySQL) kann den Plan ändern.
- **Ein Schritt, der tausendfach wiederholt wird** (**Loops**): meist ein Join, der Zeile für Zeile erfolgt.

## Echte Zeiten

Der zuerst gezeigte Plan ist eine **Schätzung**: Die Kosten sind eine Zahl der Engine, keine Zeit. **Measure real timings** führt die Abfrage aus und zeigt für jeden Schritt die echten Zeilen und die benötigte Zeit. **Measure again** wiederholt es.

Messen **führt die Abfrage aus**. Ändert sie Daten (`INSERT`, `UPDATE`, `DELETE`…), fragt Antares vorher; auf schreibgeschützten Verbindungen misst es nur Abfragen, die keine Daten ändern. Um eine Änderung zu messen, ohne sie zu behalten, nutze einen Tab mit manuellem Commit und mache danach ein Rollback.

## Engines

| Engine | Geschätzter Plan | Echte Zeiten |
|---|---|---|
| PostgreSQL | Ja | Ja |
| MySQL | Ja | Ab MySQL 8.0.18 |
| MariaDB | Ja | Ja |
| SQL Server | Ja | Ja |
| DuckDB | Ja | Ja |
| SQLite | Ja, nur die Schritte | Nein |
| Firebird SQL | Ja, nur die Schritte | Nein |

SQLite und Firebird SQL liefern die Schritte und die verwendeten Indizes, ohne Zeilen oder Kosten.

## Anleitungen

- [Eine Abfrage beschleunigen](/de/docs/query-plans/compare/): einen Plan mit dem vorherigen vergleichen, die Indizes einer Tabelle öffnen, den KI-Agenten fragen.
