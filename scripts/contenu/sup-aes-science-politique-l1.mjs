// SOCIOLOGIE ET SCIENCE POLITIQUE — L1 AES (licence d’administration économique et sociale, 1re année).
// Matière `aes-science-politique`, classe « L1 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-science-politique',
  nom: 'Sociologie et science politique',

  titreMigration: 'SOCIOLOGIE ET SCIENCE POLITIQUE L1 AES — SOCIOLOGIE, POUVOIR ET ÉTAT, INSTITUTIONS COMPARÉES (3 chapitres)',

  motif: `Contenu de la matière aes-science-politique de la licence AES,
première année (classe « L1 aes »).

Trois chapitres : l’introduction à la sociologie ; l’introduction à la science politique ;
les institutions politiques comparées. Chaque chapitre : une leçon rédigée au niveau L1,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’introduction à la sociologie',
          axe: 'Sociologie et science politique — 1re année',
          lecon: {
            titre: 'Durkheim, Weber, Marx, Bourdieu : penser le social',
            cours: `La **sociologie** est la science qui étudie les faits sociaux, c’est-à-dire les manières d’agir, de penser et de sentir qui s’imposent aux individus dans une société donnée. Elle naît au XIXe siècle avec les transformations liées à l’industrialisation et à la démocratie. **Auguste Comte** invente le mot et rêve d’une « physique sociale » positiviste.

## Émile Durkheim : le fait social
Dans les *Règles de la méthode sociologique* (1895), Durkheim pose un principe : il faut **traiter les faits sociaux comme des choses**, c’est-à-dire les observer de l’extérieur, sans préjugés. Un fait social possède trois caractères : il est **général** (répandu dans une société), **extérieur** aux individus et **coercitif** (il exerce une contrainte).
- Dans *De la division du travail social* (1893), il distingue la **solidarité mécanique** (sociétés traditionnelles, où l’on se ressemble) de la **solidarité organique** (sociétés modernes, où la division du travail rend les individus interdépendants).
- Dans *Le Suicide* (1897), il montre que le taux de suicide varie selon le degré d’**intégration** et de **régulation** sociales : le suicide, acte apparemment personnel, a des causes sociales.

## Max Weber : comprendre l’action
Weber fonde une **sociologie compréhensive** : il s’agit de **comprendre le sens** que les acteurs donnent à leur action. Il distingue quatre types d’**action sociale** : rationnelle en finalité, rationnelle en valeur, affective et traditionnelle. Dans *L’Éthique protestante et l’esprit du capitalisme* (1905), il relie certaines valeurs religieuses à l’essor du capitalisme.

## Karl Marx : les classes sociales
Pour Marx, l’histoire est marquée par la **lutte des classes** ; dans le capitalisme, la bourgeoisie possède les moyens de production, le prolétariat vend sa force de travail.

## Pierre Bourdieu : reproduction et domination
Bourdieu (*Les Héritiers*, 1964 ; *La Distinction*, 1979) met en évidence la **reproduction sociale** à travers les différentes formes de **capital** :
| Capital | Exemples |
| **Économique** | Revenus, patrimoine |
| **Culturel** | Diplômes, savoirs, goûts légitimes |
| **Social** | Réseau de relations |
| **Symbolique** | Prestige, reconnaissance |

L’**habitus** désigne les dispositions durables, incorporées dès l’enfance, qui orientent les perceptions et les pratiques. Le **champ** est un espace de positions et de luttes (champ scolaire, artistique, économique).

## Socialisation, contrôle social, déviance
La **socialisation** est le processus par lequel un individu intériorise les normes et les valeurs de son groupe. La socialisation **primaire** (famille, école) précède la socialisation **secondaire** (travail, groupes d’amis). Le **contrôle social** s’exerce par des sanctions formelles (lois) et informelles (regard des autres). Howard **Becker** (*Outsiders*, 1963) montre que la **déviance** est une étiquette appliquée par le groupe à ceux qui transgressent ses règles.

## Individualisme et holisme
Le **holisme** (Durkheim) explique les phénomènes sociaux par le tout qui s’impose aux individus. L’**individualisme méthodologique** (Weber, Boudon) les explique par l’agrégation des actions individuelles.

## Les méthodes
- **Quantitatives** : questionnaires, statistiques, enquêtes sur échantillons ; elles mesurent et comparent.
- **Qualitatives** : entretiens, observation, analyse de documents ; elles décrivent les logiques d’action.

> Le sociologue ne juge pas : il explique les comportements par leurs causes sociales, sans les excuser ni les condamner.

!> L’erreur classique : opposer rigidement Durkheim et Weber. Ils étudient deux faces du social : ce qui s’impose aux individus et le sens que les individus donnent à leurs actes.

## Cas pratique
*Question.* Comment expliquer que le taux de suicide diffère selon les groupes sociaux ?

*Analyse.* Une approche durkheimienne écarte les explications purement psychologiques et compare les taux selon l’intégration (groupes religieux, familiaux, professionnels) et la régulation sociale (crises économiques, rupture des normes). Une approche wébérienne compléterait par des entretiens qui cherchent le sens que les personnes donnent à leur situation.

*Conclusion.* Les deux démarches se complètent : l’une met en évidence des régularités sociales, l’autre éclaire les motifs des acteurs.`,
          },
          questions: [
            ['Quel ouvrage de Durkheim (1895) pose que les faits sociaux doivent être traités comme des choses ?', ['Le Suicide', 'Les Règles de la méthode sociologique', 'La Distinction', 'Le Capital'], 1, 'Cet ouvrage fixe la méthode sociologique durkheimienne.'],
            ['Quels sont les caractères du fait social selon Durkheim ?', ['Général, extérieur et coercitif', 'Individuel, secret et libre', 'Rare, intérieur et subjectif', 'Naturel, héréditaire et irrationnel'], 0, 'Un fait social s’impose à l’individu de l’extérieur.'],
            ['Quelle solidarité caractérise les sociétés modernes à forte division du travail ?', ['Mécanique', 'Organique', 'Tribale', 'Religieuse'], 1, 'La solidarité organique naît de l’interdépendance des fonctions.'],
            ['Que cherche à faire la sociologie compréhensive de Weber ?', ['Mesurer le taux de suicide', 'Comprendre le sens que les acteurs donnent à leur action', 'Prédire la lutte des classes', 'Décrire les institutions'], 1, 'La compréhension du sens subjectif est au cœur de la démarche wébérienne.'],
            ['Quel type d’action sociale n’appartient pas à la typologie de Weber ?', ['Rationnelle en finalité', 'Traditionnelle', 'Affective', 'Juridique obligatoire'], 3, 'Les quatre types sont : rationnelle en finalité, rationnelle en valeur, affective et traditionnelle.'],
            ['Quel concept de Bourdieu désigne les dispositions durables incorporées dès l’enfance ?', ['Le champ', 'L’habitus', 'L’anomie', 'La plus-value'], 1, 'L’habitus oriente perceptions et pratiques de façon durable.'],
            ['Quelle forme de capital correspond aux diplômes et aux savoirs légitimes ?', ['Économique', 'Culturel', 'Social', 'Symbolique'], 1, 'Le capital culturel regroupe diplômes, savoirs et goûts légitimes.'],
            ['La socialisation primaire se déroule principalement…', ['À l’âge adulte au travail', 'Pendant l’enfance, dans la famille et à l’école', 'À la retraite', 'Seulement au sein des partis politiques'], 1, 'Elle précède la socialisation secondaire.'],
            ['Selon Howard Becker, la déviance est…', ['Une propriété naturelle d’un acte', 'Une étiquette appliquée par le groupe à ceux qui transgressent ses règles', 'Une maladie', 'Un choix purement individuel'], 1, 'Dans Outsiders (1963), il parle de théorie de l’étiquetage.'],
            ['L’individualisme méthodologique explique les phénomènes sociaux…', ['Par la contrainte du tout sur les individus', 'Par l’agrégation d’actions individuelles', 'Par la lutte des classes', 'Par la biologie'], 1, 'C’est la position de Weber et de Boudon.'],
            ['Quelle méthode relève de l’approche qualitative ?', ['Le sondage par questionnaire à grande échelle', 'L’entretien approfondi', 'Le calcul d’un taux', 'Le recensement'], 1, 'L’entretien et l’observation décrivent les logiques d’action.'],
            ['Pour Durkheim, le fait social est extérieur aux individus et exerce sur eux une contrainte.', ['Vrai', 'Faux'], 0, 'C’est un des trois caractères du fait social.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’introduction à la science politique',
          axe: 'Sociologie et science politique — 1re année',
          lecon: {
            titre: 'Pouvoir, État, régimes, élections et partis',
            cours: `La **science politique** étudie le **pouvoir** et sa légitimation, les institutions, les acteurs (partis, groupes d’intérêt, citoyens) et les comportements politiques.

## Pouvoir, autorité, légitimité
Pour **Max Weber**, le **pouvoir** est la chance d’imposer sa volonté au sein d’une relation sociale, même contre des résistances. Le pouvoir devient **autorité** lorsqu’il est reconnu comme **légitime**. Weber distingue trois types de **domination légitime** :
| Type | Fondement |
| **Traditionnelle** | Le respect de coutumes anciennes (monarchie héréditaire) |
| **Charismatique** | La confiance dans les qualités exceptionnelles d’une personne |
| **Légale-rationnelle** | La croyance dans la légalité de règles impersonnelles (État moderne, administration) |

Ne pas confondre **légalité** (conformité à la loi) et **légitimité** (acceptation par les gouvernés).

## L’État
Pour Weber, l’**État** est la communauté humaine qui revendique avec succès le **monopole de la violence physique légitime** sur un territoire. La doctrine juridique retient trois éléments constitutifs : un **territoire**, une **population** et un **pouvoir politique souverain**. L’État de droit est celui où les gouvernants sont eux-mêmes soumis au droit.

## Les régimes politiques
- La **démocratie** : le pouvoir appartient au peuple. Elle peut être **directe** (Athènes), **représentative** (les citoyens élisent des représentants) ou **semi-directe** (représentation complétée par le référendum, l’initiative populaire).
- Les régimes **autoritaires** limitent le pluralisme et les libertés.
- Les régimes **totalitaires** (Hannah Arendt) visent le contrôle total de la société par un parti unique, l’idéologie et la terreur (nazisme, stalinisme).

## Les modes de scrutin
| Mode | Principe | Exemples |
| **Majoritaire uninominal à un tour** | Le candidat arrivé en tête est élu | Élections britanniques |
| **Majoritaire à deux tours** | Majorité absolue au premier tour, sinon second tour | Législatives françaises, présidentielle |
| **Proportionnel** | Les sièges sont répartis en fonction des voix des listes | Élections européennes en France |

Les **lois de Duverger** décrivent des tendances : le scrutin majoritaire à un tour favorise le **bipartisme**, le scrutin majoritaire à deux tours un multipartisme à alliances, la proportionnelle le multipartisme.

## Partis, groupes d’intérêt, participation
Un **parti politique** vise la conquête et l’exercice du pouvoir par les élections ; un **groupe d’intérêt** (syndicat, association professionnelle) cherche à influencer les décisions sans prendre le pouvoir. La **participation** politique ne se limite pas au vote : manifestations, pétitions, militantisme. L’**abstention** est le fait de ne pas voter.

## Calcul de la plus forte moyenne (méthode d’Hondt)
On divise les voix de chaque liste par 1, 2, 3, etc., puis on attribue les sièges aux plus forts quotients.

> Un régime est démocratique par ses règles du jeu (pluralisme, libertés, alternance, élections libres), non par l’autoproclamation de ses dirigeants.

!> L’erreur classique : confondre légalité et légitimité. Un pouvoir peut être légal sans être accepté, ou accepté sans être strictement légal.

## Cas pratique
*Données.* Cinq sièges sont à pourvoir. Résultats : liste A 45 000 voix, liste B 30 000 voix, liste C 12 000 voix.

*Quotients.* A : 45 000, 22 500, 15 000, 11 250. B : 30 000, 15 000, 10 000. C : 12 000, 6 000.

*Attribution.* Les cinq plus forts quotients : 45 000 (A), 30 000 (B), 22 500 (A), 15 000 (A), 15 000 (B). La liste A obtient **3 sièges**, la liste B **2**, la liste C **0**. Avec six sièges, le sixième quotient (12 000) irait à C.

*Conclusion.* La proportionnelle à la plus forte moyenne (méthode d’Hondt) favorise les grandes listes ; le mode de scrutin n’est pas neutre.`,
          },
          questions: [
            ['Selon Max Weber, l’État revendique…', ['Le monopole de la violence physique légitime', 'Le monopole de la monnaie', 'Le monopole de la religion', 'Le monopole de l’éducation'], 0, 'C’est sa définition classique de l’État moderne.'],
            ['Quels sont les trois types de domination légitime de Weber ?', ['Traditionnelle, charismatique, légale-rationnelle', 'Monarchique, républicaine, populaire', 'Politique, économique, religieuse', 'Militaire, civile, judiciaire'], 0, 'Chaque type se fonde sur un principe de légitimité différent.'],
            ['Un pouvoir fondé sur la croyance dans la légalité de règles impersonnelles relève de la domination…', ['Traditionnelle', 'Charismatique', 'Légale-rationnelle', 'Patriarcale'], 2, 'C’est la forme de l’administration moderne.'],
            ['Quelle expression désigne une démocratie où le peuple élit des représentants mais vote aussi par référendum ?', ['Démocratie directe', 'Démocratie semi-directe', 'Démocratie totalitaire', 'Monarchie parlementaire'], 1, 'La démocratie semi-directe combine représentation et procédures de démocratie directe.'],
            ['Quels sont les éléments constitutifs de l’État selon la doctrine juridique ?', ['Territoire, population, pouvoir politique souverain', 'Armée, monnaie, justice', 'Constitution, parlement, gouvernement', 'Nation, langue, religion'], 0, 'Ce sont les trois éléments classiquement retenus.'],
            ['Avec la méthode d’Hondt, cinq sièges et les listes A (45 000), B (30 000), C (12 000), combien de sièges revient à A ?', ['2', '3', '4', '5'], 1, 'A obtient les quotients 45 000, 22 500 et 15 000 parmi les cinq plus forts.'],
            ['Avec ces mêmes résultats, combien de sièges revient à la liste C pour cinq sièges ?', ['0', '1', '2', '3'], 0, 'Le premier quotient de C est 12 000, inférieur aux cinq quotients retenus.'],
            ['Quel mode de scrutin est utilisé pour les élections législatives françaises ?', ['Majoritaire uninominal à deux tours', 'Proportionnel intégral', 'Tirage au sort', 'Scrutin indirect'], 0, 'Les députés sont élus par circonscription au scrutin majoritaire à deux tours.'],
            ['Selon la loi de Duverger, quel système tend à favoriser le bipartisme ?', ['La proportionnelle', 'Le scrutin majoritaire à un tour', 'Le tirage au sort', 'Le scrutin indirect'], 1, 'Le scrutin uninominal à un tour pousse au vote utile et à deux grands partis.'],
            ['Quelle différence essentielle entre un parti et un groupe d’intérêt ?', ['Le parti cherche à conquérir le pouvoir par les élections', 'Le parti n’a pas de militants', 'Le groupe d’intérêt présente toujours des candidats', 'Il n’y en a aucune'], 0, 'Le groupe d’intérêt influence les décisions sans chercher à gouverner.'],
            ['Légalité et légitimité désignent la même chose.', ['Vrai', 'Faux'], 1, 'La légalité renvoie à la conformité à la loi, la légitimité à l’acceptation par les gouvernés.'],
            ['Quel auteur a analysé les régimes totalitaires dans Les Origines du totalitarisme ?', ['Hannah Arendt', 'Émile Durkheim', 'Max Weber', 'Pierre Bourdieu'], 0, 'Hannah Arendt y étudie nazisme et stalinisme.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les institutions politiques comparées',
          axe: 'Sociologie et science politique — 1re année',
          lecon: {
            titre: 'Régimes parlementaire, présidentiel, semi-présidentiel et fédéralisme',
            cours: `Comparer les institutions permet de repérer des **modèles** et de comprendre la relation entre l’**exécutif** (gouvernement, chef de l’État) et le **législatif** (Parlement). Le critère décisif est la **séparation des pouvoirs** : souple ou stricte.

## Le régime parlementaire
Les pouvoirs sont **séparés mais collaborent**. Le Gouvernement est **responsable devant le Parlement** (motion de censure, question de confiance), et l’exécutif peut parfois **dissoudre** la chambre basse. L’exécutif est dualiste : un chef de l’État (monarque ou président peu actif) et un chef de gouvernement.
- **Royaume-Uni** : monarchie parlementaire. Le Premier ministre, chef du parti ayant la majorité à la **Chambre des communes** (650 sièges, élus au scrutin uninominal à un tour), gouverne. Le monarque a un rôle symbolique.
- Les régimes parlementaires reposent souvent sur une majorité stable ; le bipartisme britannique la favorise.

## Le régime présidentiel
La séparation des pouvoirs est **stricte** : le président est à la fois chef de l’État et du gouvernement, élu **indépendamment** du Parlement.
- **États-Unis** : le président est élu pour quatre ans par un **collège de grands électeurs** (538, il faut en obtenir 270 pour l’emporter). Le **Congrès** compte deux chambres : la **Chambre des représentants** (435 membres) et le **Sénat** (100 membres, deux par État). Le président ne peut **dissoudre** le Congrès, et le Congrès ne peut le renverser par une motion de censure ; seule la procédure d’**impeachment** (mise en accusation) permet sa destitution pour des fautes graves. Les ministres sont des « secrétaires » nommés par le président, non responsables devant le Congrès.
- Des **freins et contrepoids** (checks and balances) limitent les abus : veto présidentiel, approbation du Sénat pour les nominations, contrôle de constitutionnalité par la Cour suprême.

## Le régime semi-présidentiel
Il combine un président élu au **suffrage universel direct**, doté de pouvoirs réels, et un gouvernement **responsable devant le Parlement**. La **France** de la Ve République en est l’exemple le plus connu (voir cours de droit constitutionnel) ; on peut citer aussi le Portugal. Les périodes de **cohabitation** montrent la tension entre les deux légitimités.

## Le régime d’assemblée ou directorial
En **Suisse**, le pouvoir exécutif est exercé collégialement par le **Conseil fédéral** de sept membres élus par l’Assemblée fédérale ; la présidence de la Confédération tourne chaque année. Le gouvernement ne peut être renversé ni dissoudre le Parlement. La démocratie y est semi-directe : référendums et initiatives populaires.

## État unitaire et État fédéral
- Dans un **État unitaire** (France), il n’existe qu’un seul pouvoir politique et un seul ordre juridique, même s’il y a décentralisation.
- Dans un **État fédéral** (Allemagne, États-Unis, Suisse), les entités fédérées (Länder, États, cantons) disposent d’une autonomie constitutionnelle et participent à la décision fédérale par la seconde chambre.

## L’Allemagne
La République fédérale d’Allemagne est un régime parlementaire fédéral : le **Bundestag** élit le **chancelier**, chef du gouvernement ; le **président fédéral** a un rôle surtout protocolaire ; le **Bundesrat** représente les **Länder**. La Loi fondamentale (1949) prévoit la **motion de censure constructive** (article 67) : le Bundestag ne peut renverser le chancelier qu’en élisant simultanément un successeur, ce qui évite les crises de type Weimar.

> Le classement ne se fait pas sur l’étiquette (« république », « monarchie »), mais sur la manière dont exécutif et législatif se contrôlent.

!> L’erreur classique : qualifier de présidentiel un régime où le président est élu au suffrage direct. Si le gouvernement est responsable devant le Parlement, le régime est semi-présidentiel, non présidentiel.

## Cas pratique
*Question.* Classer l’Allemagne, les États-Unis et la France.

*Analyse.* Allemagne : exécutif dualiste, chancelier élu par le Bundestag, responsable devant lui, régime parlementaire fédéral. États-Unis : président élu indirectement, indépendant du Congrès, non renversable (sauf impeachment), régime présidentiel fédéral. France : président élu au suffrage direct et gouvernement responsable devant l’Assemblée nationale, régime semi-présidentiel, État unitaire.

*Conclusion.* Le critère de la responsabilité du gouvernement devant le Parlement sépare les modèles.`,
          },
          questions: [
            ['Dans un régime parlementaire, le gouvernement est…', ['Indépendant du Parlement', 'Responsable devant le Parlement', 'Désigné par tirage au sort', 'Élu directement par le peuple'], 1, 'La responsabilité du gouvernement devant le Parlement est le critère du régime parlementaire.'],
            ['Quel régime caractérise le Royaume-Uni ?', ['Présidentiel', 'Parlementaire (monarchie parlementaire)', 'Semi-présidentiel', 'Directorial'], 1, 'Le gouvernement britannique est responsable devant la Chambre des communes.'],
            ['Combien de grands électeurs faut-il obtenir pour être élu président des États-Unis ?', ['218', '270', '435', '538'], 1, 'Il y a 538 grands électeurs ; la majorité absolue est de 270.'],
            ['Quelles sont les deux chambres du Congrès américain ?', ['Chambre des communes et Chambre des lords', 'Bundestag et Bundesrat', 'Chambre des représentants et Sénat', 'Conseil fédéral et Conseil des États'], 2, 'Le Congrès est composé de la Chambre des représentants et du Sénat.'],
            ['Le président américain peut-il dissoudre le Congrès ?', ['Oui, après consultation', 'Oui, une fois par mandat', 'Non, la séparation des pouvoirs est stricte', 'Oui, avec l’accord du Sénat'], 2, 'Il n’existe pas de dissolution dans un régime présidentiel.'],
            ['Qui élit le chancelier en Allemagne ?', ['Le peuple au suffrage direct', 'Le Bundestag', 'Le Bundesrat', 'Le président fédéral seul'], 1, 'Le chancelier est élu par le Bundestag.'],
            ['Que signifie la motion de censure constructive allemande ?', ['Le Bundestag ne peut renverser le chancelier qu’en élisant un successeur', 'Le chancelier peut dissoudre le Bundestag à tout moment', 'La motion exige l’unanimité', 'Elle est votée par les Länder'], 0, 'Elle assure la stabilité du gouvernement.'],
            ['Quelle institution représente les Länder au niveau fédéral allemand ?', ['Le Bundestag', 'Le Bundesrat', 'La Cour constitutionnelle', 'Le président fédéral'], 1, 'Le Bundesrat est la chambre des Länder.'],
            ['Comment l’exécutif est-il organisé en Suisse ?', ['Un président tout-puissant', 'Un Conseil fédéral collégial de sept membres', 'Un roi', 'Un chancelier élu au suffrage direct'], 1, 'Le Conseil fédéral est élu par l’Assemblée fédérale.'],
            ['Un régime où un président élu au suffrage universel direct cohabite avec un gouvernement responsable devant le Parlement est…', ['Présidentiel', 'Semi-présidentiel', 'D’assemblée', 'Totalitaire'], 1, 'C’est la définition du semi-présidentialisme (France).'],
            ['Un État fédéral se caractérise par…', ['Une autonomie constitutionnelle des entités fédérées', 'Un pouvoir unique et centralisé sans partage', 'L’absence de constitution', 'Un roi héréditaire'], 0, 'Les entités fédérées disposent de compétences propres garanties par la constitution.'],
            ['Aux États-Unis, la destitution du président se fait par la procédure d’impeachment.', ['Vrai', 'Faux'], 0, 'Elle est prévue pour les fautes graves et ne relève pas d’une simple motion de censure.'],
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
