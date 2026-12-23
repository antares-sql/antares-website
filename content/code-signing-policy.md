---
navigation: false
title: Code signing policy
fullTitle: Code signing policy
description: "How the Windows builds of Antares SQL are signed: free code signing by SignPath.io, certificate by SignPath Foundation."
head:
   title: Code signing policy | Antares SQL
---

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).

## What is signed

The Windows installer and the portable version published in the [GitHub releases](https://github.com/antares-sql/antares/releases). They are built from the [public source code](https://github.com/antares-sql/antares) by [GitHub Actions](https://github.com/antares-sql/antares/actions), and every release is approved by hand before it is signed.

The versions released so far are not signed yet: signing starts with an upcoming release.

## Roles

- Committers and reviewers: [Fabio286](https://github.com/Fabio286)
- Approvers: [Fabio286](https://github.com/Fabio286)

## Privacy

Antares SQL collects no personal data or usage statistics: see the [privacy policy](/_privacy/).

Besides the databases you connect to, the application contacts GitHub to check for updates when it starts (and to download them), to show the release notes and to open the theme gallery. The optional AI agents send data only to the agent you choose.
