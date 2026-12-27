---
title: Agents IA
fullTitle: Agents IA dans Antares SQL
author: Fabio Di Stasio
description: Utilisez votre propre agent IA (un modèle local avec Ollama, Claude ou GitHub Copilot) pour lire la structure de vos bases de données et écrire des requêtes dans Antares SQL. L'agent n'exécute jamais de SQL.
head:
   title: Agents IA | Antares SQL
---

Antares peut travailler avec l'agent IA de votre choix : il lit la structure de votre base de données et écrit du SQL dans des onglets de requête. **L'agent n'exécute jamais une requête** : vous lisez ce qu'il a écrit et décidez de l'exécuter ou non.

La fonction est facultative et expérimentale. Elle est disponible dans les versions bêta et nightly, et rien n'est envoyé à un agent tant que vous n'écrivez pas de message.

Les libellés de cette fonction sont encore en anglais dans l'application : ce guide les reprend tels que vous les voyez.

## Choisir un agent

Antares n'a pas de service d'IA propre : vous utilisez un agent que vous avez déjà, avec son propre compte et ses propres limites.

| Agent | S'exécute sur | Coût | Guide |
|---|---|---|---|
| **Ollama** (intégré) | votre ordinateur | gratuit | [Modèles locaux avec Ollama](/fr/docs/ai-agents/ollama/) |
| **Claude** | le cloud d'Anthropic | votre abonnement Claude | [Claude](/fr/docs/ai-agents/claude/) |
| **GitHub Copilot** | le cloud de GitHub | votre forfait Copilot | [GitHub Copilot](/fr/docs/ai-agents/copilot/) |

Si vos données ne doivent pas quitter votre ordinateur, utilisez Ollama : le modèle s'exécute en local et Antares lui parle directement.

## L'activer

1. Ouvrez **Paramètres → AI agents** et activez **Enable AI agents**.
2. Dans **Add an agent**, choisissez-en un et cliquez sur **Ajouter**. Son guide explique quoi installer avant.
3. Cliquez sur **Test** : Antares démarre l'agent et vérifie qu'il peut utiliser les outils d'Antares.
4. Autorisez l'agent sur une connexion : ouvrez la connexion (déconnectée), allez dans l'onglet **AI** et activez **Allow AI agent**.
5. Connectez-vous, puis ouvrez la conversation avec le bouton de la barre de titre ou avec <kbd>Ctrl</kbd>+<kbd>Maj</kbd>+<kbd>A</kbd>.

![Les paramètres des agents IA, avec Ollama et Claude](/images/docs/ai-settings.webp){width="1320" height="900"}

Chaque connexion démarre avec l'agent désactivé : c'est vous qui choisissez où il peut regarder.

## Flatpak et Snap

Sous Linux, Claude, GitHub Copilot et les agents personnalisés sont des programmes installés sur votre système, hors du bac à sable des versions Flatpak et Snap d'Antares. L'agent Ollama intégré fonctionne dans toutes les versions sans étape supplémentaire.

- **Flatpak** : Antares démarre l'agent sur votre système, mais le Flatpak ne peut le faire qu'après votre autorisation. Exécutez une fois dans un terminal, puis redémarrez Antares :

  ```bash
  flatpak override --user --talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

  Avec [Flatseal](https://flathub.org/apps/com.github.tchx84.Flatseal){:target="_blank"} : sélectionnez Antares SQL et ajoutez `org.freedesktop.Flatpak` dans **Session Bus → Talks**. Sans cette autorisation, **Test** et la conversation s'arrêtent avec « The agent command was not found ».

  Cette autorisation permet à Antares de démarrer n'importe quel programme de votre système, pas seulement l'agent : ajoutez-la seulement si vous utilisez Claude, Copilot ou un agent personnalisé. Pour la retirer :

  ```bash
  flatpak override --user --no-talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

- **Snap** : son bac à sable ne peut pas démarrer de programmes installés sur votre système, seul l'agent Ollama est donc disponible. Pour utiliser Claude, Copilot ou un agent personnalisé, installez la [version Flatpak, deb ou AppImage](/fr/docs/installation/linux/).

## Ce que voit l'agent

- **La structure** de la connexion : schémas, tables, vues, colonnes, index, clés étrangères et commentaires.
- **Jamais les données** : il n'a aucun outil qui lit des lignes.
- **Vos onglets de requête**, seulement quand vous lui en donnez l'accès : les onglets qu'il a ouverts lui-même, ceux que vous autorisez depuis le menu de l'onglet (**Allow AI agent access**) ou quand il le demande, et l'onglet actif ou les onglets que vous ajoutez au contexte de la conversation.
- **Les plans de requête**, à partir de la prochaine version : le plan estimé d'une requête, sans les valeurs de ses filtres et conditions. Voir [Interroger l'agent IA](/fr/docs/query-plans/compare/#interroger-lagent-ia).
- **Rien d'autre**, dans la mesure où Antares peut l'imposer : il refuse toute demande de l'agent d'utiliser un outil qui n'est pas le sien. L'agent Ollama intégré n'a que les outils d'Antares, et Claude et Copilot sont démarrés avec leurs propres outils (shell, fichiers, web) désactivés.

Aucun mot de passe ni identifiant de connexion n'est jamais envoyé à l'agent.

### Masquer des tables

Certaines tables gagnent à rester à l'écart, par exemple les utilisateurs, les jetons ou les hachages de mots de passe. Une table masquée n'existe pas pour l'agent, pas même sa structure.

- Dans l'onglet **AI** de la connexion, choisissez des tables dans **Hidden tables** : la liste est lue depuis la base de données la première fois que vous l'ouvrez. Retirez une table de la liste pour l'afficher à nouveau.
- Connexion ouverte, faites un clic droit sur une table dans l'explorateur et choisissez **Hide from the AI agent** (ou **Show to the AI agent**).

![L’onglet IA d’une connexion, avec l’agent autorisé](/images/docs/ai-connection.webp){width="1290" height="539"}

## Utiliser la conversation

- Posez des questions sur la base de données ou demandez une requête : l'agent l'écrit dans un onglet de requête marqué comme onglet IA.
- Tapez `@` pour ajouter un schéma, une table ou un autre onglet de requête au contexte de votre message, et `/` pour les commandes de l'agent.
- Les pastilles au-dessus du message montrent le contexte envoyé : le schéma courant et l'onglet de requête actif. Retirez une pastille pour l'exclure.
- Choisissez le modèle sous la zone de saisie, quand l'agent en propose plusieurs.
- Les conversations précédentes sont dans l'historique, une liste par connexion ; leur enregistrement peut être désactivé dans les paramètres.

![Le chat avec l’agent, à côté de la requête qu’il a écrite et de ses résultats](/images/docs/ai-chat.webp){width="1920" height="1080"}

### Qui exécute le SQL

Vous. Quand vous exécutez du SQL écrit par l'agent, Antares affiche d'abord un résumé des instructions. Les instructions qui détruisent des données ou de la structure (`DROP`, `TRUNCATE`, `DELETE` ou `UPDATE` sans `WHERE`) doivent être confirmées en tapant le nom de l'objet.

Un agent qui veut modifier quelque chose utilise une modification proposée : elle attend dans un onglet jusqu'à ce que vous la vérifiiez.

Tant que l'agent a accès à un onglet, une barre en haut l'indique ; **Revoke access** vous rend l'onglet. Si l'agent en a de nouveau besoin, il le demande, et vous décidez.

## Agents personnalisés

Tout agent qui parle l'[Agent Client Protocol](https://agentclientprotocol.com){:target="_blank"} (ACP) peut être ajouté avec **Add an agent → Custom agent** : indiquez sa commande, ses arguments et ses variables d'environnement.

Antares ne peut pas empêcher un agent personnalisé d'utiliser ses propres outils (shell, fichiers, web) : n'en utilisez un que si vous avez confiance dans sa configuration. Les prérequis, les risques et la configuration sont dans [Agents personnalisés](/fr/docs/ai-agents/custom/).

## Confidentialité

- Les messages, la structure que lit l'agent et le SQL des onglets de son contexte vont à l'agent que vous avez choisi, selon les conditions de son fournisseur. Avec Ollama, rien ne quitte votre ordinateur.
- L'agent ne lit jamais le contenu de vos tables, mais des données peuvent tout de même se trouver dans le SQL des onglets (par ex. des valeurs dans un `WHERE`) et dans les commentaires des tables et des colonnes. Les valeurs citées dans les erreurs de la base de données (par ex. un e-mail en double) sont masquées avant que l'agent ne les voie.
- Si vous traitez des données personnelles pour une entreprise, utilisez un fournisseur couvert par un accord de traitement des données avec votre organisation, ou un modèle local avec Ollama.
- Les conversations enregistrées restent sur votre ordinateur (les 50 dernières). **Clear history** dans les paramètres les supprime.
