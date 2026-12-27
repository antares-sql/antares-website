---
title: Wstawianie wierszy
fullTitle: Wstawianie wierszy do tabeli
author: Fabio Di Stasio
description: "Wstaw jeden wiersz lub do 1000 naraz w Antares SQL: wybierz dla każdej kolumny wartość domyślną bazy, NULL, własną wartość lub wygenerowane fałszywe dane, zduplikuj wiersz, zobacz podgląd przed wstawieniem."
head:
   title: Wstawianie wierszy do tabeli | Antares SQL
---

Antares wstawia wiersze do tabeli z jednego okna: pojedynczy wiersz wpisany ręcznie, kopię istniejącego wiersza albo do 1000 wierszy **fałszywych danych** do wypełnienia testowej bazy. Dla każdej kolumny decydujesz, skąd pochodzi jej wartość.

## Otwieranie okna

- Otwórz tabelę i naciśnij **Wstaw wiersze** na pasku nad danymi.
- Albo kliknij wiersz prawym przyciskiem myszy i wybierz **Duplikat**: okno otworzy się z wartościami tego wiersza, gotowymi do zmiany i wstawienia.

![Okno wstawiania wierszy do tabeli](/images/docs/insert-rows.webp){width="1920" height="1200"}

## Źródło wartości każdej kolumny

Każda kolumna tabeli to wiersz w oknie, z typem, oznaczeniami **PK**, **AI** (auto increment) i **FK** oraz źródłem wartości (**Origin**):

| Origin | Co zostanie wstawione |
|---|---|
| **Default** | Nic: kolumna jest pomijana w `INSERT`, a baza danych stosuje wartość domyślną. Jest ona pokazana na szaro, na przykład `auto_increment`, `CURRENT_TIMESTAMP` lub `NULL`. |
| **NULL** | `NULL`. Dostępne tylko dla kolumn dopuszczających NULL. |
| **Value** | Wartość, którą wpiszesz. Daty i godziny mają maskę, klucze obce i typy wyliczeniowe listę wartości, a kolumny binarne przycisk **Przeglądaj** do wczytania pliku. |
| **Generate** | Fałszywa wartość, nowa dla każdego wiersza. Patrz [Fałszywe dane](/pl/docs/insert-rows/fake-data/). |

Antares sam wybiera początkowe źródło: **Default** dla kolumn, które baza danych wypełnia sama (auto increment, kolumny generowane, znaczniki czasu `ON UPDATE`) lub które mają wartość domyślną, a **Value** dla pozostałych. Kolumny generowane można tylko pozostawić bazie danych.

Kolumny oznaczone czerwoną **\*** są **wymagane**: nie mają wartości domyślnej i nie przyjmują `NULL`. Dopóki któraś z nich jest ustawiona na **Default** albo jakaś kolumna na **Generate** bez generatora, okno wskazuje ją, a przycisk **Insert** pozostaje wyłączony.

## Wstawianie

Ustaw liczbę wierszy w **Rows** (od 1 do 1000) i naciśnij **Insert N rows**. Wszystkie wiersze są zapisywane jednym `INSERT`: jeśli baza danych odrzuci któryś z nich, na przykład z powodu zduplikowanego klucza, nic nie zostanie wstawione, a komunikat błędu wyjaśni dlaczego.

Przy duplikowaniu wiersza kopia zachowuje wszystkie wartości poza kolumnami, które baza danych wypełnia sama; te wracają na **Default**. Przed wstawieniem zmień klucz główny i każdą inną unikalną kolumnę.

## Przewodniki

- [Fałszywe dane](/pl/docs/insert-rows/fake-data/): generatory, **Fill with fake data**, język danych, podgląd, klucze obce.

## Warto wiedzieć

- **Każdy silnik.** Okno działa tak samo w MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server i DuckDB.
- **Wyzwalacze nadal działają.** Wyzwalacz może zmienić wstawione dane: w przykładowej bazie Sakila `customer.create_date` zawsze otrzymuje bieżący czas.
- **Klawiatura.** <kbd>Tab</kbd> przechodzi między źródłami i wartościami, strzałki wybierają opcję, pisanie na liście generatorów ją filtruje, a <kbd>Esc</kbd> zamyka najpierw otwartą listę, a potem okno.
