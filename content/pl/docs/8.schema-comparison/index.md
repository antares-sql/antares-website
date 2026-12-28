---
title: Porównywanie schematów
fullTitle: Porównywanie dwóch schematów
author: Fabio Di Stasio
description: "Zobacz różnice między dwoma schematami bazy danych w Antares SQL, na przykład stagingiem i produkcją: tabele, kolumny, indeksy, widoki i procedury obok siebie, w MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server i DuckDB."
head:
   title: Porównywanie dwóch schematów bazy danych | Antares SQL
---

W bazie produkcyjnej brakuje kolumny, która jest na stagingu? Antares porównuje **strukturę** dwóch schematów i pokazuje, co się różni: tabele z kolumnami, indeksami i kluczami, widoki, wyzwalacze i procedury. Na podstawie różnic może napisać [skrypt, który je wyrówna](/pl/docs/schema-comparison/migration-script/).

Porównanie tylko czyta: niczego nie zmienia i nie odczytuje wierszy.

Etykiety tej karty nie są jeszcze przetłumaczone w aplikacji: ten przewodnik podaje je tak, jak je widzisz.

## Porównanie

1. Kliknij schemat w eksploratorze prawym przyciskiem myszy i wybierz **Compare with…**. Otworzy się karta z tym schematem jako **Source** (źródło): tak powinno być.
2. W polu **Destination** (cel) wybierz połączenie i schemat do porównania. Jeśli połączenie jest zamknięte, Antares je otworzy.
3. Naciśnij **Compare**.

![Dwa porównane schematy: lista różnic i widok obok siebie](/images/docs/schema-comparison.webp){width="1920" height="1200"}

Oba schematy mogą być w tym samym połączeniu lub w dwóch różnych, ale muszą należeć do **tego samego silnika**. MySQL i MariaDB liczą się jako ten sam.

Strzałka między stronami zamienia je miejscami. **Compare again** (<kbd>F5</kbd>) odczytuje oba schematy ponownie.

## Odczytywanie różnic

Lista po lewej zawiera wszystkie obiekty, z kolorem i ikoną:

| | Znaczenie |
|---|---|
| Zielony | **Only in the source**: cel go nie ma |
| Żółty | **Different**: różni się w obu schematach |
| Czerwony | **Only in the destination**: jest tylko w celu |

Jednakowe obiekty są ukryte: przycisk **=** nad listą je pokazuje. Wybierz obiekt, aby zobaczyć szczegóły: dla tabeli zmieniające się właściwości, dla widoku lub procedury obie definicje obok siebie.

Trójkąt oznacza to, na co warto uważać przy wyrównywaniu celu do źródła: zmianę, która **może się nie udać** z powodu istniejących wierszy, albo taką, która **traci dane**.

## Porównaj także

Niektóre różnice rzadko mają znaczenie: Antares je pomija i podaje, ile ich jest. W podsumowaniu (**Summary**) na górze listy **Compare also** je dodaje:

- kolejność kolumn;
- komentarze;
- zestawy znaków i porównania (collation);
- definery;
- opcje przechowywania tabel.

Podsumowanie wymienia też to, co **nie jest porównywane**, na przykład partycje lub rozszerzenia, jeśli schematy je mają.

## Przewodniki

- [Generowanie skryptu migracji](/pl/docs/schema-comparison/migration-script/): wybór różnic, sprawdzenie danych, uruchomienie skryptu.

## Warto wiedzieć

- **Po ponownym uruchomieniu** karta nadal jest otwarta z wybranymi schematami: naciśnij **Compare**, aby odczytać je ponownie.
- **Aby przenieść także wiersze**, [skopiuj schemat](/pl/docs/import-export/copy/).
