// ENQUÊTE DE TERRAIN — L2 SOCIO (licence de sociologie, 2e année).
// Matière `socio-methodes-qualitatives`, classe « L2 socio ». Les trois titres de chapitres sont la clé
// en base : un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-methodes-qualitatives',
  nom: 'Enquête de terrain',

  titreMigration: 'ENQUÊTE DE TERRAIN L2 SOCIO — ENTRETIEN, GRILLE ET RETRANSCRIPTION, ANALYSE (3 chapitres)',

  motif: `Contenu de la matière socio-methodes-qualitatives (« Enquête de terrain ») de la licence
de sociologie, deuxième année (classe « L2 socio »).

Trois chapitres : l’entretien ; la grille d’entretien et la retranscription ; l’analyse des matériaux.
Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’entretien',
          axe: 'Enquête de terrain — 2e année',
          lecon: {
            titre: 'Choisir ses enquêtés, mener l’entretien, tenir la relation d’enquête',
            cours: `L’**entretien** est la méthode qui consiste à recueillir, par la parole, les pratiques, les représentations et les trajectoires des enquêtés. Il ne cherche pas à mesurer des fréquences (comme le questionnaire) mais à comprendre des **logiques d’action**, des **sens** et des **processus**.

## Les types d’entretien
| Type | Principe | Usage |
|---|---|---|
| Directif | Questions posées dans un ordre fixe, souvent fermées | Proche du questionnaire |
| Semi-directif | Thèmes préparés, ordre et formulation souples | Le plus courant en sociologie |
| Non directif | Consigne de départ, l’enquêté mène | Exploration, vie intime |
| Récit de vie | Trajectoire racontée | Parcours, carrières |
| Collectif (focus group) | Discussion de groupe animée | Opinions, normes collectives |

Le **focus group** est théorisé par Robert Merton, Marjorie Fiske et Patricia Kendall (*The Focused Interview*, 1956). Jean-Claude Kaufmann défend l’**entretien compréhensif** (*L’Entretien compréhensif*, 1996) : l’enquêteur s’engage dans la conversation, relance, partage parfois, sans abandonner la distance. Pierre Bourdieu (*La Misère du monde*, 1993) insiste sur l’écoute active et la **réflexivité** : réduire la violence symbolique de la situation d’enquête, en étant attentif à l’écart social entre enquêteur et enquêté.

## Choisir les enquêtés
L’entretien ne vise pas la **représentativité statistique** : on ne tire pas un échantillon au hasard parmi des milliers d’individus. On construit un **corpus** raisonné :
- on **diversifie** les profils pertinents pour l’objet (âge, sexe, milieu, statut, parcours) ;
- on peut procéder par **contraste** (cas opposés) ou par **cas typiques** ;
- on recrute par réseaux, associations, institutions, **boule de neige** (un enquêté en recommande un autre), en veillant à ne pas rester dans un seul réseau ;
- on arrête quand arrive la **saturation** : les nouveaux entretiens n’apportent plus d’information nouvelle (notion issue de la théorie ancrée de Glaser et Strauss, *The Discovery of Grounded Theory*, 1967). Le nombre dépend du sujet ; il se compte souvent en dizaines d’entretiens, non en milliers.

## Mener l’entretien
- **Se présenter, présenter l’objet**, garantir la confidentialité, demander l’accord d’enregistrement.
- Commencer par une **question inaugurale** large, qui laisse l’enquêté s’exprimer.
- **Relancer** : écho (répéter le dernier mot), reformulation, demande de précision, appel à l’exemple (« pouvez-vous me raconter la dernière fois que… ? »).
- Éviter de couper, de juger, d’imposer ses mots.
- Terminer en demandant si l’enquêté veut ajouter quelque chose.

## La relation d’enquête et ses biais
L’enquêté répond à ce qu’il pense que l’enquêteur attend : c’est l’**effet de légitimité** (on cherche à bien se présenter) et l’**effet d’imposition de problématique** (on répond à des questions qu’on ne se posait pas). Le sexe, l’âge, le milieu social de l’enquêteur modifient ce qui se dit. L’entretien d’**élites** pose des problèmes particuliers d’accès et de contrôle de la parole.

## Éthique
Consentement éclairé, **anonymisation** (changement des prénoms, des lieux, des détails identifiants), conservation sécurisée des enregistrements, droit de retrait.

!> L’erreur classique : demander « combien d’entretiens faut-il pour être représentatif ? » L’entretien ne cherche pas la représentativité statistique mais la compréhension de logiques, validée par la saturation et la diversification.

## Cas pratique
*Exemple fictif.* Une étudiante enquête sur l’expérience des étudiants qui travaillent pendant leurs études. Elle interroge d’abord cinq amis de sa promotion.

*Analyse.* Le corpus est trop homogène (même filière, même réseau). Elle doit **diversifier** : filières, types d’emplois (restauration, soutien scolaire, grande distribution), niveaux d’études, étudiants boursiers et non boursiers, et contraster des temps de travail (quelques heures, mi-temps). Elle peut recourir à la boule de neige en veillant à partir de plusieurs points d’entrée. Elle s’arrêtera quand les nouveaux entretiens ne révéleront plus de logique nouvelle (saturation).

*Conclusion.* La qualité du corpus tient à la diversification raisonnée, non au nombre.`,
          },
          questions: [
            ['Quel type d’entretien est le plus courant en sociologie ?', ['L’entretien semi-directif', 'L’entretien directif à questions fermées', 'Le sondage téléphonique', 'L’observation silencieuse'], 0, 'Des thèmes préparés, un ordre et une formulation souples.'],
            ['Qui défend l’entretien compréhensif dans un ouvrage de 1996 ?', ['Jean-Claude Kaufmann', 'Raymond Boudon', 'Howard Becker', 'Émile Durkheim'], 0, 'Kaufmann publie L’Entretien compréhensif en 1996.'],
            ['Que désigne la saturation dans une enquête par entretiens ?', ['Le moment où de nouveaux entretiens n’apportent plus d’information nouvelle', 'La fatigue de l’enquêteur', 'Le dépassement du budget', 'Le refus de répondre'], 0, 'C’est un critère d’arrêt de la collecte.'],
            ['Quelle est la visée de l’échantillon d’entretiens ?', ['Diversifier les profils pertinents pour l’objet', 'Atteindre la représentativité statistique', 'Interroger tous les volontaires', 'Éviter tout contraste'], 0, 'On construit un corpus raisonné, non un échantillon probabiliste.'],
            ['Qu’est-ce que la méthode « boule de neige » ?', ['Un enquêté en recommande un autre', 'Un tirage au sort dans l’annuaire', 'Un entretien collectif', 'Un questionnaire en ligne'], 0, 'Elle permet d’accéder à des populations difficiles à atteindre, avec le risque d’un réseau homogène.'],
            ['Quelle relance consiste à répéter le dernier mot de l’enquêté ?', ['L’écho', 'La question fermée', 'L’interruption', 'La reformulation de l’enquêteur'], 0, 'L’écho invite l’enquêté à poursuivre.'],
            ['Quel ouvrage de Bourdieu (1993) insiste sur l’écoute active et la réflexivité en entretien ?', ['La Misère du monde', 'La Distinction', 'Les Héritiers', 'Le Sens pratique'], 0, 'Il y décrit la situation d’enquête comme relation sociale.'],
            ['Que désigne l’effet de légitimité ?', ['L’enquêté cherche à se présenter sous un jour favorable', 'L’enquêteur falsifie les réponses', 'La loi interdit l’enquête', 'L’enquêté refuse de répondre'], 0, 'Il fausse partiellement le discours recueilli.'],
            ['Quelle pratique relève de l’éthique de l’enquête ?', ['L’anonymisation des enquêtés', 'La publication des noms réels', 'La conservation sur un réseau public', 'L’enregistrement à l’insu'], 0, 'On change prénoms et détails identifiants, avec consentement éclairé.'],
            ['Le focus group est une discussion de groupe animée par l’enquêteur.', ['Vrai', 'Faux'], 0, 'Il est théorisé par Merton, Fiske et Kendall (1956).'],
            ['Une enquêtrice n’interroge que ses amis de promotion pour étudier tous les étudiants salariés. Quel défaut principal ?', ['Le corpus est trop homogène, il manque de diversification', 'Il y a trop d’entretiens', 'Les amis ne parlent pas', 'L’entretien est interdit'], 0, 'Les profils restent proches ; il faut varier filières, emplois et origines.'],
            ['La question « Pouvez-vous me raconter la dernière fois que vous avez dû refuser un emploi ? » est…', ['Un appel à l’exemple concret', 'Une question fermée', 'Un jugement', 'Une question suggestive'], 0, 'Elle favorise un récit précis plutôt qu’un discours général.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La grille d’entretien et la retranscription',
          axe: 'Enquête de terrain — 2e année',
          lecon: {
            titre: 'Concevoir le guide d’entretien et transformer la parole en texte',
            cours: `Entre le projet d’enquête et le matériau analysable, deux outils sont décisifs : le **guide** (ou grille) d’entretien, qui prépare la conversation, et la **retranscription**, qui fixe la parole sous forme de texte.

## Le guide d’entretien
Le guide n’est pas un questionnaire : c’est une liste de **thèmes** déduits de la problématique et des hypothèses, avec des questions de relance prévues, mais jamais lues mécaniquement. Il se construit à partir d’**objectifs de connaissance** : pour chaque thème, qu’est-ce que je veux comprendre ?

### Éléments d’un guide
- une **consigne de départ** (question inaugurale) large et ouverte ;
- des **thèmes** ordonnés de façon souple (du plus facile et général au plus personnel) ;
- pour chaque thème, quelques **questions principales** et des **relances** possibles ;
- une rubrique pour les informations signalétiques (âge, profession, diplôme, situation familiale), souvent recueillies en fin d’entretien ou par une fiche.

### Bonnes questions, mauvaises questions
| À éviter | À préférer |
|---|---|
| « Êtes-vous satisfait de votre travail ? » (fermée) | « Comment décririez-vous une journée de travail typique ? » |
| « Pourquoi avez-vous quitté vos études ? » (appelle une justification) | « Pouvez-vous me raconter comment vous en êtes arrivé à arrêter ? » |
| « Vous êtes d’accord pour dire que… ? » (suggestive) | « Que pensez-vous de… ? » |
| Une question abstraite (« Que pensez-vous de l’égalité ? ») | Une question sur une situation vécue |

Les questions de **récit concret** (« la dernière fois que… ») donnent des informations plus fiables que les opinions générales.

### Tester le guide
Comme le questionnaire, le guide se **teste** : un ou deux entretiens exploratoires permettent d’ajuster thèmes et relances. Il évolue ensuite au fil de l’enquête : ce qui apparaît au terrain peut modifier les thèmes.

## L’enregistrement
Avec l’accord de l’enquêté, on enregistre (audio). On note aussi, juste après, les **circonstances** : lieu, durée, ambiance, interruptions, attitude de l’enquêté, impressions de l’enquêteur, ce qui a été dit hors enregistrement. Ces notes sont des données à part entière.

## La retranscription
La **retranscription** consiste à écrire l’entretien enregistré. Choix de méthode :
- **Intégrale** : tout est retranscrit, y compris les hésitations, les répétitions, les silences, les rires. C’est la norme, car la manière de dire est une information.
- **Partielle** : seuls certains passages sont retranscrits. À réserver aux projets où l’écoute de l’audio sera reprise.

Il faut fixer à l’avance des **conventions** et s’y tenir. Par exemple :
| Phénomène | Convention (exemples) |
|---|---|
| Pause, silence | (...) ou (silence) |
| Rire, soupir | [rire], [soupir] |
| Mot inaudible | [inaudible] |
| Passage coupé | [...] |
| Intervention de l’enquêteur | E : ... ; enquêté : M. A : ... |

On respecte les mots employés, y compris les fautes de langue : « corriger » le discours reviendrait à lui retirer des indices sociaux (registre de langue, accent, expressions). On **anonymise** la retranscription : pseudonymes, noms de lieux et d’institutions modifiés si nécessaire, détails trop identifiants altérés. Une retranscription demande beaucoup plus de temps que la durée de l’enregistrement ; il faut l’anticiper dans le calendrier de l’enquête.

## Organiser les matériaux
Chaque entretien reçoit un **code** (numéro), une **fiche signalétique** et ses notes de contexte. On constitue un tableau récapitulatif du corpus : pseudonyme, âge, profession, date, lieu, durée.

!> L’erreur classique : lire le guide à l’enquêté comme un questionnaire. Le guide sert à ne rien oublier, pas à imposer l’ordre ni les mots.

## Cas pratique
*Exemple fictif.* Pour une enquête sur le retour à l’emploi après un congé parental, un étudiant écrit : « 1. Avez-vous eu du mal à retrouver un travail ? 2. Pensez-vous que les entreprises discriminent les parents ? 3. Êtes-vous d’accord pour dire que les mères sont pénalisées ? »

*Analyse.* Ces trois questions sont fermées, la troisième est suggestive, la deuxième est abstraite. On les remplace par une consigne ouverte (« Pouvez-vous me raconter votre parcours professionnel depuis la naissance de votre premier enfant ? »), puis des thèmes (la décision de s’arrêter, la reprise, les relations avec l’employeur, l’organisation à la maison), chacun avec des relances (« Qu’est-ce qui s’est passé ensuite ? », « Comment cela s’est-il décidé ? »).

*Conclusion.* Un guide produit du récit et du détail, et non des réponses oui ou non.`,
          },
          questions: [
            ['Quelle est la nature du guide d’entretien ?', ['Une liste de thèmes avec des relances possibles', 'Un questionnaire fermé à lire mot à mot', 'Un tableau statistique', 'Un contrat avec l’enquêté'], 0, 'Il aide l’enquêteur à ne rien oublier sans enfermer la conversation.'],
            ['Quelle est la fonction de la consigne de départ ?', ['Lancer l’entretien par une question large et ouverte', 'Clore l’entretien', 'Imposer l’ordre des thèmes', 'Mesurer le temps'], 0, 'Elle laisse l’enquêté s’exprimer à sa manière.'],
            ['Laquelle de ces questions est ouverte et centrée sur un récit ?', ['« Pouvez-vous me raconter comment vous en êtes arrivé à arrêter vos études ? »', '« Avez-vous arrêté vos études ? »', '« Vous êtes d’accord que l’école est inutile ? »', '« Avez-vous un diplôme ? »'], 0, 'Elle appelle un récit détaillé plutôt qu’une réponse oui ou non.'],
            ['Pourquoi les questions de récit concret (« la dernière fois que… ») sont-elles précieuses ?', ['Elles donnent des informations plus précises que les opinions générales', 'Elles raccourcissent l’entretien', 'Elles évitent l’enregistrement', 'Elles remplacent l’anonymisation'], 0, 'Elles ancrent la réponse dans une situation vécue.'],
            ['Quelle est la norme de retranscription en sociologie ?', ['La retranscription intégrale, avec hésitations et silences', 'Le résumé en quelques lignes', 'La correction grammaticale complète', 'Le seul enregistrement audio'], 0, 'La manière de dire est une information.'],
            ['Pourquoi ne corrige-t-on pas les fautes de langage de l’enquêté ?', ['Cela effacerait des indices sociaux comme le registre de langue', 'Parce que c’est interdit par la loi', 'Parce qu’il y en a peu', 'Parce que les enquêtés n’en font pas'], 0, 'Le registre, les expressions et l’accent renseignent sur le milieu.'],
            ['Que note l’enquêteur dans ses notes de contexte juste après l’entretien ?', ['Le lieu, l’ambiance, les interruptions et ses impressions', 'Uniquement la date', 'Le nom réel de l’enquêté dans le fichier public', 'Rien'], 0, 'Ces notes sont des données à part entière.'],
            ['Que signifie la convention [...] dans une retranscription ?', ['Un passage coupé', 'Un rire', 'Un silence', 'Un mot inaudible'], 0, 'Les conventions sont fixées au départ ; ce signe marque une coupe.'],
            ['Que fait-on lors de l’anonymisation d’une retranscription ?', ['On change les noms et les détails identifiants', 'On supprime l’entretien', 'On publie les noms', 'On efface la date'], 0, 'On protège l’identité de l’enquêté tout en conservant le sens.'],
            ['Un guide d’entretien peut évoluer au cours de l’enquête.', ['Vrai', 'Faux'], 0, 'Le terrain peut faire apparaître de nouveaux thèmes.'],
            ['Quel défaut présente la question « Êtes-vous d’accord pour dire que les mères sont pénalisées ? »', ['Elle est suggestive et fermée', 'Elle est trop longue', 'Elle est un récit', 'Elle est bien posée'], 0, 'Elle induit la réponse et n’appelle qu’un accord ou un désaccord.'],
            ['Quel est le rôle de la fiche signalétique ?', ['Recueillir âge, profession, diplôme et situation de l’enquêté', 'Remplacer l’entretien', 'Fixer le budget', 'Dater la retranscription'], 0, 'Elle permet de situer l’enquêté dans le corpus.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’analyse des matériaux',
          axe: 'Enquête de terrain — 2e année',
          lecon: {
            titre: 'Coder, comparer, typologiser : passer des entretiens à l’interprétation',
            cours: `Après la collecte et la retranscription, il reste à **analyser** : passer d’un matériau brut (dizaines d’heures de paroles) à une interprétation argumentée. L’analyse n’est pas une simple illustration d’hypothèses par des citations : elle suppose une méthode explicite.

## Première lecture et pré-analyse
On relit l’ensemble des entretiens (« lecture flottante », selon l’expression de Laurence Bardin) pour repérer les thèmes récurrents, les surprises, les contradictions. L’**analyse de contenu**, formalisée par Bardin (*L’Analyse de contenu*, 1977), comporte trois phases : la **pré-analyse** (choix des documents, hypothèses, indicateurs), l’**exploitation du matériel** (codage) et le **traitement des résultats** avec leur interprétation.

## Le codage
Coder, c’est découper le texte en unités de sens et leur attribuer des **catégories** réunies dans une **grille de codage**. Une bonne catégorie est :
- **exclusive** : une unité ne relève que d’une seule catégorie (ou on le précise) ;
- **exhaustive** : le corpus est couvert ;
- **pertinente** par rapport à la problématique ;
- **objective** : deux codeurs aboutissent aux mêmes choix.

Le codage peut être **déductif** (grille construite à partir de la théorie) ou **inductif** (catégories issues du matériau, comme dans la théorie ancrée de Glaser et Strauss). En pratique, on combine les deux, avec des allers-retours. Des logiciels (NVivo, MAXQDA, ATLAS.ti) aident à organiser le codage, mais ne remplacent pas l’interprétation.

## Deux lectures du corpus
| Analyse | Principe | Intérêt |
|---|---|---|
| **Verticale** (monographique) | On traite chaque entretien comme un cas, de bout en bout | Cohérence d’une trajectoire |
| **Horizontale** (transversale, thématique) | On compare, thème par thème, tous les entretiens | Régularités et variations |

L’analyse thématique horizontale est la plus courante ; on la complète par des **portraits** d’enquêtés qui illustrent des profils.

## Typologie
Regrouper les enquêtés selon leurs ressemblances aboutit à une **typologie** : par exemple, trois manières de vivre le travail étudiant (le travail « d’appoint », le travail « nécessaire », le travail « formateur »). Une typologie doit préciser les **critères** de regroupement, montrer des cas typiques et des cas limites, et se garder d’enfermer les individus dans des cases. Elle rejoint l’idée wébérienne d’idéal-type.

## Valider l’interprétation
- La **triangulation** croise les sources (entretiens, observation, documents, statistiques) pour consolider les conclusions.
- On cherche les **cas négatifs** (qui contredisent l’hypothèse) plutôt que d’ignorer les contre-exemples.
- On distingue ce que dit l’enquêté, ce que fait l’enquêté (observé ou rapporté) et ce que l’enquêteur en déduit.
- La **montée en généralité** reste prudente : l’enquête qualitative ne permet pas de chiffrer la fréquence d’un phénomène dans la population ; elle en montre les mécanismes.

## La restitution
Les **citations** sont choisies pour leur valeur démonstrative, introduites, contextualisées et anonymisées ; on indique leur nombre dans le corpus quand c’est utile (« six enquêtés sur vingt-quatre »), sans présenter ce chiffre comme une statistique représentative. Une citation illustre, elle ne prouve pas à elle seule.

!> L’erreur classique : choisir les citations qui plaisent et ignorer le reste du corpus. L’analyse doit rendre compte de la diversité des cas, y compris des cas qui contredisent l’hypothèse.

## Cas pratique
*Exemple fictif.* Extrait d’un entretien avec une étudiante (pseudonyme Léa) : « Je travaille le week-end à la caisse, parce que sans ça je ne peux pas payer mon loyer. Après, c’est pas ce que je veux faire de ma vie, c’est juste pour tenir. »

*Codage.* Unité 1 : « sans ça je ne peux pas payer mon loyer » → catégorie « motivation : nécessité financière ». Unité 2 : « c’est juste pour tenir » → catégorie « rapport au travail : instrumental, sans lien avec le projet professionnel ».

*Analyse horizontale.* Si, sur vingt-quatre entretiens, huit présentent la même combinaison (nécessité financière et rapport instrumental), on en fait un type (« travail de subsistance »), qu’on compare aux autres types.

*Conclusion.* Le codage rend l’analyse systématique et repérable ; la typologie met en ordre la diversité du corpus.`,
          },
          questions: [
            ['Qui a formalisé l’analyse de contenu dans un ouvrage de 1977 ?', ['Laurence Bardin', 'Jean-Claude Kaufmann', 'Howard Becker', 'Raymond Boudon'], 0, 'Bardin propose les phases de pré-analyse, d’exploitation et d’interprétation.'],
            ['Quelles sont les trois phases de l’analyse de contenu de Bardin ?', ['Pré-analyse, exploitation du matériel, traitement et interprétation', 'Collecte, sondage, publication', 'Observation, entretien, questionnaire', 'Hypothèse, test, conclusion'], 0, 'Elles vont de la préparation à l’interprétation.'],
            ['Que signifie coder un entretien ?', ['Découper le texte en unités de sens et leur attribuer des catégories', 'Chiffrer les réponses d’un questionnaire', 'Crypter le fichier', 'Résumer l’entretien'], 0, 'Le codage structure le matériau selon une grille de catégories.'],
            ['Une catégorie de codage est exclusive lorsque…', ['Une unité ne relève que d’une seule catégorie', 'Elle couvre tout le corpus', 'Elle est rédigée par l’enquêté', 'Elle est numérique'], 0, 'L’exclusivité évite les ambiguïtés de classement.'],
            ['Un codage inductif signifie que…', ['Les catégories naissent du matériau', 'Les catégories viennent uniquement de la théorie', 'Il n’y a aucune catégorie', 'On code au hasard'], 0, 'On construit les catégories à partir des données, comme dans la théorie ancrée.'],
            ['Que fait l’analyse horizontale d’un corpus d’entretiens ?', ['Elle compare, thème par thème, tous les entretiens', 'Elle traite un entretien du début à la fin', 'Elle ignore les thèmes', 'Elle mesure la fréquence statistique'], 0, 'L’analyse verticale, à l’inverse, suit un entretien de bout en bout.'],
            ['Qu’est-ce qu’une typologie ?', ['Un regroupement des enquêtés selon leurs ressemblances, sur des critères explicites', 'Un tableau de fréquences', 'Une liste alphabétique', 'Une retranscription'], 0, 'Elle met de l’ordre dans la diversité du corpus.'],
            ['Que désigne la triangulation ?', ['Le croisement de plusieurs sources ou méthodes pour consolider les conclusions', 'Le tirage d’un échantillon à trois niveaux', 'La retranscription en trois colonnes', 'Un entretien à trois personnes'], 0, 'On croise par exemple entretiens, observation et documents.'],
            ['Pourquoi chercher des cas négatifs ?', ['Pour tester l’hypothèse et ne pas ignorer les contre-exemples', 'Pour supprimer des enquêtés', 'Pour allonger le mémoire', 'Pour éviter la typologie'], 0, 'Un cas qui contredit l’hypothèse conduit à la nuancer.'],
            ['Une enquête par entretiens permet de chiffrer précisément la fréquence d’un phénomène dans la population.', ['Vrai', 'Faux'], 1, 'Elle montre mécanismes et logiques, mais ne produit pas de statistique représentative.'],
            ['Dans l’extrait « sans ça je ne peux pas payer mon loyer », quelle catégorie de motivation coder ?', ['Nécessité financière', 'Goût pour le métier', 'Pression des parents', 'Loisir'], 0, 'L’enquêtée explique son travail par la contrainte financière.'],
            ['Une citation dans un mémoire doit être…', ['Choisie, contextualisée et anonymisée', 'Inventée pour illustrer', 'Isolée sans contexte', 'Accompagnée du vrai nom'], 0, 'Elle illustre l’analyse ; elle ne prouve pas à elle seule.'],
          ],
        },
      ],
    },
  ],
}

// Fait tourner la place de la bonne réponse (QCM à 4 options) pour qu’elle ne soit
// pas toujours au même rang. Recopiée telle quelle de sup-droit-civil-l1.mjs.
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
