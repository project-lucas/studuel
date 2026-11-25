// ÉCONOMIE GÉNÉRALE — L3 AES (licence d’administration économique et sociale, 3e année).
// Matière `aes-economie`, classe « L3 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-economie',
  nom: 'Économie générale',

  titreMigration: 'ÉCONOMIE GÉNÉRALE L3 AES — ÉCONOMIE PUBLIQUE, ESS, CROISSANCE ET ENVIRONNEMENT (3 chapitres)',

  motif: `Contenu de la matière aes-economie de la licence AES,
troisième année (classe « L3 aes »).

Trois chapitres : l’économie publique ; l’économie sociale et solidaire ; croissance, développement
et environnement. Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’économie publique',
          axe: 'Économie générale — 3e année',
          lecon: {
            titre: 'Défaillances de marché, fonctions de l’État et politique budgétaire',
            cours: `L’**économie publique** étudie pourquoi et comment l’État intervient dans l’économie. Elle part d’un constat : le marché concurrentiel conduit à une allocation efficace des ressources seulement sous des hypothèses strictes. Quand elles ne tiennent pas, on parle de **défaillances de marché**.

## Les trois fonctions de l’État (Musgrave)
| Fonction | Objectif | Exemples |
| **Allocation** | Corriger les défaillances de marché, produire les biens collectifs | Défense, justice, éclairage public |
| **Redistribution** | Réduire les inégalités | Impôt progressif, prestations sociales |
| **Stabilisation** | Lisser les fluctuations de l’activité | Politique budgétaire et monétaire |

## Les défaillances de marché
**Les biens publics.** On classe les biens selon deux critères : la **rivalité** (la consommation par l’un réduit celle des autres) et l’**exclusion** (on peut empêcher quelqu’un de consommer).
| | Exclusion possible | Exclusion impossible |
| **Rivalité** | Bien privé (un repas) | Ressource commune (un banc de poissons) |
| **Non-rivalité** | Bien de club (une chaîne payante) | **Bien public pur** (la défense nationale) |

Un bien public pur est exposé au **passager clandestin** : chacun préfère profiter du bien sans le payer, de sorte que le marché le produit en quantité insuffisante. Le financement par l’impôt règle le problème.

**Les externalités.** Une externalité est l’effet d’une activité sur des tiers, sans compensation par le marché. Quand le coût social marginal dépasse le coût privé marginal (pollution), le marché produit trop. Pigou propose une **taxe égale à l’externalité marginale** pour l’internaliser. Coase montre qu’une **négociation** entre les parties peut suffire si les droits de propriété sont clairement définis et si les coûts de transaction sont faibles.

**Les autres défaillances** : le **monopole naturel** (coûts fixes si élevés qu’un seul producteur est efficace : réseaux), et les **asymétries d’information** (sélection adverse, aléa moral) qui justifient la régulation, par exemple en assurance.

## Le financement et la politique budgétaire
En France, les prélèvements obligatoires dépassent 40 % du PIB et les dépenses publiques en représentent plus de la moitié. Le traité de Maastricht fixe deux références : un **déficit public inférieur à 3 % du PIB** et une **dette publique inférieure à 60 % du PIB**. Le ratio de dette se calcule ainsi : dette divisée par PIB.

Les **stabilisateurs automatiques** (impôts progressifs, allocations chômage) amortissent les chocs sans décision nouvelle. Une relance budgétaire a un effet démultiplié par le **multiplicateur keynésien** : si c est la propension marginale à consommer, **k = 1 / (1 − c)**. Plus on consomme sur chaque euro supplémentaire de revenu, plus l’effet est fort. Dans le modèle simple, un accroissement des dépenses publiques et des impôts du même montant a pour multiplicateur 1 (**multiplicateur du budget équilibré**). Les critiques évoquent l’**effet d’éviction** : l’emprunt public fait monter les taux d’intérêt et peut décourager l’investissement privé, et l’**équivalence ricardienne** : des ménages qui anticipent les impôts futurs épargnent davantage.

## Mesurer l’inégalité
La **courbe de Lorenz** représente la part cumulée du revenu en fonction de la part cumulée de la population. Plus elle s’éloigne de la droite d’égalité parfaite, plus l’inégalité est forte. Le **coefficient de Gini** va de 0 (égalité parfaite) à 1 (inégalité maximale).

> Retenir : l’État intervient pour allouer, redistribuer et stabiliser ; chaque défaillance de marché (bien public, externalité, monopole naturel, asymétrie d’information) appelle un instrument adapté.

!> L’erreur classique : confondre bien public et bien fourni par l’État. Un bien public se définit par la non-rivalité et la non-exclusion, pas par son producteur.

## Cas pratique
*Situation.* L’État augmente ses dépenses publiques de 10 milliards d’euros. La propension marginale à consommer est de 0,75.

*Analyse.* Le multiplicateur vaut k = 1 / (1 − 0,75) = 1 / 0,25 = 4. La hausse du revenu national est de 10 × 4 = **40 milliards d’euros**. Si la propension marginale à consommer était de 0,5, k vaudrait 2 et l’effet serait de 20 milliards.

*Conclusion.* Une dépense de 10 milliards génère 40 milliards de revenu supplémentaire dans ce modèle simple.`,
          },
          questions: [
            ['Quelles sont les trois fonctions de l’État selon Musgrave ?', ['Allocation, redistribution, stabilisation', 'Production, vente, distribution', 'Épargne, investissement, consommation', 'Impôt, dette, déficit'], 0, 'Musgrave distingue l’allocation, la redistribution et la stabilisation.'],
            ['Un bien non rival et non exclusif est…', ['Un bien privé', 'Un bien public pur', 'Un bien de club', 'Une ressource commune'], 1, 'La non-rivalité et la non-exclusion définissent le bien public pur.'],
            ['Une chaîne de télévision payante cryptée est un exemple de…', ['Bien public pur', 'Bien de club', 'Ressource commune', 'Bien privé rival'], 1, 'Le bien est non rival mais l’exclusion est possible : c’est un bien de club.'],
            ['Que désigne le passager clandestin ?', ['Celui qui profite d’un bien collectif sans contribuer à son financement', 'Un salarié non déclaré', 'Un investisseur étranger', 'Un contribuable fraudeur'], 0, 'Il consomme sans payer, ce qui entraîne une sous-production du bien par le marché.'],
            ['Que préconise Pigou face à une externalité négative ?', ['Une taxe égale à l’externalité marginale', 'Une subvention au pollueur', 'L’interdiction de toute production', 'L’absence d’intervention'], 0, 'La taxe pigouvienne internalise le coût social.'],
            ['Quel est le message du théorème de Coase ?', ['La négociation peut régler l’externalité si les droits de propriété sont définis et les coûts de transaction faibles', 'Seule la taxe est efficace', 'L’État doit toujours produire', 'Les externalités n’existent pas'], 0, 'C’est la condition d’une solution privée à l’externalité.'],
            ['Un seul producteur suffit pour desservir efficacement un réseau d’eau. De quelle défaillance s’agit-il ?', ['Monopole naturel', 'Passager clandestin', 'Aléa moral', 'Externalité positive'], 0, 'Les coûts fixes très élevés rendent la concurrence inefficace.'],
            ['Quelle est la référence de Maastricht pour le déficit public ?', ['1 % du PIB', '3 % du PIB', '6 % du PIB', '10 % du PIB'], 1, 'Le déficit public ne doit pas dépasser 3 % du PIB.'],
            ['Quelle est la référence de Maastricht pour la dette publique ?', ['30 % du PIB', '60 % du PIB', '90 % du PIB', '120 % du PIB'], 1, 'La dette publique doit rester inférieure à 60 % du PIB.'],
            ['Avec une propension marginale à consommer de 0,8, quel est le multiplicateur keynésien ?', ['1,25', '4', '5', '8'], 2, 'k = 1 / (1 − 0,8) = 1 / 0,2 = 5.'],
            ['Quelle valeur prend le coefficient de Gini en cas d’égalité parfaite ?', ['0', '0,5', '1', '100'], 0, 'Le Gini va de 0 (égalité parfaite) à 1 (inégalité maximale).'],
            ['Que désigne l’effet d’éviction ?', ['La hausse des taux d’intérêt causée par l’emprunt public, qui peut freiner l’investissement privé', 'L’expulsion d’une entreprise d’un marché', 'Le départ de l’État d’un secteur', 'La baisse des prix après une relance'], 0, 'L’emprunt public peut évincer des investissements privés par la hausse des taux.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’économie sociale et solidaire',
          axe: 'Économie générale — 3e année',
          lecon: {
            titre: 'Principes, statuts et place de l’ESS',
            cours: `L’**économie sociale et solidaire (ESS)** rassemble des organisations qui produisent des biens et des services avec une finalité autre que la seule rémunération du capital. La **loi du 31 juillet 2014** en donne la première définition légale : un mode d’entreprendre et de développement économique adapté à tous les domaines de l’activité humaine, auquel adhèrent des personnes morales de droit privé.

## Les trois critères de la loi de 2014
Pour appartenir à l’ESS, une structure doit remplir ces conditions :
1. un **but poursuivi autre que le seul partage des bénéfices** ;
2. une **gouvernance démocratique**, définie et organisée par les statuts, qui prévoit l’information et la participation des associés, des salariés et des parties prenantes ;
3. une **gestion conforme à des principes** : les bénéfices sont majoritairement consacrés au maintien ou au développement de l’activité, et les **réserves obligatoires sont impartageables** (elles ne peuvent être distribuées).

## Les statuts de l’ESS
| Statut | Texte de référence | Particularité |
| **Association** | Loi du 1er juillet 1901 | But non lucratif : les excédents ne sont pas partagés |
| **Coopérative** | Loi du 10 septembre 1947 | Les associés sont aussi usagers ; une personne, une voix |
| **Mutuelle** | Code de la mutualité | Société de personnes sans but lucratif, assurance et santé |
| **Fondation** | Loi du 23 juillet 1987 | Affectation irrévocable de biens à une œuvre d’intérêt général |

Des **sociétés commerciales** peuvent aussi entrer dans l’ESS si leurs statuts respectent les critères de la loi et si elles ont une utilité sociale.

## Deux coopératives à connaître
- La **SCOP** (société coopérative et participative) : les **salariés associés détiennent au moins 51 % du capital et 65 % des droits de vote**. Les résultats sont répartis entre participation des salariés, dividendes et réserves, et les dirigeants sont élus.
- La **SCIC** (société coopérative d’intérêt collectif), créée en 2001, permet le **multi-sociétariat** : salariés, bénéficiaires, collectivités publiques, bénévoles peuvent être associés autour d’un projet d’utilité sociale.

## Le principe démocratique
Dans une société de capitaux, le pouvoir est proportionnel au capital détenu : une action, une voix. Dans l’ESS, la règle est **une personne, une voix**, quel que soit l’apport. La **lucrativité limitée** accompagne ce principe : on peut rémunérer le capital de façon plafonnée, mais l’objectif n’est pas de maximiser les dividendes.

## Place et financement
L’ESS représente environ un salarié du secteur privé sur dix en France, avec une forte présence dans l’action sociale, la santé, l’éducation, l’insertion et la banque coopérative. Ses ressources sont **hybrides** : recettes de ventes et cotisations, subventions, commande publique, dons et mécénat, bénévolat. Une association reste en principe exonérée des impôts commerciaux si sa gestion est **désintéressée** ; pour apprécier la lucrativité, l’administration fiscale applique la **règle des 4 P** : produit, public, prix, publicité.

## Éclairages théoriques
Karl Polanyi distingue trois principes d’intégration économique : le **marché**, la **redistribution** et la **réciprocité**. L’ESS repose sur la réciprocité. Elinor Ostrom, prix Nobel d’économie en 2009, a montré que des communautés gèrent durablement des **biens communs** par des règles collectives, sans recourir ni au marché ni à l’État.

> Retenir : l’ESS combine finalité sociale, gouvernance démocratique et lucrativité limitée, avec le principe une personne, une voix.

!> L’erreur classique : croire que « non lucratif » signifie « sans bénéfice ». Une association peut dégager un excédent, mais elle ne le distribue pas à ses membres.

## Cas pratique
*Situation.* Dix salariés veulent reprendre leur entreprise en SCOP, avec un capital de 100 000 euros. L’un d’eux détient moins que les autres.

*Analyse.* Les salariés associés doivent détenir au moins 51 % du capital, soit 51 000 euros, et 65 % des droits de vote. Le vote se fait à raison d’une personne, une voix : l’associé qui détient le moins de parts pèse autant que celui qui en détient le plus. Si des investisseurs extérieurs entrent au capital, ils devront rester minoritaires (49 % au plus).

*Conclusion.* La SCOP est conforme si les salariés détiennent au moins 51 000 euros du capital et 65 % des droits de vote.`,
          },
          questions: [
            ['Quelle loi a défini l’économie sociale et solidaire en France ?', ['La loi du 31 juillet 2014', 'La loi du 1er juillet 1901', 'La loi du 5 juillet 1985', 'La loi du 14 février 2022'], 0, 'La loi du 31 juillet 2014 relative à l’ESS donne la première définition légale.'],
            ['Quel est le principe de gouvernance dans l’ESS ?', ['Une action, une voix', 'Une personne, une voix', 'Le fondateur décide seul', 'Le plus gros apporteur décide'], 1, 'Le pouvoir ne dépend pas du capital apporté.'],
            ['Quel critère ne fait PAS partie de la définition de l’ESS ?', ['Un but autre que le seul partage des bénéfices', 'Une gouvernance démocratique', 'La maximisation des dividendes', 'Des réserves impartageables'], 2, 'La maximisation des dividendes est contraire à la lucrativité limitée de l’ESS.'],
            ['Quelle loi régit les associations ?', ['La loi du 1er juillet 1901', 'La loi du 10 septembre 1947', 'La loi du 23 juillet 1987', 'La loi Badinter'], 0, 'La loi du 1er juillet 1901 organise la liberté d’association.'],
            ['Dans une SCOP, quelle part minimale du capital les salariés associés détiennent-ils ?', ['25 %', '51 %', '65 %', '100 %'], 1, 'Les salariés détiennent au moins 51 % du capital et 65 % des droits de vote.'],
            ['Dans une SCOP, quelle part minimale des droits de vote revient aux salariés associés ?', ['51 %', '65 %', '75 %', '90 %'], 1, 'Le seuil est de 65 % des droits de vote.'],
            ['Quelle particularité caractérise la SCIC ?', ['Le multi-sociétariat', 'L’absence de gouvernance', 'L’interdiction d’avoir des salariés', 'L’obligation d’être cotée'], 0, 'Elle associe salariés, bénéficiaires, collectivités et autres partenaires.'],
            ['Que signifie le caractère « impartageable » des réserves ?', ['Elles ne peuvent pas être distribuées aux associés', 'Elles sont versées à l’État', 'Elles sont réparties chaque année', 'Elles appartiennent au dirigeant'], 0, 'Elles restent affectées à l’activité et au développement de la structure.'],
            ['Que signifie la règle des 4 P utilisée par l’administration fiscale ?', ['Produit, public, prix, publicité', 'Profit, patron, prime, paie', 'Production, patrimoine, prêt, plan', 'Parts, pouvoir, personnes, projet'], 0, 'Elle sert à apprécier si la gestion d’un organisme est désintéressée.'],
            ['Quel économiste a étudié la gestion des biens communs et reçu le prix Nobel en 2009 ?', ['Elinor Ostrom', 'Karl Polanyi', 'Arthur Pigou', 'Ronald Coase'], 0, 'Elinor Ostrom a montré que des règles collectives permettent de gérer durablement des communs.'],
            ['Quel principe d’intégration économique Polanyi associe-t-il à l’ESS ?', ['La réciprocité', 'La concurrence pure', 'Le monopole', 'La spéculation'], 0, 'L’ESS repose sur des échanges fondés sur la réciprocité.'],
            ['Une association dégage un excédent. Que doit-elle faire pour rester non lucrative ?', ['Ne pas le distribuer à ses membres', 'Le partager entre ses membres', 'Le verser à son président', 'Le reverser intégralement à l’État'], 0, 'Un excédent est possible, mais la règle est la non-distribution.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Croissance, développement et environnement',
          axe: 'Économie générale — 3e année',
          lecon: {
            titre: 'Sources de la croissance, indicateurs de développement et soutenabilité',
            cours: `La **croissance économique** est l’augmentation soutenue, sur longue période, de la production d’une économie, mesurée par le **PIB en volume** (corrigé de l’inflation). Le **développement** est plus large : il englobe l’amélioration des conditions de vie (santé, éducation, niveau de vie). Enfin la **soutenabilité** pose la question de la préservation des ressources pour les générations futures.

## Mesurer la croissance
Le taux de croissance entre deux années se calcule : (PIB final − PIB initial) / PIB initial. Un PIB de 2 000 qui passe à 2 200 a crû de 10 %. À un taux constant de 2 % par an, une production **double en environ 35 ans** (règle des 70 : 70 divisé par le taux).

## Les sources de la croissance
| Théorie | Idée | Auteurs |
| **Modèle de Solow** (1956) | Croissance par accumulation de capital et de travail, à rendements décroissants ; à long terme, seul le **progrès technique** (« résidu ») soutient la hausse du revenu par tête | Solow |
| **Croissance endogène** | Le progrès technique est expliqué par le capital humain, la recherche, les infrastructures publiques, avec des rendements croissants | Romer, Lucas |
| **Destruction créatrice** | L’innovation détruit d’anciennes activités et en crée de nouvelles | Schumpeter, Aghion et Howitt |

Le modèle de Solow prédit une **convergence conditionnelle** : les pays pauvres rattrapent les riches s’ils partagent les mêmes caractéristiques (épargne, démographie, technologie). Les théories endogènes justifient le rôle de l’État dans l’éducation, la recherche et les infrastructures.

## Le développement et ses indicateurs
Les limites du PIB sont connues : il ignore les activités non marchandes (bénévolat, travail domestique), les inégalités et les dégradations de l’environnement. Le rapport de la **commission Stiglitz-Sen-Fitoussi** (2009) a proposé de le compléter.

L’**indicateur de développement humain (IDH)**, créé par le PNUD en 1990 dans la lignée d’Amartya Sen (approche par les **capabilités**), combine trois dimensions : la **santé** (espérance de vie), l’**éducation** et le **niveau de vie** (revenu national brut par habitant). Il est compris entre 0 et 1. Depuis 2010, il est calculé comme la **moyenne géométrique** des trois indices.

## L’environnement et la soutenabilité
La dégradation de l’environnement est une **externalité négative** et la cause d’une « **tragédie des biens communs** » (Hardin, 1968) : une ressource en accès libre est surexploitée. Le **développement durable** est défini par le **rapport Brundtland** (1987) comme un développement qui répond aux besoins du présent sans compromettre la capacité des générations futures de répondre aux leurs.

Deux visions s’opposent : la **soutenabilité faible** (le capital naturel peut être remplacé par du capital produit) et la **soutenabilité forte** (certaines ressources naturelles sont irremplaçables). L’**hypothèse de la courbe de Kuznets environnementale** affirme que la pollution augmente puis diminue avec le revenu, mais elle ne vaut pas pour toutes les émissions, notamment le CO2 mondial. On parle de **découplage** quand le PIB croît sans hausse des émissions.

## Les instruments de politique environnementale
- La **taxe carbone** (logique de Pigou) fixe un prix aux émissions.
- Le **marché de permis d’émission** (logique de Coase et Dales) plafonne les quantités : le système d’échange de quotas d’émission de l’Union européenne (SEQE-UE) existe depuis 2005.
- La **réglementation**, les **subventions** à la transition et l’**accord de Paris** (2015) : limiter le réchauffement bien en dessous de 2 °C et poursuivre l’action pour 1,5 °C.

> Retenir : croissance, développement et soutenabilité sont trois notions distinctes ; le PIB mesure la production, pas le bien-être ni la durabilité.

!> L’erreur classique : confondre croissance et développement. Un pays peut avoir un PIB en hausse sans amélioration de la santé ou de l’éducation de sa population.

## Cas pratique
*Situation.* Un pays a un indice de santé de 0,8, un indice d’éducation de 0,9 et un indice de revenu de 0,7. Quel est son IDH ?

*Analyse.* L’IDH est la moyenne géométrique des trois indices : 0,8 × 0,9 × 0,7 = 0,504. La racine cubique de 0,504 vaut environ 0,796. La moyenne arithmétique aurait donné 0,8 : la moyenne géométrique pénalise légèrement les déséquilibres entre les dimensions.

*Conclusion.* L’IDH de ce pays est d’environ 0,80.`,
          },
          questions: [
            ['Comment se mesure la croissance économique ?', ['Par la variation du PIB en volume', 'Par la hausse des prix', 'Par le nombre d’entreprises', 'Par le niveau de la dette'], 0, 'On retient le PIB en volume, corrigé de l’inflation.'],
            ['Le PIB passe de 2 000 à 2 200 milliards d’euros. Quel est le taux de croissance ?', ['2 %', '5 %', '10 %', '20 %'], 2, '(2 200 − 2 000) / 2 000 = 0,10, soit 10 %.'],
            ['Combien d’années faut-il environ pour doubler une production qui croît de 2 % par an (règle des 70) ?', ['10 ans', '35 ans', '70 ans', '140 ans'], 1, '70 divisé par 2 donne 35 ans.'],
            ['Dans le modèle de Solow, quelle source soutient la croissance du revenu par tête à long terme ?', ['Le progrès technique', 'L’accumulation illimitée de capital', 'L’augmentation de la population', 'L’inflation'], 0, 'Les rendements décroissants du capital laissent le progrès technique comme moteur.'],
            ['Quels auteurs sont associés à la croissance endogène ?', ['Romer et Lucas', 'Keynes et Friedman', 'Smith et Ricardo', 'Marx et Engels'], 0, 'Romer et Lucas expliquent le progrès technique par le capital humain et l’innovation.'],
            ['Quelle notion associe-t-on à Schumpeter ?', ['La destruction créatrice', 'La main invisible', 'La trappe à liquidité', 'Le théorème de Coase'], 0, 'L’innovation détruit des activités anciennes et en crée de nouvelles.'],
            ['Quelles dimensions combine l’IDH ?', ['Santé, éducation, niveau de vie', 'Production, consommation, épargne', 'Emploi, inflation, dette', 'Climat, démographie, commerce'], 0, 'L’IDH mesure l’espérance de vie, l’éducation et le revenu par habitant.'],
            ['Quel organisme a créé l’IDH en 1990 ?', ['Le PNUD', 'Le FMI', 'L’OMC', 'La BCE'], 0, 'Le Programme des Nations unies pour le développement l’a créé.'],
            ['Comment l’IDH est-il calculé depuis 2010 ?', ['Moyenne géométrique des trois indices', 'Somme des trois indices', 'Moyenne du seul revenu', 'Médiane des PIB'], 0, 'La moyenne géométrique pénalise les déséquilibres entre dimensions.'],
            ['Quelle définition du développement durable donne le rapport Brundtland (1987) ?', ['Répondre aux besoins du présent sans compromettre ceux des générations futures', 'Maximiser le PIB', 'Interdire toute production industrielle', 'Réserver les ressources aux pays riches'], 0, 'C’est la définition de référence du développement durable.'],
            ['Quelle politique s’inspire de la logique de Pigou ?', ['La taxe carbone', 'Le marché de permis', 'La nationalisation', 'La subvention aux énergies fossiles'], 0, 'Elle internalise le coût social des émissions par un prix.'],
            ['Que désigne la soutenabilité forte ?', ['L’idée que certaines ressources naturelles ne sont pas remplaçables par du capital produit', 'L’idée que tout capital naturel est remplaçable', 'La croissance maximale du PIB', 'L’absence de toute régulation'], 0, 'Elle s’oppose à la soutenabilité faible, qui admet la substituabilité.'],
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
