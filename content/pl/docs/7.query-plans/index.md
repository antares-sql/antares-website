---
title: Plany zapytań
fullTitle: Plany zapytań
author: Fabio Di Stasio
description: "Zobacz w Antares SQL, jak baza wykonuje zapytanie: plan jako drzewo kroków, najkosztowniejsze wyróżnione, rzeczywiste czasy mierzone na żądanie, w MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server i DuckDB."
head:
   title: Plany zapytań | Antares SQL
---

Zanim wykona zapytanie, baza decyduje, **jak** je wykonać: które tabele czytać najpierw, czy użyć indeksu, czy czytać całą tabelę, jak łączyć wiersze. Ta decyzja to **plan zapytania**. Antares pokazuje go jako drzewo kroków, z najkosztowniejszymi wyróżnionymi, żeby wolne zapytanie powiedziało, gdzie traci czas.

Używaj planu, aby:

- zrozumieć, dlaczego zapytanie jest wolne;
- sprawdzić, czy nowy indeks jest naprawdę używany;
- porównać dwa sposoby zapisania tego samego zapytania.

## Wyjaśnienie zapytania

W karcie zapytania ustaw kursor w zapytaniu lub je zaznacz i:

- naciśnij <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> (<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> w macOS);
- albo otwórz strzałkę obok **Uruchom** i wybierz **Explain query**. Ta sama pozycja jest w menu prawego przycisku edytora i w palecie poleceń.

Antares wyjaśnia jedno zapytanie naraz: gdy zaznaczonych jest kilka, prosi o zaznaczenie tylko jednego. Zapytanie **nie jest wykonywane**: baza tylko je planuje, więc wyjaśnienie `DELETE` niczego nie usuwa.

Wynik otwiera się w widoku **Plan**, obok **Grid**. `EXPLAIN` napisany przez ciebie też się tam otwiera, gdy Antares umie odczytać jego format: na przykład `EXPLAIN (FORMAT JSON)` w PostgreSQL lub `EXPLAIN FORMAT=JSON` w MySQL.

![Plan zapytania: najkosztowniejszym krokiem jest pełny odczyt tabeli](/images/docs/query-plan.webp){width="1920" height="1200"}

## Czytanie planu

Każdy wiersz drzewa to krok: co robi (**Seq Scan**, **Index lookup**, **Hash join**…), jakiej tabeli lub indeksu używa i ilu wierszy się spodziewa. Kroki wewnątrz kroku przekazują mu swoje wiersze: czytaj drzewo od najgłębszych kroków w górę.

- Pasek po prawej pokazuje udział każdego kroku w całkowitym koszcie albo, gdy czasy są zmierzone, w całkowitym czasie.
- Najkosztowniejsze kroki, do trzech, są oznaczone **#1**, **#2** i **#3**. **Go to the costliest step** zaznacza pierwszy.
- Zaznacz krok, aby zobaczyć wszystkie jego szczegóły w panelu **Step details**: obiekt, indeks, szacowane i rzeczywiste wiersze, pętle, koszt, czas oraz to, co dodaje silnik, np. filtr lub warunek złączenia.

Drzewo działa z klawiatury: <kbd>↑</kbd> i <kbd>↓</kbd> przechodzą między krokami, <kbd>←</kbd> i <kbd>→</kbd> (lub <kbd>Enter</kbd>) zwijają je i rozwijają, a szczegóły podążają za zaznaczonym krokiem.

Na co zwracać uwagę:

- **Pełny skan dużej tabeli** (**Seq Scan**, **Full table scan**, **Table Scan**), gdy zapytanie czyta tylko kilka wierszy: często brakuje indeksu na filtrowanych lub łączonych kolumnach. Zobacz [Przyspieszanie zapytania](/pl/docs/query-plans/compare/).
- **Szacowane wiersze bardzo dalekie od rzeczywistych**: baza planowała na błędnych statystykach. Ich aktualizacja (`ANALYZE` w PostgreSQL, `ANALYZE TABLE` w MySQL) może zmienić plan.
- **Krok powtórzony tysiące razy** (**Loops**): zwykle złączenie wykonywane wiersz po wierszu.

## Rzeczywiste czasy

Plan pokazany najpierw to **szacunek**: koszt jest liczbą silnika, a nie czasem. **Measure real timings** wykonuje zapytanie i pokazuje dla każdego kroku rzeczywiste wiersze i zużyty czas. **Measure again** powtarza pomiar.

Pomiar **wykonuje zapytanie**. Jeśli zmienia ono dane (`INSERT`, `UPDATE`, `DELETE`…), Antares najpierw pyta; w połączeniach tylko do odczytu mierzy tylko zapytania, które nie zmieniają danych. Aby zmierzyć zmianę bez jej zachowania, użyj karty z ręcznym commitem i potem zrób rollback.

## Silniki

| Silnik | Plan szacowany | Rzeczywiste czasy |
|---|---|---|
| PostgreSQL | Tak | Tak |
| MySQL | Tak | Od MySQL 8.0.18 |
| MariaDB | Tak | Tak |
| SQL Server | Tak | Tak |
| DuckDB | Tak | Tak |
| SQLite | Tak, tylko kroki | Nie |
| Firebird SQL | Tak, tylko kroki | Nie |

SQLite i Firebird SQL podają kroki i używane indeksy, bez wierszy i kosztów.

## Przewodniki

- [Przyspieszanie zapytania](/pl/docs/query-plans/compare/): porównanie planu z poprzednim, otwieranie indeksów tabeli, pytanie agenta AI.
