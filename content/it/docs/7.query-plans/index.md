---
title: Piani delle query
fullTitle: Piani delle query
author: Fabio Di Stasio
description: "Guarda come il database esegue una query con Antares SQL: il piano come albero di passi, i più costosi in evidenza, i tempi reali misurati su richiesta, su MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server e DuckDB."
head:
   title: Piani delle query | Antares SQL
---

Prima di eseguire una query, il database decide **come** eseguirla: quali tabelle leggere per prime, se usare un indice o leggere tutta la tabella, come unire le righe. Questa decisione è il **piano della query**. Antares lo mostra come un albero di passi, con i più costosi in evidenza, così una query lenta ti dice dove passa il suo tempo.

Usa il piano per:

- capire perché una query è lenta;
- verificare che un nuovo indice venga davvero usato;
- confrontare due modi di scrivere la stessa query.

## Spiegare una query

In una scheda di query, metti il cursore nella query, o selezionala, e:

- premi <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> (<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> su macOS);
- oppure apri la freccia accanto a **Esegui** e scegli **Spiega query**. La stessa voce è nel menu del clic destro dell'editor e nella command palette.

Antares spiega una query alla volta: con più query selezionate ti chiede di selezionarne una sola. La query **non viene eseguita**: il database la pianifica soltanto, quindi spiegare una `DELETE` non cancella nulla.

Il risultato si apre nella vista **Piano**, accanto a **Griglia**. Anche un `EXPLAIN` scritto da te si apre lì, quando Antares ne sa leggere il formato: per esempio `EXPLAIN (FORMAT JSON)` su PostgreSQL o `EXPLAIN FORMAT=JSON` su MySQL.

![Il piano di una query: il passo più costoso è la lettura completa di una tabella](/images/docs/query-plan.webp){width="1920" height="1200"}

## Leggere il piano

Ogni riga dell'albero è un passo: cosa fa (**Seq Scan**, **Index lookup**, **Hash join**…), la tabella o l'indice che usa e quante righe si aspetta. I passi dentro un passo gli forniscono le loro righe: leggi l'albero dai passi più interni verso l'alto.

- La barra a destra mostra la quota di ogni passo sul costo totale, o sul tempo totale quando i tempi sono misurati.
- I passi più costosi, fino a tre, sono segnati **#1**, **#2** e **#3**. **Vai al passo più costoso** seleziona il primo.
- Seleziona un passo per vederne tutti i dettagli nel pannello **Dettagli del passo**: oggetto, indice, righe stimate e reali, cicli, costo, tempo e quello che aggiunge il motore, come il filtro o la condizione di join.

L'albero funziona da tastiera: <kbd>↑</kbd> e <kbd>↓</kbd> si spostano tra i passi, <kbd>←</kbd> e <kbd>→</kbd> (o <kbd>Invio</kbd>) li chiudono e li aprono, e i dettagli seguono il passo selezionato.

Cosa cercare:

- **Una scansione completa di una tabella grande** (**Seq Scan**, **Full table scan**, **Table Scan**) quando la query legge solo poche righe: spesso manca un indice sulle colonne filtrate o unite. Vedi [Velocizzare una query](/it/docs/query-plans/compare/).
- **Righe stimate molto lontane da quelle reali**: il database ha pianificato su statistiche sbagliate. Aggiornarle (`ANALYZE` su PostgreSQL, `ANALYZE TABLE` su MySQL) può cambiare il piano.
- **Un passo ripetuto migliaia di volte** (**Cicli**): di solito un join fatto riga per riga.

## Tempi reali

Il piano mostrato per primo è una **stima**: il costo è un numero del motore, non un tempo. **Misura i tempi reali** esegue la query e mostra, per ogni passo, le righe reali e il tempo impiegato. **Misura di nuovo** la ripete.

Misurare **esegue la query**. Se modifica dati (`INSERT`, `UPDATE`, `DELETE`…), Antares chiede prima; sulle connessioni in sola lettura misura solo le query che non modificano dati. Per misurare una modifica senza tenerla, usa una scheda con commit manuale e fai rollback dopo.

## Motori

| Motore | Piano stimato | Tempi reali |
|---|---|---|
| PostgreSQL | Sì | Sì |
| MySQL | Sì | Da MySQL 8.0.18 |
| MariaDB | Sì | Sì |
| SQL Server | Sì | Sì |
| DuckDB | Sì | Sì |
| SQLite | Sì, solo i passi | No |
| Firebird SQL | Sì, solo i passi | No |

SQLite e Firebird SQL danno i passi e gli indici che usano, senza righe né costi.

## Guide

- [Velocizzare una query](/it/docs/query-plans/compare/): confronta un piano con il precedente, apri gli indici di una tabella, chiedi all'agente AI.
