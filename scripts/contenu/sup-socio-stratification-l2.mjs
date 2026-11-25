// CLASSES, INÉGALITÉS ET MOBILITÉ SOCIALE — L2 SOCIO (licence de sociologie, 2e année).
// Matière `socio-stratification`, classe « L2 socio ». Les trois titres de chapitres sont la clé
// en base : un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-stratification',
  nom: 'Classes, inégalités et mobilité sociale',

  titreMigration: 'CLASSES, INÉGALITÉS ET MOBILITÉ SOCIALE L2 SOCIO — CLASSES AUJOURD’HUI, PAUVRETÉ, INÉGALITÉS SCOLAIRES (3 chapitres)',

  motif: `Contenu de la matière socio-stratification de la licence de sociologie,
deuxième année (classe « L2 socio »).

Trois chapitres : les classes sociales aujourd’hui ; la pauvreté et l’exclusion ; les inégalités
scolaires. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les classes sociales aujourd’hui',
          axe: 'Classes, inégalités et mobilité sociale — 2e année',
          lecon: {
            titre: 'Moyennisation, polarisation, déclassement : les classes ont-elles disparu ?',
            cours: `Les classes sociales ont-elles disparu avec la croissance, le salariat de masse et la montée des classes moyennes ? Le débat oppose, depuis les années 1980, des thèses de **moyennisation** et des thèses de **persistance** des clivages de classe.

## La thèse de la moyennisation
**Henri Mendras** (1927-2003), dans *La Seconde Révolution française, 1965-1984* (1988), soutient que la société française se **moyennise** : disparition de la paysannerie traditionnelle, essor des salariés intermédiaires, élévation du niveau de vie, diffusion de la consommation de masse et de l’éducation. Il décrit une société organisée en **constellations** (populaire, centrale, de l’élite) plutôt qu’en classes antagonistes, avec une vaste « constellation centrale ». Les clivages demeurent, mais la conscience de classe s’effrite.

## La thèse de la persistance et du retour des inégalités
Plusieurs travaux contestent cette lecture :
- **Pierre Bourdieu** (*La Distinction*, 1979) décrit un espace social structuré par le volume et la structure du capital, avec des styles de vie de classe ;
- **Louis Chauvel**, dans *Le Destin des générations* (1998) et *La Spirale du déclassement* (2016), observe que la moyennisation s’est arrêtée avec les générations nées après les années 1950, qui connaissent plus de chômage et de **déclassement** ; il parle d’un retour des inégalités de classe ;
- **Camille Peugny** (*Le Déclassement*, 2009) montre que la part des enfants occupant une position inférieure à celle de leurs parents augmente ;
- **Thomas Piketty** (*Le Capital au XXIe siècle*, 2013) souligne la concentration des patrimoines.

## Cartographier les classes
Il existe plusieurs approches.
| Auteur ou approche | Critère principal | Exemple |
|---|---|---|
| Marx | Rapport à la propriété des moyens de production | Bourgeoisie / prolétariat |
| Weber | Chances de marché, statut, pouvoir | Classes, groupes de statut |
| Erik Olin Wright (*Classes*, 1985) | Contrôle des actifs (capital, organisation, qualifications) | « Positions de classe contradictoires » (cadres) |
| Goldthorpe (schéma EGP, années 1970-1980) | Situation d’emploi et de travail | Classes de service, intermédiaires, ouvrières |
| Bourdieu | Volume et structure des capitaux | Classes dominantes, moyennes, populaires |

L’enquête britannique *Great British Class Survey* (Savage et coll., 2013, publiée dans la revue *Sociology*) construit, à partir du capital économique, culturel et social, **sept classes** (de l’élite au « précariat »), montrant que la ligne de partage ne suit pas seulement les catégories professionnelles.

## Les mondes populaires
Les travaux sur les **classes populaires** décrivent des groupes hétérogènes : ouvriers stables, employés de service, précaires. **Olivier Schwartz** (*Le Monde privé des ouvriers*, 1990) étudie la sociabilité des ouvriers du Nord ; **Stéphane Beaud et Michel Pialoux** (*Retour sur la condition ouvrière*, 1999) analysent la fragilisation des ouvriers de Sochaux-Montbéliard et la fracture entre ouvriers stables et jeunes précaires ; **Cartier, Coutant, Masclet et Siblot** (*La France des « petits-moyens »*, 2008) étudient une fraction proche des classes moyennes, en position instable.

## Classe objective et classe subjective
On distingue la classe **objective** (position mesurable) et la classe **subjective** (sentiment d’appartenance). Dans les enquêtes, une large majorité se déclare dans la « classe moyenne », y compris des ménages aux positions très différentes : c’est un effet de **brouillage** des repères.

## Un lexique à maîtriser
- **Déclassement** : occuper une position inférieure à celle de ses parents (intergénérationnel) ou à celle de son diplôme (déclassement scolaire).
- **Polarisation** : écart croissant entre emplois très qualifiés et emplois peu qualifiés, avec un affaiblissement des intermédiaires.
- **Précarité** : instabilité de l’emploi et des revenus.

!> L’erreur classique : opposer « classes » et « inégalités » comme si l’un excluait l’autre. On peut constater une réduction de la conscience de classe et un maintien de fortes inégalités.

## Cas pratique
*Exemple fictif.* Dans un pays imaginaire, la part des cadres supérieurs passe de 10 % à 18 % des actifs, celle des ouvriers de 35 % à 22 %. Pourtant, l’écart entre revenus du dixième le plus aisé et du dixième le moins aisé augmente.

*Analyse.* Le changement de structure professionnelle (plus de cadres, moins d’ouvriers) alimente l’idée d’une moyennisation. Mais la hausse de l’écart de revenus (polarisation) montre que les inégalités se déplacent plutôt qu’elles ne s’effacent. On évite la conclusion simple « les classes ont disparu » en distinguant structure des emplois, niveaux de vie et conscience de classe.

*Conclusion.* Les deux thèses peuvent être vraies à la fois, selon l’indicateur retenu.`,
          },
          questions: [
            ['Quel auteur défend la thèse de la moyennisation dans La Seconde Révolution française (1988) ?', ['Henri Mendras', 'Pierre Bourdieu', 'Louis Chauvel', 'Olivier Schwartz'], 0, 'Mendras décrit une société organisée en constellations autour d’une vaste constellation centrale.'],
            ['Quel auteur publie Le Destin des générations (1998) ?', ['Louis Chauvel', 'Henri Mendras', 'Camille Peugny', 'Thomas Piketty'], 0, 'Chauvel y étudie les inégalités entre générations.'],
            ['Que désigne le déclassement intergénérationnel ?', ['Occuper une position inférieure à celle de ses parents', 'Perdre son emploi pendant un mois', 'Changer de ville', 'Obtenir un diplôme supérieur à celui de ses parents'], 0, 'Peugny l’étudie dans Le Déclassement (2009).'],
            ['Quel ouvrage d’Olivier Schwartz étudie la sociabilité des ouvriers du Nord ?', ['Le Monde privé des ouvriers', 'Retour sur la condition ouvrière', 'La Misère du monde', 'Le Paysan polonais'], 0, 'Il paraît en 1990 et repose sur une enquête de terrain.'],
            ['Qui analyse la fragilisation des ouvriers de Sochaux-Montbéliard dans Retour sur la condition ouvrière (1999) ?', ['Stéphane Beaud et Michel Pialoux', 'Cartier et Masclet', 'Bourdieu et Passeron', 'Boudon et Coleman'], 0, 'Ils montrent la fracture entre ouvriers stables et jeunes précaires.'],
            ['Quel critère principal Erik Olin Wright met-il en avant ?', ['Le contrôle de différents actifs (capital, organisation, qualifications)', 'Le seul revenu', 'Le prestige professionnel', 'La région'], 0, 'Il en tire la notion de positions de classe contradictoires.'],
            ['Combien de classes la Great British Class Survey (2013) identifie-t-elle ?', ['Sept', 'Deux', 'Trois', 'Douze'], 0, 'De l’élite au précariat, à partir des capitaux économique, culturel et social.'],
            ['Que désigne la polarisation de l’emploi ?', ['Un écart croissant entre emplois très qualifiés et peu qualifiés, avec un affaiblissement des emplois intermédiaires', 'Un partage égal des emplois', 'La disparition du chômage', 'La baisse de tous les salaires'], 0, 'Elle remet en cause l’idée d’une expansion continue du milieu.'],
            ['La classe subjective désigne…', ['Le sentiment d’appartenance à une classe', 'La position mesurée par l’INSEE', 'Le revenu net', 'Le niveau de diplôme'], 0, 'Elle se distingue de la classe objective, définie par la position.'],
            ['Pour Mendras, la société française se moyennise et la constellation centrale s’élargit.', ['Vrai', 'Faux'], 0, 'C’est l’idée centrale de La Seconde Révolution française.'],
            ['La part des cadres augmente et celle des ouvriers baisse, mais l’écart de revenus entre le haut et le bas se creuse. Quelle lecture est la plus nuancée ?', ['La structure des emplois change sans que les inégalités disparaissent', 'Les classes ont disparu', 'Les inégalités baissent forcément', 'Les statistiques sont inutilisables'], 0, 'Il faut distinguer structure des emplois, niveau de vie et conscience de classe.'],
            ['Quel auteur souligne la concentration des patrimoines dans Le Capital au XXIe siècle (2013) ?', ['Thomas Piketty', 'Raymond Boudon', 'Henri Mendras', 'Howard Becker'], 0, 'Piketty analyse l’évolution du rapport entre patrimoine et revenu.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La pauvreté et l’exclusion',
          axe: 'Classes, inégalités et mobilité sociale — 2e année',
          lecon: {
            titre: 'Mesurer la pauvreté, comprendre la disqualification et la désaffiliation',
            cours: `La **pauvreté** et l’**exclusion** sont des notions voisines mais distinctes. La première renvoie d’abord à un manque de ressources ; la seconde à une rupture des liens sociaux et de l’accès aux droits. Ces notions se mesurent et se débattent.

## Mesurer la pauvreté
### La pauvreté monétaire relative
Elle se définit par rapport au niveau de vie de l’ensemble de la population. L’INSEE et Eurostat retiennent un **seuil à 60 % du niveau de vie médian** (on cite aussi 50 %). Est pauvre un ménage dont le niveau de vie est inférieur à ce seuil. Le **taux de pauvreté** est la part de la population sous le seuil.

Le **niveau de vie** est le revenu disponible du ménage divisé par le nombre d’**unités de consommation** (UC), selon l’échelle de l’OCDE modifiée : 1 UC pour le premier adulte, 0,5 UC pour toute autre personne de 14 ans ou plus, 0,3 UC pour chaque enfant de moins de 14 ans. Elle tient compte des économies d’échelle au sein d’un foyer.

*Exemple fictif.* Un couple avec deux enfants de moins de 14 ans dispose de 3 150 euros par mois. UC = 1 + 0,5 + 0,3 + 0,3 = 2,1. Niveau de vie = 3 150 / 2,1 = 1 500 euros. Si le niveau de vie médian est de 1 900 euros, le seuil à 60 % est de 1 140 euros : ce ménage n’est pas pauvre au sens monétaire.

### Autres mesures
- **Pauvreté absolue** : manque des ressources nécessaires à la satisfaction de besoins vitaux (un panier de biens essentiels).
- **Pauvreté en conditions de vie** : on compte des **privations** (retard de loyer, impossibilité de chauffer correctement, de remplacer des meubles).
- **Pauvreté subjective** : l’appréciation que les personnes portent sur leur situation.
- **Approche par les capabilités** (Amartya Sen) : la pauvreté est un manque de libertés réelles de choisir sa vie.

La pauvreté **relative** dépend de la distribution : si tous les revenus augmentent de la même proportion, le taux ne change pas.

## Définir le pauvre : Simmel
**Georg Simmel**, dans *Les Pauvres* (1907), propose une définition sociologique : le pauvre est celui qui **reçoit une assistance** ou devrait en recevoir. La pauvreté est donc définie par la **réaction sociale** : c’est une catégorie construite par la société.

## La disqualification sociale
**Serge Paugam**, dans *La Disqualification sociale* (1991), analyse l’expérience des personnes assistées. Il décrit trois phases (ou types) :
| Type | Situation |
|---|---|
| **Fragilité** | Emploi précaire, assistance ponctuelle, sentiment d’échec |
| **Dépendance** | Prise en charge régulière par l’aide sociale, statut d’assisté |
| **Rupture** | Perte des liens (travail, famille), grande marginalité |

La disqualification est un processus, pas un état : on peut en sortir ou y entrer.

## La désaffiliation
**Robert Castel**, dans *Les Métamorphoses de la question sociale* (1995), croise deux axes : l’**intégration par le travail** (stable, précaire, absent) et l’**insertion relationnelle** (forte ou isolée). Il distingue des zones d’**intégration**, de **vulnérabilité** et de **désaffiliation**. La désaffiliation (absence de travail stable et isolement relationnel) est la plus grave. Castel préfère « désaffiliation » à « exclusion », qui suggère un dehors absolu, alors qu’il s’agit d’un processus lié à la précarisation du salariat.

## Les politiques publiques
En France, le **RMI** (revenu minimum d’insertion), créé en 1988, a été remplacé par le **RSA** (revenu de solidarité active) en 2009. Ces minima sociaux articulent un revenu minimal et un accompagnement vers l’emploi. Les débats portent sur le **non-recours** aux droits, sur la stigmatisation et sur l’efficacité de l’insertion.

!> L’erreur classique : confondre pauvreté et exclusion. Une personne peut avoir peu de revenus tout en restant bien insérée, et l’inverse.

## Cas pratique
*Exemple fictif.* Une mère isolée avec un enfant de 6 ans dispose de 1 170 euros par mois. Le niveau de vie médian est de 1 900 euros.

*Calcul.* UC = 1 + 0,3 = 1,3. Niveau de vie = 1 170 / 1,3 = 900 euros. Seuil à 60 % : 1 900 × 0,6 = 1 140 euros. 900 est inférieur à 1 140 : ce ménage est pauvre au sens monétaire relatif.

*Conclusion.* L’analyse de Paugam ou de Castel compléterait ce constat en examinant l’emploi, le réseau relationnel et le rapport à l’aide sociale.`,
          },
          questions: [
            ['Quel seuil retient-on habituellement pour la pauvreté monétaire relative en France ?', ['60 % du niveau de vie médian', '60 % du niveau de vie moyen', '20 % du revenu maximal', 'Le salaire minimum exact'], 0, 'L’INSEE et Eurostat retiennent 60 % de la médiane.'],
            ['Comment calcule-t-on le niveau de vie d’un ménage ?', ['Revenu disponible divisé par le nombre d’unités de consommation', 'Revenu total multiplié par le nombre de personnes', 'Revenu net moins le loyer', 'Patrimoine divisé par l’âge'], 0, 'On tient compte de la taille et de la composition du ménage.'],
            ['Dans l’échelle de l’OCDE modifiée, combien d’UC pour un enfant de moins de 14 ans ?', ['0,3', '0,5', '1', '0,8'], 0, 'Le premier adulte compte 1, les autres personnes de 14 ans ou plus 0,5.'],
            ['Un couple avec deux enfants de moins de 14 ans représente combien d’UC ?', ['2,1', '2,5', '3', '1,6'], 0, '1 + 0,5 + 0,3 + 0,3 = 2,1.'],
            ['Un ménage de 2 UC dispose de 3 000 euros par mois. Quel est son niveau de vie ?', ['1 500 euros', '6 000 euros', '3 000 euros', '1 000 euros'], 0, '3 000 divisé par 2 donne 1 500.'],
            ['Pour Simmel, dans Les Pauvres (1907), le pauvre est défini par…', ['L’assistance qu’il reçoit ou devrait recevoir', 'Son revenu en valeur absolue', 'Son diplôme', 'Son appartenance religieuse'], 0, 'La pauvreté est une catégorie définie par la réaction sociale.'],
            ['Quels sont les trois types de la disqualification sociale selon Paugam ?', ['Fragilité, dépendance, rupture', 'Mécanique, organique, anomique', 'Primaire, secondaire, tertiaire', 'Habitus, champ, capital'], 0, 'Il décrit un processus de désaffiliation progressive des assistés.'],
            ['Quel ouvrage de Castel (1995) propose la notion de désaffiliation ?', ['Les Métamorphoses de la question sociale', 'La Disqualification sociale', 'Les Pauvres', 'Le Monde privé des ouvriers'], 0, 'Castel croise intégration par le travail et insertion relationnelle.'],
            ['Quelle situation correspond à la désaffiliation chez Castel ?', ['Absence de travail stable et isolement relationnel', 'Emploi stable et réseau fort', 'Emploi précaire et réseau fort', 'Retraite confortable'], 0, 'C’est la zone la plus critique du schéma.'],
            ['La pauvreté relative reste inchangée si tous les revenus augmentent dans la même proportion.', ['Vrai', 'Faux'], 0, 'Le seuil, défini par rapport à la médiane, augmente dans la même proportion.'],
            ['Une mère isolée avec un enfant de 6 ans dispose de 1 170 euros par mois ; seuil à 1 140 euros. Que conclure ?', ['Elle est pauvre : 1 170 / 1,3 = 900, inférieur à 1 140', 'Elle n’est pas pauvre : 1 170 dépasse 1 140', 'On ne peut rien calculer', 'Elle est pauvre car le seuil est de 1 300'], 0, 'Il faut comparer le niveau de vie par UC (900) au seuil.'],
            ['En quelle année le RSA remplace-t-il le RMI ?', ['2009', '1988', '1995', '2015'], 0, 'Le RMI avait été créé en 1988.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les inégalités scolaires',
          axe: 'Classes, inégalités et mobilité sociale — 2e année',
          lecon: {
            titre: 'Reproduction, démocratisation et mécanismes des inégalités à l’école',
            cours: `L’école promet l’égalité des chances, mais les résultats et les parcours scolaires restent liés à l’origine sociale. La sociologie de l’éducation étudie ces **inégalités** et les mécanismes qui les produisent.

## Les constats
Les enfants de cadres ont en moyenne de meilleurs résultats, redoublent moins, accèdent plus souvent aux filières générales et sélectives. Les écarts se creusent dès l’école primaire et se cumulent. Les enquêtes internationales (PISA, programme de l’OCDE depuis 2000) montrent que le lien entre origine sociale et performance est particulièrement marqué en France par rapport à plusieurs pays comparables.

## Massification et démocratisation
- **Massification** : augmentation du nombre d’élèves scolarisés, notamment dans le secondaire et le supérieur.
- **Démocratisation** : réduction des écarts entre catégories sociales dans l’accès aux filières et aux diplômes.

**Antoine Prost**, dans *L’Enseignement s’est-il démocratisé ?* (1986), montre que l’accès à l’enseignement s’est massivement ouvert, mais que les inégalités entre catégories sociales ont peu reculé au même rythme : on parle de démocratisation **quantitative** sans démocratisation **qualitative**. **Pierre Merle** parle de **démocratisation ségrégative** : l’accès progresse mais les élèves de milieux populaires sont orientés vers des filières moins valorisées.

## Les grandes explications
| Auteur | Idée centrale | Mécanisme |
|---|---|---|
| **Bourdieu et Passeron** (*Les Héritiers*, 1964 ; *La Reproduction*, 1970) | L’école reproduit les inégalités | Le **capital culturel** hérité est valorisé comme culture légitime ; **élimination différentielle** des enfants de milieux populaires |
| **Boudon** (*L’Inégalité des chances*, 1973) | Effets primaires et secondaires | À performance égale, les familles choisissent différemment selon coûts et risques perçus |
| **Basil Bernstein** | Codes linguistiques | Le **code élaboré** (langage explicite, abstrait) est valorisé par l’école, le **code restreint** (implicite, contextualisé) moins |
| **Baudelot et Establet** (*L’École capitaliste en France*, 1971) | Deux réseaux de scolarisation | Une école qui sépare dès l’origine les destins sociaux |
| **Rosenthal et Jacobson** (*Pygmalion in the Classroom*, 1968) | L’effet Pygmalion | Les attentes de l’enseignant influencent les performances de l’élève |

**Bernard Lahire** (*Culture écrite et inégalités scolaires*, 1993) montre que ce sont surtout les **modes de socialisation familiale** (rapport à l’écrit, aux règles) qui comptent, plus que la seule possession de capital culturel.

## L’effet d’établissement et la ségrégation
Les élèves de milieux défavorisés se concentrent souvent dans les mêmes établissements : la **ségrégation scolaire** reflète la ségrégation résidentielle et les stratégies de contournement de la carte scolaire. Les **effets de composition** (le niveau moyen du groupe agit sur chacun) et de **pairs** peuvent amplifier les écarts.

## Les orientations
Les décisions d’orientation (fin de troisième, choix de filière) sont un moment clé : à résultats égaux, les enfants de milieux populaires visent moins souvent les filières longues (effets secondaires de Boudon), et les familles aisées maîtrisent mieux le système (information, stratégies). Les inégalités se jouent aussi dans l’accès aux filières sélectives de l’enseignement supérieur.

## Que faire ?
Les politiques d’**éducation prioritaire** (zones d’éducation prioritaire créées en 1981), la réduction des effectifs de classe en début de scolarité, ou l’accompagnement des orientations cherchent à réduire les inégalités, avec des effets débattus.

!> L’erreur classique : expliquer les inégalités scolaires uniquement par le niveau de revenu. Les capitaux culturels, les stratégies d’orientation, les attentes des enseignants et les effets d’établissement comptent aussi.

## Cas pratique
*Exemple fictif.* À résultats égaux en troisième (même moyenne), 70 % des enfants de cadres demandent la voie générale, contre 40 % des enfants d’ouvriers. Sur 200 enfants de cadres et 200 enfants d’ouvriers, combien demandent la voie générale ?

*Calcul.* 70 % de 200 = 140 enfants de cadres ; 40 % de 200 = 80 enfants d’ouvriers. L’écart est de 30 points de pourcentage.

*Analyse.* À résultats égaux, l’écart ne tient pas aux performances : c’est un effet secondaire de l’origine sociale (Boudon), nourri par la perception des coûts, des risques et par l’information disponible.

*Conclusion.* Les inégalités se construisent à plusieurs étapes, y compris au moment des choix.`,
          },
          questions: [
            ['Quel ouvrage de 1986 interroge la démocratisation de l’enseignement ?', ['L’Enseignement s’est-il démocratisé ?', 'La Reproduction', 'L’Inégalité des chances', 'Culture écrite et inégalités scolaires'], 0, 'Antoine Prost y distingue accès élargi et inégalités persistantes.'],
            ['Que désigne la massification scolaire ?', ['L’augmentation du nombre d’élèves scolarisés', 'La réduction des inégalités sociales', 'La fermeture d’écoles', 'La baisse des effectifs'], 0, 'Elle ne garantit pas la démocratisation.'],
            ['Que désigne la démocratisation ségrégative selon Pierre Merle ?', ['L’accès progresse mais les milieux populaires restent orientés vers les filières moins valorisées', 'La suppression des filières', 'Le doublement des diplômes', 'Une école réservée aux élites'], 0, 'L’ouverture quantitative s’accompagne d’une hiérarchisation des filières.'],
            ['Quels auteurs écrivent La Reproduction (1970) ?', ['Bourdieu et Passeron', 'Baudelot et Establet', 'Boudon et Coleman', 'Prost et Merle'], 0, 'Ils y défendent l’idée d’une reproduction par l’école des inégalités culturelles.'],
            ['Qu’est-ce que l’élimination différentielle ?', ['La sortie plus précoce des enfants de milieux populaires du système scolaire', 'La suppression des examens', 'Le renvoi des enseignants', 'L’exclusion pour indiscipline'], 0, 'Les inégalités s’accumulent au fil des paliers d’orientation.'],
            ['Que sont les effets secondaires chez Boudon ?', ['Les différences de choix d’orientation à performances égales', 'Les différences de notes', 'Les effets d’un redoublement', 'Les effets de la ségrégation spatiale'], 0, 'Elles tiennent à la perception des coûts, des risques et des bénéfices.'],
            ['Quel auteur oppose code élaboré et code restreint ?', ['Basil Bernstein', 'Howard Becker', 'Émile Durkheim', 'Erving Goffman'], 0, 'Il montre que l’école valorise un langage explicite et abstrait.'],
            ['Que désigne l’effet Pygmalion ?', ['Les attentes de l’enseignant influencent les performances de l’élève', 'Le redoublement systématique', 'Un diplôme de haut niveau', 'La concentration de bons élèves'], 0, 'Rosenthal et Jacobson l’étudient en 1968.'],
            ['Que souligne Bernard Lahire dans Culture écrite et inégalités scolaires (1993) ?', ['Le rôle des modes de socialisation familiale, notamment le rapport à l’écrit', 'La seule possession de livres', 'L’absence d’influence familiale', 'Le seul effet de l’établissement'], 0, 'Il nuance l’approche par le seul capital culturel.'],
            ['La ségrégation scolaire reflète seulement la ségrégation résidentielle.', ['Vrai', 'Faux'], 1, 'Elle dépend aussi des stratégies de contournement de la carte scolaire et de l’offre des établissements.'],
            ['Sur 200 enfants d’ouvriers, 40 % demandent la voie générale. Combien ?', ['80', '40', '120', '60'], 0, '200 multiplié par 0,40 donne 80.'],
            ['À notes égales, 70 % des enfants de cadres et 40 % des enfants d’ouvriers demandent la voie générale. L’écart est de…', ['30 points de pourcentage', '70 %', '40 points', '10 points'], 0, '70 moins 40 donne 30 points.'],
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
