---
title: Diagramme
fullTitle: Diagramme aus Abfrageergebnissen
author: Fabio Di Stasio
description: "Mach aus den Ergebnissen einer Abfrage ein Linien-, Balken-, Streu- oder Kreisdiagramm oder eine einzelne große Zahl, mit Antares SQL. Kein Export, keine Tabellenkalkulation: Das Diagramm zeichnet die bereits geladenen Zeilen."
head:
   title: Diagramme aus Abfrageergebnissen | Antares SQL
---

Antares kann die Ergebnisse einer Abfrage als **Diagramm** zeichnen: Linien, Balken, ein Streudiagramm, ein Kreisdiagramm oder eine einzelne große Zahl. Das Diagramm ist eine zweite Ansicht der Zeilen, die du schon hast, neben dem Raster: Der Wechsel zwischen beiden führt die Abfrage nie erneut aus, und nichts verlässt deinen Computer.

Nutze Diagramme, um:

- einen Verlauf über die Zeit zu sehen, etwa Bestellungen pro Tag oder Anmeldungen pro Monat;
- Kategorien zu vergleichen, etwa Umsatz pro Land oder Tickets pro Status;
- eine Zahl, die du jeden Tag abfragst, auf einen Blick zu prüfen.

## Dein erstes Diagramm

1. Öffne einen Abfrage-Tab und schreib eine Abfrage, die eine Bezeichnung und eine Zahl liefert, zum Beispiel:

   ```sql
   SELECT category, COUNT(*) AS products
   FROM products
   GROUP BY category
   ORDER BY products DESC;
   ```

2. Führ sie aus und klick dann über den Ergebnissen auf **Chart**, neben **Grid**.
3. Antares schlägt anhand der Spalten ein Diagramm vor, hier einen Balken pro Kategorie. Ändere Typ, Spalten oder Optionen in der Leiste über dem Diagramm.

**Grid** bringt die Tabelle zurück. Der Tab merkt sich die Ansicht, in der du warst.

![Die Ergebnisse einer Abfrage als Balkendiagramm](/images/docs/chart-bar.webp){width="1920" height="1200"}

## Anleitungen

- [Ein Diagramm erstellen](/de/docs/charts/create/): Diagrammtypen, Achsen, Serien aus einer Spalte, gestapelte und horizontale Balken, Zoom.
- [Ein Diagramm speichern und teilen](/de/docs/charts/save-share/): Tabs, Notizen und `.sql`-Dateien behalten das Diagramm; kopier oder speicher es als Bild.

## Gut zu wissen

- **Aggregationen gehören ins SQL.** Das Diagramm zeichnet die Zeilen so, wie die Abfrage sie liefert: Nutze `GROUP BY`, `SUM()`, `COUNT()` und `ORDER BY`, um sie zu formen.
- **Die ersten 1.000 Zeilen.** Ein Diagramm verwendet höchstens die ersten 1.000 Zeilen des Ergebnisses; die Leiste über dem Diagramm zeigt es an, wenn es mehr gibt.
- **Jede Engine.** Diagramme funktionieren gleich auf MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server und DuckDB.
- **KI-Agenten** können für dich ein Diagramm auf einem Abfrage-Tab festlegen, ohne die Werte je zu sehen: siehe [Speichern und teilen](/de/docs/charts/save-share/#ki-agenten).
