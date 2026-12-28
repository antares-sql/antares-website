---
title: Confronto schemi
fullTitle: Confrontare due schemi
author: Fabio Di Stasio
description: "Guarda le differenze tra due schemi di database con Antares SQL, per esempio staging e produzione: tabelle, colonne, indici, viste e routine affiancati, su MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server e DuckDB."
head:
   title: Confrontare due schemi di database | Antares SQL
---

Al database di produzione manca una colonna che in staging c'è? Antares confronta la **struttura** di due schemi e mostra cosa è diverso: tabelle con colonne, indici e chiavi, viste, trigger e routine. Dalle differenze può scrivere lo [script che li rende uguali](/it/docs/schema-comparison/migration-script/).

Il confronto legge soltanto: non modifica nulla e non legge le righe.

## Confrontare

1. Fai clic destro su uno schema nell'esploratore e scegli **Confronta con…**. Si apre una scheda con quello schema come **Origine**: come dovrebbero essere le cose.
2. In **Destinazione** scegli la connessione e lo schema con cui confrontarlo. Se la connessione è chiusa, Antares la apre.
3. Premi **Confronta**.

![Due schemi a confronto: l'elenco delle differenze e una vista affiancata](/images/docs/schema-comparison.webp){width="1920" height="1200"}

I due schemi possono essere sulla stessa connessione o su due diverse, ma dello **stesso motore**. MySQL e MariaDB valgono come lo stesso.

La freccia tra i due lati li scambia. **Confronta di nuovo** (<kbd>F5</kbd>) rilegge entrambi gli schemi.

## Leggere le differenze

L'elenco a sinistra contiene tutti gli oggetti, con un colore e un'icona:

| | Significato |
|---|---|
| Verde | **Solo nell'origine**: la destinazione non ce l'ha |
| Giallo | **Diverso** nei due schemi |
| Rosso | **Solo nella destinazione** |

Gli oggetti uguali sono nascosti: il pulsante **=** sopra l'elenco li mostra. Seleziona un oggetto per vederne i dettagli: le proprietà che cambiano per una tabella, le due definizioni affiancate per una vista o una routine.

Un triangolo segnala ciò che merita attenzione se rendi la destinazione uguale all'origine: una modifica che **può fallire** per via delle righe presenti, o una che **perde dati**.

## Confronta anche

Alcune differenze contano di rado: Antares le lascia fuori e ti dice quante sono. Nel **Riepilogo**, in cima all'elenco, **Confronta anche** le aggiunge:

- ordine delle colonne;
- commenti;
- set di caratteri e collation;
- definer;
- opzioni di memorizzazione delle tabelle.

Il riepilogo elenca anche ciò che **non viene confrontato**, per esempio partizioni o estensioni, se gli schemi ne hanno.

## Guide

- [Generare lo script di migrazione](/it/docs/schema-comparison/migration-script/): scegliere le differenze, controllare i dati, eseguire lo script.

## Buono a sapersi

- **Dopo un riavvio** la scheda è ancora lì con i due schemi scelti: premi **Confronta** per rileggerli.
- **Per spostare anche le righe**, [copia lo schema](/it/docs/import-export/copy/).
