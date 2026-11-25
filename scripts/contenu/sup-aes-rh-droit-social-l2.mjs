// RESSOURCES HUMAINES ET DROIT SOCIAL — L2 AES (licence d’administration économique et sociale, 2e année).
// Matière `aes-rh-droit-social`, classe « L2 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-rh-droit-social',
  nom: 'Ressources humaines et droit social',

  titreMigration: 'RESSOURCES HUMAINES ET DROIT SOCIAL L2 AES — CONTRAT DE TRAVAIL, GESTION DES RH, PROTECTION SOCIALE (3 chapitres)',

  motif: `Contenu de la matière aes-rh-droit-social de la licence AES,
deuxième année (classe « L2 aes »).

Trois chapitres : le contrat de travail ; la gestion des ressources humaines ; la protection sociale.
Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le contrat de travail',
          axe: 'Ressources humaines et droit social — 2e année',
          lecon: {
            titre: 'Qualification, CDI, CDD, période d’essai et durée du travail',
            cours: `Le **contrat de travail** est la convention par laquelle une personne (le salarié) met son activité à la disposition d’une autre (l’employeur), sous la subordination de celle-ci, moyennant une **rémunération**. Il réunit trois éléments : une **prestation de travail**, une **rémunération** et un **lien de subordination**. Selon la Cour de cassation (arrêt Société générale, 13 novembre 1996), le lien de subordination est l’exécution d’un travail sous l’autorité d’un employeur qui a le pouvoir de donner des ordres et des directives, d’en contrôler l’exécution et de sanctionner les manquements. Les juges recherchent ces éléments dans les faits, quel que soit le nom donné au contrat.

## Les formes du contrat
| Contrat | Principes |
| **CDI** | **Forme normale et générale** de la relation de travail (article L. 1221-2 du Code du travail) ; durée indéterminée |
| **CDD** | Contrat **écrit**, conclu pour une tâche précise et temporaire (article L. 1242-1) ; il ne peut avoir pour objet ou effet de pourvoir durablement un emploi lié à l’activité normale de l’entreprise |
| **Intérim** | Relation à trois : entreprise de travail temporaire, salarié, entreprise utilisatrice ; **contrat de mission** |
| **Temps partiel** | Durée inférieure à la durée légale ; contrat écrit |

### Le CDD
- **Cas de recours** limités : remplacement d’un salarié absent, **accroissement temporaire d’activité**, emplois saisonniers ou d’usage.
- **Durée maximale** de **dix-huit mois**, renouvellements compris, sauf exceptions prévues par la loi.
- **Indemnité de fin de contrat** (prime de précarité) : en principe **10 %** de la rémunération brute totale (article L. 1243-8).
- Un CDD irrégulier (recours hors cas autorisés, absence d’écrit) peut être **requalifié en CDI** (article L. 1245-1).

## La période d’essai
Elle permet à l’employeur d’évaluer les compétences du salarié et au salarié de juger si l’emploi lui convient. En CDI, sa durée maximale est de **deux mois** pour les ouvriers et employés, **trois mois** pour les agents de maîtrise et techniciens, **quatre mois** pour les cadres (article L. 1221-19) ; elle peut être renouvelée une fois si un accord de branche étendu le prévoit et si le contrat le stipule, dans la limite de **quatre, six ou huit mois**. Elle doit être **expressément prévue** par écrit. Pendant l’essai, chaque partie peut rompre le contrat sans motivation, sous réserve de respecter un délai de prévenance.

## La durée du travail
- **Durée légale** : **35 heures** par semaine (article L. 3121-27). Au-delà, ce sont des **heures supplémentaires**, majorées au minimum de **25 %** pour les huit premières, **50 %** ensuite (sauf accord collectif fixant un taux différent, qui ne peut être inférieur à 10 %).
- **Durées maximales** : **10 heures** par jour (sauf dérogations), **48 heures** par semaine, **44 heures** en moyenne sur douze semaines consécutives.
- **Repos** : onze heures consécutives par jour, au moins vingt-quatre heures consécutives par semaine (plus le repos dominical dans le principe).

## Les obligations et le pouvoir de l’employeur
L’employeur doit **fournir le travail**, **payer le salaire** (au moins égal au SMIC et aux minima conventionnels) et assurer la **sécurité** des salariés (obligation de sécurité, article L. 4121-1). Le salarié doit exécuter sa prestation et rester **loyal**. L’employeur exerce un **pouvoir de direction**, un **pouvoir réglementaire** (règlement intérieur) et un **pouvoir disciplinaire**. Il peut modifier les **conditions de travail** (horaires dans la même journée, tâches proches), mais la **modification d’un élément essentiel du contrat** (rémunération, qualification, durée du travail) exige l’**accord du salarié**, dont le refus ne constitue pas en soi une faute.

> Retenir : le CDI est la règle, le CDD l’exception, et le lien de subordination est le critère décisif du contrat de travail.

!> L’erreur classique : croire que le nom donné au contrat suffit. Si, dans les faits, une personne qualifiée de « prestataire indépendant » travaille sous les ordres d’un donneur d’ordre, le juge peut requalifier la relation en contrat de travail.

## Cas pratique
*Situation.* Une entreprise embauche Mme Faure comme cadre en CDI avec une période d’essai de quatre mois renouvelable, mais l’accord de branche applicable ne prévoit pas de renouvellement. Par ailleurs, M. Diallo est employé en CDD de six mois à 2 000 euros bruts par mois ; son CDD arrive à terme sans être poursuivi.

*Analyse.* Pour Mme Faure, la durée de quatre mois est la durée maximale pour un cadre ; le **renouvellement n’est pas possible** sans accord de branche l’autorisant : la clause de renouvellement est inefficace. Pour M. Diallo, la rémunération brute totale est de 6 × 2 000 = 12 000 euros ; l’indemnité de fin de contrat est de 12 000 × 10 % = **1 200 euros**, sauf cas où elle n’est pas due (par exemple CDD saisonnier ou refus d’un CDI équivalent).

*Conclusion.* La période d’essai et le CDD sont des régimes encadrés dont le non-respect expose l’employeur à des sanctions.`,
          },
          questions: [
            ['Quels sont les trois éléments constitutifs du contrat de travail ?', ['Prestation de travail, rémunération et lien de subordination', 'Un écrit, un notaire et un délai', 'Un salaire, un loyer et un prix', 'Un contrat, un règlement et un syndicat'], 0, 'Ces trois éléments caractérisent le contrat de travail.'],
            ['Quel est le critère décisif qui distingue un contrat de travail d’un contrat d’entreprise ?', ['Le lien de subordination', 'Le montant du paiement', 'Le nom donné au contrat', 'La durée du contrat'], 0, 'Le salarié travaille sous l’autorité de l’employeur qui dirige, contrôle et sanctionne.'],
            ['Quelle est la forme normale et générale de la relation de travail ?', ['Le CDD', 'Le CDI', 'L’intérim', 'Le contrat saisonnier'], 1, 'L’article L. 1221-2 pose le CDI comme règle.'],
            ['Un CDD peut-il pourvoir durablement un emploi lié à l’activité normale de l’entreprise ?', ['Oui, sans limite', 'Non, c’est interdit', 'Oui, pour les cadres seulement', 'Oui, avec l’accord du préfet'], 1, 'L’article L. 1242-1 l’interdit : le CDD répond à un besoin temporaire.'],
            ['Quelle est, en principe, la durée maximale d’un CDD, renouvellements compris ?', ['Six mois', 'Douze mois', 'Dix-huit mois', 'Vingt-quatre mois'], 2, 'Le principe est de dix-huit mois, sauf exceptions légales.'],
            ['En principe, quelle est l’indemnité de fin de CDD ?', ['5 % de la rémunération brute totale', '10 % de la rémunération brute totale', '25 % du dernier salaire', 'Un mois de salaire'], 1, 'L’indemnité de précarité est de 10 % de la rémunération brute totale versée.'],
            ['Un CDD de 6 mois à 2 000 euros bruts par mois donne droit à quelle indemnité de fin de contrat ?', ['600 euros', '1 200 euros', '2 000 euros', '12 000 euros'], 1, '12 000 × 10 % = 1 200 euros.'],
            ['Quelle est la durée maximale de la période d’essai initiale d’un cadre en CDI ?', ['Un mois', 'Deux mois', 'Trois mois', 'Quatre mois'], 3, 'L’article L. 1221-19 prévoit quatre mois pour les cadres.'],
            ['La période d’essai doit être…', ['Expressément prévue par écrit', 'Toujours présumée', 'Interdite en CDI', 'Fixée par le préfet'], 0, 'Elle ne se présume pas : elle doit figurer dans le contrat ou la lettre d’engagement.'],
            ['Quelle est la durée légale hebdomadaire du travail ?', ['32 heures', '35 heures', '39 heures', '40 heures'], 1, 'L’article L. 3121-27 la fixe à 35 heures.'],
            ['Quelle est, sauf accord, la majoration des huit premières heures supplémentaires ?', ['10 %', '25 %', '50 %', '100 %'], 1, 'Les huit premières heures sont majorées de 25 %, les suivantes de 50 %.'],
            ['Un employeur veut baisser la rémunération contractuelle d’un salarié. Que doit-il obtenir ?', ['L’accord du salarié', 'L’accord du maire', 'Rien, il en a le droit', 'L’accord du tribunal de commerce'], 0, 'La rémunération est un élément essentiel du contrat : sa modification exige l’accord du salarié.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La gestion des ressources humaines',
          axe: 'Ressources humaines et droit social — 2e année',
          lecon: {
            titre: 'Fonctions de la GRH, motivation et indicateurs sociaux',
            cours: `La **gestion des ressources humaines** (GRH) est l’ensemble des pratiques par lesquelles une organisation recrute, forme, rémunère, évalue et fidélise ses salariés pour atteindre ses objectifs. Les salariés y sont considérés comme un **capital** à développer et non comme un simple coût.

## Les grandes fonctions de la GRH
| Fonction | Contenu |
| **Administration du personnel** | Contrats, paie, déclarations sociales, congés, respect du droit du travail |
| **Gestion prévisionnelle** | Anticiper les besoins en effectifs et en compétences (**GPEC**, devenue **gestion des emplois et des parcours professionnels**, GEPP) |
| **Recrutement et intégration** | Définir le poste, sélectionner, accueillir |
| **Formation et développement** | Plan de développement des compétences, entretien professionnel |
| **Rémunération** | Salaire de base, primes, intéressement, participation, avantages |
| **Évaluation** | Entretien annuel, objectifs, mesure de la performance |
| **Climat social** | Dialogue social, prévention des risques, qualité de vie au travail |

Les entreprises d’au moins 300 salariés doivent négocier périodiquement (tous les quatre ans, sauf accord contraire) sur la gestion des emplois et des parcours professionnels. Tous les salariés bénéficient d’un **entretien professionnel tous les deux ans**, avec un état des lieux récapitulatif tous les six ans.

## Les théories de la motivation
| Auteur | Idée |
| **Maslow** (1943) | **Pyramide des besoins** : physiologiques, sécurité, appartenance, estime, accomplissement de soi ; un besoin supérieur n’apparaît que si les inférieurs sont satisfaits |
| **Herzberg** (1959) | Théorie des **deux facteurs** : les facteurs d’**hygiène** (salaire, conditions de travail) évitent l’insatisfaction ; les facteurs de **motivation** (responsabilités, reconnaissance, contenu du travail) créent la satisfaction |
| **McGregor** (1960) | **Théorie X** : l’homme déteste le travail, il faut le contrôler ; **théorie Y** : l’homme peut s’impliquer et s’autodiriger |
| **Vroom** | Théorie des **attentes** : la motivation dépend de la valeur attribuée au résultat et de la probabilité d’y parvenir par son effort |

## Les indicateurs sociaux
- **Turn-over** (rotation du personnel) = [(nombre de départs + nombre d’arrivées) ÷ 2] ÷ effectif moyen × 100.
- **Taux d’absentéisme** = nombre de jours d’absence ÷ nombre de jours théoriques de travail × 100.
- **Ancienneté moyenne**, **pyramide des âges**, **taux de formation**, **taux de féminisation**, répartition des qualifications.

Un turn-over élevé coûte cher (recrutement, formation) et peut traduire un mal-être ; un absentéisme élevé est un signal d’alerte. Ces données alimentent la **base de données économiques, sociales et environnementales** (BDESE), mise à disposition du comité social et économique (CSE) dans les entreprises d’au moins 50 salariés.

## Les politiques de fidélisation
Marque employeur, qualité de vie au travail, télétravail, formation, évolution de carrière, équilibre vie professionnelle et vie personnelle, égalité professionnelle et diversité.

> Retenir : une bonne GRH combine le respect des règles (administration du personnel) et la motivation des personnes (développement, reconnaissance).

!> L’erreur classique : réduire la motivation au salaire. Pour Herzberg, un bon salaire évite l’insatisfaction mais ne suffit pas à motiver durablement.

## Cas pratique
*Situation.* Une entreprise de 200 salariés (effectif moyen) enregistre 30 départs et 20 arrivées dans l’année. Les 10 salariés d’un service travaillent 220 jours chacun par an, et totalisent 154 jours d’absence.

*Analyse.*
- Turn-over = [(30 + 20) ÷ 2] ÷ 200 × 100 = 25 ÷ 200 × 100 = 12,5 %.
- Absentéisme du service = 154 ÷ (10 × 220) × 100 = 154 ÷ 2 200 × 100 = 7 %.

*Conclusion.* Un turn-over de 12,5 % et un absentéisme de 7 % sont des repères à comparer avec la moyenne du secteur et à analyser avec le CSE pour agir sur les causes.`,
          },
          questions: [
            ['Que signifie GPEC (devenue GEPP) ?', ['Gestion prévisionnelle des emplois et des compétences', 'Garantie de paiement des employés et cadres', 'Groupement des professions et des entreprises', 'Gestion privée des emplois collectifs'], 0, 'Elle anticipe les besoins en effectifs et en compétences.'],
            ['À quelle périodicité l’entretien professionnel est-il organisé ?', ['Tous les ans', 'Tous les deux ans', 'Tous les dix ans', 'À la fin de chaque CDD uniquement'], 1, 'Un entretien tous les deux ans, avec un état des lieux tous les six ans.'],
            ['Quel auteur a proposé la pyramide des besoins ?', ['Herzberg', 'Maslow', 'McGregor', 'Taylor'], 1, 'Maslow classe les besoins en cinq niveaux hiérarchisés.'],
            ['Dans la pyramide de Maslow, quel besoin est au sommet ?', ['La sécurité', 'L’appartenance', 'L’estime', 'L’accomplissement de soi'], 3, 'L’accomplissement de soi est le niveau le plus élevé.'],
            ['Selon Herzberg, le salaire est surtout…', ['Un facteur d’hygiène', 'Un facteur de motivation', 'Un besoin d’accomplissement', 'Sans effet'], 0, 'Il évite l’insatisfaction, mais ne suffit pas à créer la motivation.'],
            ['Quelle théorie de McGregor suppose que l’individu peut s’autodiriger ?', ['La théorie X', 'La théorie Y', 'La théorie Z', 'La théorie des attentes'], 1, 'La théorie Y considère que le salarié peut s’impliquer librement.'],
            ['Le turn-over mesure…', ['La rotation du personnel', 'La productivité', 'Le chiffre d’affaires', 'Le taux de formation'], 0, 'C’est le renouvellement des effectifs par les départs et arrivées.'],
            ['Effectif moyen de 200, 30 départs et 20 arrivées. Quel est le turn-over ?', ['10 %', '12,5 %', '15 %', '25 %'], 1, '[(30 + 20) ÷ 2] ÷ 200 × 100 = 12,5 %.'],
            ['10 salariés doivent travailler 220 jours par an et ont totalisé 154 jours d’absence. Quel est le taux d’absentéisme ?', ['5 %', '7 %', '10 %', '14 %'], 1, '154 ÷ 2 200 × 100 = 7 %.'],
            ['Quelle instance reçoit la BDESE dans les entreprises d’au moins 50 salariés ?', ['Le CSE', 'Le conseil de prud’hommes', 'La cour d’appel', 'Le tribunal de commerce'], 0, 'La base de données est mise à disposition des représentants du personnel au CSE.'],
            ['Quels sont les facteurs de motivation selon Herzberg ?', ['Responsabilités, reconnaissance et contenu du travail', 'Salaire et conditions matérielles', 'Sécurité et congés payés uniquement', 'Contrôle et sanction'], 0, 'Ils créent la satisfaction, à la différence des facteurs d’hygiène.'],
            ['Quelle fonction de la GRH comprend le suivi des contrats, de la paie et des déclarations sociales ?', ['L’administration du personnel', 'Le recrutement', 'La communication externe', 'La comptabilité analytique'], 0, 'C’est la fonction de base, centrée sur le respect des obligations légales.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La protection sociale',
          axe: 'Ressources humaines et droit social — 2e année',
          lecon: {
            titre: 'Branches, financement, régimes et prestations',
            cours: `La **protection sociale** regroupe les mécanismes qui couvrent les individus contre les **risques sociaux** : maladie, maternité, invalidité, accidents du travail, vieillesse, chômage, charges de famille, perte d’autonomie. Elle repose sur la **solidarité** (entre actifs et inactifs, bien portants et malades, générations).

## Les branches de la Sécurité sociale
| Branche | Organisme | Prestations |
| **Maladie, maternité, invalidité, décès** | Caisse primaire d’assurance maladie (CPAM) | Remboursement des soins, indemnités journalières, pension d’invalidité |
| **Accidents du travail et maladies professionnelles** (AT-MP) | CPAM et Carsat | Soins, indemnités, rentes |
| **Famille** | Caisse d’allocations familiales (CAF) | Allocations familiales, aides au logement, prestations liées à la petite enfance |
| **Vieillesse** | Caisse d’assurance retraite et de la santé au travail (Carsat) | Pensions de retraite |
| **Autonomie** (depuis 2020) | Caisse nationale de solidarité pour l’autonomie | Perte d’autonomie des personnes âgées et handicapées |

L’**URSSAF** recouvre les cotisations. L’**assurance chômage**, gérée par l’**Unédic** et servie par **France Travail**, verse l’**allocation de retour à l’emploi** (ARE).

## Le financement
- **Cotisations sociales** patronales et salariales assises sur les salaires : logique **assurantielle**.
- **Impôts et taxes affectés**, dont la **contribution sociale généralisée** (CSG) : logique de solidarité nationale.
- **Loi de financement de la sécurité sociale** (LFSS), votée chaque année par le Parlement, fixe les objectifs de dépenses et les prévisions de recettes.

Les **régimes** sont multiples : régime général (salariés du privé et, depuis 2018, indépendants avec la suppression du RSI), régime agricole, **régimes spéciaux** (certains agents de transports, de l’énergie…), régimes de la fonction publique.

## L’assurance maladie
Les soins sont remboursés en partie : la part non remboursée, le **ticket modérateur**, peut être prise en charge par une **complémentaire santé** (mutuelle, assurance, institution de prévoyance). Depuis le **1er janvier 2016**, l’employeur doit proposer à ses salariés une complémentaire santé collective, qu’il finance au moins pour moitié. En cas d’arrêt de travail, les **indemnités journalières** sont versées après un **délai de carence de trois jours** : elles s’élèvent à **50 %** du salaire journalier de base (dans la limite d’un plafond). Le **congé de maternité** dure seize semaines pour un premier enfant.

## Les accidents du travail
Est un **accident du travail** tout accident survenu **par le fait ou à l’occasion du travail** (article L. 411-1 du Code de la sécurité sociale). L’accident de **trajet** (entre le domicile et le lieu de travail) est protégé séparément. Le salarié a droit à la prise en charge des soins et à une **indemnisation** ; l’employeur est protégé contre les recours de principe, sauf **faute inexcusable**.

## La retraite
Le système français repose sur la **répartition** : les cotisations des actifs financent les pensions des retraités du moment. L’**âge légal de départ** est relevé progressivement de 62 à **64 ans** (loi du 14 avril 2023) ; une **durée d’assurance** (nombre de trimestres cotisés) est requise pour le taux plein, et la pension est complétée par les régimes complémentaires (Agirc-Arrco).

> Retenir : la Sécurité sociale fonctionne par branches ; le financement mélange cotisations et impôts ; la solidarité y est essentielle.

!> L’erreur classique : confondre assurance maladie obligatoire et mutuelle. La première est un régime légal de base ; la seconde, complémentaire, couvre en partie ce que la première ne rembourse pas.

## Cas pratique
*Situation.* Mme Petit, salariée, gagne 2 000 euros bruts par mois. Elle est arrêtée pour maladie. Son salaire brut des trois derniers mois est donc de 6 000 euros.

*Analyse.* Le **salaire journalier de base** = 6 000 ÷ 91,25, soit environ 65,75 euros. L’indemnité journalière brute = 50 % × 65,75, soit environ 32,88 euros par jour, versée à partir du quatrième jour d’arrêt, dans la limite du plafond (ici non atteint). Pour 10 jours d’arrêt, 7 jours sont indemnisés : 7 × 32,88, soit environ 230 euros (avant prélèvements).

*Conclusion.* L’assurance maladie compense une partie du salaire, mais pas la totalité ; une prévoyance ou la convention collective peut compléter.`,
          },
          questions: [
            ['Quelle institution recouvre les cotisations sociales ?', ['L’URSSAF', 'La CAF', 'La Carsat', 'L’Unédic'], 0, 'Les URSSAF collectent les cotisations du régime général.'],
            ['Quel organisme verse les allocations familiales ?', ['La CPAM', 'La CAF', 'France Travail', 'La Carsat'], 1, 'Les caisses d’allocations familiales gèrent la branche famille.'],
            ['Quelle est la cinquième branche de la Sécurité sociale créée en 2020 ?', ['La branche autonomie', 'La branche logement', 'La branche éducation', 'La branche chômage'], 0, 'Elle couvre la perte d’autonomie des personnes âgées et handicapées.'],
            ['Que désigne le ticket modérateur ?', ['La part de la dépense de santé non remboursée par l’assurance maladie obligatoire', 'Un impôt sur les médicaments', 'Une prime de la mutuelle', 'Le salaire du médecin'], 0, 'La complémentaire santé peut prendre cette part en charge.'],
            ['Depuis quelle année l’employeur doit-il proposer une complémentaire santé collective à ses salariés ?', ['2006', '2010', '2016', '2020'], 2, 'L’obligation est entrée en vigueur au 1er janvier 2016.'],
            ['Quel est le délai de carence des indemnités journalières maladie du régime général ?', ['Aucun', 'Trois jours', 'Sept jours', 'Quinze jours'], 1, 'Les indemnités sont versées à partir du quatrième jour d’arrêt.'],
            ['Que représente l’indemnité journalière maladie par rapport au salaire journalier de base ?', ['25 %', '50 %', '75 %', '100 %'], 1, 'Elle est de 50 %, dans la limite d’un plafond.'],
            ['Un accident survenu par le fait ou à l’occasion du travail est un…', ['Accident du travail', 'Accident de la vie privée', 'Accident domestique', 'Accident de trajet uniquement'], 0, 'L’article L. 411-1 du Code de la sécurité sociale en donne la définition.'],
            ['Quel mode de financement caractérise le système de retraite français de base ?', ['La répartition', 'La capitalisation individuelle exclusive', 'Le tirage au sort', 'Le financement par la seule taxe foncière'], 0, 'Les cotisations des actifs paient les pensions des retraités.'],
            ['Quel organisme gère l’assurance chômage au niveau national ?', ['L’Unédic', 'La CPAM', 'La CAF', 'Le tribunal des affaires de sécurité sociale'], 0, 'L’Unédic, avec France Travail pour le service des allocations.'],
            ['Que fixe chaque année la loi de financement de la sécurité sociale ?', ['Les objectifs de dépenses et les prévisions de recettes', 'Le salaire minimum', 'Le prix de l’essence', 'Le calendrier scolaire'], 0, 'Le Parlement vote le cadre financier de la Sécurité sociale.'],
            ['Quelle est la durée du congé de maternité pour un premier enfant ?', ['Huit semaines', 'Douze semaines', 'Seize semaines', 'Vingt-six semaines'], 2, 'Six semaines avant et dix semaines après l’accouchement, soit seize semaines.'],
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
