---
title: Installation
fullTitle: Installer Antares SQL
author: Fabio Di Stasio
description: Téléchargez et installez Antares SQL, le client SQL libre et open source, sur Windows, macOS et Linux. Quel paquet choisir, versions stables et bêta, fonctionnement des mises à jour.
head:
   title: Installer Antares SQL sur Windows, macOS et Linux | Antares SQL
---

Antares SQL est gratuit et open source, sans version payante ni compte à créer. Il fonctionne sur Windows, macOS et Linux, et chaque paquet contient la même application avec les mêmes fonctions.

![Antares SQL avec une table MySQL ouverte : à gauche les connexions, puis l’explorateur et les données](/images/docs/main-window.webp){width="1920" height="1200"}

Téléchargez-le depuis la [page des téléchargements](/fr/downloads/) : elle met en avant les bons fichiers pour votre système.

## Choisir un paquet

| Système | Paquets | Guide |
|---|---|---|
| **Windows** 10 et 11 (x64 ; ARM64 dès la prochaine version) | Installeur (`.exe`), `.exe` portable, Microsoft Store | [Windows](/fr/docs/installation/windows/) |
| **macOS** (Apple Silicon et Intel) | `.dmg` | [macOS](/fr/docs/installation/macos/) |
| **Linux** (x64 et ARM64) | Flatpak, Snap, AUR, dépôt APT, `.deb`, AppImage | [Linux](/fr/docs/installation/linux/) |

Antares n'a pas de budget pour les certificats de signature de code : en dehors du Microsoft Store, votre système peut donc afficher un avertissement à la première ouverture. Les guides ci-dessus expliquent comment le passer.

## Stable, bêta et nightly

- **Stable** : la version recommandée.
- **Bêta** : les nouveautés de la prochaine version stable, quelques semaines en avance. Les versions bêta sont sur la [page des téléchargements](/fr/downloads/) et sur [GitHub](https://github.com/antares-sql/antares/releases){:target="_blank"}.
- **Nightly** : compilée chaque nuit depuis la branche de développement, uniquement pour les tests. Elle peut être instable.

Les connexions et les paramètres sont partagés entre la version stable et la bêta : vous pouvez passer de l'une à l'autre.

## Mises à jour

| Paquet | Mode de mise à jour |
|---|---|
| Installeur Windows, AppImage | Antares recherche les mises à jour et les installe au redémarrage (**Paramètres → Mise à jour**) |
| Microsoft Store, Flatpak, Snap | Depuis le store, comme les autres applications |
| Dépôt APT, AUR | Avec votre gestionnaire de paquets (`apt upgrade`, votre assistant AUR) |
| macOS, Windows portable, `.deb` téléchargé à la main | Téléchargez la nouvelle version et installez-la par-dessus l'ancienne |

Pour recevoir les versions bêta via la mise à jour automatique, activez **Inclure les mises à jour beta** dans **Paramètres → Mise à jour**.

## Configuration requise

- Un système 64 bits. Sur ARM, Antares fonctionne sur macOS (Apple Silicon) et Linux (ARM64), et dès la prochaine version aussi sur Windows (ARM64).
- Rien d'autre : SQLite est intégré et les pilotes des autres bases de données font partie de l'application. Il vous faut seulement l'accès à un serveur de base de données.

Étape suivante : [créez votre première connexion](/fr/docs/connections/).
