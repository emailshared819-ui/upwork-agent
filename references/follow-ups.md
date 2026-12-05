# Règles de suivi

Quoi : une séquence contextuelle pour les prospects en contact et pour les anciens clients. Base : motivée ; le seul point de données est une conversation importée (12 septembre 2026). Ensuite : lance `/dashboard` sans identifiant de travail chaque matin ; il exécute cette séquence en premier.

Le but est de faciliter la prochaine décision, et non de maximiser le nombre de messages. Le contexte peut arrêter une séquence ou déplacer sa date.

## Où se dirige chaque fil de discussion

**Un appel.** C'est l'appel à l'action de toute la conversation : un client qui a parlé au freelance embauche beaucoup plus facilement que celui qui l'a seulement lu. Cela ne veut pas dire que chaque message en demande un. Cela signifie que chaque message se rapproche : répondez à la question, montre une chose qui mérite d'être évoquée et proposez l'appel lorsqu'il y a quelque chose à discuter. Une fois qu'un appel est réservé, `/dashboard` rédige le brief du freelance (`/sales-call-prep`). **Après l'appel, le message suivant est la proposition** (`/sales-call-proposal`), envoyée alors que l'appel est récent, et les relances ci-dessous suivent ensuite cette proposition comme toute autre décision ouverte.

## Répondez maintenant

Lorsque `awaiting_reply_from` est `you`, répondez aujourd'hui. Il s'agit d'une réponse, pas d'un suivi de prospect dormant, et cela ne consomme pas d'étape de séquence. Une question client, une demande de changement, une demande d'appel ou une offre dépasse toujours les relances programmés.

**Marqué comme lu n'attend pas.** Un « sonne bien » ne nécessite aucune réponse, et le freelance l'efface en le marquant comme lu sur le tableau de bord (`python3 code/pipeline.py read <id>`). Jusqu'à ce que le client réécrive que le prospect n'attend pas le freelance : ne rédigez aucune réponse et ne fixez aucune date à cause de cela. `client_waiting` dans `python3 code/cockpit.py state` le dit déjà.

## En contact

Utilise `active` pour chaque prospect qui a répondu (`replied`, `call` ou `offer`), n'importe où entre la première réponse et l'accord conclu : avant un appel, après celui-ci et après l'envoi de la proposition. **Effectuez un suivi au jour 3 et au jour 7 de silence**, compté en jours ouvrés à partir du dernier message, puis laissez le prospect tranquille jusqu'au retour du client.

**Les journées sont douces.** Il s'agit de la valeur par défaut et non d'une règle définie par Upwork : un freelance qui souhaite un autre rythme, comme un message par jour pendant une semaine pour le tester, écrit les jours dans `**Follow-up days:**` dans `context/me.md` ("1, 2, 3, 4, 5"), et `python3 code/pipeline.py follow-up` planifie chaque nouvelle séquence à partir de cette ligne. Dites à quel rythme se trouve un prospect lorsque vous le signalez.

Chaque message donne une nouvelle raison de répondre (ci-dessous). Une demande de statut générique ne compte pas comme valeur.

## Client précédent

Utilise `reactivation` uniquement pour un client `won` ayant une relation positive et une réelle raison de se reconnecter. Une promesse inachevée ou une date indiquée remplace cette voie et devient une tâche normale.

Autorisez deux messages, espacés de 30 puis 60 jours ouvrables. Prospectez avec une idée pertinente, un changement ou un prochain projet basé sur le travail réalisé. N'envoyez pas une vague séquence « j'espère que vous allez bien ».

## Appliqué, perdu, ignoré et nouveau

Une proposition `applied` n'a pas de place jusqu'à ce que le client écrive, elle n'a donc aucun suivi et ne crée aucune tâche. Après 14 jours complets sans réponse du client, `/dashboard` le répertorie comme obsolète et demande s'il faut définir `lost` ; Lost est toujours l'appel du freelance.

Ne faites pas de suivi avec les tâches `new` ou `skipped`. Un prospect `lost` reçoit un prochain contrôle uniquement lorsque le client a explicitement nommé le calendrier ou le budget comme raison et qu'une date a du sens. Sinon, il reste fermé.

## Le contexte bat la cadence

Arrête-toi immédiatement après un non explicite, une demande de ne plus contacter, la preuve qu'un autre freelance a été embauché ou le passage à un autre canal de communication convenu. Ne dupliquez pas la conversation sur plusieurs canaux.

Honorez une date nommée par le client. Faites un suivi le jour ouvrable suivant après une promesse manquée, et non selon la cadence générique.

Comptez les tours significatifs des clients, pas les bulles de messages. Trois bulles courtes envoyées en une minute correspondent à un tour. Plusieurs messages de freelance sans réponse réduisent la séquence suivante, ne l'augmentez jamais.

## Ce que doit apporter chaque message

**Un suivi a besoin d'une raison pour exister, et le simple fait de s'enregistrer n'en est pas une.** Avant d'en rédiger une, trouvez trois idées qui valent la peine d'être communiquées à ce client, une par ébauche, à partir de ces sources dans l'ordre :

1. **Leur propre entreprise, lorsqu'elle possède un site Web.** Recherchez l'entreprise à partir de l'annonce, du nom de la salle et du fil de discussion, puis lis son site Web et son profil d'entreprise Google. Construisez chaque idée sur ce que vous avez vu : un numéro de téléphone sans lien de réservation, un formulaire qui tombe en panne sur un téléphone, des avis auxquels personne n'a répondu. Jamais le profil privé d'une personne, et lorsque vous n'êtes pas sûr que le site lui appartient, considérez-le comme n'étant pas un site Web.
2. **Pas de site internet : leur niche.** Recherchez des entreprises comme la leur en ligne, puis construisez les idées à partir du service vendu par le freelance, de la conversation, de ce que vous avez trouvé et des conventions normales du créneau. Proposez chacun comme une idée, jamais comme un défaut constaté sur leur entreprise.
3. **Un résultat pertinent :**, une ligne des sections de preuves de `context/me.md` qui répond à une inquiétude exprimée.
4. **Une clôture en douceur**, le dernier jour uniquement : vous arrêtez d'écrire jusqu'à ce que leur timing change.

**Cinq minutes consacrées à leurs affaires, puis trois choses et arrêtez :** leur nom et leur problème, la seule idée, l'appel proposé et jamais poussé. "Bonjour Sarah, encore une idée sur vos appels manqués : envoyez à chaque appelant manqué un lien de réservation, pas seulement un message d'excuse. Heureux de vous montrer lors d'un appel rapide si cela peut aider." Chaque message est écrit avec [persuasion.md](persuasion.md) ouvert et en tant que freelance.

**Le test du récepteur : quatre oui ou il ne s'éteint pas.** Lis chaque brouillon en tant que client, qui ne doit rien au freelance : peuvent-ils l'utiliser sans répondre ni embaucher, cela n'aurait-il plus de sens sous le nom d'un autre client, est-il nouveau dans la conversation, donne-t-il plus qu'il ne demande ? Un non signifie un autre angle, nommé dans le rapport et jamais marqué. S'il n'en reste plus, il n'y a pas de message : dis-le et déplacez la date.

## Déroulé

Transformez le suivi actuel et les nouvelles conversations en file d'attente de suivi d'aujourd'hui. Le freelance commence chaque recherche. La course décide et rédige ; un brouillon ne laisse que leur oui à ce message.

### Commencez par les preuves actuelles

Lis `data/sync.json` et lance `python3 code/pipeline.py summary`.

Si la synchronisation d'aujourd'hui est manquante ou si un fil de discussion pertinent date de plus de 24 heures, suis l'étape 1 de `.claude/commands/dashboard.md` une fois avant de le consulter. Appelez le connecteur comme le décrit `references/upwork.md`. Ne sondez jamais et ne lis jamais chaque salle historique.

Examinez les tâches dans `replied`, `call`, `offer` et `won`. Une proposition `applied` sans salle ne peut pas recevoir de message, alors laissez-la en attente sans tâche, rappel ou brouillon.

### Choisir la suite à partir de la conversation

Pour chaque tâche, lis d'abord l'enregistrement du suivi et le thread complet enregistré le plus ancien. Utilise le statut, `awaiting_reply_from`, le dernier message significatif, les dates explicites, l'engagement du client et les messages consécutifs du freelance. Applique les conditions de voie, de cadence et d'arrêt ci-dessus.

Arrête-toi lorsque la conversation est faible, que le client a déplacé la conversation ailleurs ou qu'un autre message n'ajouterait aucune raison de répondre.

Conserver un plan existant ; ne redémarrez jamais une séquence terminée ou arrêtée à moins que le client ne revienne. Pour une nouvelle séquence, rédigez la décision uniquement via :

`python3 code/pipeline.py follow-up <id> plan --lane <lane> --due <date> --reason "<conversation-based reason>"`

Effacer une séquence lorsqu'une condition d'arrêt s'applique :

`python3 code/pipeline.py follow-up <id> clear --reason "<why>"`

### Rédigez uniquement les réponses et relances à faire

Pour chaque prospect pouvant être envoyé aujourd'hui ou plus tôt, suis `references/copy.md` et l'étape 5 de `.claude/commands/dashboard.md`. Enregistrez trois brouillons, A, B et C, une idée chacun, dans `jobs/<id>/replies.json` et lance `python3 code/replies.py check <id>`. Le freelance en choisit un.

Chaque suivi porte la raison trouvée sous « Ce que rapporte chaque message ». Un pur message « je viens de m'enregistrer » n'est pas un brouillon.

Signalez la décision et la raison de chaque prospect dû dans le chat. Le tableau de bord affiche la prochaine action, la date d'attente ou l'état de stationnement de chaque prospect dans son tableau et sa liste existants.

### Rapport

Utilise le rapport d'achèvement du référentiel. Prospectez avec le numéro dû maintenant et nommez l'opportunité la plus forte. Ensuite, lance `python3 code/pipeline.py follow-up <job id> sent` pour chaque message réellement envoyé, qu'il soit parti d'ici sur le oui du freelance ou qu'il l'ait envoyé sur Upwork et l'ait dit. La séquence avance à l'arrivée, jamais sur le repêchage. Terminez par le nombre exact d'appels Upwork.

### Amélioration personnelle

Lorsque le freelance corrige une décision de cadence ou qu'un suivi obtient une réponse, demande s'il faut conserver la leçon. Si oui, enregistrez-le par rapport à ce travail avec `python3 code/pipeline.py note <job id> "<the dated observation>"`, où la prochaine exécution le trouvera. Modifiez les intervalles dans ce fichier uniquement après que deux exemples indépendants prennent en charge la même valeur par défaut.
