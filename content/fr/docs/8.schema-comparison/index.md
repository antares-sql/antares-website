---
title: Comparaison de schémas
fullTitle: Comparer deux schémas
author: Fabio Di Stasio
description: "Voyez les différences entre deux schémas de base de données avec Antares SQL, par exemple préproduction et production : tables, colonnes, index, vues et routines côte à côte, sur MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server et DuckDB."
head:
   title: Comparer deux schémas de base de données | Antares SQL
---

Il manque à la base de production une colonne présente en préproduction ? Antares compare la **structure** de deux schémas et montre ce qui diffère : tables avec leurs colonnes, index et clés, vues, triggers et routines. À partir des différences, il peut écrire le [script qui les rend identiques](/fr/docs/schema-comparison/migration-script/).

La comparaison ne fait que lire : elle ne modifie rien et ne lit pas les lignes.

Les libellés de cet onglet ne sont pas encore traduits en français dans l'application : ce guide les cite tels que vous les voyez.

## Comparer

1. Faites un clic droit sur un schéma dans l'explorateur et choisissez **Compare with…**. Un onglet s'ouvre avec ce schéma comme **Source** : ce qui devrait être.
2. Sous **Destination**, choisissez la connexion et le schéma à lui comparer. Si la connexion est fermée, Antares l'ouvre.
3. Appuyez sur **Compare**.

![Deux schémas comparés : la liste des différences et une vue côte à côte](/images/docs/schema-comparison.webp){width="1920" height="1200"}

Les deux schémas peuvent être sur la même connexion ou sur deux connexions différentes, mais du **même moteur**. MySQL et MariaDB comptent comme le même.

La flèche entre les deux côtés les échange. **Compare again** (<kbd>F5</kbd>) relit les deux schémas.

## Lire les différences

La liste de gauche contient tous les objets, avec une couleur et une icône :

| | Signification |
|---|---|
| Vert | **Only in the source** : la destination ne l'a pas |
| Jaune | **Different** : différent dans les deux schémas |
| Rouge | **Only in the destination** : seulement dans la destination |

Les objets identiques sont masqués : le bouton **=** au-dessus de la liste les affiche. Sélectionnez un objet pour voir ses détails : les propriétés qui changent pour une table, les deux définitions côte à côte pour une vue ou une routine.

Un triangle signale ce qui mérite attention si vous alignez la destination sur la source : une modification qui **peut échouer** à cause des lignes présentes, ou une qui **perd des données**.

## Comparer aussi

Certaines différences comptent rarement : Antares les laisse de côté et vous dit combien il y en a. Dans **Summary** (le résumé), en haut de la liste, **Compare also** les ajoute :

- ordre des colonnes ;
- commentaires ;
- jeux de caractères et collations ;
- definers ;
- options de stockage des tables.

Le résumé indique aussi ce qui **n'est pas comparé**, par exemple les partitions ou les extensions, si les schémas en ont.

## Guides

- [Générer le script de migration](/fr/docs/schema-comparison/migration-script/) : choisir les différences, vérifier les données, exécuter le script.

## Bon à savoir

- **Après un redémarrage**, l'onglet est toujours là avec les deux schémas choisis : appuyez sur **Compare** pour les relire.
- **Pour transférer aussi les lignes**, [copiez le schéma](/fr/docs/import-export/copy/).
