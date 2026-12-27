---
title: Import ed export
fullTitle: Importare ed esportare dump SQL
author: Fabio Di Stasio
description: "Fai backup, copia e sposta database con Antares SQL: esporta schemi e tabelle in dump SQL e importa script SQL su MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server e DuckDB."
head:
   title: Importare ed esportare dump SQL | Antares SQL
---

Antares può salvare uno schema, o alcune sue tabelle, in un **dump SQL**: un file di testo con le istruzioni che ricreano la struttura e inseriscono i dati. Può anche eseguire uno script SQL su uno schema, per esempio un dump creato da Antares o da `mysqldump` e `pg_dump`.

Usali per:

- fare un backup di un database prima di una modifica rischiosa;
- copiare un database dalla produzione al tuo computer, o viceversa;
- condividere un database di esempio con il tuo team.

| Motore | Export | Import |
|---|---|---|
| MySQL e MariaDB | Sì | Sì |
| PostgreSQL | Sì | Sì |
| SQLite, Firebird SQL, SQL Server | Da Antares 0.7.36 | Da Antares 0.7.36 |
| DuckDB | Prossima versione | Prossima versione |

Antares 0.7.36 importa anche i dump creati da `mysqldump`, `mariadb-dump`, `pg_dump` (formato plain) e pgAdmin. Al momento è in beta: vedi [Installazione](/it/docs/installation/#stabile-beta-e-nightly).

## Guide

- [Esportare uno schema o una tabella](/it/docs/import-export/export/): scegli tabelle, struttura e dati, formato del file.
- [Importare uno script SQL](/it/docs/import-export/import/): esegui un dump su uno schema, cosa succede in caso di errori.
- [Importare file CSV, JSON e Parquet](/it/docs/import-export/files/): aggiungi a una tabella le righe di un file di dati, o crea una tabella dal file (prossima versione).
- [Copiare uno schema in un'altra connessione](/it/docs/import-export/copy/): senza passare da un file, anche verso un motore diverso (prossima versione).

## Altri tipi di export

- **Risultati delle query**: il pulsante **Esporta** sopra i risultati di una scheda di query li salva come JSON, CSV, array PHP o istruzioni SQL `INSERT`. Dalla prossima versione, quando la griglia non contiene tutte le righe della tabella o della query, una finestra chiede se esportare solo le righe mostrate o tutte.
- **Connessioni salvate**: **Impostazioni → Dati** esporta le tue connessioni, non i database, in un file cifrato con una password.

Export e import girano in background, in un processo separato: nel frattempo puoi continuare a lavorare in Antares. Dalla prossima versione, l'icona **Attività** nella barra a sinistra elenca quelli in corso e quelli conclusi, con il loro avanzamento.
