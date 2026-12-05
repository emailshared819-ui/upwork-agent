# Le profil : que mesurer et quoi écrire

Tout ce dont `/profile` a besoin : les contrôles qui évaluent un profil en direct, puis les règles qui rédigent le nouveau, y compris la façon dont les preuves sont classées. Directives uniquement ; la preuve, et tout ce qui est connaissance plutôt qu'un levier, se trouve dans `RESEARCH.md`. Les numéros d'articles citent `support.upwork.com/hc/en-us/articles/`, lus le 26 septembre 2026. Adjacent : [upwork.md](upwork.md), [jobs.md](jobs.md), [copy.md](copy.md).

# Partie 1 · Mesurer

## L'exhaustivité, le seul levier que Upwork admet

Un profil complet est mieux classé dans la recherche Upwork. C'est la seule affirmation de classement que fait ce système, et 100 % est une condition préalable pour Rising Talent et Top Rated. Pourcentages publiés (211063188). **Obligatoire moitié, 50 % ensemble : photo**, aperçu, une entrée d'emploi, une étiquette de compétence. **En option :**

- portefeuille, 5% chacun, jusqu'à 20%
- entrées supplémentaires dans un emploi, 10% chacune, jusqu'à 20%
- éducation, 10% chacun, jusqu'à 20%
- autres tags de compétences, 10 %
- vidéo de profil, 10 %
- un compte lié, 10 %
- certification, 5% chacun, jusqu'à 10%
- une autre expérience, 5%

Signalez chaque champ manquant **avec son pourcentage, le moins cher en premier** : un compte lié vaut dix points pour un clic, une vidéo dix pour un après-midi. Un freelance sans contrat Upwork atteint quand même 100 % avec quatre éléments de portfolio, deux entrées d'emploi et deux entrées d'éducation, un compte lié, une autre expérience et la vidéo.

## Les filtres qu'un client peut fermer

Chacun est un contrôle de validation, et un contrôle vide est un filtre qui a échoué silencieusement, et non un désordre. Notez les six : niveau d'anglais **** (de base à natif), langues** **avec leur maîtrise, fuseau horaire** et emplacement **(il existe un filtre uniquement aux États-Unis), disponibilité** **en heures par semaine, catégories** **, taux horaire ** **. Un mauvais fuseau horaire fait paraître chaque réponse en retard, et un client peut également filtrer **pour les pigistes** sans revenus, la seule manière documentée pour un débutant d'être plus facile à trouver.

**Comment le texte est mis en correspondance :** une correspondance booléenne avec le texte du profil, où AND, OR et NOT fonctionnent uniquement en majuscules. **"Recherche de titre" correspond uniquement au titre du profil**, donc un titre manquant des mots du client disparaît complètement de cette recherche, donc un titre de poste porte toujours le nom du rôle consultable. Les catégories et les compétences sont des filtres AND : un emplacement vide est une recherche dans laquelle n'est jamais apparue.

## Les limites du champ, et là où Upwork se contredit

- Compétences **:** « jusqu'à 15 » (360016252373) contre « jusqu'à 20 » (211060318) ; Documents `set_skills` 20.
- Catégories **:** « jusqu'à quatre » (360016252373) contre jusqu'à 10 ailleurs.
- Titre **:** 70 caractères, de `update_title` et un vrai titre coupé à exactement 70 ; articles muets.
- Portefeuille **: titre** 70, rôle 100, description 600, 5 balises de compétences, images 1 000 par 750 (360016144974).
- **Lis le vrai plafond dans l'éditeur en direct et ne récupérez aucun numéro de mémoire.** Editor bat ce fichier.

## Récoltez les mots-clés, ne les devinez jamais

Chaque tâche renvoyée par `find_jobs` contient le propre tableau `skills` d’Upwork : le vocabulaire du client dans l'orthographe exacte d’Upwork. Le connecteur n'a pas de liste de compétences à parcourir, alors récoltez largement et coupez : comptez les noms dans une soixantaine de postes en cours (six recherches, une par angle de direction) plus les compétences des modèles, garde les 20 que le freelance peut fournir que le plus de postes comportent, et tenez les dix suivants comme banc. En haut de cette liste se trouvent l'ensemble des compétences et les mots-clés du titre. **La compétence s'appelle HighLevel, et non GoHighLevel**, exactement ce qui se trompe dans une liste devinée. Utilise les trois types de mots, les outils utilisés par le client, les titres de poste pour lesquels il embauche et les mots problématiques qu'il utilise au lieu d'une solution.

## Vérifie chaque réclamation par rapport à l'ensemble

**Un badge nommé dans un aperçu ne constitue pas une preuve.** Chaque affirmation comporte ses propres preuves ou elle n'est pas écrite : vérifie chacune d'elles par rapport à l'agrégat du connecteur dans `data/profile.json`, jugez le vrai badge et les comptes réels plutôt que la phrase, et n'écrivez jamais ce que le freelance ne peut pas confirmer dans les sections de preuves de `context/me.md`. Un client vérifie cela en deux secondes. **Pas de leviers, donc ne les notez pas :** taux de réponse, activité, taux horaire, rotation dans les résultats, placement rémunéré.

## Lorsqu'il n'y a pas encore d'historique Upwork

Un client voit la photo **, le titre, le taux et le score de réussite de la mission ** avant d'ouvrir quoi que ce soit, donc sans JSS, les trois autres prennent la décision entière. Ces voies sont techniques, où peu d'affichages sont ouverts à un débutant : dis-le à voix haute plutôt que d'insinuer que le volume corrige le problème. L'expérience en dehors d’Upwork n'achète aucune position ici, donc l'arrière-plan appartient à la copie, jamais à une affirmation sur la réputation. Sans résultat vérifié, le projet prospecte avec l'offre et le contexte, et nomme l'écart.

# Partie 2 · Écrire

## Ce qui doit être sur la table avant d'écrire

Acheteur et offre **: secteur cible de**, rôle de l'acheteur, problème, résultat du service et outils que le freelance utilise réellement. Preuve **:** deux ou trois projets terminés comparables avec rôle, livrable, résultat, période et où se trouvent les preuves, avec des mesures manquantes marquées inconnues. Ajustement commercial **: portée, disponibilité et tarif** construits à partir du propre travail du freelance.

Projet de commande **: titre**, puis aperçu (accroche avec inversion du risque, preuve sociale, résultats, sur vous et votre façon de travailler, appel à l'action), puis compétences, titres de portfolio et champs factuels. Un résultat non mesuré est décrit par ce que fait le système, sans inventer de chiffre, et un espace réservé n'est jamais publié sous forme d'affirmation.

**Lorsque les sources ne sont pas d'accord avec**, cette ordonnance règle le problème : les propres preuves vérifiées du freelance pour les allégations concernant le freelance, la politique de conduite actuelle d’Upwork et l'interface en direct du compte pour ce que ce compte peut réellement faire. Les conseils de la communauté et les résultats d'un autre freelance sont des idées à tester, jamais des règles. Un rapport de marché décrit son propre échantillon et sa propre période et rien de plus.

<a id="rank-the-proof"></a>

## Classer la preuve

**Chargez en amont la preuve la plus solide détenue par le freelance.** Le crochet et la première puce proviennent du niveau le plus élevé avec une entrée, puis du bas de la liste. Il s'agit du classement maison, ici raisonné plutôt que mesuré, et il est interne : ne jamais montrer à un freelance un tier ou sa lettre.

- **S, les plus proches : témoignages vidéo** · études de cas détaillées avec preuves matérielles · Les mieux notés · un score de réussite professionnelle de 100 % · 100 000 $ ou plus gagnés sur Upwork
- **A, soutien important :** Top 1 % pour une compétence · présenté dans la presse majeure · 100 critiques ou plus · 100 projets ou plus · prononcés lors d'événements
- **B, chiffres des résultats :** heures économisées · revenus des clients gagnés · travail d'une grande marque nommée · travail pour une entreprise à 8 chiffres, ou un grand employeur nommé avec sa taille publique · une entreprise qui lui est propre avec ses chiffres · un budget ou une équipe dont ils étaient responsables · des personnes aidées
- **C, agréable à avoir : certifications** · années d'expérience · récompenses et promotions · recommandations écrites · suivi en ligne · systèmes spécifiques à une niche construits

`/about-me` demande chacun de ces éléments dans son entretien de preuve, donc un niveau manquant signifie que le freelance n'a répondu à aucun, et non que personne ne l'ait demandé. Un premier profil sans rien au-dessus de B ou C est normal : le prospect avec l'entrée la plus forte qui soit, puis l'offre. **Un niveau n'excuse jamais une affirmation :**, chaque ligne doit toujours être saisie dans les sections de preuves, la taille d'une entreprise est indiquée au sujet de l'entreprise et jamais en tant que résultat du freelance, et un badge, un score ou un chiffre de revenus est écrit uniquement comme l'indique l'agrégat dans `data/profile.json`.

## Titre

**Deux parties, `Keywords | Hook`**, de 55 à 70 caractères, jamais complétées à remplir. La partie mot-clé vient en premier, car une recherche de titre correspond au titre seul et une carte de proposition coupe court : le rôle avec son mot-clé principal (outil ou service plus un nom de rôle) et un ou deux termes de recherche supplémentaires, pris en haut du nombre de compétences et présents dans la liste des compétences. Le crochet est le dernier bloc : ce que le client obtient ou à qui cela est destiné, en termes simples (« Plus d'emplois réservés pour les entreprises locales »). Pas de prix, pas d'années, pas de mots-clés et jamais une simple pile de mots-clés. Le freelance en choisit trois. Orientez-vous sur les titres des modèles et placez le freelance comme un expert général de la branche, et non comme un rôle de niche (auditeur, spécialiste local), à moins que son expérience ne le permette.

## Aperçu

**Seuls les quelque 250 premiers caractères apparaissent dans la liste des résultats de recherche** (360016252373), l'ouverture décide donc seule. **Ouvrir avec le problème du client ou un résultat**, pas de salutation, pas de biographie, pas de titre de poste reformulé, et mettre le numéro fixe du freelance **à l'intérieur de ces 250 premiers caractères** lorsqu'il en existe un. **Aucune démarque :** Upwork affiche les astérisques sous forme d'astérisques. **Les résultats portent des nombres, pas des adjectifs**, une ligne chacun : `Built/Delivered [what] for [kind of company], achieving [specific result with number] in [timeframe]`.

**Copie écrite, courte et claire** (arrêt du 7 octobre 2026, de [persuasion.md](persuasion.md)) : chaque ligne est une fonctionnalité, l'avantage qu'elle apporte et ce que cela signifie pour le client, en dessous d'un niveau de lecture de 7e année, en aussi peu de mots que le nécessitent les cinq parties. Cela remplace la règle de la prose fluide : les deux meilleurs salariés des 16 profils recensés le 26 septembre 2026 écrivent de la prose longue, une corrélation dans un petit échantillon, tandis que l'étude de lisibilité dans persuasion.md a mesuré le taux de conversion des pages simples environ deux fois plus rapide. **Les cinq parties, dans l'ordre (arrêt du 10 octobre 2026) :** un crochet en "vous" qui se termine sur un seul renversement de risque, la preuve sociale, jusqu'à trois résultats, deux lignes sur l'adhérent avec l'offre d'étapes génériques adaptées à n'importe quel métier de la branche (jamais une procédure de travail, un outil ou une durée ; sur un nouveau profil, une ligne dit pourquoi le taux est bas et qu'il va augmenter), un appel à l'action. Les résultats nomment le client partout où le freelance le peut : une biographie ne peut pas créer de lien, la confiance repose donc sur sa spécificité. **La preuve sociale correspond à qui se porte garant et à ce dont le freelance a reçu la confiance, jamais à un résultat de projet :** les résultats ont leur propre partie et le script vidéo suit les mêmes cinq parties. **Répondez à une peur**, généralement "il ne se cassera pas" ou "il vous appartiendra". **Fermez avec un impératif plus l'autorisation**, comme "envoyez-moi ce que vous avez, même si c'est compliqué".

**Ce qui entre dans le crochet et les trois puces :** les niveaux les plus élevés détenus par le freelance (Classer la preuve), le plus fort en premier, avec des chiffres : un témoignage vidéo ou une étude de cas détaillée, les prospects gagnés, les revenus gagnés, les heures économisées, une marque nommée. Le statut Upwork que la page affiche déjà (badge, Job Success Score, gains) n'apparaît qu'au niveau S, jamais en dessous.

**Des différenciateurs gratuits**, car presque personne ne les fait : un prix, une ligne de disqualification ("ce n'est pas pour vous si"), une fenêtre de disponibilité, une date sur une affirmation, une garantie numérique. Nommez-en un que le freelance pourrait ajouter en toute honnêteté. Aucune liste de mots n'est interdite ; la structure ci-dessus fait le travail.

## Les autres champs

- Compétences **. ** Chaque emplacement rempli, jusqu'à 20, dans l'orthographe exacte d’Upwork : un emplacement vide est attribué, une mauvaise orthographe, un filtre échoue sans le savoir. Marquez un nom non confirmé dans une publication réelle avec "(vérifie l'orthographe dans la liste d’Upwork)". Les balises de compétences générales ne sont pas modifiables.
- Portefeuille **. ** Quatre éléments sont le point où l'exhaustivité se limite. Un titre porte un numéro uniquement lorsque les sections de preuves de `context/me.md` le lient à ce projet. La liaison d'un travail Upwork réel informe ce client, qui dispose de trois jours pour s'y opposer. **Aucune coordonnée dans les fichiers ou les pages auxquelles ils renvoient.**
- Vidéo d'introduction au **. ** Un lien YouTube avec la monétisation désactivée, conservé sous `**Intro video:**` dans `context/me.md`. Il s'agit du freelance; la vidéo standard pour les propositions est une deuxième, sur le travail, écrite par `/proposal video`. Vaut 10 % d'exhaustivité, la seule raison documentée pour en faire un.
- **Taux horaire.** Le connecteur ne peut pas le configurer. Sans avis ni badge, cela commence au prix d'entrée : environ 20 dollars de l'heure dans un pays développé, ailleurs 60 à 75 % de la médiane des offres d'emploi de l'agence (près de 15 à 20 dollars), jamais la tranche de 5 à 10 dollars. Il augmente tous les deux clients terminés au taux en vigueur ; un nouveau tarif profilé ne modifie jamais un contrat en cours. L'expérience extérieure ne l'élève pas. D'après l'enquête du 12 septembre 2026 : les réponses par tranche tarifaire sont mesurées (n=133 872, la tranche intermédiaire de 35$ à 49$ est la moins bonne tranche, et les clients filtrent par tarif), la règle des deux clients est celle d'un praticien et raisonnée. Avec un historique, le tarif dépend de la discipline et du niveau d'expérience qu'un client choisirait, en fonction de la preuve. Jamais vide. Un freelance qui choisit un taux supérieur se fait dire une fois qu'il est trop élevé et pourquoi, puis il prend une décision. Il ancre chaque offre ultérieure, donc `context/me.md` le porte.
- **Antécédents professionnels.** Chaque rôle pertinent avec l'employeur, le titre et la période, y compris le travail en dehors de la mission indépendant. Chaque entrée indique ce que le client de cet employeur a obtenu.
- Langues **. ** Chacun avec sa maîtrise, plus le niveau d'anglais demandé séparément par Upwork. Un client qui réserve un appel en mode « courant » et rencontre « conversationnel » bénéficie d'un remboursement.
- **Le reste, une ligne chacun.** Photo : un vrai portrait, pas de lunettes de soleil, de logos, de cliparts, de photos de groupe ou de modifications ; `/profile` note la photo du freelance sur 10 avant qu'elle ne monte, avec un plancher de 9. Éducation : facultative, jamais complétée. Disponibilité : les heures pendant lesquelles ils peuvent réellement répondre. Catégories : la direction de `/about-me`, pas l'ancien travail. Compte lié : un compte public sur un autre site auquel Upwork permet au profil de se connecter (GitHub, Stack Overflow, Behance, Dribbble, DeviantArt ou Twitter, pas LinkedIn, par la réponse de la communauté Upwork d'avril 2021 ; l'éditeur affiche la liste d'aujourd'hui), et le point de pourcentage le moins cher de la liste. Certificats : uniquement ce qui peut être vérifié, jamais le prospect, et les certifications de compétences sont supprimées. Autres expériences : travail bénévole, projet parallèle, système construit dans le cadre d'un travail non indépendant. **Upwork n'accepte aucune nouvelle demande de témoignage**, alors ne dites jamais à un freelance de demander.

## Ce que Upwork interdit dans un profil

**Aucun moyen de contact direct nulle part : téléphone**, e-mail, adresse, un lien vers un formulaire de contact, un système de candidature externe, des identifiants sociaux ; un manquement est matériel et une suspension définitive est possible. **Un compte et un profil de freelance** sans autorisation écrite. **Rien de précis n'a été laissé de côté et rien d'inventé** sur l'identité, la localisation, l'entreprise, les compétences ou les services. **Aucune œuvre d'autrui dans le portefeuille**, aucune publicité pour des services extérieurs à Upwork, **aucune relation inventée** avec une entreprise ou une personne, aucune sous-traitance sans l'accord du client. Aucune règle n'interdit une garantie. Le Blueprint n'en écrit qu'une comme l'inversion du risque choisie par le freelance : une promesse de livraison par défaut, une garantie de résultat uniquement lorsqu'il le choisit avec son propre chiffre. Une promesse qu'ils ne peuvent pas tenir coûte le contrat.

## Terminé

Chaque champ contient du contenu ou une raison nommée pour laquelle il reste vide, et le pourcentage d'exhaustivité sur la page Rechercher de la mission indique 100. Un premier profil est mince en portfolio et en vidéo et fort en titre, aperçu, compétences et antécédents professionnels, les quatre qu'un débutant remplit dès le premier jour. Le titre, la présentation et les compétences écrites du connecteur sont des aperçus non testés, donc le texte prêt à coller est toujours inclus.
