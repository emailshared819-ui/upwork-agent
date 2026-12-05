---
description: "Prépare ta candidature : lettre, réponses aux questions, tarif et script vidéo à enregistrer sur Loom."
argument-hint: "<ID ou URL Upwork> [fast] | <ID> [autres ID] | <ID> submitted | video"
---

# /proposal

**Lis d’abord [les règles Upwork](../../references/upwork-compliance.md) en entier. Elles s’appliquent à toutes les étapes ci-dessous.**

Avant de commencer, lis et suis la capture analytique [: proposition](../../references/analytics-capture.md#proposal), y compris ses règles partagées et ses étapes de remplacement.

**`/proposal <id> submitted` :** exécute uniquement `python3 code/pipeline.py set <id> applied` et signale `Upwork calls: 0`, puis s'arrête avant toute autre étape. Il enregistre la soumission du freelance. La vérification sur une ligne du tableau de bord effectue le même mouvement sans cette commande.

**La voie rapide : une publication que le freelance a vue il y a quelques minutes.** Lorsque l'argument est un lien de travail Upwork, un identifiant qui n'est pas encore dans le suivi ou le mot `fast`, la vitesse vient en premier, car une proposition dans les premières minutes reçoit une réponse beaucoup plus souvent qu'une proposition envoyée plus tard. Dites ensuite l'âge de la publication, dans cet ordre et dans les cinq minutes suivant le message du freelance :

1. Prenez l'identifiant de la mission à partir du lien, récupérez la publication une fois avec l'action `find_jobs` `get`, ajoutez-la avec `python3 code/pipeline.py add --file -` (`found_via` défini sur `notification`) et stockez-la avec `python3 code/jobs.py detail <id> <file>`.
2. Une ligne de jugement : la note sur 10 avec ses trois contrôles (l'offre principale, leurs outils, un échantillon similaire), toute ligne du filtre du freelance qu'elle brise, tout piège et toute phrase d'ouverture ou question de sélection obligatoire. Une ligne de filtre brisée est dite, jamais appliquée : ils ont vu le travail et l'ont choisi.
3. Rédigez la candidature maintenant, comme l'indique l'étape 3, avec une différence : pas d'espace réservé `[LOOM LINK]`, car un Loom est enregistré pour un travail et il n'y a pas de temps pour un seul. **Si le freelance dispose d'une vidéo standard** (un lien public YouTube ou Loom sous `**Standard proposal video:**` dans `context/me.md`, ou à défaut son `**Intro video:**`), la lettre la porte à la place de Loom, comme une phrase invitant le client à la regarder. Sans vidéo enregistrée, la lettre ne contient pas cette phrase. Lance le contrôle de validation avec `--fast`.
4. Remettez la lettre, les réponses à la sélection, l'offre, son prix en Connects et les trois champs du formulaire de l'étape 4. Le freelance soumet sur Upwork et tape `/proposal <id> submitted`.

**Plusieurs identifiants s'exécutent les uns après les autres.** Chaque candidature reçoit sa propre offre et sa propre approbation : la répétition est celle de l'ordre, jamais celle du oui du freelance.

Suis `references/copy.md` pour l'application. Le freelance décrit dans `context/me.md` est l'expéditeur.

La candidature comprend une lettre de candidature, une offre et toutes les réponses à la sélection indiquées dans l'annonce complète, ainsi que le script du Loom enregistré pour ce travail.

A lire en premier : [references/upwork.md](../../references/upwork.md) (contrainte dure 8, pas de parcours de contact avant un contrat), `context/me.md`.

## Étape 1 · L'annonce et sa publication complète

`python3 code/pipeline.py get $ARGUMENTS`. La publication est dans `details.description`. Aucune publication là-bas (plus d'un jour ou jamais ouverte) : action `find_jobs` `get` pour ce travail, puis `python3 code/jobs.py detail <id> <file>` comme le fait `/find-jobs` étape 6. N'écrivez jamais à partir du résumé : la lettre répond aux exigences, et le résumé ne les porte pas.

## Étape 2 · Comprendre le mécanisme

Pour chaque outil ou discipline de livraison, les noms de publication, vérifie `context/tool-knowledge/<tool>.md` si le freelance en a une copie, sinon le `starters/context/tool-knowledge/<tool>.md` actuel. Comprend des références couvrant le référencement et Google Ads. Lis uniquement ceux que ce travail utilise. Si un système nommé n'est pas couvert, recherchez-le d'abord avec la documentation officielle, puis enregistrez les décisions dans `context/tool-knowledge/<tool>.md` avec les sources afin que le prochain travail ne paie plus pour la même découverte. Une catégorie familière n'est pas une raison pour ignorer ceci : la combinaison spécifique est ce pour quoi le client paie.

Pour le référencement, choisis la voie appropriée dans `seo.md` avant de planifier et lis `delivery.md`, en utilisant la même copie de freelance ou règle de démarrage, pour savoir comment le travail est séquencé. Placez les plugins, les badges, les règles de confidentialité et les objectifs de performance de la publication dans la piste ou l'étape à laquelle ils appartiennent, au lieu de transformer chaque exigence dans une autre case. Pour Google Ads, placez une mesure de conversion vérifiée avant d'enchérir et séparez les dépenses médiatiques des frais de mise en œuvre. Ces références guident le mécanisme ; ils ne fournissent jamais de preuves sur le freelance ou de faits sur le client.

### Guide des prix, pour chaque voie

Estimez l'effort à partir de l'affichage complet, jamais du budget du client : heures faibles, probables et élevées ; deux à cinq jalons, soit un total probable ; confiance; hypothèses de portée.

```
python3 code/pricing.py <id> --hours <low> <likely> <high> \
  --confidence high|medium|low --contract-type fixed|hourly|unknown \
  --milestone "Foundation|hours" --milestone "Build and QA|hours" \
  --assumption "one concrete scope boundary"
```

Chaque voie l'exécute avant l'application. Il utilise le taux du freelance plus un tampon de risque de 5, 15 ou 25 pour cent pour un niveau de confiance élevé, moyen ou faible. Le guide interne ne constitue jamais l'offre, n'apparaît jamais dans la lettre et ne remplace jamais les conditions approuvées.

## Étape 3 · Demande

Utilise la publication complète de l'étape 1 et `references/copy.md` pour chaque ligne que le client lira. Le freelance examine et soumet lui-même la proposition sur Upwork. Préparez la lettre de candidature, en sélectionnant les réponses lorsque l'annonce indique les questions, et l'offre pour une soumission manuelle.

**Les 230 premiers caractères décident.** C'est tout ce que montre la carte de demandeur d'un client, à peu près les deux premières lignes. Le crochet, l'offre et la garantie se trouvent à l'intérieur, et la ligne vidéo commence là. Une ligne amicale sans rien dedans (« heureux de vous aider ! ») dépense la carte pour rien.

### Qu'est-ce qui est vrai à propos de vous et de la portée

Énumérez les exigences strictes de la publication ("créé au moins 5 sous-comptes pour les transactions", "A2P 10DLC n'est pas négociable") et vérifie chacune d'entre elles par rapport aux sections de preuves de `context/me.md`. **Une exigence que votre preuve ne couvre pas ne devient jamais une affirmation.** Si c'est obligatoire, demande au freelance s'il y répond et où cela peut être vérifié, un seul choix par exigence : satisfait et vérifiable, satisfait sans rien indiquer, non satisfait ; le lieu est typé. Jusqu'à ce que le problème soit résolu, n'enregistrez aucun brouillon destiné au client. S'il s'agit d'une préférence, nommez l'écart pour le freelance et rédigez sans le revendiquer. Prospect avec la preuve pertinente la plus solide par niveau ; jamais un badge ou un numéro que le freelance ne détient pas.

Séparez les livrables explicites des hypothèses. Avant de proposer un prix ou un calendrier, résolvez le type de contrat, le travail inclus, les dépendances, les limites de révision ou d'acceptation et la structure de paiement à partir de la publication, de la politique de freelance enregistrée ou d'une décision explicite du freelance. Si l'on modifie l'offre, demandez-le avant de rédiger la candidature. Ne convertissez jamais un taux horaire profilé en un devis à prix fixe.

Lorsque `details.price_estimate` existe, utilise-le comme point de départ interne : affichez ensemble les cas horaires, le taux de profil, le tampon de risque, les hypothèses et la feuille de route. Il s'agit d'une estimation et non d'une approbation. Recalculez-le lorsque la portée résolue change et obtenez la décision d'offre explicite du freelance avant de rédiger l'offre, comme un choix unique entre les cas de l'estimation avec un autre chiffre saisi.

### Écrivez la lettre

Lis [references/persuasion.md](../../references/persuasion.md) dans son intégralité avant la première ligne, pas ses titres. La lettre représente le freelance parlant à quelqu'un qu'il aime : gentil, chaleureux, accueillant (`references/copy.md`), sans tirets. Son ordre est fixe (arrêt du 8 octobre 2026) et chaque partie comporte une ou deux lignes.

**Au-dessus de la ligne de flottaison**, les 230 premiers caractères, dans cet ordre :

1. Crochet **. ** Un bonjour par leur prénom et leur métier dans leurs mots, le titre quand ça aide : "Hey Dana, j'aimerais être ton coach Google Ads !" Le nom vient de la publication ou de l'évaluation de ce client par un indépendant, jamais d'une supposition ; sans aucun, "Salut".
2. **Offre et garantie.** Une phrase, toujours avant la vidéo, sous cette forme : "Mon objectif est de vous obtenir [le résultat qu'ils ont demandé] en [un temps], ou [ce qui se passe si ce n'est pas le cas]." Le résultat leur appartient, selon leurs propres mots. L'heure et le « ou » sont l'engagement du freelance : rédiger deux ou trois versions à partir de la publication, de leurs offres et du renversement du risque dans `context/me.md`, et faire leur choix avec l'offre. Jamais un chiffre qu'ils n'aient choisi, et aucune lettre ne sort sans cette phrase.
3. Vidéo **. ** Une ligne avec l'espace réservé littéral [LOOM LINK]. Le Loom est la vidéo enregistrée pour ce travail ; un freelance qui n'en enregistre aucun colle sa vidéo standard (`**Standard proposal video:**` dans `context/me.md`) à la place.

**Sous la ligne de flottaison :**

4. **Preuve sociale.** Un avis cité avec précision, un chiffre de rétention ou un titre.
5. Résultats **. ** Deux ou trois, une ligne chacun.
6. **À propos de vous.** Juste assez pour montrer pourquoi l'embauche de ce freelance est dans l'intérêt du client : "Je suis nouveau sur Upwork, pas sur n8n. Je commence à 20 $/heure pendant que je crée mon profil ici. Cela augmentera bientôt. " Un tarif ultérieur n'est nommé que lorsque le freelance en a donné un.
7. Outils **, en option. ** Une ligne : les outils que le poste nomme ou dont le travail a besoin, dans "Outils et systèmes que vous pouvez nommer en toute confiance".
8. Réponses **, facultatives. ** Questions posées par l'affichage dans son propre texte. Ils s'ouvrent sur la ligne simple "Pour répondre à vos questions :", puis chaque question sous forme de ligne simple avec sa réponse ci-dessous. Les questions dans les champs distincts d’Upwork vont plutôt sous `# Screening answers`.
9. **Appel à l'action.** Quand le freelance est libre et une question facile, avec la prochaine étape sur Upwork. C'est le dernier paragraphe.

Offre **, ne commandez jamais. ** "J'adorerais", "Je pense que je serais un excellent candidat", "Mon objectif est de". "Je vais vous coacher" et "Nous commençons par" se lisent comme un étranger prenant les choses en main, et une lettre qui ne contient que des faits se lit sèchement.

**Aucune démarque dans tout ce qui est collé.** Upwork affiche une lettre telle que saisie : pas de titres `#`, pas d'étoiles en gras, pas de guillemets, pas de liens entre crochets. Lignes simples et listes numérotées uniquement, et le contrôle de validation refuse le reste.

Les parties 4 et 5 du **correspondent à ce travail, jamais à une liste permanente.** Lis les sections Résultats, Avis et Informations d'identification de `context/me.md` par rapport à la publication et choisis par proximité : la même transaction d'abord, puis le même problème, puis la même métrique. N'étirez jamais une preuve sans rapport pour remplir une ligne ; une partie sans rien de vrai derrière est laissée de côté.

Tout sauf les réponses reste inférieur à 220 mots. Ne récapitulez pas la publication, n'expliquez pas une longue méthode, n'ajoutez pas d'éloges génériques, n'écrivez pas de biographie ou ne complétez pas le discours. N'ajoutez jamais de remboursement, de travail gratuit ou de date au-delà de ce que le freelance a choisi pour la phrase d'offre.

Enregistrez la lettre de candidature à `jobs/<id>/application.md` sous cette forme exacte afin que le tableau de bord puisse la présenter séparément :

```markdown
# Cover letter

<the complete letter>

```

Lorsque la publication complète énonce des questions de sélection, répondez à chacune en une ou deux phrases à partir de la publication et de la preuve vérifiée. Une réponse obligatoire sans preuve est une retenue, écrite sous la forme d'une ligne `[HOLD:...]` que le chèque prêt refuse. Ne devinez pas les questions que la publication ne précise pas. Ajouter :

```markdown
# Screening answers

## <the client's exact question>

<one or two sentence answer>
```

Enregistrez le montant de l'offre approuvée par le freelance via `python3 code/pipeline.py detail <id> --file -` avec un objet JSON contenant `bid_amount`. Oubliez les coûts ou les questions que la publication n'a pas révélées.

### Le scénario vidéo

Un freelance qui presse l'enregistrement sans plan divague, et une vidéo décousue est pire que rien. Alors écrivez la procédure pas à pas avant l'enregistrement, et **l'imprime intégralement dans le chat** ainsi que la sauvegarde dans `jobs/<id>/video-script.md` : ce qui est à l'écran pour chaque battement, et les mots à dire. Environ 60 à 90 secondes, environ 150 à 200 mots, clairs et prononcés, des chiffres prononcés à voix haute.

Les cinq temps, dans cet ordre :

1. **Leur problème, selon leurs mots**, dans les dix premières secondes, extraites de la publication. Ouvre-les, puis "laissez-moi vous montrer ce que je ferais".
2. **Une preuve, à l'écran** : le résultat le plus proche de leur métier, avec son numéro.
3. **Ce que je ferais, en trois étapes**, affiché à l'écran. Trois étapes et jamais toute la méthode : pour un travail Google Ads c'est la vérification du compte, puis le correctif (suivi, campagnes et page de destination), puis le budget déplacé vers quels livres. Chaque étape se termine sur ce que le client en retire.
4. **La promesse** : le renversement du risque du freelance, mot pour mot tel qu'enregistré dans `context/me.md`.
5. **La prochaine étape** : répondez ici, ou un court appel pour le parcourir.

**Montre l'œuvre, pas le visage.** L'écran affiche la vidéo : leur propre site Web ou publication, un compte ou un tableau de bord réel sans rien de privé. On croit une chose terminée à l'écran où une tête parlante est ignorée. Aucune coordonnée à l'écran ou dans les mots, et rien sur leur entreprise qui ne puisse être vérifié.

**`/proposal video` écrit la version standard à la place :** les mêmes cinq battements pour l'ensemble du marché d'un freelance plutôt que pour un client, avec le problème nommé en fonction du modèle commercial qu'ils servent ("vous payez pour les clics et ne pouvez pas dire quelle publicité réserve le travail") et les trois étapes présentées sur un exemple réel et anonyme. Il est enregistré une fois, son lien public passe sous `**Standard proposal video:**` dans `context/me.md`, et la voie rapide y renvoie lorsqu'on n'a pas le temps d'enregistrer un Loom pour ce travail. Enregistrez le script dans `context/standard-video.md`.

### Le contrôle de validation

`python3 code/application_check.py jobs/<id>/application.md --job-title "<exact job title>"`. La sortie 1 signifie le réparer.

### La note du lecteur

Un nouveau lecteur note la lettre sur 10 avant que le freelance ne la voie, donc personne n'envoie un 2 et ne se demande pourquoi rien ne revient. Jamais l'écrivain : ne remettez à un sous-agent que l'affichage, la lettre telle qu'elle sera collée avec les 230 premiers caractères marqués comme la carte, et une ligne sur le statut du freelance (avis sur Upwork ou aucun, combien de résultats vérifiés). Aucun de votre raisonnement et aucun du dossier du freelance. Sans outil sous-agent, relisez-le à froid.

**Le mémoire.** "Vous êtes le client qui a rédigé cette publication. Vous avez des dizaines de propositions ouvertes et vous avez déjà été déçu par des pigistes. Lis celui-ci une fois, tel qu'il apparaît sur Upwork. Répondez aux dix questions par oui ou par non, en citant les mots qui ont décidé chacune ; un oui nécessite des preuves dans le texte et tout doute est un non. Notez uniquement ce que l'auteur contrôle : un freelance sans avis n'est pas noté pour n'en avoir pas, mais uniquement pour avoir simulé, complété ou enterré ce qu'il a. Donnez ensuite la seule raison pour laquelle vous ignoreriez cette proposition. »

1. La carte montre-t-elle mon travail, et non une salutation qui correspond à n'importe quel travail ?
2. Y a-t-il une offre que je souhaiterais : mon résultat, un temps, et que se passe-t-il si elle est manquée ?
3. La vidéo est-elle proposée avant que je doive ouvrir la lettre ?
4. Chaque élément de preuve est-il suffisamment spécifique pour y croire, sans rien qui puisse paraître inventé ou rembourré ?
5. Les résultats proviennent-ils d'une entreprise ou d'un problème comme le mien ?
6. Est-ce que je sais pourquoi embaucher cette personne est dans mon intérêt, à ce rythme-là ?
7. Ont-ils répondu à tout ce que mon message demandait ?
8. Puis-je comprendre le pitch en vingt secondes : court, clair, sans mot à expliquer ?
9. Cela ressemble-t-il à une personne à qui j'aimerais parler, chaleureuse et non autoritaire ?
10. La prochaine étape est-elle évidente et facile ?

**La note est le nombre de oui et de 8 réussites.** Montre au freelance la note, chaque non avec la raison du lecteur et la seule raison de sauter. Un non que l'écriture peut corriger mérite une réécriture, un nouveau contrôle de validation et un nouveau lecteur : un tour, jamais plus, car une proposition envoyée dans les premières minutes bat une proposition parfaite envoyée tardivement. Un non que seul le freelance peut corriger (une question encore ouverte, une preuve qu'il ne détient pas) est nommé, jamais écrit. Moins de 8 ans après ce tour, le transfert s'ouvre avec la note. En dessous de 6 ans, dites clairement que cela sera probablement ignoré et pourquoi. La note ne bloque jamais : c'est le freelance qui décide. La voie rapide obtient un lecteur et aucune réécriture.

### Transfert manuel

Présente la lettre, toutes les réponses, la soumission et toute qualification préférée que le freelance ne possède pas. Ensuite, en dehors de la lettre, dites ce qui en a encore besoin : une ligne par espace réservé, en nommant la partie dans laquelle il se trouve. Ouvre l'URL de la tâche enregistrée sur Upwork. Le freelance colle les champs, examine le coût final d’Upwork et soumet lui-même la proposition sur Upwork.

**Avant de les coller, lance `python3 code/application_check.py jobs/<id>/application.md --ready`.** Même contrôle de validation, encore un refus : tout espace réservé encore dans le texte, comme `[LOOM LINK]` ou une réponse `[HOLD:...]`, correct à l'écriture de la lettre et erroné au moment du collage. Rien n'est collé, et rien ne pourra jamais être soumis, jusqu'à ce qu'il passe.

Ne marquez jamais Appliqué jusqu'à ce que le freelance soumette sur Upwork, puis exécute `/proposal <id> submitted`. Cette étape repose sur leur parole ; `/dashboard` vérifie une fois si aucune proposition n'apparaît.

## Étape 4 · Rapport

Lance d'abord `python3 code/pipeline.py prune`, car l'étape 1 a récupéré l'intégralité de la mission. Puis le rapport de réalisation tel que CLAUDE.md le définit, avec l'application liée. Dites ce que coûte l'application dans Connects et ce qu'il reste du solde. Ensuite, les trois champs du formulaire d’Upwork, une ligne chacun (13 octobre 2026 ; motivé, aucune donnée n'existe de toute façon) : laissez l'augmentation de taux prévue sur Jamais, car une augmentation est plus facile à demander une fois qu'ils veulent vous garder ; ajoutez jusqu'à quatre points forts du profil, en commençant par l'exemple de projet le plus proche de cet emploi ; et valoriser seulement un emploi qu'ils seraient ravis de remporter, puisque des clients sérieux lisent chaque proposition. Ensuite : enregistrez le Loom à partir du script vidéo et renvoyez son URL ici ; remplacez [LOOM LINK] dans la lettre. Ensuite, lance à nouveau la vérification de l'application prête. Ensuite seulement, soumettez sur Upwork et lance `/proposal <id> submitted`. Terminez par `Upwork calls: N`.
