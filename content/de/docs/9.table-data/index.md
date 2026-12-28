---
title: Tabellendaten
fullTitle: Tabellendaten ansehen und bearbeiten
author: Fabio Di Stasio
description: "Bearbeite die Daten einer Tabelle mit Antares SQL und prüfe die Änderungen und ihr SQL vor dem Speichern. Favoriten, Suche mit regulären Ausdrücken, exakte Zeilenzahl, Spalten als SQL-Liste kopieren."
head:
   title: Tabellendaten ansehen und bearbeiten | Antares SQL
---

Doppelklicke im Explorer auf eine Tabelle, um ihre Daten zu öffnen. Diese Anleitung zeigt, wie du sie sicher änderst und schneller zu den gesuchten Zeilen kommst.

Einige Bezeichnungen sind in der App noch nicht ins Deutsche übersetzt: Diese Anleitung gibt sie so wieder, wie du sie siehst.

## Änderungen vor dem Speichern prüfen

Doppelklicke auf eine Zelle, um sie zu bearbeiten. Der neue Wert ist **noch nicht gespeichert**: Die Zelle wird hervorgehoben, und eine Leiste unter dem Raster zählt die Änderungen.

![Zwei geänderte Zellen mit der Leiste zum Prüfen und Speichern](/images/docs/table-changes.webp){width="1920" height="1200"}

- **SQL preview** zeigt die Anweisungen, die ausgeführt werden.
- **Speichern** schreibt alle Änderungen in einer einzigen Transaktion: Wird eine abgelehnt, wird keine gespeichert.
- **Verwerfen** verwirft alle. Für eine einzelne Zelle klicke sie mit der rechten Maustaste an und wähle **Restore original value**.

Die Zeilen von Views lassen sich nicht bearbeiten.

Soll jede Zelle gespeichert werden, sobald du sie verlässt? Schalte **Confirm data changes** unter **Einstellungen → Allgemein** aus.

## Zeilen zählen

Die Zeilenzahl ist bis 100.000 exakt. Darüber könnte das Zählen lange dauern, daher zeigt Antares eine Schätzung mit **≈** oder **> 100.000**: Klicke auf die Zahl (**Count all the rows**), um die exakte zu erhalten. Die Zählung berücksichtigt die Filter.

## Von der Tabelle zur Abfrage

**Open as query** öffnet einen Abfrage-Tab mit dem `SELECT` der angezeigten Zeilen, samt Filtern, Sortierung und sichtbaren Spalten. Praktisch, um mit einem Filter zu beginnen und mit einem `JOIN` weiterzumachen.

## Eine Spalte kopieren

Klicke mit der rechten Maustaste auf den Kopf einer Spalte und wähle **Copy column**:

- **SQL list**: `1, 2, 3` oder `'a', 'b'`, fertig für ein `IN (…)`;
- **One per line**: für einen Text oder eine Tabellenkalkulation.

Um nur einige Werte zu kopieren, markiere ihre Zeilen und nutze **Kopieren** im Menü der Zellen.

## Tabellen schneller finden

- **Favoriten**: Klicke mit der rechten Maustaste auf eine Tabelle oder View und wähle **Add to favorites**. Sie bleibt oben im Explorer, auch wenn ihr Schema geschlossen ist.
- **Reguläre Ausdrücke**: die Schaltfläche **.\*** im Suchfeld des Explorers. `^order` findet Tabellen, die mit „order“ beginnen, `_log$` solche, die auf „_log“ enden.

## Siehe auch

- [Zeilen einfügen](/de/docs/insert-rows/), auch mit Testdaten.
- [CSV-, JSON- und Parquet-Dateien](/de/docs/import-export/files/) in eine Tabelle importieren.
