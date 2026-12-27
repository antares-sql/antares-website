---
title: Insérer des lignes
fullTitle: Insérer des lignes dans une table
author: Fabio Di Stasio
description: "Insérez une ligne ou jusqu'à 1 000 d'un coup avec Antares SQL : choisissez pour chaque colonne la valeur par défaut de la base, NULL, une valeur ou des données fictives générées, dupliquez une ligne, vérifiez l'aperçu avant d'insérer."
head:
   title: Insérer des lignes dans une table | Antares SQL
---

Antares insère des lignes dans une table depuis une seule boîte de dialogue : une ligne saisie à la main, la copie d'une ligne existante ou jusqu'à 1 000 lignes de **données fictives** pour remplir une base de test. Vous décidez, colonne par colonne, d'où vient chaque valeur.

## Ouvrir la boîte de dialogue

- Ouvrez une table, puis appuyez sur **Insérer des lignes** dans la barre au-dessus des données.
- Ou faites un clic droit sur une ligne et choisissez **Dupliquer** : la boîte de dialogue s'ouvre avec les valeurs de cette ligne, prêtes à être modifiées et insérées.

![La fenêtre d’insertion de lignes dans une table](/images/docs/insert-rows.webp){width="1920" height="1200"}

## L'origine de chaque colonne

Chaque colonne de la table est une ligne de la boîte de dialogue, avec son type, les badges **PK**, **AI** (auto-incrément) et **FK**, et une origine (**Origin**) :

| Origin | Ce qui est inséré |
|---|---|
| **Default** | Rien : la colonne est laissée hors de l'`INSERT` et la base applique sa valeur par défaut. Celle-ci est affichée en gris, par exemple `auto_increment`, `CURRENT_TIMESTAMP` ou `NULL`. |
| **NULL** | `NULL`. Proposé uniquement pour les colonnes qui acceptent NULL. |
| **Value** | La valeur que vous saisissez. Les dates et heures ont un masque, les clés étrangères et les enums une liste de leurs valeurs, les colonnes binaires un bouton **Naviguer** pour charger un fichier. |
| **Generate** | Une valeur fictive, nouvelle pour chaque ligne. Voir [Données fictives](/fr/docs/insert-rows/fake-data/). |

Antares choisit l'origine de départ pour vous : **Default** pour les colonnes que la base remplit elle-même (auto-incrément, colonnes générées, horodatages `ON UPDATE`) ou qui ont une valeur par défaut, **Value** pour les autres. Les colonnes générées ne peuvent être que laissées à la base.

Les colonnes marquées d'un **\*** rouge sont **obligatoires** : elles n'ont pas de valeur par défaut et n'acceptent pas `NULL`. Tant que l'une d'elles est sur **Default**, ou qu'une colonne est sur **Generate** sans générateur, la boîte de dialogue indique laquelle et **Insert** reste désactivé.

## Insérer

Indiquez le nombre de lignes dans **Rows** (de 1 à 1 000) et appuyez sur **Insert N rows**. Toutes les lignes sont écrites avec un seul `INSERT` : si la base en refuse une, par exemple pour une clé en double, rien n'est inséré et l'erreur indique pourquoi.

Quand vous dupliquez une ligne, la copie garde toutes les valeurs sauf les colonnes que la base remplit elle-même, qui reviennent sur **Default** : modifiez la clé primaire, ou toute colonne unique, avant d'insérer.

## Guides

- [Données fictives](/fr/docs/insert-rows/fake-data/) : générateurs, **Fill with fake data**, langue des données, aperçu, clés étrangères.

## Bon à savoir

- **Tous les moteurs.** La boîte de dialogue fonctionne de la même façon sur MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server et DuckDB.
- **Les triggers s'exécutent.** Un trigger peut modifier ce que vous avez inséré : dans la base d'exemple Sakila, `customer.create_date` reçoit toujours l'heure actuelle.
- **Clavier.** <kbd>Tab</kbd> parcourt les origines et les valeurs, les flèches choisissent une option, taper dans une liste de générateurs la filtre, <kbd>Échap</kbd> ferme d'abord une liste ouverte, puis la boîte de dialogue.
