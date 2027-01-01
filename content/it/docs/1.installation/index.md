---
title: Installazione
fullTitle: Installare Antares SQL
author: Fabio Di Stasio
description: Scarica e installa Antares SQL, il client SQL libero e open source, su Windows, macOS e Linux. Quale pacchetto scegliere, versioni stabili e beta, come funzionano gli aggiornamenti.
head:
   title: Installare Antares SQL su Windows, macOS e Linux | Antares SQL
---

Antares SQL è gratuito e open source, senza versioni a pagamento né account da creare. Funziona su Windows, macOS e Linux, e ogni pacchetto contiene la stessa app con le stesse funzioni.

![Antares SQL con una tabella MySQL aperta: a sinistra le connessioni, poi l’explorer e i dati](/images/docs/main-window.webp){width="1920" height="1200"}

Scaricalo dalla [pagina dei download](/it/downloads/): evidenzia i file giusti per il tuo sistema.

## Scegli un pacchetto

| Sistema | Pacchetti | Guida |
|---|---|---|
| **Windows** 10 e 11 (x64; ARM64 dalla prossima versione) | Installer (`.exe`), `.exe` portabile, Microsoft Store | [Windows](/it/docs/installation/windows/) |
| **macOS** (Apple Silicon e Intel) | `.dmg` | [macOS](/it/docs/installation/macos/) |
| **Linux** (x64 e ARM64) | Flatpak, Snap, AUR, repository APT, `.deb`, AppImage | [Linux](/it/docs/installation/linux/) |

Antares non ha budget per i certificati di firma del codice, quindi fuori dal Microsoft Store il sistema può mostrare un avviso la prima volta che lo apri. Le guide qui sopra spiegano come superarlo.

## Stabile, beta e nightly

- **Stabile**: la versione consigliata.
- **Beta**: le novità della prossima versione stabile, con qualche settimana di anticipo. Le versioni beta sono nella [pagina dei download](/it/downloads/) e su [GitHub](https://github.com/antares-sql/antares/releases){:target="_blank"}.
- **Nightly**: compilata ogni notte dal ramo di sviluppo, solo per i test. Può rompersi.

Connessioni e impostazioni sono condivise tra la versione stabile e la beta: puoi passare dall'una all'altra.

## Aggiornamenti

| Pacchetto | Come si aggiorna |
|---|---|
| Installer Windows, AppImage | Antares cerca gli aggiornamenti e li installa al riavvio (**Impostazioni → Aggiorna**) |
| Microsoft Store, Flatpak, Snap | Dallo store, come le altre app |
| Repository APT, AUR | Con il gestore di pacchetti (`apt upgrade`, il tuo helper AUR) |
| macOS, Windows portabile, `.deb` scaricato a mano | Scarica la nuova versione e installala sopra la vecchia |

Per ricevere le beta tramite l'aggiornamento automatico, attiva **Includi aggiornamenti beta** in **Impostazioni → Aggiorna**.

## Requisiti

- Un sistema a 64 bit. Su ARM Antares funziona su macOS (Apple Silicon) e Linux (ARM64), e dalla prossima versione anche su Windows (ARM64).
- Nient'altro: SQLite è integrato e i driver degli altri database fanno parte dell'app. Ti serve solo l'accesso a un server di database.

Prossimo passo: [crea la tua prima connessione](/it/docs/connections/).
