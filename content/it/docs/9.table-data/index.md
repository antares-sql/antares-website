---
title: Dati delle tabelle
fullTitle: Sfogliare e modificare i dati delle tabelle
author: Fabio Di Stasio
description: "Modifica i dati di una tabella con Antares SQL e rivedi le modifiche e il loro SQL prima di salvarle. Tabelle preferite, ricerca con espressioni regolari, conteggio esatto delle righe, colonne copiate come lista SQL."
head:
   title: Sfogliare e modificare i dati delle tabelle | Antares SQL
---

Fai doppio clic su una tabella nell'esploratore per aprirne i dati. Questa guida mostra come modificarli in sicurezza, e alcuni modi per arrivare prima alle righe che ti servono.

## Rivedere le modifiche prima di salvarle

Fai doppio clic su una cella per modificarla. Il nuovo valore **non è ancora salvato**: la cella viene evidenziata e una barra sotto la griglia conta le modifiche.

![Due celle modificate, con la barra per rivederle e salvarle](/images/docs/table-changes.webp){width="1920" height="1200"}

- **Anteprima SQL** mostra le istruzioni che verranno eseguite.
- **Salva** scrive tutte le modifiche in un'unica transazione: se una viene rifiutata, non ne viene salvata nessuna.
- **Scarta** le annulla tutte. Per annullare una sola cella, fai clic destro e scegli **Ripristina valore originale**.

Le righe delle viste non si possono modificare.

Preferisci che ogni cella venga salvata appena la lasci? Disattiva **Conferma modifiche ai dati** in **Impostazioni → Generale**.

## Contare le righe

Il numero di righe è esatto fino a 100.000. Oltre, il conteggio potrebbe richiedere tempo, quindi Antares mostra una stima con **≈**, oppure **> 100.000**: premi il numero, **Conta tutte le righe**, per avere quello esatto. Il conteggio segue i filtri.

## Dalla tabella a una query

**Apri come query** apre una scheda di query con la `SELECT` delle righe che vedi: filtri, ordinamento e colonne visibili compresi. Comodo per partire da un filtro e proseguire con una `JOIN`.

## Copiare una colonna

Fai clic destro sull'intestazione di una colonna e scegli **Copia colonna**:

- **Lista SQL**: `1, 2, 3` o `'a', 'b'`, pronta per una `IN (…)`;
- **Uno per riga**: per un testo o un foglio di calcolo.

Per copiare solo alcuni valori, seleziona le loro righe e usa **Copia** nel menu delle celle.

## Trovare prima le tabelle

- **Preferiti**: fai clic destro su una tabella o una vista e scegli **Aggiungi ai preferiti**. Resta in cima all'esploratore, anche quando il suo schema è chiuso.
- **Espressioni regolari**: il pulsante **.\*** nel campo di ricerca dell'esploratore. `^order` trova le tabelle che iniziano con "order", `_log$` quelle che finiscono con "_log".

## Vedi anche

- [Inserire righe](/it/docs/insert-rows/), anche con dati finti.
- [Importare file CSV, JSON e Parquet](/it/docs/import-export/files/) in una tabella.
