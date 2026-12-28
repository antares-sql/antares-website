---
title: Dane tabel
fullTitle: Przeglądanie i edycja danych tabel
author: Fabio Di Stasio
description: "Edytuj dane tabeli w Antares SQL i przejrzyj zmiany oraz ich SQL przed zapisaniem. Ulubione tabele, wyszukiwanie wyrażeniami regularnymi, dokładna liczba wierszy, kolumny kopiowane jako lista SQL."
head:
   title: Przeglądanie i edycja danych tabel | Antares SQL
---

Kliknij dwukrotnie tabelę w eksploratorze, aby otworzyć jej dane. Ten przewodnik pokazuje, jak bezpiecznie je zmieniać i szybciej docierać do potrzebnych wierszy.

Niektóre etykiety nie są jeszcze przetłumaczone w aplikacji: ten przewodnik podaje je tak, jak je widzisz.

## Przegląd zmian przed zapisaniem

Kliknij dwukrotnie komórkę, aby ją edytować. Nowa wartość **nie jest jeszcze zapisana**: komórka zostaje wyróżniona, a pasek pod siatką liczy zmiany.

![Dwie zmienione komórki i pasek do ich przejrzenia i zapisania](/images/docs/table-changes.webp){width="1920" height="1200"}

- **SQL preview** pokazuje instrukcje, które zostaną wykonane.
- **Zapisz** zapisuje wszystkie zmiany w jednej transakcji: jeśli jedna zostanie odrzucona, żadna nie zostanie zapisana.
- **Odrzuć** porzuca wszystkie. Aby cofnąć jedną komórkę, kliknij ją prawym przyciskiem myszy i wybierz **Restore original value**.

Wierszy widoków nie można edytować.

Wolisz, aby każda komórka była zapisywana zaraz po jej opuszczeniu? Wyłącz **Confirm data changes** w **Ustawienia → Ogólne**.

## Liczenie wierszy

Liczba wierszy jest dokładna do 100 000. Powyżej liczenie mogłoby długo potrwać, więc Antares pokazuje szacunek z **≈** albo **> 100 000**: kliknij liczbę (**Count all the rows**), aby poznać dokładną. Liczenie uwzględnia filtry.

## Od tabeli do zapytania

**Open as query** otwiera kartę zapytania z instrukcją `SELECT` widocznych wierszy, wraz z filtrami, kolejnością i widocznymi kolumnami. Przydaje się, by zacząć od filtra i kontynuować z `JOIN`.

## Kopiowanie kolumny

Kliknij nagłówek kolumny prawym przyciskiem myszy i wybierz **Copy column**:

- **SQL list**: `1, 2, 3` lub `'a', 'b'`, gotowe do `IN (…)`;
- **One per line**: do tekstu lub arkusza kalkulacyjnego.

Aby skopiować tylko niektóre wartości, zaznacz ich wiersze i użyj **Kopiuj** w menu komórek.

## Szybsze znajdowanie tabel

- **Ulubione**: kliknij tabelę lub widok prawym przyciskiem myszy i wybierz **Add to favorites**. Pozostanie na górze eksploratora, także gdy jej schemat jest zwinięty.
- **Wyrażenia regularne**: przycisk **.\*** w polu wyszukiwania eksploratora. `^order` znajduje tabele zaczynające się od „order”, a `_log$` kończące się na „_log”.

## Zobacz także

- [Wstawianie wierszy](/pl/docs/insert-rows/), także z fikcyjnymi danymi.
- [Import plików CSV, JSON i Parquet](/pl/docs/import-export/files/) do tabeli.
