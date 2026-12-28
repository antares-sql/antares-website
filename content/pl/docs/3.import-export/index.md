---
title: Import i eksport
fullTitle: Import i eksport zrzutów SQL
author: Fabio Di Stasio
description: "Twórz kopie zapasowe, kopiuj i przenoś bazy danych w Antares SQL: eksportuj schematy i tabele do zrzutów SQL oraz importuj skrypty SQL w MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server i DuckDB."
head:
   title: Import i eksport zrzutów SQL | Antares SQL
---

Antares może zapisać schemat lub wybrane jego tabele do **zrzutu SQL**: pliku tekstowego z instrukcjami, które odtwarzają strukturę i wstawiają dane. Może też uruchomić w schemacie skrypt SQL, na przykład zrzut utworzony przez Antares, `mysqldump` lub `pg_dump`.

Przydaje się to, aby:

- utworzyć kopię zapasową bazy danych przed ryzykowną zmianą;
- skopiować bazę danych z produkcji na swój komputer lub odwrotnie;
- udostępnić zespołowi przykładową bazę danych.

| Silnik | Eksport | Import |
|---|---|---|
| MySQL i MariaDB | Tak | Tak |
| PostgreSQL | Tak | Tak |
| SQLite, Firebird SQL, SQL Server | Tak | Tak |
| DuckDB | Następna wersja | Następna wersja |

Antares importuje także zrzuty utworzone przez `mysqldump`, `mariadb-dump`, `pg_dump` (format tekstowy) i pgAdmin.

## Przewodniki

- [Eksport schematu lub tabeli](/pl/docs/import-export/export/): wybór tabel, struktury i danych, format pliku.
- [Import skryptu SQL](/pl/docs/import-export/import/): uruchamianie zrzutu w schemacie i obsługa błędów.
- [Import plików CSV, JSON i Parquet](/pl/docs/import-export/files/): dodawanie do tabeli wierszy pliku danych lub tworzenie z niego tabeli (następna wersja).
- [Kopiowanie schematu do innego połączenia](/pl/docs/import-export/copy/): bez pliku, także do innego silnika (następna wersja).

## Inne rodzaje eksportu

- **Wyniki zapytań**: przycisk **Eksportuj** nad wynikami w karcie zapytania zapisuje je jako JSON, CSV, tablicę PHP lub instrukcje SQL `INSERT`. Od następnej wersji, gdy siatka nie zawiera wszystkich wierszy tabeli lub zapytania, okno pyta, czy wyeksportować tylko pokazane wiersze, czy wszystkie. Również od następnej wersji eksport do `INSERT` może pominąć kolumny auto increment.
- **Zapisane połączenia**: **Ustawienia → Dane** eksportuje twoje połączenia, a nie bazy danych, do pliku zaszyfrowanego hasłem. Od następnej wersji może obejmować także notatki, zapisane zapytania, otwarte karty, ustawienia i motyw.

Eksport i import działają w tle, w osobnym procesie: w tym czasie możesz dalej pracować w Antares. Od następnej wersji ikona **Tasks** na pasku po lewej pokazuje trwające i zakończone zadania wraz z postępem.
