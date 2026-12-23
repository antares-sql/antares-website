---
navigation: false
title: Code signing policy
fullTitle: Code signing policy
description: "Wie die Windows-Builds von Antares SQL signiert werden: kostenlose Codesignatur von SignPath.io, Zertifikat der SignPath Foundation."
head:
   title: Code signing policy | Antares SQL
---

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).

## Was signiert wird

Das Windows-Installationsprogramm und die portable Version aus den [GitHub-Releases](https://github.com/antares-sql/antares/releases). Sie werden mit [GitHub Actions](https://github.com/antares-sql/antares/actions) aus dem [öffentlichen Quellcode](https://github.com/antares-sql/antares) gebaut, und jedes Release wird vor dem Signieren von Hand freigegeben.

Die bisher veröffentlichten Versionen sind noch nicht signiert: Die Signatur beginnt mit einem kommenden Release.

## Rollen

- Committer und Reviewer: [Fabio286](https://github.com/Fabio286)
- Freigebende: [Fabio286](https://github.com/Fabio286)

## Datenschutz

Antares SQL erfasst weder personenbezogene Daten noch Nutzungsstatistiken: siehe [Datenschutzerklärung](/de/_privacy/).

Neben den Datenbanken, mit denen du dich verbindest, kontaktiert die Anwendung GitHub, um beim Start nach Updates zu suchen (und sie herunterzuladen), die Versionshinweise anzuzeigen und die Theme-Galerie zu öffnen. Die optionalen KI-Agenten senden Daten nur an den Agenten, den du auswählst.
