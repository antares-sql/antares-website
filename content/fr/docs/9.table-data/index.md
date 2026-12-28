---
title: Données des tables
fullTitle: Parcourir et modifier les données des tables
author: Fabio Di Stasio
description: "Modifiez les données d'une table avec Antares SQL et relisez les modifications et leur SQL avant de les enregistrer. Tables favorites, recherche par expressions régulières, nombre exact de lignes, colonnes copiées en liste SQL."
head:
   title: Parcourir et modifier les données des tables | Antares SQL
---

Double-cliquez sur une table dans l'explorateur pour ouvrir ses données. Ce guide montre comment les modifier en sécurité, et comment arriver plus vite aux lignes voulues.

Certains libellés ne sont pas encore traduits en français dans l'application : ce guide les cite tels que vous les voyez.

## Relire les modifications avant d'enregistrer

Double-cliquez sur une cellule pour la modifier. La nouvelle valeur **n'est pas encore enregistrée** : la cellule est mise en évidence, et une barre sous la grille compte les modifications.

![Deux cellules modifiées, avec la barre pour les relire et les enregistrer](/images/docs/table-changes.webp){width="1920" height="1200"}

- **SQL preview** montre les instructions qui seront exécutées.
- **Sauvegarder** écrit toutes les modifications dans une seule transaction : si l'une est refusée, aucune n'est enregistrée.
- **Annuler** les abandonne toutes. Pour une seule cellule, faites un clic droit dessus et choisissez **Restore original value**.

Les lignes des vues ne peuvent pas être modifiées.

Vous préférez que chaque cellule soit enregistrée dès que vous la quittez ? Désactivez **Confirm data changes** dans **Paramètres → Général**.

## Compter les lignes

Le nombre de lignes est exact jusqu'à 100 000. Au-delà, le compte pourrait être long : Antares affiche une estimation avec **≈**, ou **> 100 000**. Cliquez sur le nombre (**Count all the rows**) pour obtenir le chiffre exact. Le compte suit les filtres.

## De la table à une requête

**Open as query** ouvre un onglet de requête avec le `SELECT` des lignes affichées : filtres, ordre et colonnes visibles compris. Pratique pour partir d'un filtre et continuer avec un `JOIN`.

## Copier une colonne

Faites un clic droit sur l'en-tête d'une colonne et choisissez **Copy column** :

- **SQL list** : `1, 2, 3` ou `'a', 'b'`, prête pour un `IN (…)` ;
- **One per line** : pour un texte ou un tableur.

Pour ne copier que certaines valeurs, sélectionnez leurs lignes et utilisez **Copier** dans le menu des cellules.

## Trouver les tables plus vite

- **Favoris** : faites un clic droit sur une table ou une vue et choisissez **Add to favorites**. Elle reste en haut de l'explorateur, même quand son schéma est fermé.
- **Expressions régulières** : le bouton **.\*** dans le champ de recherche de l'explorateur. `^order` trouve les tables qui commencent par « order », `_log$` celles qui finissent par « _log ».

## Voir aussi

- [Insérer des lignes](/fr/docs/insert-rows/), aussi avec des données fictives.
- [Importer des fichiers CSV, JSON et Parquet](/fr/docs/import-export/files/) dans une table.
