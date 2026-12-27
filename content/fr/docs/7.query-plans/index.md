---
title: Plans de requête
fullTitle: Plans de requête
author: Fabio Di Stasio
description: "Voyez comment la base exécute une requête avec Antares SQL : le plan sous forme d'arbre d'étapes, les plus coûteuses mises en évidence, les temps réels mesurés à la demande, sur MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server et DuckDB."
head:
   title: Plans de requête | Antares SQL
---

Avant d'exécuter une requête, la base décide **comment** l'exécuter : quelles tables lire d'abord, s'il faut utiliser un index ou lire toute la table, comment joindre les lignes. Cette décision est le **plan de la requête**. Antares l'affiche sous forme d'arbre d'étapes, avec les plus coûteuses mises en évidence, pour qu'une requête lente vous dise où passe son temps.

Utilisez le plan pour :

- comprendre pourquoi une requête est lente ;
- vérifier qu'un nouvel index est vraiment utilisé ;
- comparer deux façons d'écrire la même requête.

## Expliquer une requête

Dans un onglet de requête, placez le curseur dans la requête, ou sélectionnez-la, et :

- appuyez sur <kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>E</kbd> (<kbd>⌘</kbd>+<kbd>Maj</kbd>+<kbd>E</kbd> sur macOS) ;
- ou ouvrez la flèche à côté de **Exécuter** et choisissez **Explain query**. La même entrée se trouve dans le menu du clic droit de l'éditeur et dans la palette de commandes.

Antares explique une requête à la fois : si plusieurs sont sélectionnées, il vous demande d'en sélectionner une seule. La requête **n'est pas exécutée** : la base la planifie seulement, expliquer un `DELETE` ne supprime donc rien.

Le résultat s'ouvre dans la vue **Plan**, à côté de **Grid**. Un `EXPLAIN` que vous écrivez vous-même s'y ouvre aussi, quand Antares sait lire son format : par exemple `EXPLAIN (FORMAT JSON)` sur PostgreSQL ou `EXPLAIN FORMAT=JSON` sur MySQL.

![Le plan d’une requête : l’étape la plus coûteuse est la lecture complète d’une table](/images/docs/query-plan.webp){width="1920" height="1200"}

## Lire le plan

Chaque ligne de l'arbre est une étape : ce qu'elle fait (**Seq Scan**, **Index lookup**, **Hash join**…), la table ou l'index qu'elle utilise et le nombre de lignes qu'elle prévoit. Les étapes à l'intérieur d'une étape lui fournissent leurs lignes : lisez l'arbre des étapes les plus internes vers le haut.

- La barre à droite montre la part de chaque étape dans le coût total, ou dans le temps total quand les temps sont mesurés.
- Les étapes les plus coûteuses, jusqu'à trois, sont marquées **#1**, **#2** et **#3**. **Go to the costliest step** sélectionne la première.
- Sélectionnez une étape pour voir tous ses détails dans le panneau **Step details** : objet, index, lignes estimées et réelles, boucles, coût, temps, et ce qu'ajoute le moteur, comme le filtre ou la condition de jointure.

L'arbre fonctionne au clavier : <kbd>↑</kbd> et <kbd>↓</kbd> passent d'une étape à l'autre, <kbd>←</kbd> et <kbd>→</kbd> (ou <kbd>Entrée</kbd>) les ferment et les ouvrent, et les détails suivent l'étape sélectionnée.

Ce qu'il faut chercher :

- **Un parcours complet d'une grande table** (**Seq Scan**, **Full table scan**, **Table Scan**) alors que la requête ne lit que quelques lignes : il manque souvent un index sur les colonnes filtrées ou jointes. Voir [Accélérer une requête](/fr/docs/query-plans/compare/).
- **Des lignes estimées très loin des lignes réelles** : la base a planifié sur des statistiques fausses. Les mettre à jour (`ANALYZE` sur PostgreSQL, `ANALYZE TABLE` sur MySQL) peut changer le plan.
- **Une étape répétée des milliers de fois** (**Loops**) : en général une jointure faite ligne par ligne.

## Temps réels

Le plan affiché d'abord est une **estimation** : le coût est un nombre du moteur, pas un temps. **Measure real timings** exécute la requête et montre, pour chaque étape, les lignes réelles et le temps passé. **Measure again** recommence.

Mesurer **exécute la requête**. Si elle modifie des données (`INSERT`, `UPDATE`, `DELETE`…), Antares demande d'abord ; sur les connexions en lecture seule, il ne mesure que les requêtes qui ne modifient pas de données. Pour mesurer une modification sans la garder, utilisez un onglet en commit manuel et faites un rollback ensuite.

## Moteurs

| Moteur | Plan estimé | Temps réels |
|---|---|---|
| PostgreSQL | Oui | Oui |
| MySQL | Oui | À partir de MySQL 8.0.18 |
| MariaDB | Oui | Oui |
| SQL Server | Oui | Oui |
| DuckDB | Oui | Oui |
| SQLite | Oui, étapes seulement | Non |
| Firebird SQL | Oui, étapes seulement | Non |

SQLite et Firebird SQL donnent les étapes et les index utilisés, sans lignes ni coûts.

## Guides

- [Accélérer une requête](/fr/docs/query-plans/compare/) : comparer un plan avec le précédent, ouvrir les index d'une table, interroger l'agent IA.
