---
title: Graphiques
fullTitle: Graphiques des résultats de requête
author: Fabio Di Stasio
description: "Transformez les résultats d'une requête en graphique en courbes, en barres, en nuage de points ou en secteurs, ou en un seul grand nombre, avec Antares SQL. Ni export ni tableur : le graphique dessine les lignes déjà chargées."
head:
   title: Graphiques des résultats de requête | Antares SQL
---

Antares peut dessiner les résultats d'une requête sous forme de **graphique** : courbes, barres, nuage de points, secteurs ou un seul grand nombre. Le graphique est une seconde vue des lignes que vous avez déjà, à côté de la grille : passer de l'une à l'autre ne relance jamais la requête, et rien ne quitte votre ordinateur.

Utilisez les graphiques pour :

- voir une évolution dans le temps, comme les commandes par jour ou les inscriptions par mois ;
- comparer des catégories, comme le chiffre d'affaires par pays ou les tickets par statut ;
- vérifier d'un coup d'œil un nombre que vous interrogez chaque jour.

## Votre premier graphique

1. Ouvrez un onglet de requête et écrivez une requête qui renvoie un libellé et un nombre, par exemple :

   ```sql
   SELECT category, COUNT(*) AS products
   FROM products
   GROUP BY category
   ORDER BY products DESC;
   ```

2. Exécutez-la, puis cliquez sur **Chart** au-dessus des résultats, à côté de **Grid**.
3. Antares propose un graphique d'après les colonnes, ici une barre par catégorie. Changez le type, les colonnes ou les options depuis la barre au-dessus du graphique.

**Grid** ramène le tableau. L'onglet se souvient de la vue où vous étiez.

![Les résultats d’une requête sous forme de graphique à barres](/images/docs/chart-bar.webp){width="1920" height="1200"}

## Guides

- [Créer un graphique](/fr/docs/charts/create/) : types de graphique, axes, séries d'après une colonne, barres empilées et horizontales, zoom.
- [Enregistrer et partager un graphique](/fr/docs/charts/save-share/) : onglets, notes et fichiers `.sql` gardent le graphique ; copiez-le ou enregistrez-le comme image.

## Bon à savoir

- **Les agrégations se font en SQL.** Le graphique dessine les lignes telles que la requête les renvoie : utilisez `GROUP BY`, `SUM()`, `COUNT()` et `ORDER BY` pour les mettre en forme.
- **Les 1 000 premières lignes.** Un graphique utilise au plus les 1 000 premières lignes du résultat ; la barre au-dessus du graphique l'indique quand il y en a davantage.
- **Tous les moteurs.** Les graphiques fonctionnent de la même façon sur MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server et DuckDB.
- **Les agents IA** peuvent définir un graphique sur un onglet de requête à votre place, sans jamais voir les valeurs : voir [Enregistrer et partager](/fr/docs/charts/save-share/#agents-ia).
