---
navigation: false
title: Code signing policy
fullTitle: Code signing policy
description: "Comment les versions Windows d'Antares SQL sont signées : signature de code gratuite par SignPath.io, certificat de SignPath Foundation."
head:
   title: Code signing policy | Antares SQL
---

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).

## Ce qui est signé

L'installateur Windows et la version portable publiés dans les [versions GitHub](https://github.com/antares-sql/antares/releases). Ils sont compilés à partir du [code source public](https://github.com/antares-sql/antares) par [GitHub Actions](https://github.com/antares-sql/antares/actions), et chaque version est approuvée à la main avant d'être signée.

Les versions publiées jusqu'à présent ne sont pas encore signées : la signature arrivera avec une prochaine version.

## Rôles

- Committers et relecteurs: [Fabio286](https://github.com/Fabio286)
- Approbateurs: [Fabio286](https://github.com/Fabio286)

## Confidentialité

Antares SQL ne collecte ni données personnelles ni statistiques d'utilisation : consultez la [politique de confidentialité](/fr/_privacy/).

En plus des bases de données auxquelles vous vous connectez, l'application contacte GitHub pour rechercher des mises à jour au démarrage (et les télécharger), afficher les notes de version et ouvrir la galerie de thèmes. Les agents IA, facultatifs, n'envoient des données qu'à l'agent que vous choisissez.
