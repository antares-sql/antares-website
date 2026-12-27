---
title: Grafici
fullTitle: Grafici dei risultati delle query
author: Fabio Di Stasio
description: "Trasforma i risultati di una query in un grafico a linee, a barre, a dispersione o a torta, o in un singolo numero, con Antares SQL. Nessun export, nessun foglio di calcolo: il grafico disegna le righe già caricate."
head:
   title: Grafici dei risultati delle query | Antares SQL
---

Antares può disegnare i risultati di una query come **grafico**: linee, barre, dispersione, torta o un singolo numero in grande. Il grafico è una seconda vista delle righe che hai già, accanto alla griglia: passare dall'una all'altra non esegue di nuovo la query, e nulla lascia il tuo computer.

Usa i grafici per:

- vedere un andamento nel tempo, come gli ordini al giorno o le iscrizioni al mese;
- confrontare categorie, come il fatturato per paese o i ticket per stato;
- controllare a colpo d'occhio un numero che interroghi ogni giorno.

## Il primo grafico

1. Apri una tab di query e scrivi una query che restituisca un'etichetta e un numero, per esempio:

   ```sql
   SELECT category, COUNT(*) AS products
   FROM products
   GROUP BY category
   ORDER BY products DESC;
   ```

2. Eseguila, poi premi **Grafico** sopra i risultati, accanto a **Griglia**.
3. Antares propone un grafico in base alle colonne, qui una barra per ogni categoria. Cambia il tipo, le colonne o le opzioni dalla barra sopra il grafico.

**Griglia** riporta la tabella. La tab ricorda la vista in cui eri.

![I risultati di una query come grafico a barre](/images/docs/chart-bar.webp){width="1920" height="1200"}

## Guide

- [Creare un grafico](/it/docs/charts/create/): tipi di grafico, assi, serie da una colonna, barre impilate e orizzontali, zoom.
- [Salvare e condividere un grafico](/it/docs/charts/save-share/): tab, note e file `.sql` conservano il grafico; copialo o salvalo come immagine.

## Da sapere

- **Le aggregazioni vanno nell'SQL.** Il grafico disegna le righe come le restituisce la query: usa `GROUP BY`, `SUM()`, `COUNT()` e `ORDER BY` per dar loro forma.
- **I primi 1.000 risultati.** Un grafico usa al massimo le prime 1.000 righe del risultato; la barra sopra il grafico lo segnala quando ce ne sono di più.
- **Tutti i motori.** I grafici funzionano allo stesso modo su MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server e DuckDB.
- **Gli agenti AI** possono impostare un grafico su una tab di query al posto tuo, senza mai vedere i valori: vedi [Salvare e condividere](/it/docs/charts/save-share/#agenti-ai).
