---
title: Connexions
fullTitle: Se connecter à une base de données
author: Fabio Di Stasio
description: Créez dans Antares SQL une connexion à MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server ou DuckDB. Options communes, mode lecture seule, identifiants enregistrés et dossiers.
head:
   title: Se connecter à une base de données | Antares SQL
---

Une connexion contient tout ce dont Antares a besoin pour atteindre une base de données : moteur, adresse, identifiants et options. Les connexions sont enregistrées sur votre ordinateur et apparaissent dans la barre de gauche ; vous pouvez en garder plusieurs ouvertes en même temps, chacune dans son propre espace de travail.

Certains libellés du formulaire de connexion ne sont pas encore traduits en français dans l'application : ces guides les citent tels que vous les voyez.

## Créer une connexion

1. Cliquez sur le bouton **+** (**Ajouter une connexion**) dans la barre de gauche.
2. Donnez-lui un **Nom de la connexion** et choisissez le **Client**, c'est-à-dire le moteur de base de données.
3. Remplissez l'adresse et les identifiants. Chaque moteur a sa page ci-dessous.
4. Cliquez sur **Tester** pour vérifier qu'Antares peut se connecter, puis sur **Sauvegarder**.

![Une nouvelle connexion : la liste des moteurs de base de données](/images/docs/new-connection.webp){width="1920" height="1200"}

La connexion apparaît dans la barre de gauche. Sélectionnez-la et cliquez sur **Connexion**.

| Moteur | Port par défaut | Guide |
|---|---|---|
| MySQL et MariaDB | 3306 | [MySQL et MariaDB](/fr/docs/connections/mysql/) |
| PostgreSQL | 5432 | [PostgreSQL](/fr/docs/connections/postgresql/) |
| SQLite | (un fichier) | [SQLite](/fr/docs/connections/sqlite/) |
| Firebird SQL | 3050 | [Firebird SQL](/fr/docs/connections/firebird/) |
| SQL Server et Azure SQL | 1433 | [SQL Server](/fr/docs/connections/sqlserver/) |
| DuckDB | (un fichier) | [DuckDB](/fr/docs/connections/duckdb/) |

Une base de données non joignable directement, par exemple derrière un pare-feu, peut être atteinte par un [tunnel SSH](/fr/docs/connections/ssh-tunnel/). Les connexions chiffrées se configurent dans l'onglet [SSL](/fr/docs/connections/ssl/).

## Options communes

**Demander les informations d'identification** : Antares n'enregistre ni l'utilisateur ni le mot de passe, et les demande à chaque connexion. Utile sur les ordinateurs partagés ou pour les comptes de production.

**Mode lecture seule** (MySQL, MariaDB, PostgreSQL, SQLite, DuckDB) : la base de données elle-même ouvre la session en lecture seule, donc aucune de vos requêtes ne peut modifier les données ou la structure, même tapée par erreur. Idéal pour consulter une base de production.

**Single connection** (MySQL, MariaDB, SQL Server) : Antares utilise une seule connexion au serveur au lieu d'un petit pool. Activez-la quand le serveur autorise peu de connexions par utilisateur.

## Modifier une connexion

Sélectionnez une connexion fermée dans la barre de gauche : ses paramètres s'affichent à la place des onglets. Modifiez-les, cliquez sur **Sauvegarder**, puis sur **Connexion**. Si la connexion est ouverte, faites d'abord un clic droit dessus et choisissez **Déconnection**.

## Organiser les connexions

- **Dossiers** : faites glisser une connexion sur une autre pour créer un dossier, ou faites un clic droit sur une connexion et choisissez **New folder** ou **Move to**. Un clic droit sur un dossier permet de changer son nom et sa couleur.
- **Apparence** : faites un clic droit sur une connexion et choisissez **Apparence** pour lui donner un libellé et une icône, y compris une icône personnalisée. Une icône distincte pour les bases de production aide à éviter les erreurs.
- **Dupliquer** : faites un clic droit sur une connexion et choisissez **Dupliquer** pour partir d'une copie.
- **Passer sur un autre ordinateur** : **Paramètres → Data** exporte vos connexions dans un fichier chiffré par un mot de passe, et les importe sur l'autre ordinateur. Dès la prochaine version, il peut aussi inclure les notes, les requêtes enregistrées, les onglets ouverts, les paramètres et le thème.

## Où sont stockés les mots de passe

Les connexions et les mots de passe restent sur votre ordinateur, chiffrés avec une clé protégée par le système d'exploitation. Ils ne sont jamais envoyés ailleurs, pas même à un [agent IA](/fr/docs/ai-agents/).

## Quand la connexion échoue

| Message | Cause probable |
|---|---|
| `ECONNREFUSED` | Rien n'écoute sur cet hôte et ce port : vérifiez le port, et que le serveur accepte les connexions distantes. |
| `ETIMEDOUT` ou longue attente | Un pare-feu bloque le port : ouvrez-le, ou utilisez un [tunnel SSH](/fr/docs/connections/ssh-tunnel/). |
| `ENOTFOUND` | Le nom d'hôte ne peut pas être résolu : vérifiez-le, ou utilisez l'adresse IP. |
| Accès refusé, échec d'authentification | Utilisateur ou mot de passe incorrect, ou l'utilisateur n'est pas autorisé depuis votre adresse. |
| Erreurs de certificat | Voir [SSL](/fr/docs/connections/ssl/). |

La console en bas de la fenêtre (<kbd>Ctrl</kbd>+<kbd>F12</kbd>, <kbd>Cmd</kbd>+<kbd>F12</kbd> sur macOS) affiche les requêtes exécutées par Antares et les erreurs complètes.
