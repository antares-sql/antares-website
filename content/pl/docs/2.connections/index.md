---
title: Połączenia
fullTitle: Łączenie z bazą danych
author: Fabio Di Stasio
description: Utwórz w Antares SQL połączenie z MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server lub DuckDB. Wspólne opcje, tryb tylko do odczytu, zapisane dane uwierzytelniające i foldery.
head:
   title: Łączenie z bazą danych | Antares SQL
---

Połączenie zawiera wszystko, czego Antares potrzebuje, aby dotrzeć do bazy danych: silnik, adres, dane uwierzytelniające i opcje. Połączenia są zapisywane na twoim komputerze i widoczne na pasku po lewej stronie; możesz mieć otwartych kilka naraz, każde we własnym obszarze roboczym.

## Tworzenie połączenia

1. Kliknij przycisk **+** (**Dodaj połączenie**) na pasku po lewej stronie.
2. Wpisz **Nazwa połączenia** i wybierz **Klient**, czyli silnik bazy danych.
3. Podaj adres i dane uwierzytelniające. Każdy silnik ma poniżej osobną stronę.
4. Naciśnij **Testuj**, aby sprawdzić, czy Antares może się połączyć, a potem **Zapisz**.

![Nowe połączenie: lista silników baz danych](/images/docs/new-connection.webp){width="1920" height="1200"}

Połączenie pojawi się na lewym pasku. Wybierz je i naciśnij **Połącz**.

| Silnik | Domyślny port | Przewodnik |
|---|---|---|
| MySQL i MariaDB | 3306 | [MySQL i MariaDB](/pl/docs/connections/mysql/) |
| PostgreSQL | 5432 | [PostgreSQL](/pl/docs/connections/postgresql/) |
| SQLite | (plik) | [SQLite](/pl/docs/connections/sqlite/) |
| Firebird SQL | 3050 | [Firebird SQL](/pl/docs/connections/firebird/) |
| SQL Server i Azure SQL | 1433 | [SQL Server](/pl/docs/connections/sqlserver/) |
| DuckDB | (plik) | [DuckDB](/pl/docs/connections/duckdb/) |

Z bazą danych, która nie jest dostępna bezpośrednio, na przykład znajduje się za zaporą, połączysz się przez [tunel SSH](/pl/docs/connections/ssh-tunnel/). Połączenia szyfrowane konfiguruje się na karcie [SSL](/pl/docs/connections/ssl/).

## Wspólne opcje

**Pytaj o dane uwierzytelniające**: Antares nie zapisuje użytkownika i hasła, tylko pyta o nie przy każdym połączeniu. Przydatne na współdzielonych komputerach i dla kont produkcyjnych.

**Tryb tylko do odczytu** (MySQL, MariaDB, PostgreSQL, SQLite, DuckDB): sama baza danych otwiera sesję tylko do odczytu, więc żadne twoje zapytanie nie może zmienić danych ani struktury, nawet wpisane przez pomyłkę. Dobre do przeglądania produkcyjnej bazy danych.

**Pojedyncze połączenie** (MySQL, MariaDB, SQL Server): Antares używa jednego połączenia z serwerem zamiast małej puli. Włącz tę opcję, gdy serwer dopuszcza niewiele połączeń na użytkownika.

## Edycja połączenia

Wybierz zamknięte połączenie na lewym pasku: zamiast kart zobaczysz jego ustawienia. Zmień je, naciśnij **Zapisz**, a potem **Połącz**. Jeśli połączenie jest otwarte, najpierw kliknij je prawym przyciskiem myszy i wybierz **Rozłącz**.

## Porządkowanie połączeń

- **Foldery**: przeciągnij połączenie na inne, aby utworzyć folder, albo kliknij połączenie prawym przyciskiem myszy i wybierz **Nowy folder** lub **Przenieś do**. Kliknij folder prawym przyciskiem, aby zmienić jego nazwę i kolor.
- **Wygląd**: kliknij połączenie prawym przyciskiem myszy i wybierz **Wygląd**, aby nadać mu etykietę i ikonę, także własną. Wyróżniająca się ikona produkcyjnych baz danych pomaga uniknąć pomyłek.
- **Duplikat**: kliknij połączenie prawym przyciskiem myszy i wybierz **Duplikat**, aby zacząć od kopii.
- **Przenoszenie na inny komputer**: **Ustawienia → Dane** eksportuje połączenia do pliku zaszyfrowanego hasłem i importuje je na drugim komputerze. Od następnej wersji może obejmować także notatki, zapisane zapytania, otwarte karty, ustawienia i motyw.

## Gdzie są przechowywane hasła

Połączenia i hasła pozostają na twoim komputerze, zaszyfrowane kluczem chronionym przez system operacyjny. Nigdy nie są nigdzie wysyłane, nawet do [agenta AI](/pl/docs/ai-agents/).

## Gdy połączenie się nie udaje

| Komunikat | Prawdopodobna przyczyna |
|---|---|
| `ECONNREFUSED` | Nic nie nasłuchuje na tym hoście i porcie: sprawdź port oraz to, czy serwer przyjmuje połączenia zdalne. |
| `ETIMEDOUT` lub długie oczekiwanie | Zapora blokuje port: otwórz go albo użyj [tunelu SSH](/pl/docs/connections/ssh-tunnel/). |
| `ENOTFOUND` | Nie można rozwiązać nazwy hosta: sprawdź ją albo użyj adresu IP. |
| Access denied, authentication failed | Błędny użytkownik lub hasło albo użytkownik nie może łączyć się z twojego adresu. |
| Błędy certyfikatu | Patrz [SSL](/pl/docs/connections/ssl/). |

Konsola na dole okna (<kbd>Ctrl</kbd>+<kbd>F12</kbd>, w macOS <kbd>Cmd</kbd>+<kbd>F12</kbd>) pokazuje zapytania uruchamiane przez Antares i pełną treść błędów.
