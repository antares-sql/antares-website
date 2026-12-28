---
title: Import et export
fullTitle: Importer et exporter des dumps SQL
author: Fabio Di Stasio
description: "Sauvegardez, copiez et déplacez des bases de données avec Antares SQL : exportez schémas et tables en dumps SQL et importez des scripts SQL sur MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server et DuckDB."
head:
   title: Importer et exporter des dumps SQL | Antares SQL
---

Antares peut enregistrer un schéma, ou certaines de ses tables, dans un **dump SQL** : un fichier texte avec les instructions qui recréent la structure et insèrent les données. Il peut aussi exécuter un script SQL sur un schéma, par exemple un dump créé par Antares ou par `mysqldump` et `pg_dump`.

Utilisez-les pour :

- sauvegarder une base avant une modification risquée ;
- copier une base de la production vers votre ordinateur, ou l'inverse ;
- partager une base d'exemple avec votre équipe.

| Moteur | Export | Import |
|---|---|---|
| MySQL et MariaDB | Oui | Oui |
| PostgreSQL | Oui | Oui |
| SQLite, Firebird SQL, SQL Server | Oui | Oui |
| DuckDB | Prochaine version | Prochaine version |

Antares importe aussi les dumps créés par `mysqldump`, `mariadb-dump`, `pg_dump` (format texte) et pgAdmin.

Certains libellés des fenêtres d'export et d'import ne sont pas encore traduits en français dans l'application : ces guides les citent tels que vous les voyez.

## Guides

- [Exporter un schéma ou une table](/fr/docs/import-export/export/) : choisir les tables, la structure et les données, le format du fichier.
- [Importer un script SQL](/fr/docs/import-export/import/) : exécuter un dump sur un schéma, ce qui se passe en cas d'erreur.
- [Importer des fichiers CSV, JSON et Parquet](/fr/docs/import-export/files/) : ajouter à une table les lignes d'un fichier de données, ou créer une table à partir du fichier (prochaine version).
- [Copier un schéma vers une autre connexion](/fr/docs/import-export/copy/) : sans fichier, même vers un moteur différent (prochaine version).

## Autres types d'export

- **Résultats de requête** : le bouton **Export** au-dessus des résultats d'un onglet de requête les enregistre en JSON, CSV, tableau PHP ou instructions SQL `INSERT`. À partir de la prochaine version, quand la grille ne contient pas toutes les lignes de la table ou de la requête, une fenêtre demande s'il faut exporter seulement les lignes affichées ou toutes. Dès la prochaine version également, l'export en `INSERT` peut laisser de côté les colonnes auto-incrémentées.
- **Connexions enregistrées** : **Paramètres → Data** exporte vos connexions, pas les bases, dans un fichier chiffré par un mot de passe. Dès la prochaine version, il peut aussi inclure les notes, les requêtes enregistrées, les onglets ouverts, les paramètres et le thème.

L'export et l'import s'exécutent en arrière-plan, dans un processus séparé : vous pouvez continuer à travailler dans Antares pendant ce temps. À partir de la prochaine version, l'icône **Tasks** de la barre de gauche liste ceux en cours et ceux terminés, avec leur progression.
