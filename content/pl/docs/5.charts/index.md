---
title: Wykresy
fullTitle: Wykresy wyników zapytań
author: Fabio Di Stasio
description: "Zamień wyniki zapytania w wykres liniowy, słupkowy, punktowy lub kołowy albo w jedną dużą liczbę w Antares SQL. Bez eksportu i arkusza kalkulacyjnego: wykres rysuje już załadowane wiersze."
head:
   title: Wykresy wyników zapytań | Antares SQL
---

Antares może narysować wyniki zapytania jako **wykres**: linię, słupki, wykres punktowy, kołowy lub jedną dużą liczbę. Wykres to drugi widok wierszy, które już masz, obok siatki: przełączanie między nimi nigdy nie uruchamia zapytania ponownie i nic nie opuszcza twojego komputera.

Wykresy pomagają:

- zobaczyć trend w czasie, np. zamówienia na dzień lub rejestracje na miesiąc;
- porównać kategorie, np. przychód według kraju lub zgłoszenia według statusu;
- szybko sprawdzić liczbę, o którą pytasz każdego dnia.

## Twój pierwszy wykres

1. Otwórz kartę zapytania i napisz zapytanie zwracające etykietę i liczbę, na przykład:

   ```sql
   SELECT category, COUNT(*) AS products
   FROM products
   GROUP BY category
   ORDER BY products DESC;
   ```

2. Uruchom je, a potem naciśnij **Chart** nad wynikami, obok **Grid**.
3. Antares proponuje wykres na podstawie kolumn, tutaj słupek dla każdej kategorii. Typ, kolumny i opcje zmienisz na pasku nad wykresem.

**Grid** przywraca tabelę. Karta pamięta ostatnio używany widok.

![Wyniki zapytania jako wykres słupkowy](/images/docs/chart-bar.webp){width="1920" height="1200"}

## Przewodniki

- [Tworzenie wykresu](/pl/docs/charts/create/): typy wykresów, osie, serie z kolumny, słupki skumulowane i poziome, powiększanie.
- [Zapisywanie i udostępnianie wykresu](/pl/docs/charts/save-share/): wykres zachowują karty, notatki i pliki `.sql`; możesz go też skopiować lub zapisać jako obraz.

## Warto wiedzieć

- **Agregacje wykonuj w SQL.** Wykres rysuje wiersze tak, jak zwraca je zapytanie: ukształtuj je za pomocą `GROUP BY`, `SUM()`, `COUNT()` i `ORDER BY`.
- **Pierwszych 1000 wierszy.** Wykres korzysta najwyżej z pierwszych 1000 wierszy wyniku; gdy jest ich więcej, informuje o tym pasek nad wykresem.
- **Każdy silnik.** Wykresy działają tak samo w MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server i DuckDB.
- **Agenci AI** mogą ustawić za ciebie wykres w karcie zapytania, nie widząc przy tym wartości: patrz [Zapisywanie i udostępnianie](/pl/docs/charts/save-share/#agenci-ai).
