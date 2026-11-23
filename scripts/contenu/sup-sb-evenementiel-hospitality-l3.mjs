// ÉVÉNEMENTIEL ET HOSPITALITY MANAGEMENT — L3 SPORTBIZ.
// Matière `sb-evenementiel-hospitality`, classe « L3 sportbiz »
// (bachelor 3e année, Sport Business Program). Les cinq chapitres suivent
// le programme : un titre modifié là-bas doit l’être ici (le titre est la clé
// du chapitre en base).
//
// La 1re année a présenté l’événementiel ; ici on le pratique comme en agence
// ou en club : recommandation, budget, production, hospitalité, économie des
// stades. Les événements, clubs et chiffres des cas pratiques sont FICTIFS ;
// les stades réels (Allianz Riviera, Groupama Stadium) ne sont cités que pour
// leur montage, sans montant.

const brut = {
  slug: 'sb-evenementiel-hospitality',
  nom: 'Événementiel et hospitality management',

  titreMigration: 'ÉVÉNEMENTIEL ET HOSPITALITY MANAGEMENT L3 SPORTBIZ (5 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, troisième année : la matière
sb-evenementiel-hospitality (classe « L3 sportbiz »).

Cette migration installe les 5 chapitres du programme : recommandation événementielle,
construction budgétaire, production et logistique, hospitality management, modèles
économiques des stades. Chaque chapitre : une leçon, un cas pratique résolu
(chiffré quand le chapitre s’y prête) et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Recommandation événementielle',
          axe: 'Événementiel et hospitality management — 3e année',
          lecon: {
            titre: 'Répondre à un brief et convaincre',
            cours: `En agence comme chez l’annonceur, l’événement commence par un document : le **brief** du client, auquel l’agence répond par une **recommandation**. Savoir lire un brief, trouver une idée qui y répond et la défendre est la compétence de base d’un chef de projet événementiel.

## Brief, consultation et appel d’offres
Le **brief** est la demande écrite du client : contexte, objectifs, cibles, contraintes, budget, calendrier, livrables attendus. Il peut être adressé à une seule agence ou à plusieurs, dans une **compétition** (on parle aussi de consultation). Lorsque le client est une collectivité ou un organisme public, il passe par un **appel d’offres** soumis aux règles de la commande publique : cahier des charges, critères de sélection annoncés à l’avance, date limite stricte, égalité de traitement des candidats.

| Rubrique du brief | Question à se poser |
| Contexte | Pourquoi cet événement, pourquoi maintenant ? |
| Objectifs | Que doit-il se passer chez les participants : savoir, ressentir, faire ? |
| Cibles | Qui vient, qui doit en entendre parler ? |
| Contraintes | Date, lieu, jauge, règles sanitaires ou de sécurité, image |
| Budget | Enveloppe totale, ce qu’elle inclut, ce qu’elle exclut |
| Livrables | Ce que l’agence doit rendre et sous quelle forme |

!> Un dossier hors délai ou incomplet dans un appel d’offres public est en général écarté, même s’il contient la meilleure idée.

## Décrypter le brief
Un brief est rarement parfait. Le **débrief** (ou contre-brief) consiste à reformuler la demande, repérer les zones floues et poser les bonnes questions avant d’écrire. Il faut traduire les intentions en **objectifs mesurables** : « faire parler de la marque » devient « 300 participants, 50 contenus publiés par les invités, 10 retombées dans la presse régionale ».

## Du insight au concept
La recommandation repose sur un enchaînement logique.

~ Enjeu → Insight → Concept → Dispositif → Plan d’action

- L’**enjeu** reformule le vrai problème du client.
- L’**insight** est une vérité sur la cible, souvent une tension, qui ouvre une piste : « les salariés veulent bouger mais n’ont jamais le temps ».
- Le **concept** (ou *big idea*) est l’idée créative qui résout l’enjeu, résumée en une phrase et un nom.
- Le **dispositif** décrit l’expérience concrète : lieu, parcours, temps forts, animations, contenus.

> Une bonne idée d’événement se raconte en une phrase ; si elle demande dix minutes d’explication, ce n’est pas encore une idée.

## Construire la recommandation
La recommandation suit un fil argumenté que le client peut suivre sans l’agence.

1. Compréhension de la demande et de l’enjeu.
2. Insight et concept, avec une planche d’ambiance (moodboard).
3. Dispositif détaillé et parcours participant.
4. Plan de communication avant, pendant et après.
5. Rétroplanning macro, budget et indicateurs de réussite.
6. Références de l’agence et équipe dédiée.

Chaque choix doit être **justifié par l’objectif** : on ne propose pas un concert parce que c’est spectaculaire, mais parce qu’il attire la cible visée.

## La soutenance
La recommandation se présente souvent à l’oral, en temps limité. On commence par l’enjeu du client, pas par l’agence. On montre, on fait vivre le parcours du participant, on chiffre. On termine par ce qui est attendu du client pour avancer. Le jury juge aussi l’équipe : sa compréhension du sujet, sa capacité à répondre aux objections, sa fiabilité.

## Cas pratique
La ville fictive de *Saint-Aubin* lance un appel d’offres pour animer le village du départ de son 10 km, qui réunit environ 2 000 coureurs. Objectifs : attirer les familles, valoriser les clubs locaux, rester sous 60 000 € TTC.

Analyse : le brief insiste sur les familles, mais le village n’est fréquenté que le matin de la course. Insight : les proches des coureurs attendent une heure sans rien faire.

Recommandation : concept « Tout Saint-Aubin court », un village qui ouvre la veille. Dispositif : courses enfants par âge, initiations proposées par six clubs locaux, écran géant à l’arrivée, zone de ravitaillement des supporters. Indicateurs : fréquentation du village le samedi, nombre d’enfants inscrits, adhésions générées pour les clubs. Le budget est présenté poste par poste, avec 7 % d’aléas, pour un total sous le plafond de 60 000 €.`,
          },
          questions: [
            ['Quel document rédigé par le client lance un projet événementiel ?', ['La recommandation', 'Le brief', 'Le bilan', 'Le conducteur'], 1, 'Le brief exprime la demande du client à laquelle l’agence répond.'],
            ['Lorsqu’une collectivité confie un événement à une agence, elle passe en principe par…', ['Un simple appel téléphonique', 'Un appel d’offres soumis aux règles de la commande publique', 'Un tirage au sort', 'Un vote des habitants'], 1, 'Les acheteurs publics doivent mettre en concurrence selon des règles fixées.'],
            ['Un dossier remis après la date limite d’un appel d’offres public est en général accepté si l’idée est excellente.', ['Vrai', 'Faux'], 1, 'Le respect des délais conditionne l’égalité de traitement des candidats.'],
            ['À quoi sert le débrief (ou contre-brief) ?', ['À facturer le client', 'À reformuler la demande et lever les zones floues avant de concevoir', 'À présenter le bilan de l’événement', 'À choisir le traiteur'], 1, 'Il évite de construire une réponse sur une demande mal comprise.'],
            ['Quelle formulation est un objectif mesurable ?', ['Faire rayonner la marque', 'Créer de l’émotion', 'Réunir 300 participants et obtenir 10 retombées presse', 'Être innovant'], 2, 'Il comporte des quantités vérifiables après l’événement.'],
            ['Un insight est…', ['Le prix total de l’événement', 'Une vérité sur la cible qui ouvre une piste créative', 'La liste des prestataires', 'Le logo de l’événement'], 1, 'L’insight révèle une tension ou un besoin de la cible.'],
            ['La big idea d’une recommandation doit pouvoir…', ['Se résumer en une phrase', 'Remplir dix pages à elle seule', 'Se passer de justification', 'Changer à chaque support'], 0, 'Une idée forte se dit simplement.'],
            ['Dans une recommandation, chaque élément du dispositif doit être justifié…', ['Par son caractère spectaculaire', 'Par l’objectif du client', 'Par la préférence de l’agence', 'Par la mode du moment'], 1, 'Le fil logique relie toujours le moyen à l’objectif.'],
            ['Par quoi vaut-il mieux commencer une soutenance de recommandation ?', ['La présentation détaillée de l’agence', 'L’enjeu du client', 'Le budget total', 'Les références passées'], 1, 'Partir de l’enjeu montre au client qu’il a été compris.'],
            ['Quel élément relève du dispositif d’un événement ?', ['Le parcours du participant et les temps forts', 'Le chiffre d’affaires annuel de l’agence', 'La date de création du club', 'Le statut juridique du client'], 0, 'Le dispositif décrit l’expérience concrète vécue sur place.'],
            ['Le moodboard d’une recommandation sert à…', ['Calculer les marges', 'Montrer l’ambiance visuelle et sensorielle du concept', 'Lister les autorisations administratives', 'Fixer les horaires du personnel'], 1, 'Il fait ressentir l’univers proposé avant même la production.'],
            ['Dans un appel d’offres public, les critères de sélection sont annoncés à l’avance aux candidats.', ['Vrai', 'Faux'], 0, 'La transparence des critères fait partie des principes de la commande publique.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Construction budgétaire',
          axe: 'Événementiel et hospitality management — 3e année',
          lecon: {
            titre: 'Bâtir le budget prévisionnel d’un événement',
            cours: `Un événement qui fait salle comble peut perdre de l’argent ; un autre, plus modeste, peut dégager une marge. La différence se joue souvent dans le **budget prévisionnel**. En 1re année, on a vu le seuil de rentabilité ; ici, on construit un budget complet d’événement, avec ses aléas et ses scénarios.

## Les postes de charges
Un budget sérieux part d’une **liste exhaustive** des postes, chacun appuyé sur des devis.

| Poste | Exemples | Nature |
| Lieu et autorisations | Location, redevance d’occupation du domaine public | Fixe |
| Technique | Son, lumière, écrans, chronométrage, énergie | Fixe |
| Sécurité et secours | Agents, dispositif de secours, barrières | Fixe ou par palier |
| Restauration et dotations | Ravitaillement, repas, tee-shirts, médailles | Variable |
| Communication | Affichage, publicité sociale, impression | Fixe |
| Ressources humaines | Personnel, défraiement des bénévoles | Fixe ou par palier |
| Assurances et droits | Responsabilité civile, droits musicaux | Fixe |

Une **charge fixe** ne dépend pas du nombre de participants ; une **charge variable** augmente avec chacun d’eux. Certaines charges évoluent **par paliers** : au-delà d’une jauge, il faut un agent de sécurité ou une navette de plus.

## Les recettes
Les recettes d’un événement sportif viennent de la **billetterie ou des inscriptions**, du **sponsoring**, des **subventions** des collectivités, de la **restauration** et du **merchandising**, parfois de droits de diffusion. Il faut distinguer les recettes **certaines** (contrat de sponsoring signé) des recettes **probables** (inscriptions encore à venir).

!> Compter une subvention dans le budget avant de l’avoir obtenue par écrit est l’erreur qui met le plus souvent un événement en difficulté.

## La marge de sécurité
On ajoute aux charges une ligne d’**aléas**, souvent comprise entre 5 et 10 % selon l’incertitude du projet. Elle couvre les imprévus : hausse d’un devis, météo, matériel supplémentaire.

= Charges totales = charges fixes + charges variables + aléas
= Résultat = recettes totales − charges totales
= Point mort (participants) = (charges fixes − recettes fixes) ÷ (prix unitaire − coût variable unitaire)

Le point mort indique le nombre de participants à partir duquel l’événement couvre ses charges, ici calculé hors aléas.

## Raisonner en scénarios
Le nombre de participants n’est jamais certain. On construit donc trois scénarios : **pessimiste**, **réaliste** et **optimiste**. Le scénario pessimiste dit si l’organisateur peut **absorber une perte** ; le scénario optimiste vérifie que la logistique suit (dotations, sécurité, sanitaires).

> Un budget n’est pas une prévision unique mais une fourchette : décider, c’est savoir ce qu’on fait si le pire arrive.

## Cas pratique
L’association fictive *Trail des Crêtes* organise une course de 25 km. Inscription : **40 €**. Sponsoring signé : **12 000 €**.

Charges fixes : lieu et autorisations 6 000 €, technique et chronométrage 9 000 €, sécurité et secours 7 000 €, communication 5 000 €, assurances 2 000 €, soit **29 000 €**. Charges variables par coureur : dossard et puce 3 €, ravitaillement 4 €, tee-shirt 6 €, médaille 3 €, soit **16 €**. Aléas : 8 % des charges.

| Scénario | Coureurs | Recettes | Charges avant aléas | Aléas 8 % | Résultat |
| Pessimiste | 700 | 40 000 € | 40 200 € | 3 216 € | − 3 416 € |
| Réaliste | 1 200 | 60 000 € | 48 200 € | 3 856 € | + 7 944 € |
| Optimiste | 1 600 | 76 000 € | 54 600 € | 4 368 € | + 17 032 € |

Détail du réaliste : recettes 1 200 × 40 + 12 000 = 60 000 € ; charges 29 000 + 1 200 × 16 = 48 200 € ; aléas 48 200 × 0,08 = 3 856 € ; résultat 60 000 − 52 056 = **7 944 €**.

Point mort hors aléas : (29 000 − 12 000) ÷ (40 − 16) = 17 000 ÷ 24 ≈ 708,3, soit **709 coureurs**.

Recommandation : le scénario pessimiste reste proche de l’équilibre. L’association peut ouvrir les inscriptions avec un tarif réduit pour les 300 premiers inscrits, à condition de recalculer le point mort, et conditionner la commande des tee-shirts à un seuil d’inscrits pour transformer une partie des charges en charges réellement variables.`,
          },
          questions: [
            ['Une charge qui ne dépend pas du nombre de participants est une charge…', ['Variable', 'Fixe', 'Exceptionnelle', 'Probable'], 1, 'Elle reste identique quelle que soit la fréquentation.'],
            ['Les médailles remises à chaque finisher sont une charge…', ['Fixe', 'Variable', 'Financière', 'Hors budget'], 1, 'Leur coût augmente avec chaque participant.'],
            ['Que signifie une charge « par paliers » ?', ['Une charge payée en plusieurs fois', 'Une charge qui augmente par seuils de fréquentation', 'Une charge remboursée par l’État', 'Une charge sans devis'], 1, 'Au-delà d’une jauge, il faut par exemple un agent de sécurité de plus.'],
            ['Quelle recette peut être considérée comme certaine dans un budget prévisionnel ?', ['Une subvention demandée mais non votée', 'Un contrat de sponsoring signé', 'Des inscriptions espérées', 'Les ventes de buvette estimées'], 1, 'Seul un engagement écrit rend une recette certaine.'],
            ['La ligne d’aléas d’un budget événementiel représente souvent…', ['Entre 5 et 10 % des charges', 'La moitié du budget', 'Le bénéfice attendu', 'Le montant des subventions'], 0, 'C’est une marge de sécurité pour absorber les imprévus.'],
            ['Inscrire une subvention dans le budget avant de l’avoir obtenue par écrit est une pratique prudente.', ['Vrai', 'Faux'], 1, 'Une subvention non confirmée peut ne jamais arriver et déséquilibrer le budget.'],
            ['Des charges fixes de 20 000 €, aucun sponsor, un prix de 30 € et un coût variable de 10 € donnent un point mort de…', ['667 participants', '1 000 participants', '2 000 participants', '500 participants'], 1, '20 000 ÷ (30 − 10) = 1 000 participants.'],
            ['Des charges avant aléas de 50 000 € avec 6 % d’aléas donnent des charges totales de…', ['50 600 €', '53 000 €', '56 000 €', '47 000 €'], 1, '50 000 × 1,06 = 53 000 €.'],
            ['À quoi sert principalement le scénario pessimiste ?', ['À fixer le prix du billet', 'À vérifier que l’organisateur peut absorber une perte', 'À calculer les droits musicaux', 'À choisir le lieu'], 1, 'Il mesure le risque maximal raisonnable.'],
            ['Le scénario optimiste ne sert à rien puisqu’il ne pose aucun problème.', ['Vrai', 'Faux'], 1, 'Il sert à vérifier que la logistique suit une forte affluence.'],
            ['Un événement a 70 000 € de recettes et 64 000 € de charges totales. Quel est son résultat ?', ['+ 6 000 €', '− 6 000 €', '+ 134 000 €', '+ 4 000 €'], 0, '70 000 − 64 000 = 6 000 € de bénéfice.'],
            ['Pourquoi conditionner une commande de tee-shirts à un seuil d’inscrits ?', ['Pour augmenter les charges fixes', 'Pour rendre la charge réellement proportionnelle aux participants', 'Pour obtenir une subvention', 'Pour réduire le prix d’inscription'], 1, 'On évite de payer des dotations pour des coureurs qui ne viendront pas.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Production et logistique',
          axe: 'Événementiel et hospitality management — 3e année',
          lecon: {
            titre: 'Du rétroplanning au démontage',
            cours: `Une fois la recommandation gagnée et le budget validé, commence la **production** : transformer l’idée en réalité, à une date qui ne bougera pas. La logistique d’un événement sportif mobilise des dizaines de prestataires, des autorisations, des flux de personnes très différents et une exigence absolue : **la sécurité**.

## Le rétroplanning
Le **rétroplanning** part de la date de l’événement (le jour J) et remonte le temps pour fixer chaque échéance.

| Échéance | Tâches typiques |
| J − 6 mois | Réservation du lieu, premières demandes d’autorisation, recherche de partenaires |
| J − 3 mois | Choix des prestataires, ouverture des inscriptions, plan de communication |
| J − 1 mois | Déclarations définitives, plan de secours validé, recrutement des bénévoles |
| J − 1 semaine | Conducteur finalisé, accréditations éditées, briefing des équipes |
| J − 1 | Montage, tests techniques, visite de sécurité |
| J + 1 | Démontage, remise en état, premier bilan |

On y repère le **chemin critique** : les tâches qui, si elles prennent du retard, décalent tout le reste (une autorisation préfectorale, par exemple).

## Les prestataires
Un événement dépend de ses prestataires : technique, restauration, sécurité privée, structures, chronométrage, nettoyage. La méthode :

1. Rédiger un **cahier des charges** précis : besoins, quantités, horaires, contraintes du site.
2. Comparer au moins trois **devis** sur des bases identiques.
3. Vérifier les assurances, les références et les agréments requis (la sécurité privée nécessite une autorisation d’exercer).
4. Signer un **contrat** avec horaires, pénalités, conditions d’annulation.
5. Désigner un interlocuteur unique pour chaque prestataire le jour J.

!> Le devis le moins cher n’est pas le moins coûteux : un prestataire défaillant le jour J coûte bien plus que l’écart de prix.

## La sécurité
L’organisateur est responsable de la sécurité de l’événement. En France, une manifestation sportive à but lucratif réunissant plus de 1 500 personnes doit faire l’objet d’une **déclaration préalable** auprès des autorités ; une épreuve sur la voie publique demande en plus des autorisations spécifiques (fermeture de routes, arrêtés municipaux). Les points clés :

- un **dispositif prévisionnel de secours** dimensionné selon le public et les risques, confié à une association agréée de sécurité civile ;
- un **plan de sécurité** : agents, contrôle des accès, évacuation, coordination avec la police ou la gendarmerie ;
- les règles des établissements recevant du public, vérifiées par la commission de sécurité pour les installations concernées.

> La sécurité n’est pas un poste budgétaire sur lequel on économise : c’est la condition pour que l’événement ait lieu.

## Accréditations et flux
L’**accréditation** donne à chaque personne un droit d’accès à des zones précises. On découpe le site en **zones** (public, hospitalité, médias, athlètes, technique, PC sécurité), chacune associée à une couleur ou un code.

La gestion des **flux** consiste à éviter que les publics se croisent mal : les athlètes ne traversent pas la foule, les invités VIP ont leur entrée, les médias accèdent à la zone mixte, les livraisons se font avant l’ouverture au public.

~ Arrivée → Contrôle → Orientation → Expérience → Sortie

## Le jour J
Le **conducteur** décrit minute par minute le déroulé : qui fait quoi, où, à quelle heure. Un **PC** (poste de commandement) centralise les informations et les décisions. Chaque équipe est briefée le matin, avec les contacts et la procédure en cas d’incident. Après l’événement, le démontage et la remise en état du site sont aussi importants que le montage.

## Cas pratique
L’agence fictive *Rebond* organise un tournoi de basket 3x3 sur la grande place d’une ville moyenne : 48 équipes, environ 3 000 spectateurs attendus sur la journée.

Analyse : la place est en plein centre, l’événement est sur la voie publique et dépasse 1 500 personnes. Le chemin critique est l’arrêté municipal d’occupation et la déclaration préalable de la manifestation.

Recommandation :
- rétroplanning démarré à J − 6 mois, demandes administratives en priorité ;
- quatre zones : terrains et joueurs, public, partenaires, technique et secours, avec des bracelets de couleurs différentes ;
- un dispositif de secours validé avec une association agréée, des barrières délimitant les terrains et une issue d’évacuation dégagée ;
- livraisons terminées avant 9 h, ouverture au public à 10 h ;
- un conducteur partagé à tous les responsables et un PC tenu par le chef de projet, joignable en permanence.`,
          },
          questions: [
            ['Le rétroplanning se construit…', ['À partir d’aujourd’hui, vers l’avant', 'À partir de la date de l’événement, en remontant le temps', 'Après l’événement', 'Uniquement pour le jour J'], 1, 'Il part du jour J pour fixer chaque échéance antérieure.'],
            ['Le chemin critique d’un projet regroupe…', ['Les tâches les moins chères', 'Les tâches dont le retard décale tout le projet', 'Les tâches confiées aux bénévoles', 'Les tâches facultatives'], 1, 'Un retard sur une tâche critique retarde la date de fin.'],
            ['Pour comparer des prestataires, il faut…', ['Retenir le premier devis reçu', 'Comparer plusieurs devis établis sur des bases identiques', 'Choisir le moins cher sans vérifier', 'Ne jamais signer de contrat'], 1, 'Des bases identiques rendent les devis réellement comparables.'],
            ['Le devis le moins cher est toujours le meilleur choix pour un événement.', ['Vrai', 'Faux'], 1, 'Un prestataire défaillant le jour J coûte bien plus que l’écart de prix.'],
            ['Quel document décrit minute par minute le déroulé du jour J ?', ['Le brief', 'Le conducteur', 'Le dossier de presse', 'Le budget prévisionnel'], 1, 'Le conducteur précise qui fait quoi, où et quand.'],
            ['À quoi sert une accréditation ?', ['À payer les prestataires', 'À donner un droit d’accès à des zones précises du site', 'À vendre des billets', 'À déclarer l’événement en préfecture'], 1, 'Elle contrôle qui peut entrer dans quelle zone.'],
            ['Dans la gestion des flux, on cherche notamment à…', ['Faire passer les athlètes au milieu du public', 'Séparer les circulations des différents publics', 'Supprimer l’entrée des médias', 'Faire les livraisons pendant l’ouverture au public'], 1, 'Des flux séparés améliorent sécurité et fluidité.'],
            ['En France, une manifestation sportive à but lucratif de plus de 1 500 personnes…', ['N’a besoin d’aucune formalité', 'Doit faire l’objet d’une déclaration préalable', 'Est réservée aux fédérations', 'Doit être gratuite'], 1, 'Au-delà de ce seuil, une déclaration préalable est exigée.'],
            ['À qui confie-t-on le dispositif prévisionnel de secours ?', ['Au traiteur', 'À une association agréée de sécurité civile', 'Aux bénévoles sans formation', 'Au service communication'], 1, 'Le secours relève d’organismes agréés et formés.'],
            ['Le PC d’un événement est…', ['Le prix de cession des billets', 'Le poste de commandement qui centralise informations et décisions', 'Le partenaire principal', 'Le plan de communication'], 1, 'Il coordonne les équipes et décide en cas d’incident.'],
            ['La sécurité est un poste sur lequel on peut économiser en priorité si le budget dérape.', ['Vrai', 'Faux'], 1, 'Elle conditionne la tenue même de l’événement et la protection du public.'],
            ['Quand les livraisons doivent-elles idéalement être terminées ?', ['Pendant le temps fort', 'Avant l’ouverture au public', 'Après la remise des prix', 'Pendant l’évacuation'], 1, 'On évite ainsi que véhicules et public se croisent.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Hospitality management',
          axe: 'Événementiel et hospitality management — 3e année',
          lecon: {
            titre: 'Vendre et faire vivre l’hospitalité',
            cours: `L’**hospitality** (ou hospitalité) désigne les prestations d’accueil haut de gamme proposées autour d’un événement sportif : places premium, restauration, services, rencontres. Pour un club, c’est une source de revenus importante et un outil de relation avec les entreprises du territoire. Pour l’entreprise cliente, c’est un moyen de **recevoir ses clients, ses prospects ou ses salariés** dans un cadre exceptionnel.

## Les produits d’hospitalité
| Produit | Description | Client type |
| Loge privative | Espace fermé pour un groupe, souvent à la saison | Grande entreprise, partenaire majeur |
| Siège business | Place premium avec accès à un salon partagé | PME, cadres, dirigeants locaux |
| Salon à thème | Espace commun avec restauration et animation | Invitations ponctuelles |
| Package match | Billet, repas, parking, cadeau, rencontre | Entreprise ou particulier pour un match précis |
| Expérience sur mesure | Visite des vestiaires, coup d’envoi, rencontre de joueurs | Opérations de prestige |

Les offres se vendent à la **saison** (fidélité, revenu sécurisé) ou **au match** (souplesse, prix plus élevé par rencontre).

## Une relation B2B avant tout
L’hospitalité est un produit de **relations publiques B2B** : l’entreprise n’achète pas un repas, elle achète une occasion de créer ou d’entretenir une relation d’affaires. Le club devient alors un **réseau** : clubs d’entreprises, petits-déjeuners partenaires, mises en relation entre clients. Les meilleurs services commerciaux connaissent les objectifs de chaque client et l’aident à **mesurer le retour** de ses invitations.

> Un client hospitalité renouvelle quand ses invitations lui ont rapporté du business, pas seulement quand le repas était bon.

## Fixer le prix
Trois approches se combinent.

1. Par les **coûts** : restauration, service, cadeaux, part de la place qui n’est pas vendue au grand public.
2. Par la **valeur perçue** : affiche du match, emplacement, exclusivité, accès aux joueurs.
3. Par la **concurrence** : prix des autres clubs, des salles de spectacle, des séminaires.

On pratique aussi la **tarification différenciée** : un match de gala se vend plus cher qu’une rencontre en semaine.

= Marge par place = prix de vente par place − coût de revient par place
= Taux de remplissage = places vendues ÷ places disponibles × 100

## Concevoir l’expérience
L’expérience se pense comme un **parcours** : invitation, arrivée (parking réservé, accueil nominatif), avant-match (cocktail, intervention d’un ancien joueur), match (vue, confort), mi-temps, après-match (rencontre, cadeau), suivi (photos, remerciement, enquête de satisfaction). Chaque étape est une occasion de faire la différence.

## Conformité et éthique
Les invitations sont des **cadeaux d’affaires**. Les grandes entreprises françaises soumises à la loi Sapin II de 2016 doivent avoir un programme anticorruption, qui encadre souvent les invitations reçues et offertes. Le club doit en tenir compte : factures claires, offres adaptées, aucune invitation qui pourrait ressembler à une contrepartie.

!> Inviter un décideur public ou un acheteur pendant qu’il évalue un contrat avec l’entreprise invitante peut constituer un risque de corruption ou de conflit d’intérêts.

## Cas pratique
Le *Stade Olympique de Garonne*, club fictif de rugby, possède **20 loges de 12 places** et joue **15 matchs à domicile**. Il vend la loge **60 000 € HT la saison**.

Analyse : prix par match = 60 000 ÷ 15 = 4 000 € ; prix par place et par match = 4 000 ÷ 12 ≈ **333 €**. Coût de revient par place et par match : restauration 90 €, service 25 €, cadeau 10 €, soit **125 €**. Marge par place ≈ 333 − 125 = **208 €**.

Sur la saison, si toutes les loges sont vendues : chiffre d’affaires 20 × 60 000 = **1 200 000 €** ; nombre de places-matchs 20 × 12 × 15 = 3 600 ; coûts 3 600 × 125 = **450 000 €** ; marge 1 200 000 − 450 000 = **750 000 €**.

Recommandation : trois loges restent invendues chaque saison. Le club peut les transformer en loges « au match » pour des PME, vendues 5 000 € HT la rencontre : à 10 matchs vendus sur 15, une loge rapporte 50 000 €, soit moins qu’une loge saison, mais beaucoup plus qu’une loge vide. Il crée aussi un club d’affaires réservé aux clients loges pour renforcer leur renouvellement.`,
          },
          questions: [
            ['L’hospitality dans le sport désigne principalement…', ['La vente de billets au grand public', 'Les prestations d’accueil premium autour d’un événement', 'L’hébergement des joueurs', 'La billetterie des supporters visiteurs'], 1, 'Elle regroupe places premium, restauration et services haut de gamme.'],
            ['Quel produit correspond à un espace fermé réservé à un groupe, souvent vendu à la saison ?', ['Le siège business', 'La loge privative', 'Le salon partagé', 'La tribune populaire'], 1, 'La loge est un espace privatif pour un groupe d’invités.'],
            ['Pour une entreprise cliente, l’hospitalité est d’abord…', ['Un repas', 'Un outil de relations publiques B2B', 'Une obligation légale', 'Un avantage fiscal automatique'], 1, 'Elle permet de créer ou d’entretenir des relations d’affaires.'],
            ['Un avantage de la vente à la saison pour le club est…', ['Un prix par match plus élevé', 'Un revenu sécurisé et une clientèle fidèle', 'L’absence de service', 'Le droit de changer de stade'], 1, 'Le club encaisse un montant connu dès le début de saison.'],
            ['Fixer le prix selon l’affiche du match et l’exclusivité relève de…', ['La tarification par les coûts', 'La tarification par la valeur perçue', 'La tarification administrée', 'La gratuité'], 1, 'Le prix reflète ce que le client est prêt à payer pour l’expérience.'],
            ['Une place vendue 300 € coûte 110 € au club. Quelle est la marge par place ?', ['190 €', '410 €', '110 €', '210 €'], 0, '300 − 110 = 190 €.'],
            ['Un salon de 200 places en vend 150. Quel est le taux de remplissage ?', ['50 %', '75 %', '133 %', '25 %'], 1, '150 ÷ 200 × 100 = 75 %.'],
            ['Un client hospitalité renouvelle surtout quand…', ['Le repas était copieux', 'Ses invitations lui ont rapporté des relations d’affaires', 'Le club a gagné le match', 'Le prix a augmenté'], 1, 'Le retour sur investissement relationnel motive le renouvellement.'],
            ['Quelle étape du parcours client se situe après l’événement ?', ['L’accueil nominatif', 'Le cocktail d’avant-match', 'L’envoi des photos et l’enquête de satisfaction', 'Le parking réservé'], 2, 'Le suivi prolonge l’expérience et prépare le renouvellement.'],
            ['La loi Sapin II impose aux grandes entreprises un programme anticorruption qui peut encadrer les invitations.', ['Vrai', 'Faux'], 0, 'Les invitations sont des cadeaux d’affaires que ces programmes encadrent.'],
            ['Inviter un acheteur public pendant qu’il évalue un contrat avec l’entreprise invitante est sans risque.', ['Vrai', 'Faux'], 1, 'Cela peut constituer un risque de corruption ou de conflit d’intérêts.'],
            ['Une loge de 10 places est vendue 45 000 € pour 15 matchs. Quel est le prix par place et par match ?', ['300 €', '450 €', '3 000 €', '150 €'], 0, '45 000 ÷ 15 = 3 000 € par match, puis 3 000 ÷ 10 = 300 €.'],
          ],
        },

        // ---------------------------------------------------------------- 5
        {
          titre: 'Modèles économiques des stades',
          axe: 'Événementiel et hospitality management — 3e année',
          lecon: {
            titre: 'Qui possède le stade, et comment il rapporte',
            cours: `Un stade moderne coûte cher à construire et à entretenir. Il n’est rentable que s’il **vit au-delà des matchs** et si son montage juridique répartit clairement les risques entre le club, la collectivité et les investisseurs. Comprendre le modèle économique d’un stade, c’est comprendre une grande partie des revenus d’un club professionnel.

## Les sources de revenus
| Source | Contenu | Remarque |
| Billetterie | Abonnements, billets au match | Dépend des résultats et de l’affiche |
| Hospitalité | Loges, sièges business, salons | Forte marge, clientèle B2B |
| Restauration et boutiques | Buvettes, restaurants, merchandising | Dépense par spectateur à maximiser |
| Naming | Nom d’une entreprise donné au stade | Contrat pluriannuel |
| Événements hors football | Concerts, autres sports, séminaires | Exploitation les jours sans match |
| Services annexes | Visites, musée, parkings, bureaux, commerces | Revenus réguliers toute l’année |

Les **recettes jour de match** (*matchday*) regroupent billetterie, hospitalité et consommations. Elles dépendent du **taux de remplissage** et de la **dépense moyenne par spectateur**.

= Recettes billetterie = nombre de matchs × affluence moyenne × prix moyen du billet

## Le naming
Le **naming** consiste à donner au stade le nom d’une entreprise, pour plusieurs années, en échange d’une redevance. L’Allianz Riviera à Nice et le Groupama Stadium à Lyon en sont des exemples. Le contrat comprend généralement la visibilité sur et autour du stade, des droits d’hospitalité et des activations. Le naming s’installe d’autant mieux que le stade est **nouveau** : il est plus difficile de faire adopter un nom de marque à une enceinte qui porte depuis longtemps un nom historique.

## Propriété publique ou privée
En France, la plupart des grands stades appartiennent historiquement aux **collectivités** (villes, métropoles). Le club les occupe par une convention d’occupation et verse une **redevance**. Ce modèle limite l’endettement du club, mais lui laisse peu de maîtrise sur l’exploitation et les revenus annexes.

Trois grands montages existent :

- **Propriété publique classique** : la collectivité construit, possède et loue au club.
- **Partenariat public-privé** (PPP) : un groupement privé conçoit, finance, construit et exploite le stade pendant une longue durée, la collectivité lui versant un loyer. L’Allianz Riviera, ouverte en 2013, a été réalisée selon ce type de montage.
- **Propriété privée** : le club ou son actionnaire finance et possède l’enceinte. Le Groupama Stadium, inauguré en 2016 à Décines-Charpieu, a été financé et est détenu par le groupe de l’Olympique Lyonnais.

!> Un PPP n’est pas « gratuit » pour la collectivité : elle paie un loyer pendant des décennies, et des recettes inférieures aux prévisions peuvent peser lourdement sur les finances publiques.

## Le stade multi-usage
Un stade qui n’accueille qu’un match tous les quinze jours reste vide la plupart du temps. Les modèles récents cherchent un **usage multiple** : concerts, matchs d’autres sports, salons, séminaires d’entreprise dans les espaces d’hospitalité, restaurants ouverts en semaine, bureaux, musée, visites. Certains projets construisent autour du stade un véritable **quartier** (hôtel, commerces, loisirs).

> Un stade rentable est un lieu de vie qui ouvre 365 jours par an, pas seulement une enceinte qui ouvre un week-end sur deux.

## Cas pratique
Le *FC Littoral*, club fictif, joue dans un stade municipal de 25 000 places. Il reçoit **19 matchs** par saison, avec une affluence moyenne de **18 000 spectateurs** et un prix moyen de **22 €**.

Analyse : billetterie = 19 × 18 000 × 22. On a 19 × 18 000 = 342 000 entrées, puis 342 000 × 22 = **7 524 000 €**. Chaque spectateur dépense en moyenne 6 € en restauration : 342 000 × 6 = **2 052 000 €** de chiffre d’affaires, dont le club ne perçoit qu’une partie car la buvette est concédée à un prestataire. Le taux de remplissage est de 18 000 ÷ 25 000 × 100 = **72 %**.

Recommandation : avant de rêver d’un nouveau stade, le club peut négocier avec la ville une convention qui lui confie l’exploitation des espaces d’hospitalité les jours sans match (séminaires, réceptions), reprendre la gestion de la restauration pour mieux capter la dépense par spectateur, et viser 80 % de remplissage par une politique tarifaire différenciée selon l’affiche. Un projet de naming pourra être étudié avec la collectivité propriétaire, qui doit en accepter le principe.`,
          },
          questions: [
            ['Les recettes « jour de match » regroupent principalement…', ['Droits TV et transferts', 'Billetterie, hospitalité et consommations au stade', 'Subventions et dons', 'Primes de la ligue'], 1, 'Ce sont les revenus générés au stade le jour de la rencontre.'],
            ['Qu’est-ce que le naming d’un stade ?', ['Le choix du nom par les supporters', 'Le fait de donner au stade le nom d’une entreprise contre une redevance', 'L’inscription du stade au patrimoine', 'Le nom de l’architecte gravé sur la façade'], 1, 'Une entreprise associe son nom à l’enceinte pour plusieurs années.'],
            ['Quel stade français porte le nom d’un assureur dans le cadre d’un contrat de naming ?', ['Le Parc des Princes', 'Le Groupama Stadium', 'Le stade Vélodrome', 'Le stade Geoffroy-Guichard'], 1, 'Le stade de Lyon porte le nom de l’assureur Groupama.'],
            ['En France, la plupart des grands stades appartiennent historiquement…', ['Aux clubs', 'Aux collectivités', 'Aux fédérations internationales', 'Aux diffuseurs TV'], 1, 'Les villes et métropoles en sont le plus souvent propriétaires.'],
            ['Dans un partenariat public-privé de stade, le groupement privé…', ['Ne fait que vendre les billets', 'Conçoit, finance, construit et exploite le stade sur une longue durée', 'Devient propriétaire du club', 'Ne reçoit aucun loyer'], 1, 'La collectivité lui verse en contrepartie un loyer sur la durée du contrat.'],
            ['L’Allianz Riviera de Nice a été réalisée selon un montage de type partenariat public-privé.', ['Vrai', 'Faux'], 0, 'Elle a été conçue, financée et construite dans le cadre d’un PPP, puis ouverte en 2013.'],
            ['Le Groupama Stadium a été financé et est détenu…', ['Par l’État', 'Par le groupe de l’Olympique Lyonnais', 'Par la Fédération française de football', 'Par la ville de Paris'], 1, 'C’est un exemple de stade de propriété privée en France.'],
            ['Un PPP ne coûte rien à la collectivité.', ['Vrai', 'Faux'], 1, 'La collectivité verse un loyer pendant des décennies et porte une part du risque.'],
            ['Pourquoi les stades récents cherchent-ils un usage multiple ?', ['Pour réduire le nombre de matchs', 'Pour générer des revenus les nombreux jours sans match', 'Pour éviter le naming', 'Pour baisser le prix des loges'], 1, 'Un stade mono-usage reste vide la plupart du temps.'],
            ['Un club reçoit 17 matchs avec 20 000 spectateurs de moyenne à 25 € le billet. Quelles sont ses recettes de billetterie ?', ['8 500 000 €', '5 000 000 €', '850 000 €', '7 500 000 €'], 0, '17 × 20 000 × 25 = 8 500 000 €.'],
            ['Un stade de 30 000 places accueille en moyenne 24 000 spectateurs. Quel est son taux de remplissage ?', ['70 %', '80 %', '125 %', '24 %'], 1, '24 000 ÷ 30 000 × 100 = 80 %.'],
            ['Pourquoi le naming est-il plus facile à installer sur un stade neuf ?', ['Parce que la loi l’interdit sur les stades anciens', 'Parce qu’un nom historique est difficile à remplacer dans l’usage', 'Parce que les stades neufs n’ont pas de propriétaire', 'Parce que les médias refusent les stades anciens'], 1, 'Le public continue souvent d’utiliser le nom historique d’une enceinte ancienne.'],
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
