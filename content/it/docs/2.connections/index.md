---
title: Connessioni
fullTitle: Connettersi a un database
author: Fabio Di Stasio
description: Crea una connessione in Antares SQL a MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server o DuckDB. Opzioni comuni, modalità sola lettura, credenziali salvate e cartelle.
head:
   title: Connettersi a un database | Antares SQL
---

Una connessione contiene tutto ciò che serve ad Antares per raggiungere un database: motore, indirizzo, credenziali e opzioni. Le connessioni sono salvate sul tuo computer e compaiono nella barra a sinistra; puoi tenerne aperte diverse contemporaneamente, ognuna nel suo spazio di lavoro.

## Creare una connessione

1. Fai clic sul pulsante **+** (**Aggiungi connessione**) nella barra a sinistra.
2. Dai un **Nome connessione** e scegli il **Client**, cioè il motore del database.
3. Compila l'indirizzo e le credenziali. Ogni motore ha la sua pagina qui sotto.
4. Premi **Testa** per controllare che Antares riesca a connettersi, poi **Salva**.

![Una nuova connessione: l’elenco dei motori di database](/images/docs/new-connection.webp){width="1920" height="1200"}

La connessione compare nella barra a sinistra. Selezionala e premi **Connetti**.

| Motore | Porta predefinita | Guida |
|---|---|---|
| MySQL e MariaDB | 3306 | [MySQL e MariaDB](/it/docs/connections/mysql/) |
| PostgreSQL | 5432 | [PostgreSQL](/it/docs/connections/postgresql/) |
| SQLite | (un file) | [SQLite](/it/docs/connections/sqlite/) |
| Firebird SQL | 3050 | [Firebird SQL](/it/docs/connections/firebird/) |
| SQL Server e Azure SQL | 1433 | [SQL Server](/it/docs/connections/sqlserver/) |
| DuckDB | (un file) | [DuckDB](/it/docs/connections/duckdb/) |

Un database non raggiungibile direttamente, per esempio dietro un firewall, si può raggiungere con un [tunnel SSH](/it/docs/connections/ssh-tunnel/). Le connessioni cifrate si configurano nella scheda [SSL](/it/docs/connections/ssl/).

## Opzioni comuni

**Chiedi credenziali**: Antares non salva utente e password, e li chiede a ogni connessione. Utile sui computer condivisi o per gli account di produzione.

**Modalità sola lettura** (MySQL, MariaDB, PostgreSQL, SQLite, DuckDB): la sessione viene aperta in sola lettura dal database stesso, quindi nessuna tua query può modificare dati o struttura, nemmeno una scritta per sbaglio. Ideale per consultare un database di produzione.

**Connessione singola** (MySQL, MariaDB, SQL Server): Antares usa una sola connessione al server invece di un piccolo pool. Attivala quando il server consente poche connessioni per utente.

## Modificare una connessione

Seleziona una connessione chiusa nella barra a sinistra: al posto delle schede compaiono le sue impostazioni. Modificale, premi **Salva**, poi **Connetti**. Se la connessione è aperta, prima fai clic destro e scegli **Disconnetti**.

## Organizzare le connessioni

- **Cartelle**: trascina una connessione su un'altra per creare una cartella, oppure fai clic destro su una connessione e scegli **Nuova cartella** o **Sposta in**. Fai clic destro su una cartella per cambiarne nome e colore.
- **Aspetto**: fai clic destro su una connessione e scegli **Aspetto** per darle un'etichetta e un'icona, anche personalizzata. Un'icona diversa per i database di produzione aiuta a evitare errori.
- **Duplica**: fai clic destro su una connessione e scegli **Duplica** per partire da una copia.
- **Spostare su un altro computer**: **Impostazioni → Dati** esporta le connessioni in un file cifrato con una password, e le importa sull'altro computer. Dalla prossima versione può includere anche note, query salvate, schede aperte, impostazioni e tema.

## Dove sono salvate le password

Connessioni e password restano sul tuo computer, cifrate con una chiave protetta dal sistema operativo. Non vengono mai inviate altrove, nemmeno a un [agente AI](/it/docs/ai-agents/).

## Quando la connessione non riesce

| Messaggio | Causa probabile |
|---|---|
| `ECONNREFUSED` | Nessun servizio ascolta su quell'host e porta: controlla la porta, e che il server accetti connessioni remote. |
| `ETIMEDOUT` o lunga attesa | Un firewall blocca la porta: aprila, o usa un [tunnel SSH](/it/docs/connections/ssh-tunnel/). |
| `ENOTFOUND` | Il nome host non si risolve: controllalo, o usa l'indirizzo IP. |
| Accesso negato, autenticazione fallita | Utente o password errati, oppure l'utente non è autorizzato dal tuo indirizzo. |
| Errori di certificato | Vedi [SSL](/it/docs/connections/ssl/). |

La console in fondo alla finestra (<kbd>Ctrl</kbd>+<kbd>F12</kbd>, <kbd>Cmd</kbd>+<kbd>F12</kbd> su macOS) mostra le query eseguite da Antares e gli errori completi.
