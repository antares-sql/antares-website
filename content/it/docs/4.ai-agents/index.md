---
title: Agenti AI
fullTitle: Agenti AI in Antares SQL
author: Fabio Di Stasio
description: Usa il tuo agente AI (un modello locale con Ollama, Claude o GitHub Copilot) per leggere la struttura dei tuoi database e scrivere query in Antares SQL. L'agente non esegue mai l'SQL.
head:
   title: Agenti AI | Antares SQL
---

Antares può lavorare con un agente AI a tua scelta: legge la struttura del database e scrive l'SQL nelle schede di query. **L'agente non esegue mai una query**: leggi quello che ha scritto e decidi tu se eseguirlo.

La funzione è facoltativa e sperimentale. È disponibile nelle build beta e nightly, e nulla viene inviato a un agente finché non scrivi un messaggio.

Le etichette della funzione nell'app sono ancora in inglese: questa guida le riporta così come le vedi.

## Scegli un agente

Antares non ha un servizio AI proprio: usi un agente che hai già, con il suo account e i suoi limiti.

| Agente | Dove gira | Costo | Guida |
|---|---|---|---|
| **Ollama** (integrato) | sul tuo computer | gratis | [Modelli locali con Ollama](/it/docs/ai-agents/ollama/) |
| **Claude** | cloud di Anthropic | il tuo abbonamento Claude | [Claude](/it/docs/ai-agents/claude/) |
| **GitHub Copilot** | cloud di GitHub | il tuo piano Copilot | [GitHub Copilot](/it/docs/ai-agents/copilot/) |

Se i tuoi dati non devono lasciare il computer, usa Ollama: il modello gira in locale e Antares ci parla direttamente.

## Attivalo

1. Apri **Impostazioni → AI agents** e attiva **Enable AI agents**.
2. In **Add an agent** scegline uno e premi **Aggiungi**. La sua guida spiega cosa installare prima.
3. Premi **Test**: Antares avvia l'agente e controlla che possa usare gli strumenti di Antares.
4. Consenti l'agente su una connessione: apri la connessione (da disconnessa), vai nella scheda **AI** e attiva **Allow AI agent**.
5. Connettiti, poi apri la chat con il pulsante nella barra del titolo o con <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>.

![Le impostazioni degli agenti IA, con Ollama e Claude](/images/docs/ai-settings.webp){width="1320" height="900"}

Ogni connessione parte con l'agente spento: sei tu a scegliere dove può guardare.

## Flatpak e Snap

Su Linux, Claude, GitHub Copilot e gli agenti personalizzati sono programmi installati sul tuo sistema, fuori dalla sandbox delle versioni Flatpak e Snap di Antares. L'agente Ollama integrato funziona in tutte le versioni senza passaggi in più.

- **Flatpak**: Antares avvia l'agente sul tuo sistema, ma il Flatpak può farlo solo dopo che l'hai permesso. Esegui una volta in un terminale, poi riavvia Antares:

  ```bash
  flatpak override --user --talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

  Con [Flatseal](https://flathub.org/apps/com.github.tchx84.Flatseal){:target="_blank"}: seleziona Antares SQL e aggiungi `org.freedesktop.Flatpak` in **Session Bus → Talks**. Senza questo permesso, **Test** e la chat si fermano con "The agent command was not found".

  Il permesso consente ad Antares di avviare qualsiasi programma sul tuo sistema, non solo l'agente: aggiungilo solo se usi Claude, Copilot o un agente personalizzato. Per toglierlo:

  ```bash
  flatpak override --user --no-talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

- **Snap**: la sua sandbox non può avviare programmi installati sul sistema, quindi è disponibile solo l'agente Ollama. Per usare Claude, Copilot o un agente personalizzato, installa la [versione Flatpak, deb o AppImage](/it/docs/installation/linux/).

## Cosa vede l'agente

- **La struttura** della connessione: schemi, tabelle, viste, colonne, indici, chiavi esterne e commenti.
- **Mai i dati**: non ha alcuno strumento che legga le righe.
- **Le tue schede di query**, solo quando gli dai accesso: le schede che ha aperto lui, quelle che consenti dal menu della scheda (**Allow AI agent access**) o quando te lo chiede, e la scheda attiva o le schede che aggiungi al contesto della chat.
- **I piani delle query**, dalla prossima versione: il piano stimato di una query, senza i valori dei suoi filtri e delle sue condizioni. Vedi [Chiedere all'agente AI](/it/docs/query-plans/compare/#chiedere-allagente-ai).
- **Nient'altro**, per quanto Antares possa imporlo: rifiuta ogni richiesta dell'agente di usare uno strumento che non sia suo. L'agente Ollama integrato ha solo gli strumenti di Antares, e Claude e Copilot vengono avviati con i loro strumenti (shell, file, web) disattivati.

Nessuna password o credenziale di connessione viene mai inviata all'agente.

### Nascondere le tabelle

Alcune tabelle è meglio lasciarle fuori, per esempio utenti, token o hash delle password. Una tabella nascosta per l'agente non esiste, nemmeno la sua struttura.

- Nella scheda **AI** della connessione, scegli le tabelle in **Hidden tables**: l'elenco viene letto dal database la prima volta che lo apri. Togli una tabella dall'elenco per mostrarla di nuovo.
- Con la connessione aperta, fai clic destro su una tabella nell'esploratore e scegli **Hide from the AI agent** (o **Show to the AI agent**).

![La scheda IA di una connessione, con l’agente consentito](/images/docs/ai-connection.webp){width="1290" height="539"}

## Usare la chat

- Fai domande sul database o chiedi una query: l'agente la scrive in una scheda di query segnata come scheda AI.
- Scrivi `@` per aggiungere uno schema, una tabella o un'altra scheda di query al contesto del messaggio, e `/` per i comandi dell'agente.
- I chip sopra il messaggio mostrano il contesto che viene inviato: lo schema corrente e la scheda di query attiva. Togli un chip per escluderlo.
- Scegli il modello sotto la casella del messaggio, quando l'agente ne offre più di uno.
- Le chat precedenti sono nella cronologia, un elenco per connessione; il salvataggio si può disattivare nelle impostazioni.

![La chat con l’agente, accanto alla query che ha scritto e ai suoi risultati](/images/docs/ai-chat.webp){width="1920" height="1080"}

### Chi esegue l'SQL

Tu. Quando esegui l'SQL scritto dall'agente, Antares mostra prima un riepilogo delle istruzioni. Le istruzioni che distruggono dati o struttura (`DROP`, `TRUNCATE`, `DELETE` o `UPDATE` senza `WHERE`) vanno confermate scrivendo il nome dell'oggetto.

Un agente che vuole modificare qualcosa usa una modifica proposta: resta in attesa in una scheda finché non la rivedi.

Finché l'agente ha accesso a una scheda, una barra in alto lo segnala; **Revoke access** ti restituisce la scheda. Se l'agente ne ha di nuovo bisogno, te lo chiede, e decidi tu.

## Agenti personalizzati

Qualsiasi agente che parli l'[Agent Client Protocol](https://agentclientprotocol.com){:target="_blank"} (ACP) si può aggiungere con **Add an agent → Custom agent**: imposta il comando, gli argomenti e le variabili d'ambiente.

Antares non può impedire a un agente personalizzato di usare i propri strumenti (shell, file, web): usane uno solo se ti fidi della sua configurazione. Requisiti, rischi e configurazione sono in [Agenti personalizzati](/it/docs/ai-agents/custom/).

## Privacy

- I messaggi, la struttura che l'agente legge e l'SQL delle schede nel suo contesto vanno all'agente che hai scelto, secondo i termini del suo fornitore. Con Ollama nulla lascia il tuo computer.
- L'agente non legge mai il contenuto delle tue tabelle, ma dei dati possono comunque trovarsi nell'SQL delle schede (ad es. valori in un `WHERE`) e nei commenti di tabelle e colonne. I valori citati negli errori del database (ad es. un'email duplicata) vengono mascherati prima che l'agente li veda.
- Se tratti dati personali per un'azienda, usa un fornitore coperto da un accordo sul trattamento dei dati con la tua organizzazione, oppure un modello locale con Ollama.
- Le chat salvate restano sul tuo computer (le ultime 50). **Clear history** nelle impostazioni le cancella.
