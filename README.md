# Upwork Agent

Prépare ton profil, trouve des missions et garde le fil de tes candidatures sur Upwork depuis Claude Code. Le tableau de bord s’ouvre dans ton navigateur et tourne sur ton ordinateur.

## Démarrage rapide

1. Clone le dépôt et ouvre le dossier du projet.

   ```bash
   git clone https://github.com/emailshared819-ui/upwork-agent.git
   cd upwork-agent
   ```

2. Installe les dépendances Python et lance la configuration.

   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   python3 -m pip install -r requirements.txt
   ./setup.sh
   ```

3. Lance `claude` dans ce dossier et commence par `/about-me`. Tu peux le faire avant de connecter Upwork. Les autres commandes se servent de tes réponses pour rédiger et filtrer les annonces.

<a id="connect-upwork"></a>

## Connecter Upwork

1. Démarre `claude` dans le dossier. Lorsque Claude Code te le demande, autorise le serveur MCP `upwork` de ce projet.
2. Tape `/mcp`, sélectionne `upwork` et termine la connexion dans le navigateur.
3. Relance Claude Code dans le même dossier avant d’utiliser les commandes Upwork.

Les autorisations du projet s’appliquent une fois l’espace de travail approuvé. Claude Code transmet à Anthropic les éléments utilisés dans la session, notamment les réponses d’Upwork et les fichiers de `context/` qu’il lit. `RESEARCH.md` donne le contexte des choix du projet.

## Les six commandes

| Commande | Ce qu’elle fait |
| --- | --- |
| `/about-me` | Rassemble ton parcours, ton offre, tes conditions et les résultats que tu peux prouver. Tu peux lui donner un CV, un lien LinkedIn ou un portfolio. |
| `/profile` | Analyse le profil en ligne et prépare le titre, la bio, les compétences, le portfolio, le script de présentation et les autres champs. Il peut mettre à jour les champs compatibles après ton accord. |
| `/find-jobs` | Cherche, filtre et classe les missions selon ton offre. Ajoute les meilleures au tableau de suivi et indique le coût en Connects. |
| `/proposal <ID ou URL>` | Prépare la lettre, les réponses aux questions, le tarif et le script vidéo. Tu envoies la candidature sur Upwork avec ton lien Loom. |
| `/dashboard [ID]` | Actualise le suivi à partir d’Upwork, ouvre le tableau, indique la suite pour chaque prospect et propose les réponses ou relances arrivées à échéance. Avec un ID, il traite un seul prospect. |
| `/message <nom ou ID>` | Retrouve un client, remonte sa conversation jusqu’au premier message accessible et prépare une réponse ou une relance à valider. |

Pour écarter une annonce, utilise `/find-jobs skip <ID> <motif>`. Ton motif est conservé pour les prochaines recherches. Cette action se fait en local et ne dépense aucun Connect.

Les commandes, leurs arguments techniques et les noms des fichiers de travail gardent leur orthographe d’origine. L’outil te parle en français. Pour les textes à envoyer, il s’adapte à la langue du client.

<a id="requirements"></a>

## Prérequis

- macOS ou Linux. Sous Windows, passe par WSL.
- [Claude Code](https://claude.com/claude-code) et un compte freelance Upwork.
- Python 3.10 ou plus récent. Si tu utilises l’environnement virtuel ci-dessus, réactive-le avec `source .venv/bin/activate` dans chaque nouveau terminal.
- [Node.js](https://nodejs.org) 20.19+ (branche 20) ou 22.12+ pour le tableau de bord.
- En option, les connecteurs Google Drive et Gmail de Claude. `/about-me` peut y chercher tes anciens CV, tes résultats et tes messages clients. Tu peux aussi lui donner les fichiers directement.

`./setup.sh` et `python3 code/tools_status.py` indiquent les outils disponibles et ceux qu’il reste à installer.

<a id="what-it-costs-to-run"></a>

## Coûts

| Poste | À prévoir |
| --- | --- |
| Claude Code | Un abonnement compatible ou la facturation à l’usage de l’API. |
| Candidatures Upwork | Le nombre de Connects varie selon l’annonce. `/find-jobs` affiche le total avant que tu postules. |
| Services facultatifs | Les appels facturés à un service d’images, de données ou d’analyse sont soumis à ton accord. Les clés concernées sont décrites dans `.env.example`. |

## Mise à jour

Lance `git pull`, puis `./setup.sh`. Les fichiers de travail sont ignorés par Git.

## Tes fichiers

- `context/me.md` contient ton parcours et les preuves que tu peux utiliser.
- `profile.md` et `profile.html` présentent le brouillon de ton profil, avec une évaluation et des champs à copier.
- `data/jobs.json` contient ton suivi. Seul `code/pipeline.py` y écrit.
- `data/upwork-calls.jsonl` contient le nom et l’heure des appels comptés par le limiteur.
- `jobs/<id>/` contient les documents, la conversation et les brouillons de la mission.

Les dossiers clients se trouvent par défaut dans `clients/`, à côté du dépôt. Pour utiliser un autre dossier, renseigne le champ technique `**Clients folder:**` dans `context/me.md`. Le tableau reconnaît aussi les anciens dossiers `clients/<slug>/` rangés dans le dépôt.

## Candidatures, messages et données Upwork

Tu envoies toi-même tes candidatures et achètes tes Connects directement sur Upwork. Pour envoyer une réponse depuis Claude Code, tu dois valider le texte exact, message par message. Si l’envoi ne peut pas être confirmé, le brouillon reste à ta disposition.

Chaque appel Upwork passe par un compteur local, y compris lorsque plusieurs conversations Claude Code sont ouvertes. Les seuils du projet se règlent dans `.env`. Upwork applique aussi [ses propres limites](https://support.upwork.com/hc/en-us/articles/56577997707923-Rate-limits-for-Upwork-MCP). Les commandes s’exécutent à ta demande.

Le classement des annonces et la conservation des conversations sont détaillés dans [les règles Upwork](references/upwork-compliance.md) et [les notes de recherche](RESEARCH.md#what-upwork-says-about-automation). Lis ces passages pour régler la durée de conservation dans `.env` et vérifier les conditions qui s’appliquent à ton usage du connecteur.

En cas de problème, indique la commande utilisée et le message affiché lorsque tu ouvres un ticket GitHub. Garde les clés et les données client hors du ticket.
