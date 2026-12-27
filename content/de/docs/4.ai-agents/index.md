---
title: KI-Agenten
fullTitle: KI-Agenten in Antares SQL
author: Fabio Di Stasio
description: Nutze deinen eigenen KI-Agenten (ein lokales Modell mit Ollama, Claude oder GitHub Copilot), um die Struktur deiner Datenbanken zu lesen und Abfragen in Antares SQL zu schreiben. Der Agent führt nie SQL aus.
head:
   title: KI-Agenten | Antares SQL
---

Antares kann mit einem KI-Agenten deiner Wahl arbeiten: Er liest die Struktur deiner Datenbank und schreibt SQL in Abfrage-Tabs. **Der Agent führt nie eine Abfrage aus**: Du liest, was er geschrieben hat, und entscheidest, ob du es ausführst.

Die Funktion ist optional und experimentell. Sie ist in den Beta- und Nightly-Builds verfügbar, und nichts wird an einen Agenten gesendet, bevor du eine Nachricht schreibst.

Die Bezeichnungen dieser Funktion sind in der App noch auf Englisch: Diese Anleitung gibt sie so wieder, wie du sie siehst.

## Einen Agenten wählen

Antares hat keinen eigenen KI-Dienst: Du nutzt einen Agenten, den du bereits hast, mit seinem eigenen Konto und seinen eigenen Limits.

| Agent | Läuft auf | Kosten | Anleitung |
|---|---|---|---|
| **Ollama** (integriert) | deinem Computer | kostenlos | [Lokale Modelle mit Ollama](/de/docs/ai-agents/ollama/) |
| **Claude** | der Cloud von Anthropic | dein Claude-Abo | [Claude](/de/docs/ai-agents/claude/) |
| **GitHub Copilot** | der Cloud von GitHub | dein Copilot-Abo | [GitHub Copilot](/de/docs/ai-agents/copilot/) |

Wenn deine Daten deinen Computer nicht verlassen dürfen, nutze Ollama: Das Modell läuft lokal, und Antares spricht direkt mit ihm.

## Einschalten

1. Öffne **Einstellungen → AI agents** und aktiviere **Enable AI agents**.
2. Wähle unter **Add an agent** einen Agenten und klicke auf **Hinzufügen**. Seine Anleitung erklärt, was vorher installiert werden muss.
3. Klicke auf **Test**: Antares startet den Agenten und prüft, ob er die Antares-Werkzeuge nutzen kann.
4. Erlaube den Agenten für eine Verbindung: Öffne die Verbindung (getrennt), wechsle in den Tab **AI** und aktiviere **Allow AI agent**.
5. Verbinde dich und öffne dann den Chat mit der Schaltfläche in der Titelleiste oder mit <kbd>Strg</kbd>+<kbd>Umschalt</kbd>+<kbd>A</kbd>.

![Die Einstellungen der KI-Agenten, mit Ollama und Claude](/images/docs/ai-settings.webp){width="1320" height="900"}

Jede Verbindung startet mit ausgeschaltetem Agenten: Du entscheidest, wo er hinschauen darf.

## Flatpak und Snap

Unter Linux sind Claude, GitHub Copilot und eigene Agenten Programme, die auf deinem System installiert sind, außerhalb der Sandbox der Flatpak- und Snap-Version von Antares. Der eingebaute Ollama-Agent funktioniert in jeder Version ohne weitere Schritte.

- **Flatpak**: Antares startet den Agenten auf deinem System, das Flatpak darf das aber erst, wenn du es erlaubst. Führe einmal in einem Terminal aus und starte Antares dann neu:

  ```bash
  flatpak override --user --talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

  Mit [Flatseal](https://flathub.org/apps/com.github.tchx84.Flatseal){:target="_blank"}: Wähle Antares SQL und füge `org.freedesktop.Flatpak` unter **Session Bus → Talks** hinzu. Ohne diese Berechtigung brechen **Test** und der Chat mit „The agent command was not found“ ab.

  Die Berechtigung erlaubt Antares, jedes Programm auf deinem System zu starten, nicht nur den Agenten: Füge sie nur hinzu, wenn du Claude, Copilot oder einen eigenen Agenten nutzt. Zum Entfernen:

  ```bash
  flatpak override --user --no-talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

- **Snap**: Seine Sandbox kann keine auf deinem System installierten Programme starten, daher ist nur der Ollama-Agent verfügbar. Für Claude, Copilot oder einen eigenen Agenten installiere die [Flatpak-, deb- oder AppImage-Version](/de/docs/installation/linux/).

## Was der Agent sieht

- **Die Struktur** der Verbindung: Schemas, Tabellen, Views, Spalten, Indizes, Fremdschlüssel und Kommentare.
- **Nie die Daten**: Er hat kein Werkzeug, das Zeilen liest.
- **Deine Abfrage-Tabs**, nur wenn du ihm Zugriff gibst: Tabs, die er selbst geöffnet hat, Tabs, die du über das Tab-Menü (**Allow AI agent access**) oder auf seine Anfrage hin freigibst, sowie der aktive Tab oder Tabs, die du dem Chat-Kontext hinzufügst.
- **Abfragepläne**, ab der nächsten Version: der geschätzte Plan einer Abfrage, ohne die Werte ihrer Filter und Bedingungen. Siehe [Den KI-Agenten fragen](/de/docs/query-plans/compare/#den-ki-agenten-fragen).
- **Sonst nichts**, soweit Antares das durchsetzen kann: Es lehnt jede Anfrage des Agenten ab, ein Werkzeug zu nutzen, das nicht zu Antares gehört. Der integrierte Ollama-Agent hat nur die Antares-Werkzeuge, und Claude und Copilot werden mit ausgeschalteten eigenen Werkzeugen (Shell, Dateien, Web) gestartet.

Kein Passwort und keine Verbindungsdaten werden je an den Agenten gesendet.

### Tabellen verbergen

Manche Tabellen lässt man besser außen vor, zum Beispiel Benutzer, Tokens oder Passwort-Hashes. Eine verborgene Tabelle existiert für den Agenten nicht, nicht einmal ihre Struktur.

- Wähle im Tab **AI** der Verbindung Tabellen unter **Hidden tables**: Die Liste wird beim ersten Öffnen aus der Datenbank gelesen. Entferne eine Tabelle aus der Liste, um sie wieder anzuzeigen.
- Klicke bei geöffneter Verbindung mit der rechten Maustaste auf eine Tabelle im Explorer und wähle **Hide from the AI agent** (oder **Show to the AI agent**).

![Der KI-Tab einer Verbindung, mit erlaubtem Agenten](/images/docs/ai-connection.webp){width="1290" height="539"}

## Den Chat nutzen

- Stelle Fragen zur Datenbank oder bitte um eine Abfrage: Der Agent schreibt sie in einen Abfrage-Tab, der als KI-Tab markiert ist.
- Tippe `@`, um ein Schema, eine Tabelle oder einen anderen Abfrage-Tab zum Kontext deiner Nachricht hinzuzufügen, und `/` für die Befehle des Agenten.
- Die Chips über der Nachricht zeigen den Kontext, der gesendet wird: das aktuelle Schema und den aktiven Abfrage-Tab. Entferne einen Chip, um ihn auszulassen.
- Wähle das Modell unter dem Nachrichtenfeld, wenn der Agent mehrere anbietet.
- Frühere Chats findest du im Chatverlauf, eine Liste pro Verbindung; das Speichern lässt sich in den Einstellungen abschalten.

![Der Chat mit dem Agenten, neben der von ihm geschriebenen Abfrage und ihren Ergebnissen](/images/docs/ai-chat.webp){width="1920" height="1080"}

### Wer das SQL ausführt

Du. Wenn du vom Agenten geschriebenes SQL ausführst, zeigt Antares zuerst eine Übersicht der Anweisungen. Anweisungen, die Daten oder Struktur zerstören (`DROP`, `TRUNCATE`, `DELETE` oder `UPDATE` ohne `WHERE`), müssen durch Eintippen des Objektnamens bestätigt werden.

Ein Agent, der etwas ändern will, nutzt eine vorgeschlagene Änderung: Sie wartet in einem Tab, bis du sie prüfst.

Solange der Agent Zugriff auf einen Tab hat, zeigt eine Leiste oben das an; **Revoke access** gibt dir den Tab zurück. Braucht der Agent ihn wieder, fragt er, und du entscheidest.

## Eigene Agenten

Jeder Agent, der das [Agent Client Protocol](https://agentclientprotocol.com){:target="_blank"} (ACP) spricht, lässt sich über **Add an agent → Custom agent** hinzufügen: Lege seinen Befehl, seine Argumente und Umgebungsvariablen fest.

Antares kann einen eigenen Agenten nicht daran hindern, seine eigenen Werkzeuge (Shell, Dateien, Web) zu nutzen: Verwende einen nur, wenn du seiner Konfiguration vertraust. Voraussetzungen, Risiken und Einrichtung findest du unter [Eigene Agenten](/de/docs/ai-agents/custom/).

## Datenschutz

- Die Nachrichten, die Struktur, die der Agent liest, und das SQL der Tabs in seinem Kontext gehen an den Agenten deiner Wahl, zu den Bedingungen seines Anbieters. Mit Ollama verlässt nichts deinen Computer.
- Der Agent liest nie den Inhalt deiner Tabellen, aber Daten können trotzdem im SQL der Tabs (z. B. Werte in einem `WHERE`) und in Tabellen- und Spaltenkommentaren stehen. Werte in Datenbankfehlern (z. B. eine doppelte E-Mail-Adresse) werden maskiert, bevor der Agent sie sieht.
- Wenn du für ein Unternehmen mit personenbezogenen Daten arbeitest, nutze einen Anbieter, für den ein Auftragsverarbeitungsvertrag mit deiner Organisation besteht, oder ein lokales Modell mit Ollama.
- Gespeicherte Chats bleiben auf deinem Computer (die letzten 50). **Clear history** in den Einstellungen löscht sie.
