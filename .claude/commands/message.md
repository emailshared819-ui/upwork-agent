---
description: "Retrouve la conversation d’un client par son nom ou son identifiant, la lit dans l’ordre et prépare une réponse ou une relance à valider."
argument-hint: "<nom du client ou ID> [ce que tu veux lui dire]"
---

# /message

Lis d’abord [les règles Upwork](../../references/upwork-compliance.md) et les [consignes de suivi pour /message](../../references/analytics-capture.md#message). Lis la partie messagerie de [references/upwork.md](../../references/upwork.md), [references/persuasion.md](../../references/persuasion.md), le déroulé et le test de [references/follow-ups.md](../../references/follow-ups.md), [references/copy.md](../../references/copy.md) et `context/me.md`.

Traite un seul client, y compris s’il n’est jamais passé par `/find-jobs`. Utilise son nom, son prénom ou l’identifiant que le bouton `/message` copie depuis le tableau. Un texte après l’identifiant guide le brouillon. Demande le nom si l’argument manque.

La commande prépare une réponse quand le client attend, ou une relance si le freelance a écrit en dernier. Laisse l’actualisation générale, les changements d’étape et les fiches d’appel à `/dashboard`.

## Comment ça se passe

Annonce que tu vas retrouver le client, remonter la conversation et préparer deux réponses possibles. Compte environ une minute. Une homonymie demande un choix. Le nombre d’appels disponible peut limiter la lecture d’une longue conversation. L’envoi demande une validation.

## Étape 1 · Retrouver le client

1. Lance `python3 code/threads.py find "<name or id>"`. Si un prospect correspond et a déjà un fil enregistré, réutilise-le. S’il y en a plusieurs, présente leur étape et la date de leur dernier message, puis demande lequel choisir.
2. Appelle `list_accounts` une fois pour obtenir `org_uid`, avant de lire Upwork.
3. Si le script renvoie `NONE` pour un nom, ou si le prospect n’a pas de fil enregistré, utilise `get_messages`, action `search_rooms`, avec le nom du client dans `query`. Si l’identifiant est introuvable, vérifie si le tableau est en mode `--demo` ou affiche un état ancien, puis arrête-toi. Si la recherche renvoie plusieurs fils, demande un choix avec le nom et le dernier message. Si elle ne renvoie rien, indique l’orthographe utilisée. Si `partial` vaut `true`, précise que la recherche est incomplète.

## Étape 2 · Lire toute la conversation

Utilise `get_messages`, action `list_messages`, avec `room_id` et `limit` à 100. Upwork renvoie d’abord les messages les plus récents. Tant que `hasMore` vaut `true`, remonte d’une page avec le `cursor` renvoyé. La lecture est complète quand `hasMore` vaut explicitement `false`. Si le limiteur bloque une page, indique dans le rapport la date jusqu’à laquelle tu as pu remonter.

## Étape 3 · Enregistrer le fil quand il peut être traité

S’il n’y a aucun message du client, explique que le freelance ne peut pas écrire le premier dans le fil d’une candidature et arrête-toi. Si le client limite l’usage d’IA dans le fil ou dans l’annonce disponible via `python3 code/pipeline.py get <id>`, indique-le et laisse le freelance rédiger ce message.

- Si la fiche existe mais qu’elle n’a pas encore de fil, lance `python3 code/pipeline.py record <id> --file -` avec `{"room_id": "<room id>"}`.
- Si la fiche n’existe pas, lance `python3 code/threads.py adopt <room_id> --client "<name on the room>" --title "<the room's own name>" --last-at "<time of the newest message>"`. Ajoute `--status won` si la conversation établit l’existence d’un contrat. Réutilise l’ID affiché par la commande.
- Enregistre chaque page telle qu’Upwork l’a renvoyée avec `python3 code/threads.py save <id> --file - --room <room_id> --awaiting <you|them> --merge`. Le script trie les messages, élimine les doublons et distingue les auteurs des événements système. Prends `awaiting_reply_from` dans la fiche de conversation. À défaut, utilise `from_side` du dernier message : `you` si le client a écrit, `them` si le freelance a écrit.

## Étape 4 · Résumer l’échange

Lis `jobs/<id>/thread.json` du plus ancien message au plus récent. En trois lignes, dis ce que le client a demandé, ce qui a été promis et ce qu’il attend maintenant.

- Si le client a écrit le dernier, prépare une réponse pour aujourd’hui. Si `read_through_at` couvre son dernier message, indique que l’échange a été marqué comme lu et demande si le freelance veut tout de même écrire.
- Si le freelance a écrit le dernier, utilise le déroulé de [references/follow-ups.md](../../references/follow-ups.md) pour déterminer la séquence, la date et les conditions d’arrêt. S’il n’y a pas de plan, lance `python3 code/pipeline.py follow-up <id> plan`. Si la relance est trop tôt ou arrêtée et que le freelance n’a donné aucune consigne, indique la date ou le motif et demande s’il veut écrire quand même.
- Applique les règles de contact de la section 2 de `references/upwork-compliance.md` selon l’existence d’un contrat.
- Si un appel est pris, une offre est arrivée ou un résultat est mentionné, indique la prochaine action dans le rapport.

## Étape 5 · Rédiger

Applique les passages de l’étape 5 de [dashboard.md](dashboard.md) sur la progression vers un appel, les consignes contenues dans les messages, les preuves et le format de `replies.json`. Rédige dans `jobs/<id>/replies.json`, lance `python3 code/replies.py check <id>` et relis du point de vue du destinataire.

Prépare deux réponses, ou trois si un troisième angle apporte quelque chose. Pour une relance, propose trois variantes A, B et C avec une idée utile chacune, guidées par `references/follow-ups.md`. S’il n’y a aucune idée, laisse le fil en attente. Reprends les mots du client, garde les engagements pris et évite de lui redemander une information déjà donnée.

## Étape 6 · Faire valider le texte exact

Montre chaque brouillon en entier. Propose un choix par version et une option « Ne rien envoyer ».

Après validation d’un texte précis :

1. Relance `python3 code/replies.py check <id>`. En cas de `FAIL`, arrête l’envoi.
2. Utilise `send_message`, action `send`, avec `room_id` et le texte validé.
3. Relis la conversation avec un appel `list_messages`. Si le message s’y trouve, enregistre la page avec `--merge --awaiting them`.
4. Lance `python3 code/replies.py sent <id> --label "<the label they chose>"`, puis `python3 code/pipeline.py acted <id> --note "Message sent on Upwork"`.
5. Pour une relance confirmée, lance `python3 code/pipeline.py follow-up <id> sent`.
6. Pour une réponse, si `python3 code/pipeline.py get <id>` donne `follow_up_source` à `waiting`, vide ce suivi avec `python3 code/pipeline.py record <id> --file -` et `{"next_follow_up": null, "follow_up_source": null}`.

Si l’outil manque ou si le message n’est pas visible à la relecture, signale que l’envoi n’a pas pu être confirmé. Garde le texte à copier. En cas de refus, de silence ou de question fermée sans réponse, conserve le brouillon dans `jobs/<id>/replies.json`.

## Étape 7 · Faire le point

Lance `python3 code/pipeline.py prune`. Indique qui est le client, ce qu’il attendait, ce qui a été envoyé ou reste à valider et jusqu’à quel message tu es remonté. Termine par `Upwork calls: N`.
