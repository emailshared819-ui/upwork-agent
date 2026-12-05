# Upwork : le connecteur, opérationnellement

Ce dont une commande a besoin pour appeler correctement Upwork. Ce que les termes d’Upwork exigent se trouve dans [upwork-compliance.md](upwork-compliance.md), lu avant ce fichier. Le contexte, les sources politiques et le raisonnement se trouvent dans `RESEARCH.md`.

Chaque sinistre porte sa date de mesure. **MESURÉ** signifie appelé sur un compte réel. **DOCUMENTÉ MAIS NON TESTÉ** signifie lu à partir de la description de l'outil du connecteur et jamais utilisé ; une commande ne peut pas s'en servir sans le dire.

## Des contraintes fortes

1. Un humain démarre chaque appel Upwork. Pas de minuterie, pas de travail en arrière-plan, pas d'agent hébergé.
2. Un message n'est diffusé que sur le oui explicite du freelance, un message à la fois, avec le texte exact devant lui et rien d'autre dans la même question. Les propositions et les offres restent les leurs et doivent être soumises : l'une dépense Connects, l'autre est un contrat.
3. N'achetez jamais Connects. Dites combien coûte une demande et ce qui reste.
4. `python3 code/pipeline.py prune` après chaque exécution. Le contenu Upwork est mis en cache 24 heures, les discussions enregistrées 90 jours (`KEEP_CHAT_HOURS`) ; le propre travail du freelance reste.
5. Aucune connexion ne quitte cette machine.
6. Chaque exécution se termine par `Upwork calls: N`, compté plutôt qu'estimé. Une limite stricte s'applique à chaque exécution : 30 appels par minute et 500 en 24 heures pour chaque chat et sous-agent, appliquée par `code/upwork_limit.py` avant chaque appel ([upwork-compliance.md](upwork-compliance.md), section 1). À l'intérieur, aucun run n'a de budget fixe : un suivi avec vingt prospects ouverts coûte légitimement plus cher qu'un avec trois. Ce qui n'est jamais autorisé, c'est une boucle qui ne cesse de demander quels sont les noms de stratégie du modèle Upwork, et non le total.
7. L'emploi complet détaille un emploi à la fois, lorsqu'un emploi est ouvert ou avant de postuler, jamais pour une liste.
8. Aucune information de contact avant le début du contrat, donnée ou demandée (vérifiée le 12 septembre 2026). Un lien vers votre travail est autorisé, donc chaque page que ce référentiel publie pour un client ne contient aucun e-mail, téléphone, WhatsApp, lien de réservation, formulaire de contact ou profil social, et indique à la place "répondez ici sur Upwork". Les réunions se déroulent sur les propres appels vidéo d’Upwork. Exception : le client porte le badge Entreprise (Contrat Utilisateur 7.2, lu le 8 octobre 2026).
9. L'état du suivi est écrit uniquement via `python3 code/pipeline.py`.

## Routes d'appel

Utilise d'abord un nouvel état local : une réponse mise en cache datant de moins de 24 heures répond à la même question sans appel. Indique le budget d'appel prévu avant d'appeler.

- Découverte de travaux : `find_jobs search` ou `smart_search` ; page uniquement jusqu'à ce que la fenêtre de temps indiquée ou jusqu'à ce qu'un nombre suffisant de candidats soient couverts.
- Informations complètes sur l'emploi : `find_jobs get`, un emploi ouvert ou présélectionné, jamais une liste.
- Profil : `get_profile` ; `list_highlights` uniquement lorsque le portefeuille ou les certificats sont importants.
- État du suivi : appels de proposition, d'offre et de liste de contrats une fois par première page requise. `get_room` uniquement pour les tâches de suivi pouvant recevoir une réponse client.
- Messages : `list_rooms` une fois pour l'état d'attente, puis `list_messages` uniquement pour les salles en cours de révision.

Arrête-toi lorsque le fait demandé est connu ; n'élargissez jamais une recherche pour donner l'impression qu'un résultat vide est productif. Chaque écriture doit être approuvée pour l'action et le contenu exacts : les aperçus de profil ne sont pas confirmés jusqu'à ce que le freelance dise oui, les aperçus de proposition ne sont jamais confirmés ici.

<a id="profile"></a>

## Profil

**MESURÉ le 14 août 2026, action `get_profile` `get` sans clé** (votre propre profil) : titre, texte de présentation complet, compétences, langues et maîtrise, formation, antécédents professionnels, taux horaire, `profileAggregates` (gains, nombre d'emplois, nombre de commentaires), emplacement, disponibilité, URL du profil.

**MESURÉ le 12 septembre 2026, `get_profile` action `get` avec un `profile_key`** (commence par `~`, à partir de n'importe quelle URL de profil public) : le profil public d'un autre freelance, avec le badge, le compartiment de gains et le nombre d'avis. Forme de réponse dans `RESEARCH.md`.

Action `get_profile` `list_highlights` : projets de portfolio (identifiant et titre) et certificats, titres uniquement, pas de contenu. Les actions `transactions` et `connects_balance` existent, non testées.

**Pas dans aucune réponse de profil**, uniquement sur la page de profil public : Job Success Score, textes d'avis client, heures facturées, contenu du portfolio, vidéo d'introduction (aucun champ n'existe, ce qui ne dit rien sur l'existence d'un champ). La revue * compte * est là, tout comme `profileAggregates.totalFeedback`.

**MESURÉ le 12 septembre 2026 :** `get_freelancer_dashboard` et `list_contracts` actions `search` n'ont pas non plus de score de réussite professionnelle. Le tableau de bord affiche les dépenses Connects ligne par ligne.

**Écriture, MESURÉ le 14 août 2026 :** `update_profile` a écrit uniquement la disponibilité, l'emploi, les langues, l'éducation et autres expériences. **DOCUMENTÉ MAIS NON TESTÉ, description de l'outil 12 septembre 2026 :** `update_title` (70 caractères max), `update_overview` (5 000 caractères max), `set_skills` (l'ensemble complet, 20 max, noms résolus dans la liste de compétences d’Upwork, compétences personnalisées rejetées). **Non inscriptible : taux horaire, portfolio, vidéo.** Chaque écriture renvoie un aperçu et s'exécute uniquement via `confirm_preview` après un oui explicite.

## Emplois

**MESURÉ le 14 août 2026.** `find_jobs search` renvoie uniquement un `description_snippet` tronqué ; le texte intégral nécessite l'action `get`.

- **`limit` est difficile avec 10 résultats** par appel, sans aucun moyen d'en demander plus.
- **Il n'y a pas de filtre de date**, donc « seuls les deux derniers jours » ne peuvent être appliqués qu'après l'arrivée des résultats.
- D'autres résultats proviennent de la pagination : des filtres identiques avec `cursor` défini sur le `pageInfo.endCursor` précédent tandis que `pageInfo.hasNextPage` est vrai. Lors d'une recherche dense, les dix résultats les plus récents couvrent 8 à 16 heures, de sorte qu'une page par jour manque la plupart de ce qui a été publié, de manière invisible.
- Filtres existants : `title` (titre du poste uniquement, mots ANDed), `query` (affichage complet, sémantique), `skills`, `category`, `proposals_max` / `proposals_min`, `client_hires_min` / `max`, `budget_min` / `max` (prix fixe), `rate_min` / `rate_max` (horaire), `experience_level`, `workload`, `timezone`, `location`, `previous_clients_only`, `job_type`. `preferred_qualifications` est **et non** dans les résultats de recherche, uniquement dans `get`.

**MESURÉ le 12 septembre 2026 :** chaque résultat porte `url`, un lien de travail fonctionnel. `title` ne peut pas être combiné avec `query` ou avec `sort`. Les résultats portent `proposal_count`, `applied`, `featured` et `total_posted_jobs` du client, mais aucun nombre d'embauches ; l'enregistrement d'embauche provient uniquement de `get` (`client_record`).

**Jamais exercé à partir de ce dépôt :** `smart_search` lit les flux de recommandations d’Upwork. `/find-jobs` utilise `mode` `most_recent` avec `days_posted`. Quoi que promet sa description, celui-ci n'est pas vérifié, donc une exécution dit ce qu'elle a récupéré plutôt que ce à quoi elle s'attendait.

**Ce que `find_jobs get` ajoute :** `connects_cost` (quels coûts de candidature), `activityStat.applicationsBidStats` (taux concurrentiel moyen, minimum et maximum), `activityStat.jobActivity` (invitations envoyées, embauchées, invitées à un entretien, proposées, invitations sans réponse), `preferred_qualifications` (score de réussite minimum, gains, heures, niveau d'anglais, talents émergents, portefeuille, type d'entrepreneur), `client_work_history` (contrats récents avec commentaires dans les deux sens), `clientCompanyPublic` (ville, pays, fuseau horaire), `contractTerms` (niveau d'expérience, type d'engagement, budget horaire, personnes à embaucher), `can_apply`. La description complète comporte régulièrement une instruction de sélection sans champ, comme une phrase d'ouverture obligatoire : lis-la avant de rédiger une proposition.

## Propositions, salles et suivi

**MESURÉ le 12 septembre 2026 : le filtre `status` sur `list_freelancer_proposals` action `list` ne filtre pas.** Lis le champ `status` de chaque proposition, ne faites jamais confiance au filtre et traitez une liste vide comme une preuve de rien. Ce que chaque valeur renvoyée est dans `RESEARCH.md`.

**Aucune salle n'existe jusqu'à ce que le client écrive**, donc une proposition appliquée ne reçoit aucune ébauche, aucun suivi et aucune tâche. `/dashboard` demande après 14 jours complets sans réponse s'il faut le définir sur `lost`.

**MESURÉ depuis le 14 août 2026, lecture seule :** `get_freelancer_dashboard` action `check` (un appel renvoie les contrats, Connects, les invitations, les salles non lues, les offres et le flux de correspondance d’Upwork), `list_freelancer_proposals` (enregistrements avec l'heure de création et l'identifiant de la mission), `get_messages`, `list_contracts`, `list_accounts` (chaque `org_uid` ; la description de l'outil dit de l'appeler en premier), `get_account`, `set_tool_permission` action `get`. La paternité du message dépend de la forme de la réponse : une réponse du 14 août n'avait pas de champ d'auteur, les réponses du 12 septembre exposaient des informations sur l'expéditeur. Ne déduisez jamais la paternité de l'ordre des messages.

**Ce que `/dashboard` appelle, toutes les lectures : page** action `list_freelancer_proposals` `list` (10 par page) uniquement pour faire correspondre les identifiants manquants des prospects actifs, puis `get_room` pour les salles manquantes. Actualisez chaque pièce stockée active avec `get_messages` `list_messages` ; `list_rooms` porte `awaiting_reply_from`. `list_offers` `list_mine` : en attente d'acceptation signifie offre, contrat commencé signifie gagné ; refusé, retiré et expiré signifie perdu. Les états inconnus sont enregistrés. `list_contracts` `search` prend `contract_statuses`.

**La soumission ne nous appartient pas.** Action `manage_proposals` `create` crée un aperçu et `confirm_preview` le soumettra ; `accept_invitation` existe et personne ici ne l'a exécuté. Une candidature dépense Connects et un boost ne peut être édité ou retiré une fois placé, donc les deux restent le clic du freelance sur Upwork, effectué seulement après le passage de `application_check.py --ready` : il refuse tout espace réservé laissé dans le texte. C'est la règle, et le reste de ce que décrivent ces outils n'est pas vérifié et n'est donc pas écrit ici.

## Présent mais non testé

Action `find_jobs` `smart_search`, contrats et jalons au-delà de la liste, pièces jointes, `save_job`, `boost_profile`, `get_agency`, `set_tool_mode` (le changer est une écriture et nécessite un oui).
