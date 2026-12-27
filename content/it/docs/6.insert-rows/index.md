---
title: Inserire righe
fullTitle: Inserire righe in una tabella
author: Fabio Di Stasio
description: "Inserisci una riga o fino a 1.000 alla volta con Antares SQL: scegli per ogni colonna il default del database, NULL, un valore o dati fake generati, duplica una riga, guarda l'anteprima prima di inserire."
head:
   title: Inserire righe in una tabella | Antares SQL
---

Antares inserisce righe in una tabella da un'unica finestra: una riga scritta a mano, la copia di una riga esistente, oppure fino a 1.000 righe di **dati fake** per riempire un database di test. Decidi tu, colonna per colonna, da dove arriva ogni valore.

## Aprire la finestra

- Apri una tabella, poi premi **Inserisci righe** nella barra sopra i dati.
- Oppure fai clic destro su una riga e scegli **Duplica**: la finestra si apre con i valori di quella riga, pronti da cambiare e inserire.

![La finestra per inserire righe in una tabella](/images/docs/insert-rows.webp){width="1920" height="1200"}

## L'origine di ogni colonna

Ogni colonna della tabella è una riga della finestra, con il suo tipo, i badge **PK**, **AI** (auto increment) e **FK**, e un'**Origine**:

| Origine | Cosa viene inserito |
|---|---|
| **Default** | Niente: la colonna resta fuori dall'`INSERT` e il database applica il suo default. Il default è mostrato in grigio, per esempio `auto_increment`, `CURRENT_TIMESTAMP` o `NULL`. |
| **NULL** | `NULL`. Proposto solo per le colonne che accettano NULL. |
| **Valore** | Il valore che scrivi. Date e orari hanno una maschera, chiavi esterne ed enum un elenco dei loro valori, le colonne binarie un pulsante **Sfoglia** per caricare un file. |
| **Genera** | Un valore fake, nuovo per ogni riga. Vedi [Dati fake](/it/docs/insert-rows/fake-data/). |

Antares sceglie per te l'origine di partenza: **Default** per le colonne che il database riempie da solo (auto increment, colonne generate, timestamp `ON UPDATE`) o che hanno un default, **Valore** per le altre. Le colonne generate possono solo essere lasciate al database.

Le colonne segnate con un **\*** rosso sono **obbligatorie**: non hanno un default e non accettano `NULL`. Finché una di loro è su **Default**, o una colonna è su **Genera** senza un generatore, la finestra dice quale ed **Inserisci** resta disabilitato.

## Inserire

Imposta quante righe in **Righe** (da 1 a 1.000) e premi **Inserisci N righe**. Tutte le righe sono scritte con un unico `INSERT`: se il database ne rifiuta una, per esempio per una chiave duplicata, non viene inserito niente e l'errore dice perché.

Quando duplichi una riga, la copia mantiene tutti i valori tranne le colonne che il database riempie da solo, che tornano su **Default**: cambia la chiave primaria, o qualsiasi colonna univoca, prima di inserire.

## Guide

- [Dati fake](/it/docs/insert-rows/fake-data/): generatori, **Compila con dati fake**, lingua dei dati, anteprima, chiavi esterne.

## Buono a sapersi

- **Tutti i motori.** La finestra funziona allo stesso modo su MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server e DuckDB.
- **I trigger vengono eseguiti.** Un trigger può cambiare ciò che hai inserito: nel database di esempio Sakila, `customer.create_date` viene sempre impostato all'ora corrente.
- **Tastiera.** <kbd>Tab</kbd> passa tra origini e valori, le frecce scelgono un'opzione, scrivere in un elenco di generatori lo filtra, <kbd>Esc</kbd> chiude prima un elenco aperto e poi la finestra.
