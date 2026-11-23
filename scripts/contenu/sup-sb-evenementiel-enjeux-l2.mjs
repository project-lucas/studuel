// ÉVÉNEMENTIEL ET NOUVEAUX ENJEUX — L2 SPORTBIZ.
// Matière `sb-evenementiel-enjeux`, classe « L2 sportbiz » (bachelor 2e année,
// Sport Business Program). Les trois chapitres suivent le programme : un titre
// modifié là-bas doit l’être ici (le titre est la clé du chapitre en base).
//
// La 1re année a introduit l’événementiel (typologie, cycle de vie), la RSE et
// l’IA. Ici on pilote : rétroplanning, budget, sécurité, appel d’offres ; bilan
// carbone et éco-conception d’un événement ; usage concret et encadré de l’IA.
// Les événements, clubs et montants des cas pratiques sont FICTIFS, les facteurs
// d’émission sont des valeurs illustratives arrondies.

const brut = {
  slug: 'sb-evenementiel-enjeux',
  nom: 'Événementiel et nouveaux enjeux',

  titreMigration: 'ÉVÉNEMENTIEL ET NOUVEAUX ENJEUX L2 SPORTBIZ (3 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, deuxième année : la matière
sb-evenementiel-enjeux (classe « L2 sportbiz »).

Cette migration installe les 3 chapitres du programme : événementiel sportif,
durabilité et sport, workshop intelligence artificielle. Chaque chapitre : une
leçon appliquée, un cas pratique résolu et chiffré, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Événementiel sportif',
          axe: 'Événementiel et nouveaux enjeux — 2e année',
          lecon: {
            titre: 'Piloter un événement sportif de A à Z',
            cours: `En 1re année, on a vu ce qu’est un événement sportif et son cycle de vie. En 2e année, on passe au **pilotage** : tenir un calendrier, un budget, une sécurité et des dizaines de parties prenantes, souvent avec des prestataires choisis par **appel d’offres**. Un tournoi local comme un marathon international reposent sur les mêmes outils.

## Le rétroplanning
Le **rétroplanning** part de la **date de l’événement (le jour J)** et remonte le temps pour fixer l’échéance de chaque tâche. On raisonne en « J − n » : J − 180 pour réserver le site, J − 90 pour ouvrir les inscriptions, J − 30 pour valider le plan de sécurité, J − 1 pour le montage.

~ Cadrage → Recherche de financement → Contrats prestataires → Communication et ventes → Montage → Jour J → Démontage et bilan

Chaque tâche a un **responsable**, une **durée** et des **dépendances** : on ne lance pas l’impression des dossards avant d’avoir fixé le nombre de participants. Les tâches sans marge forment le **chemin critique** ; ce sont elles que le chef de projet surveille chaque semaine.

> Un rétroplanning se construit à l’envers et se pilote à l’endroit : on part du jour J pour fixer les dates, puis on vérifie chaque semaine qu’aucune tâche critique ne glisse.

## Le budget d’un événement
Le budget recense **les charges** (site, structures, sécurité, secours, chronométrage, restauration, communication, personnel, assurances) et **les produits** (inscriptions ou billetterie, partenariats, subventions, ventes sur place). On y ajoute toujours une **provision pour aléas**, souvent de 5 à 10 % des charges.

= Budget de charges = Somme des postes + Provision pour aléas

= Coût par participant = Total des charges ÷ Nombre de participants

Le budget se suit jusqu’au bilan : chaque poste compare **prévu** et **réalisé**, et l’écart nourrit le budget de l’édition suivante.

## Sécurité et obligations
La sécurité n’est pas un poste comme les autres : c’est la **responsabilité de l’organisateur**. Plusieurs règles encadrent un événement en France.

- Une manifestation sportive accueillant **plus de 1 500 personnes** doit être **déclarée** à l’avance aux autorités (mairie ou préfecture).
- Une épreuve sur la **voie publique** passe par une déclaration ou une autorisation selon sa nature, et suppose de coordonner fermetures de routes et signaleurs.
- Le **dispositif prévisionnel de secours** (DPS) est confié à une association agréée de sécurité civile et dimensionné selon l’effectif et les risques.
- Les agents de sécurité privée doivent détenir une **carte professionnelle** délivrée par le CNAPS.
- L’organisateur souscrit une **assurance de responsabilité civile**.

!> L’erreur classique : traiter la sécurité en fin de projet, une fois le budget dépensé. Les autorités peuvent refuser ou faire annuler un événement dont le dossier de sécurité arrive incomplet ou trop tard.

## Les parties prenantes
Une **partie prenante** est **toute personne ou organisation qui influence l’événement ou est affectée par lui** : fédération, collectivités, préfecture, partenaires, riverains, participants, bénévoles, médias. La **matrice pouvoir-intérêt** aide à les gérer.

| Pouvoir / intérêt | Intérêt fort | Intérêt faible |
| Pouvoir fort | Associer étroitement : préfecture, fédération, sponsor titre | Satisfaire : mairie d’une commune traversée |
| Pouvoir faible | Informer régulièrement : riverains, clubs locaux | Surveiller : grand public non concerné |

## Les appels d’offres
Pour choisir un prestataire (sécurité, chronométrage, traiteur), on rédige un **cahier des charges** qui décrit le besoin, puis on compare les offres reçues selon des **critères pondérés** annoncés à l’avance. Une collectivité ou un organisme public est soumis aux règles de la **commande publique** ; un organisateur privé reste libre, mais a tout intérêt à suivre la même rigueur.

= Note pondérée = Somme des (note obtenue sur chaque critère × poids du critère)

Pour le prix, on note souvent l’offre la moins chère 20 sur 20 et les autres en proportion : note prix = 20 × prix le plus bas ÷ prix de l’offre.

## Cas pratique
Une agence fictive organise un semi-marathon de **3 000 coureurs**. Elle lance un appel d’offres sécurité avec trois critères : prix 40 %, valeur technique 40 %, engagement RSE 20 %.

| Offre | Prix | Technique | RSE |
| A | 40 000 € | 14/20 | 10/20 |
| B | 50 000 € | 18/20 | 16/20 |
| C | 45 000 € | 15/20 | 18/20 |

**Notes prix.** A : **20**. B : 20 × 40 000 ÷ 50 000 = **16**. C : 20 × 40 000 ÷ 45 000 ≈ **17,8**.

**Notes pondérées.** A : 0,4 × 20 + 0,4 × 14 + 0,2 × 10 = **15,6**. B : 0,4 × 16 + 0,4 × 18 + 0,2 × 16 = **16,8**. C : 0,4 × 17,8 + 0,4 × 15 + 0,2 × 18 ≈ **16,7**.

**Analyse.** L’offre la moins chère arrive dernière : sa faible valeur technique pèse trop lourd pour un poste aussi sensible. B l’emporte de peu sur C.

**Recommandation.** Retenir B. Avec des charges totales estimées à 228 000 € et une provision de 10 %, le budget de charges atteint 250 800 €, soit **83,60 € par coureur** (250 800 ÷ 3 000). Le dossier de sécurité est déposé à J − 90 pour laisser le temps aux échanges avec la préfecture.`,
          },
          questions: [
            ['Un rétroplanning se construit…', ['À partir de la date de lancement du projet', 'En partant du jour J et en remontant le temps', 'Uniquement après l’événement', 'Sans dates, par ordre d’importance'], 1, 'On part de la date de l’événement pour fixer l’échéance de chaque tâche en J − n.'],
            ['Des charges de 150 000 € avec une provision pour aléas de 10 % donnent un budget de charges de…', ['150 010 €', '160 000 €', '165 000 €', '175 000 €'], 2, '150 000 × 1,10 = 165 000 €.'],
            ['Un trail coûte 60 000 € pour 1 200 coureurs. Quel est le coût par participant ?', ['20 €', '50 €', '72 €', '500 €'], 1, '60 000 ÷ 1 200 = 50 €.'],
            ['À partir de quel effectif une manifestation sportive doit-elle être déclarée aux autorités ?', ['300 personnes', '1 500 personnes', '5 000 personnes', '10 000 personnes'], 1, 'Les manifestations sportives de plus de 1 500 personnes doivent être déclarées à l’avance.'],
            ['Qui assure le dispositif prévisionnel de secours (DPS) d’un événement ?', ['Les bénévoles du club, sans condition', 'Une association agréée de sécurité civile', 'La société de chronométrage', 'Le sponsor principal'], 1, 'Le DPS est confié à une association agréée de sécurité civile, dimensionné selon l’effectif et les risques.'],
            ['Les agents de sécurité privée d’un événement doivent détenir une carte professionnelle délivrée par le CNAPS.', ['Vrai', 'Faux'], 0, 'Le Conseil national des activités privées de sécurité délivre la carte professionnelle exigée de ces agents.'],
            ['Dans une matrice pouvoir-intérêt, la préfecture qui doit valider le dossier de sécurité est à…', ['Surveiller', 'Informer', 'Associer étroitement', 'Ignorer'], 2, 'Pouvoir fort et intérêt fort : c’est une partie prenante à associer en continu.'],
            ['Des riverains concernés par le bruit mais sans pouvoir de décision sont à…', ['Associer étroitement', 'Satisfaire', 'Informer régulièrement', 'Surveiller seulement'], 2, 'Intérêt fort, pouvoir faible : on les informe régulièrement pour prévenir les tensions.'],
            ['Dans un appel d’offres où le prix pèse 40 %, l’offre la moins chère gagne toujours.', ['Vrai', 'Faux'], 1, 'Les autres critères pèsent 60 % : une offre plus chère mais bien meilleure techniquement peut l’emporter.'],
            ['L’offre la moins chère est à 30 000 €. Quelle note prix reçoit une offre à 40 000 € (barème : 20 × prix le plus bas ÷ prix de l’offre) ?', ['10', '13,3', '15', '20'], 2, '20 × 30 000 ÷ 40 000 = 15.'],
            ['Une offre obtient 15 en prix (poids 50 %) et 12 en technique (poids 50 %). Quelle est sa note pondérée ?', ['12', '13,5', '15', '27'], 1, '0,5 × 15 + 0,5 × 12 = 7,5 + 6 = 13,5.'],
            ['À quoi sert le cahier des charges dans un appel d’offres ?', ['À payer le prestataire retenu', 'À décrire précisément le besoin et les critères de choix', 'À remplacer le contrat', 'À fixer le prix des billets'], 1, 'Il décrit le besoin pour que tous les candidats répondent à la même demande, comparée selon des critères annoncés.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Durabilité et sport',
          axe: 'Événementiel et nouveaux enjeux — 2e année',
          lecon: {
            titre: 'Mesurer et réduire l’empreinte d’un événement sportif',
            cours: `Le sport est à la fois **victime** du changement climatique (canicules, manque de neige, terrains inondés) et **contributeur**, par les déplacements, l’énergie et les achats qu’il génère. La 1re année a posé le cadre de la RSE ; ici, on apprend à **mesurer** l’empreinte d’un événement, puis à **la réduire** de façon crédible.

## Le bilan carbone d’un événement
Un bilan des émissions de gaz à effet de serre s’exprime en **tonnes équivalent CO2** (t CO2e). Le principe de calcul est toujours le même : une **donnée d’activité** multipliée par un **facteur d’émission**.

= Émissions = Donnée d’activité × Facteur d’émission

Par exemple : des kilomètres parcourus × des kilogrammes de CO2e par kilomètre, ou des repas servis × des kilogrammes de CO2e par repas. En France, les facteurs d’émission de référence sont publiés par l’**ADEME** dans la **Base Empreinte**.

Les émissions se rangent en trois **scopes** (périmètres), selon le standard international du GHG Protocol.

| Scope | Ce qu’il couvre | Exemple pour un événement |
| Scope 1 | Émissions directes de l’organisateur | Groupes électrogènes au fioul, véhicules de l’organisation |
| Scope 2 | Énergie achetée | Électricité du site, éclairage du stade |
| Scope 3 | Toutes les autres émissions indirectes | Déplacements des spectateurs et des équipes, restauration, goodies, hébergement |

Pour un événement sportif, le **scope 3** pèse presque toujours le plus lourd, et en son sein le **déplacement des spectateurs et des participants** représente souvent la majorité des émissions.

!> L’erreur classique : ne mesurer que les scopes 1 et 2, plus faciles à calculer, et annoncer un événement « peu émetteur ». En laissant de côté les déplacements du public, on oublie le principal.

## Éco-concevoir l’événement
L’**éco-conception** consiste à **intégrer l’environnement dès la conception** de l’événement, plutôt que de compenser à la fin. On agit sur chaque poste.

- **Le lieu et la date** : un site desservi par les transports en commun, un calendrier qui évite les canicules.
- **L’énergie** : raccordement au réseau plutôt que groupes électrogènes, éclairage sobre.
- **La restauration** : produits locaux et de saison, offre végétarienne mise en avant, gobelets réutilisables, lutte contre le gaspillage.
- **Les achats et les déchets** : moins de goodies, matériel loué ou réemployé, tri et collecte.
- **La communication** : billets dématérialisés, signalétique réutilisable d’une édition à l’autre.

> L’ordre des priorités est toujours le même : éviter, puis réduire, et seulement ensuite compenser ce qui ne peut pas l’être.

## La mobilité des spectateurs
Puisque les déplacements dominent, la **mobilité** est le premier levier. Les organisateurs combinent plusieurs outils : billet couplé avec les transports en commun, navettes depuis les gares, parkings vélos surveillés, covoiturage encouragé, tarifs avantageux pour les modes doux. Les compétitions internationales posent un défi particulier, car l’avion des participants et des fans étrangers pèse très lourd. Paris 2024 s’était ainsi fixé l’objectif de diviser par deux ses émissions par rapport à la moyenne de Londres 2012 et Rio 2016, notamment en s’appuyant sur des sites existants ou temporaires.

## Labels et référentiels
Plusieurs démarches permettent de structurer et de valoriser les efforts.

- **ISO 20121** : la norme internationale de **système de management responsable** appliqué à l’activité événementielle.
- Le label **« Développement durable, le sport s’engage »** du Comité national olympique et sportif français.
- La **charte des 15 engagements écoresponsables** des organisateurs d’événements, portée par le ministère chargé des sports.

Un label n’a de valeur que s’il s’appuie sur une mesure et un plan d’action ; afficher un logo vert sans données expose au **greenwashing**.

## Cas pratique
Un club de football fictif accueille **10 000 spectateurs** par match. Trajet aller-retour moyen : **40 km**. Répartition actuelle : 70 % en voiture, 25 % en transports en commun, 5 % à pied ou à vélo. Facteurs illustratifs par personne et par km : voiture 0,15 kg CO2e, transports en commun 0,03 kg, modes doux 0.

**Calcul actuel.** Voiture : 7 000 × 40 × 0,15 = 42 000 kg, soit **42 t**. Transports en commun : 2 500 × 40 × 0,03 = 3 000 kg, soit **3 t**. Mobilité : **45 t** par match. Avec 15 t pour l’énergie, la restauration et les déchets, le match émet **60 t**, dont 45 ÷ 60 = **75 %** pour la mobilité.

**Objectif.** Passer à 50 % en voiture et 45 % en transports en commun. Voiture : 5 000 × 40 × 0,15 = **30 t**. Transports : 4 500 × 40 × 0,03 = **5,4 t**. Mobilité : **35,4 t**, soit 9,6 t de moins (−21 % sur la mobilité) ; le match passe à 50,4 t, **−16 %** au total.

**Recommandation.** Billet de match valant titre de transport, navettes depuis la gare, parking vélos surveillé, places de parking réservées aux voitures de trois personnes et plus. Mesurer la répartition réelle par une enquête à chaque match.`,
          },
          questions: [
            ['Comment calcule-t-on des émissions de gaz à effet de serre ?', ['Donnée d’activité × facteur d’émission', 'Chiffre d’affaires ÷ nombre de spectateurs', 'Facteur d’émission ÷ distance', 'Nombre de déchets × prix du carburant'], 0, 'On multiplie une activité (km, repas, kWh) par son facteur d’émission.'],
            ['Quelle organisation publie en France la Base Empreinte de facteurs d’émission ?', ['L’INPI', 'L’ADEME', 'La CNIL', 'Le CNOSF'], 1, 'L’Agence de la transition écologique (ADEME) publie les facteurs d’émission de référence.'],
            ['Dans quel scope classe-t-on les déplacements des spectateurs vers le stade ?', ['Scope 1', 'Scope 2', 'Scope 3', 'Ils ne sont pas comptés'], 2, 'Ce sont des émissions indirectes qui ne relèvent ni des sources de l’organisateur ni de l’énergie achetée : scope 3.'],
            ['L’électricité achetée pour éclairer le stade relève du…', ['Scope 1', 'Scope 2', 'Scope 3', 'Hors bilan'], 1, 'Le scope 2 couvre les émissions liées à l’énergie achetée.'],
            ['Pour la plupart des événements sportifs, quel poste pèse le plus lourd ?', ['L’éclairage du site', 'L’impression des billets', 'Le déplacement des spectateurs et des participants', 'Le chauffage des vestiaires'], 2, 'Les déplacements, surtout en voiture et en avion, représentent souvent la majorité des émissions.'],
            ['Un bilan limité aux scopes 1 et 2 donne une image complète de l’empreinte d’un événement.', ['Vrai', 'Faux'], 1, 'Il oublie le scope 3, qui concentre en général l’essentiel des émissions d’un événement.'],
            ['Dans quel ordre doit-on agir pour réduire l’empreinte d’un événement ?', ['Compenser, réduire, éviter', 'Éviter, réduire, compenser', 'Réduire, compenser, éviter', 'Compenser uniquement'], 1, 'On évite d’abord les émissions, on réduit celles qui restent, et on ne compense qu’en dernier recours.'],
            ['Que certifie la norme ISO 20121 ?', ['La qualité d’une pelouse', 'Un système de management responsable de l’activité événementielle', 'La sécurité des tribunes', 'La neutralité carbone garantie d’un événement'], 1, 'ISO 20121 est la norme de management responsable appliquée à l’événementiel.'],
            ['2 000 spectateurs parcourent chacun 30 km en voiture, avec un facteur de 0,15 kg CO2e par personne et par km. Combien de tonnes ?', ['0,9 t', '4,5 t', '9 t', '90 t'], 2, '2 000 × 30 × 0,15 = 9 000 kg, soit 9 t.'],
            ['Un match émet 80 t, dont 60 t pour la mobilité. Quelle part représente la mobilité ?', ['60 %', '75 %', '80 %', '133 %'], 1, '60 ÷ 80 × 100 = 75 %.'],
            ['Qui porte le label « Développement durable, le sport s’engage » ?', ['L’UEFA', 'Le Comité national olympique et sportif français', 'L’ADEME', 'Le CNAPS'], 1, 'Ce label est délivré par le CNOSF aux événements et organisations sportives engagés.'],
            ['Afficher un label vert sans mesure ni plan d’action expose une organisation au greenwashing.', ['Vrai', 'Faux'], 0, 'Un engagement environnemental doit reposer sur des données et des actions vérifiables, sinon il trompe le public.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Workshop Intelligence artificielle',
          axe: 'Événementiel et nouveaux enjeux — 2e année',
          lecon: {
            titre: 'Utiliser l’IA générative au travail, efficacement et dans les règles',
            cours: `La 1re année a expliqué ce qu’est l’IA, ses biais et ses hallucinations. Ce workshop est **pratique** : comment écrire une bonne requête, choisir un cas d’usage qui rapporte vraiment, et l’utiliser dans un club ou une marque **sans mettre en danger les données ni la réputation** de l’organisation.

## Écrire un bon prompt
Un **prompt** est l’instruction donnée à une IA générative. La qualité de la réponse dépend directement de sa précision. Un prompt efficace réunit en général six éléments.

| Élément | Question | Exemple |
| Rôle | Qui doit répondre ? | « Tu es chargé de communication d’un club de handball. » |
| Contexte | Quelle situation ? | « Match à domicile samedi, 60 % de remplissage. » |
| Tâche | Que faire exactement ? | « Rédige trois publications Instagram. » |
| Format | Sous quelle forme ? | « 50 mots maximum, un appel à l’action. » |
| Contraintes | Que faut-il éviter ? | « Ton familial, pas de promesse de victoire. » |
| Exemples | À quoi cela ressemble ? | Une publication passée qui a bien marché |

On travaille ensuite par **itération** : on lit, on corrige la consigne, on redemande. Donner un ou deux exemples du résultat attendu améliore souvent nettement la réponse.

> L’IA produit un premier jet, jamais une version finale : la relecture humaine reste obligatoire avant toute publication.

## Choisir un cas d’usage qui en vaut la peine
Tout ne mérite pas de l’IA. Un bon cas d’usage coche quatre cases : une **tâche fréquente**, un **gain mesurable** (temps, qualité, chiffre d’affaires), des **données disponibles et autorisées**, un **risque maîtrisé** si l’IA se trompe.

- **Communication** : déclinaisons de publications, sous-titres de vidéos, traductions.
- **Billetterie et relation client** : brouillons de réponses aux questions fréquentes, validés par un conseiller.
- **Partenariats** : synthèse des retombées, premiers jets de propositions commerciales.
- **Performance et recrutement** : aide à l’analyse vidéo ou aux statistiques, toujours sous le contrôle des experts.

= Gain mensuel = Volume de tâches × (Temps sans IA − Temps avec IA)

## Les limites à garder en tête
L’IA générative peut **inventer** des faits, des chiffres ou des sources (les hallucinations), reproduire des **biais** présents dans ses données, et produire des contenus proches d’œuvres existantes. Elle ne connaît pas toujours l’actualité récente du club. D’où une règle simple : **plus l’enjeu est fort, plus le contrôle humain doit l’être**.

## Éthique, RGPD et AI Act
Le **RGPD** s’applique dès qu’on traite des données personnelles. Coller le fichier des abonnés, des mails de supporters ou des données médicales de joueurs dans un outil d’IA grand public, sans contrat ni base légale, est une faute : ces données peuvent sortir de l’organisation. On utilise des outils validés par l’organisation, on **anonymise** ce qui peut l’être et on ne fournit que le nécessaire (**minimisation**).

L’**AI Act**, règlement européen sur l’IA, est entré en vigueur le **1er août 2024**. Depuis le **2 février 2025**, les pratiques jugées inacceptables sont interdites et les organisations qui utilisent l’IA doivent veiller à un niveau suffisant de **maîtrise de l’IA** de leurs équipes. Il distingue le **fournisseur**, qui développe le système, du **déployeur**, qui l’utilise dans son activité : un club qui se sert d’un outil d’IA est déployeur. Il impose aussi de la **transparence** : un contenu truqué réaliste (deepfake) doit être signalé comme tel.

!> L’erreur classique : générer une vidéo où un joueur semble dire un texte publicitaire qu’il n’a jamais prononcé. Sans son accord, c’est une atteinte à son droit à l’image, et sans mention claire, un contenu trompeur.

Pour l’accès aux stades, la reconnaissance faciale n’est pas une solution libre d’usage en France : même la vidéoprotection algorithmique expérimentée autour de Paris 2024 excluait explicitement la reconnaissance faciale.

## Cas pratique
Un club de basket fictif reçoit **1 200 mails par mois** sur la billetterie. Un conseiller met **6 minutes** à répondre à chacun. Avec un outil d’IA validé par le club, qui rédige un brouillon que le conseiller relit, le temps tombe à **2 minutes**. L’abonnement coûte **300 € par mois**.

**Calcul.** Temps actuel : 1 200 × 6 = 7 200 minutes, soit **120 heures**. Avec IA : 1 200 × 2 = 2 400 minutes, soit **40 heures**. Gain : **80 heures par mois**. Au coût chargé illustratif de 25 € de l’heure, cela représente 2 000 €, contre 300 € d’abonnement.

**Analyse.** Le cas coche les quatre cases, à une condition : les mails contiennent des noms et des numéros de commande, donc des données personnelles.

**Recommandation.** Choisir un outil avec contrat de sous-traitance conforme au RGPD, interdire la saisie de données bancaires, garder la validation humaine de chaque réponse et utiliser les 80 heures libérées pour appeler les abonnés qui n’ont pas renouvelé. Former l’équipe au prompt et aux règles avant le lancement.`,
          },
          questions: [
            ['Quel prompt a le plus de chances de donner un bon résultat ?', ['« Fais un post. »', '« Écris quelque chose sur le match. »', '« Tu es chargé de communication d’un club : rédige trois posts Instagram de 50 mots pour le match de samedi, ton familial, avec un appel à l’action. »', '« Post Instagram match vite. »'], 2, 'Il précise le rôle, la tâche, le contexte, le format et les contraintes.'],
            ['Ajouter un exemple du résultat attendu dans un prompt améliore souvent la réponse.', ['Vrai', 'Faux'], 0, 'Un exemple montre concrètement le ton et le format visés, ce qui guide l’IA.'],
            ['Qu’est-ce qu’une hallucination d’une IA générative ?', ['Une panne du serveur', 'Une information inventée présentée comme vraie', 'Une image floue', 'Un refus de répondre'], 1, 'L’IA peut produire avec assurance des faits, chiffres ou sources qui n’existent pas.'],
            ['Lequel de ces critères caractérise un bon cas d’usage de l’IA ?', ['Une tâche rare et sans enjeu mesurable', 'Une tâche fréquente au gain mesurable et au risque maîtrisé', 'Une tâche qui exige des données médicales non autorisées', 'Une tâche que personne ne relit'], 1, 'Fréquence, gain mesurable, données autorisées et risque maîtrisé font un cas d’usage rentable.'],
            ['500 tâches par mois passent de 10 à 4 minutes grâce à l’IA. Combien d’heures gagne-t-on par mois ?', ['30 h', '50 h', '83 h', '3 000 h'], 1, '500 × 6 = 3 000 minutes, soit 50 heures.'],
            ['Coller le fichier des abonnés dans un outil d’IA grand public sans contrat ni base légale…', ['Est autorisé si le fichier est petit', 'Est contraire au RGPD', 'Est obligatoire pour personnaliser les offres', 'Ne pose problème que pour les mineurs'], 1, 'Ce sont des données personnelles : leur traitement exige une base légale et un cadre contractuel.'],
            ['Que signifie la minimisation des données au sens du RGPD ?', ['Compresser les fichiers', 'Ne traiter que les données nécessaires à l’objectif', 'Supprimer toutes les données chaque mois', 'Réduire le prix des données'], 1, 'On ne collecte et ne fournit que ce qui est strictement utile à la finalité poursuivie.'],
            ['Quand l’AI Act est-il entré en vigueur ?', ['Le 25 mai 2018', 'Le 1er août 2024', 'Le 1er janvier 2023', 'Il n’a jamais été adopté'], 1, 'Le règlement européen sur l’IA est entré en vigueur le 1er août 2024, avec une application progressive.'],
            ['Au sens de l’AI Act, un club qui utilise un outil d’IA dans son activité est…', ['Fournisseur', 'Déployeur', 'Importateur', 'Organisme notifié'], 1, 'Le déployeur utilise un système d’IA sous sa propre autorité ; le fournisseur le développe.'],
            ['Depuis le 2 février 2025, l’AI Act interdit les pratiques d’IA jugées inacceptables.', ['Vrai', 'Faux'], 0, 'Les interdictions font partie des premières dispositions appliquées, depuis le 2 février 2025.'],
            ['Un club publie une vidéo générée où un joueur semble promouvoir un sponsor, sans son accord. Quel droit est d’abord atteint ?', ['Le droit de rétractation', 'Le droit à l’image du joueur', 'Le droit des marques du sponsor', 'Le droit de la concurrence'], 1, 'Utiliser l’image et la voix d’une personne à des fins commerciales exige son autorisation.'],
            ['Quelle règle résume l’usage professionnel de l’IA générative ?', ['Publier directement ce qu’elle produit', 'Plus l’enjeu est fort, plus le contrôle humain doit l’être', 'Ne jamais l’utiliser', 'La laisser décider des recrutements'], 1, 'L’IA fournit des premiers jets ; la vérification humaine croît avec l’enjeu.'],
          ],
        },
      ],
    },
  ],
}

// Les bonnes réponses des QCM à quatre options sont réparties par une rotation
// déterministe (position de la question + rang du chapitre) : la source garde la
// lecture naturelle, le quiz sert des positions variées. Les UUID de questions ne
// dépendent ni des options ni de leur ordre. Les vrai/faux restent inchangés.
const melange = (module) => ({
  ...module,
  blocs: module.blocs.map((bloc) => ({
    ...bloc,
    chapitres: bloc.chapitres.map((ch, c) => ({
      ...ch,
      questions: ch.questions.map(([texte, options, bonne, explication, cle], j) => {
        if (options.length !== 4) return [texte, options, bonne, explication, cle].filter((x) => x !== undefined)
        const decalage = (j * 3 + c) % 4
        const tourne = options.map((_, i) => options[(i - decalage + 4) % 4])
        const q = [texte, tourne, (bonne + decalage) % 4, explication]
        if (cle !== undefined) q.push(cle)
        return q
      }),
    })),
  })),
})

export default melange(brut)
