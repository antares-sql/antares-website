---
title: Verbindungen
fullTitle: Mit einer Datenbank verbinden
author: Fabio Di Stasio
description: Erstelle in Antares SQL eine Verbindung zu MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server oder DuckDB. Gemeinsame Optionen, Nur-Lese-Modus, gespeicherte Zugangsdaten und Ordner.
head:
   title: Mit einer Datenbank verbinden | Antares SQL
---

Eine Verbindung enthält alles, was Antares braucht, um eine Datenbank zu erreichen: Engine, Adresse, Zugangsdaten und Optionen. Verbindungen werden auf deinem Computer gespeichert und erscheinen in der Leiste links; du kannst mehrere gleichzeitig offen halten, jede in ihrem eigenen Arbeitsbereich.

Einige Bezeichnungen der Verbindungsmaske sind in der App noch nicht ins Deutsche übersetzt: Diese Anleitungen geben sie so wieder, wie du sie siehst.

## Verbindung erstellen

1. Klicke auf den Button **+** (**Verbindung hinzufügen**) in der Leiste links.
2. Gib einen **Verbindungsname** ein und wähle den **Client**, also die Datenbank-Engine.
3. Fülle Adresse und Zugangsdaten aus. Jede Engine hat unten ihre eigene Seite.
4. Drücke **Testen**, um zu prüfen, ob Antares sich verbinden kann, dann **Speichern**.

![Eine neue Verbindung: die Liste der Datenbanksysteme](/images/docs/new-connection.webp){width="1920" height="1200"}

Die Verbindung erscheint in der Leiste links. Wähle sie aus und drücke **Verbinden**.

| Engine | Standardport | Anleitung |
|---|---|---|
| MySQL und MariaDB | 3306 | [MySQL und MariaDB](/de/docs/connections/mysql/) |
| PostgreSQL | 5432 | [PostgreSQL](/de/docs/connections/postgresql/) |
| SQLite | (eine Datei) | [SQLite](/de/docs/connections/sqlite/) |
| Firebird SQL | 3050 | [Firebird SQL](/de/docs/connections/firebird/) |
| SQL Server und Azure SQL | 1433 | [SQL Server](/de/docs/connections/sqlserver/) |
| DuckDB | (eine Datei) | [DuckDB](/de/docs/connections/duckdb/) |

Eine nicht direkt erreichbare Datenbank, z. B. hinter einer Firewall, erreichst du über einen [SSH-Tunnel](/de/docs/connections/ssh-tunnel/). Verschlüsselte Verbindungen richtest du im Tab [SSL](/de/docs/connections/ssl/) ein.

## Gemeinsame Optionen

**Frage nach Zugangsdaten**: Antares speichert Benutzer und Passwort nicht und fragt bei jeder Verbindung danach. Nützlich auf gemeinsam genutzten Rechnern oder für Produktivkonten.

**Read-only mode** (MySQL, MariaDB, PostgreSQL, SQLite, DuckDB): Die Datenbank selbst öffnet die Sitzung schreibgeschützt, sodass keine deiner Abfragen Daten oder Struktur ändern kann, auch nicht versehentlich. Ideal, um eine Produktivdatenbank anzusehen.

**Single connection** (MySQL, MariaDB, SQL Server): Antares nutzt eine einzige Verbindung zum Server statt eines kleinen Pools. Aktiviere sie, wenn der Server pro Benutzer nur wenige Verbindungen erlaubt.

## Verbindung bearbeiten

Wähle in der Leiste links eine geschlossene Verbindung: Statt der Tabs werden ihre Einstellungen angezeigt. Ändere sie, drücke **Speichern** und dann **Verbinden**. Ist die Verbindung offen, klicke sie zuerst mit der rechten Maustaste an und wähle **Trennen**.

## Verbindungen organisieren

- **Ordner**: Ziehe eine Verbindung auf eine andere, um einen Ordner zu erstellen, oder klicke eine Verbindung mit der rechten Maustaste an und wähle **New folder** oder **Move to**. Mit einem Rechtsklick auf einen Ordner änderst du Name und Farbe.
- **Darstellung**: Klicke eine Verbindung mit der rechten Maustaste an und wähle **Appearance**, um ihr eine Beschriftung und ein Symbol zu geben, auch ein eigenes. Ein eigenes Symbol für Produktivdatenbanken hilft, Fehler zu vermeiden.
- **Duplizieren**: Rechtsklick auf eine Verbindung → **Duplicate**, um von einer Kopie auszugehen.
- **Auf einen anderen Rechner übertragen**: **Einstellungen → Data** exportiert deine Verbindungen in eine mit Passwort verschlüsselte Datei und importiert sie auf dem anderen Rechner. Ab der nächsten Version kann sie auch Notizen, gespeicherte Abfragen, offene Tabs, Einstellungen und das Theme enthalten.

## Wo Passwörter gespeichert werden

Verbindungen und Passwörter bleiben auf deinem Computer, verschlüsselt mit einem vom Betriebssystem geschützten Schlüssel. Sie werden nirgendwohin gesendet, auch nicht an einen [KI-Agenten](/de/docs/ai-agents/).

## Wenn die Verbindung fehlschlägt

| Meldung | Wahrscheinliche Ursache |
|---|---|
| `ECONNREFUSED` | Auf diesem Host und Port lauscht nichts: Prüfe den Port und ob der Server Fernverbindungen annimmt. |
| `ETIMEDOUT` oder langes Warten | Eine Firewall blockiert den Port: Öffne ihn oder nutze einen [SSH-Tunnel](/de/docs/connections/ssh-tunnel/). |
| `ENOTFOUND` | Der Hostname lässt sich nicht auflösen: Prüfe ihn oder nutze die IP-Adresse. |
| Zugriff verweigert, Authentifizierung fehlgeschlagen | Falscher Benutzer oder falsches Passwort, oder der Benutzer darf sich von deiner Adresse nicht verbinden. |
| Zertifikatsfehler | Siehe [SSL](/de/docs/connections/ssl/). |

Die Konsole unten im Fenster (<kbd>Strg</kbd>+<kbd>F12</kbd>, <kbd>Cmd</kbd>+<kbd>F12</kbd> unter macOS) zeigt die Abfragen, die Antares ausführt, und die vollständigen Fehler.
