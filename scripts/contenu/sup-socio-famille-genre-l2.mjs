// FAMILLE ET GENRE — L2 SOCIO (licence de sociologie, 2e année).
// Matière `socio-famille-genre`, classe « L2 socio ». Les trois titres de chapitres sont la clé
// en base : un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-famille-genre',
  nom: 'Famille et genre',

  titreMigration: 'FAMILLE ET GENRE L2 SOCIO — COUPLE, TÂCHES DOMESTIQUES, ÂGES DE LA VIE (3 chapitres)',

  motif: `Contenu de la matière socio-famille-genre de la licence de sociologie,
deuxième année (classe « L2 socio »).

Trois chapitres : le couple et la conjugalité ; le partage des tâches domestiques ; les âges de la vie.
Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le couple et la conjugalité',
          axe: 'Famille et genre — 2e année',
          lecon: {
            titre: 'Choisir son conjoint, faire couple, se séparer : de l’institution à la relation',
            cours: `Le couple est à la fois une relation intime et une institution. La sociologie étudie comment on se met en couple, comment le couple se construit au quotidien et comment les formes de conjugalité se sont transformées.

## Le choix du conjoint et l’homogamie
En 1959, l’INED mène une enquête dirigée par **Alain Girard**, publiée dans *Le Choix du conjoint* (1964) : les conjoints se ressemblent selon l’âge, le milieu social, le diplôme, le lieu de résidence. Cette tendance à s’unir avec une personne de caractéristiques proches s’appelle l’**homogamie**, à l’opposé de l’**hypergamie** (union avec un conjoint de position supérieure, notamment pour les femmes) et de l’**hypogamie**.

L’homogamie s’explique par :
- les **lieux de rencontre** (école, travail, quartier, loisirs) qui sont socialement ségrégués ;
- la **socialisation** commune (goûts, valeurs) qui crée des affinités ;
- les **pressions familiales** et les contraintes normatives.

Michel Bozon et François Héran (*La Formation du couple*, 2006) montrent comment les lieux de rencontre évoluent (diminution des bals et du voisinage, essor des études, du travail, des rencontres entre amis, puis des sites et applications). Marie Bergström (*La Toile des sentiments*, 2019) étudie les rencontres en ligne : elles élargissent le choix mais n’effacent pas l’homogamie.

## Du mariage institution au couple « relation »
Autrefois, le mariage était un arrangement entre familles, souvent pour transmettre un patrimoine. Au XXe siècle s’impose le **mariage d’amour**, puis des unions libres. **Anthony Giddens** (*La Transformation de l’intimité*, 1992) décrit l’**amour confluent** et la **relation pure** : un couple qui dure tant que chacun en retire satisfaction. **François de Singly** (*Le Soi, le couple et la famille*, 1996) parle d’une individualisation de la vie conjugale : chacun veut à la fois vivre en couple et rester soi-même.

## La vie quotidienne du couple
**Jean-Claude Kaufmann** (*La Trame conjugale*, 1992) montre que le couple se construit par de petits gestes : le linge, les habitudes, les tâches quotidiennes forment une trame qui produit des **habitudes communes**, mais aussi des tensions et des inégalités. Dans *Sociologie du couple* (1993), il présente la conjugalité comme l’articulation d’un « nous » et de chaque « je ».

## Les cadres juridiques
- 1975 : loi sur le **divorce** (11 juillet 1975), qui instaure notamment le divorce par consentement mutuel et le divorce pour rupture de la vie commune ;
- 1999 : le **PACS** (loi du 15 novembre 1999), contrat entre deux personnes, de sexe différent ou de même sexe ;
- 2013 : le **mariage pour tous** (loi du 17 mai 2013) ouvre le mariage aux couples de même sexe ;
- 2017 : le divorce par consentement mutuel sans passage devant le juge (acte d’avocats) est entré en vigueur le 1er janvier 2017.

Les formes se diversifient : cohabitation hors mariage, couples non cohabitants (*living apart together*), familles recomposées. Le mariage est de plus en plus tardif et moins systématique, tandis que la séparation devient plus fréquente.

## Inégalités dans le couple
La conjugalité reste traversée par des rapports de genre : écarts d’âge (les hommes sont plus souvent plus âgés), asymétries de revenus, de temps libre, et dans les tâches domestiques (chapitre suivant).

!> L’erreur classique : opposer « mariage de raison d’autrefois » et « mariage d’amour d’aujourd’hui » comme si l’amour ne devait rien au milieu social. Le sentiment amoureux se développe dans des cadres sociaux qui orientent les rencontres.

## Cas pratique
*Exemple fictif.* Sur 100 couples d’une enquête, le diplôme de la conjointe et celui du conjoint sont identiques dans 56 cas ; la femme est plus diplômée dans 14 cas ; l’homme est plus diplômé dans 30 cas.

*Calcul.* Taux d’homogamie de diplôme = 56 / 100 = 56 %. Hypergamie féminine (la femme épouse un homme plus diplômé) = 30 %. Hypogamie = 14 %.

*Analyse.* L’homogamie domine, mais l’écart entre 30 % et 14 % montre une asymétrie de genre dans le choix du conjoint (même si, dans la réalité, cette asymétrie tend à se réduire à mesure que les femmes accèdent davantage aux études supérieures).

*Conclusion.* Le choix du conjoint reste socialement structuré.`,
          },
          questions: [
            ['Quel auteur dirige l’enquête de 1959 publiée dans Le Choix du conjoint (1964) ?', ['Alain Girard', 'Jean-Claude Kaufmann', 'François de Singly', 'Anthony Giddens'], 0, 'L’enquête de l’INED montre l’homogamie des couples.'],
            ['Que désigne l’homogamie ?', ['L’union entre personnes de caractéristiques sociales proches', 'L’union entre personnes de même sexe', 'L’union sans mariage', 'La séparation du couple'], 0, 'Elle concerne l’âge, le milieu, le diplôme, la résidence.'],
            ['Quel ouvrage de Kaufmann (1992) étudie la construction du couple par les gestes quotidiens ?', ['La Trame conjugale', 'La Transformation de l’intimité', 'Le Choix du conjoint', 'La Formation du couple'], 0, 'Le linge et les habitudes forment la trame du couple.'],
            ['Quel sociologue décrit l’amour confluent et la relation pure ?', ['Anthony Giddens', 'Pierre Bourdieu', 'Émile Durkheim', 'Max Weber'], 0, 'Il publie La Transformation de l’intimité en 1992.'],
            ['Quel est le thème du livre de François de Singly Le Soi, le couple et la famille (1996) ?', ['L’individualisation de la vie conjugale', 'La domination charismatique', 'Les classes sociales', 'La mobilité scolaire'], 0, 'Chacun veut à la fois vivre en couple et rester soi-même.'],
            ['En quelle année est créé le PACS ?', ['1999', '1975', '2013', '2017'], 0, 'La loi date du 15 novembre 1999.'],
            ['La loi ouvrant le mariage aux couples de même sexe date de…', ['2013', '1999', '1975', '2004'], 0, 'Il s’agit de la loi du 17 mai 2013.'],
            ['Que désigne l’hypergamie féminine ?', ['Une femme s’unit à un homme de position supérieure', 'Une femme s’unit à un homme de même position', 'Une union non cohabitante', 'Un remariage'], 0, 'À l’inverse, l’hypogamie désigne l’union avec un conjoint de position inférieure.'],
            ['Quelle est l’une des explications de l’homogamie ?', ['Les lieux de rencontre sont socialement ségrégués', 'La loi impose l’homogamie', 'Le hasard pur', 'La disparition des classes'], 0, 'Les lieux de sociabilité réunissent des personnes de milieux proches.'],
            ['Les rencontres en ligne ont totalement supprimé l’homogamie.', ['Vrai', 'Faux'], 1, 'Elles élargissent le choix mais l’homogamie subsiste.'],
            ['Sur 100 couples, 56 sont homogames pour le diplôme et 30 sont hypergames pour la femme. Combien de cas restent ?', ['14', '44', '30', '86'], 0, '100 − 56 − 30 = 14 couples où la femme est plus diplômée.'],
            ['Qu’est-ce qu’un couple « non cohabitant » ?', ['Un couple dont les partenaires vivent dans des logements séparés', 'Un couple marié', 'Un couple séparé', 'Un couple sans enfants'], 0, 'On parle de living apart together.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le partage des tâches domestiques',
          axe: 'Famille et genre — 2e année',
          lecon: {
            titre: 'Travail domestique, double journée et charge mentale',
            cours: `Les **tâches domestiques** (ménage, repas, linge, courses, soins aux enfants, gestion administrative) sont un travail, même s’il n’est pas rémunéré. Leur répartition entre conjoints est un des révélateurs les plus nets des inégalités de genre.

## Concepts essentiels
- **Travail domestique** : ensemble des activités non rémunérées de production de biens et de services pour le foyer. On y inclut le **travail parental** (soins, éducation, accompagnement des enfants).
- **Division sexuée du travail** : répartition des activités entre hommes et femmes, avec une assignation prioritaire des femmes à la sphère domestique et des hommes à la sphère professionnelle (notion travaillée notamment par **Danièle Kergoat**).
- **Double journée** (ou **double présence**, **Monique Haicault**, 1984) : cumul d’un emploi et du travail domestique, qui touche surtout les femmes. **Arlie Hochschild**, dans *The Second Shift* (1989), parle de « seconde journée ».
- **Charge mentale** : travail d’anticipation, d’organisation et de planification (penser aux rendez-vous, aux courses, aux vêtements), qui repose plus souvent sur les femmes. Le terme est lié à l’analyse de Monique Haicault (1984), puis largement diffusé après 2017.
- **Mode de production domestique** : analyse de **Christine Delphy** (*L’Ennemi principal*, 1970) : le travail domestique des femmes est exploité dans le mariage, ce qui fonde un rapport de classes entre hommes et femmes.

## Ce que disent les enquêtes
Les enquêtes « Emploi du temps » de l’INSEE (notamment celles de 1985-1986, 1998-1999 et 2009-2010) montrent que :
- les femmes assurent la **majorité** du travail domestique, même lorsqu’elles travaillent à temps plein ;
- l’écart s’est réduit depuis les années 1980, surtout parce que les femmes font moins de tâches domestiques, plus que parce que les hommes en font beaucoup plus ;
- les tâches sont **sexuées** : les femmes font plus souvent les tâches répétitives et quotidiennes (linge, ménage, cuisine, soins aux enfants), les hommes plus souvent les tâches occasionnelles (bricolage, jardinage, voiture) ;
- la naissance d’un enfant **accroît** les écarts.

## Explications
| Théorie | Idée | Limite |
|---|---|---|
| **Ressources relatives** | Qui a le plus de ressources (revenu, diplôme) négocie une part moindre | Les femmes plus diplômées ou mieux payées font souvent encore plus que leur conjoint |
| **Disponibilité temporelle** | Qui travaille moins à l’extérieur en fait plus à la maison | Reste un écart à temps de travail égal |
| **Socialisation de genre / normes** | Les rôles appris dès l’enfance orientent l’idée du « normal » | Peut sous-estimer les négociations |
| **Rapports sociaux de sexe** (Delphy, Kergoat) | Un système de domination qui assigne le travail domestique aux femmes | Doit expliquer les variations selon les milieux |

**Jean-Claude Kaufmann** (*La Trame conjugale*, 1992) observe que l’inégalité résiste par des **micro-décisions** quotidiennes : à travers le linge, il montre que les gestes répétés, souvent faits sans en parler, installent des habitudes qui s’imposent ensuite comme évidentes.

## Délégation et externalisation
Quand les ménages aisés **externalisent** le travail domestique (aides ménagères, garde d’enfants), ils en transfèrent la charge à d’autres femmes, souvent précaires, ce qui déplace l’inégalité de genre vers des inégalités de classe.

## Politiques publiques
Les congés parentaux (en France, la réforme de 2021 a porté le congé de paternité et d’accueil de l’enfant à 25 jours, dont 4 obligatoires, qui s’ajoutent aux 3 jours de congé de naissance), les modes de garde et la fiscalité jouent sur le partage. Les effets sont lents.

!> L’erreur classique : mesurer l’égalité au seul temps passé. Il faut aussi compter la nature des tâches (quotidiennes ou occasionnelles) et la charge mentale.

## Cas pratique
*Exemple fictif.* Dans un couple, la conjointe consacre 3 h 30 par jour au travail domestique, le conjoint 1 h 30.

*Calcul.* Total = 5 h. Part de la conjointe = 3,5 / 5 = 70 %. Part du conjoint = 30 %. Écart = 2 heures par jour, soit 14 heures par semaine.

*Analyse.* Même si les deux travaillent à plein temps, la répartition est inégale. Selon la théorie des ressources relatives, on s’attendrait à un partage plus équilibré si la conjointe gagnait davantage ; selon l’approche par les normes de genre, l’inégalité persiste malgré le revenu.

*Conclusion.* L’inégalité tient autant à la nature des tâches et aux normes qu’au temps disponible.`,
          },
          questions: [
            ['Que désigne la double journée ?', ['Le cumul d’un emploi et du travail domestique', 'Deux emplois à temps plein', 'Un congé parental de deux jours', 'Deux jours de repos'], 0, 'Elle touche surtout les femmes.'],
            ['Quel ouvrage d’Arlie Hochschild (1989) décrit la « seconde journée » ?', ['The Second Shift', 'La Trame conjugale', 'L’Ennemi principal', 'Asiles'], 0, 'Hochschild y étudie le travail domestique des couples à deux emplois.'],
            ['Quelle auteure analyse le travail domestique dans L’Ennemi principal (1970) ?', ['Christine Delphy', 'Danièle Kergoat', 'Monique Haicault', 'Marie Bergström'], 0, 'Elle parle de mode de production domestique.'],
            ['Que désigne la charge mentale ?', ['Le travail d’anticipation, d’organisation et de planification du foyer', 'La fatigue au travail', 'Un trouble psychologique', 'Une dette'], 0, 'Elle repose plus souvent sur les femmes.'],
            ['Quelle est la répartition typique des tâches selon les enquêtes ?', ['Les femmes font plus souvent les tâches quotidiennes, les hommes les occasionnelles', 'Les hommes font tout', 'Le partage est strictement égal', 'Les femmes font uniquement le bricolage'], 0, 'Linge, ménage et cuisine pour les unes ; bricolage et jardinage pour les autres.'],
            ['Que dit la théorie des ressources relatives ?', ['Qui a plus de ressources négocie une part moindre de travail domestique', 'Chacun fait la moitié', 'Les ressources n’ont aucun effet', 'Les femmes doivent toujours faire plus'], 0, 'Elle ne rend pas compte de tous les cas.'],
            ['Un couple : 3 h 30 de travail domestique pour la conjointe, 1 h 30 pour le conjoint. Quelle est la part de la conjointe ?', ['70 %', '30 %', '50 %', '35 %'], 0, '3,5 divisé par 5 donne 0,70.'],
            ['Quel est l’effet de la naissance d’un enfant selon les enquêtes ?', ['Elle accroît les écarts entre conjoints', 'Elle les supprime', 'Elle n’a aucun effet', 'Elle inverse les rôles'], 0, 'Le travail parental s’ajoute et se répartit inégalement.'],
            ['Qu’implique l’externalisation du travail domestique par les ménages aisés ?', ['Elle déplace la charge vers d’autres femmes, souvent précaires', 'Elle supprime le travail domestique', 'Elle est gratuite', 'Elle réduit les inégalités de classe'], 0, 'Les inégalités de genre deviennent aussi des inégalités de classe.'],
            ['L’écart de travail domestique entre femmes et hommes a totalement disparu.', ['Vrai', 'Faux'], 1, 'Il s’est réduit mais subsiste.'],
            ['Quelle auteure utilise l’expression « double présence » en 1984 ?', ['Monique Haicault', 'Christine Delphy', 'Arlie Hochschild', 'Danièle Kergoat'], 0, 'Elle l’emploie pour décrire la gestion simultanée de l’emploi et du foyer.'],
            ['Pourquoi mesurer seulement le temps passé est-il insuffisant ?', ['Il ignore la nature des tâches et la charge mentale', 'Le temps est impossible à mesurer', 'Les tâches sont toutes identiques', 'Il favorise les hommes'], 0, 'Deux heures de ménage quotidien et deux heures de bricolage occasionnel ne pèsent pas pareil.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les âges de la vie',
          axe: 'Famille et genre — 2e année',
          lecon: {
            titre: 'Enfance, jeunesse, âge adulte, vieillesse : des catégories construites',
            cours: `Les **âges de la vie** (enfance, adolescence, jeunesse, âge adulte, vieillesse) paraissent naturels. La sociologie montre qu’ils sont des **constructions sociales** : leurs limites, leurs significations et leurs droits varient selon les époques, les sociétés et les groupes.

## L’enfance : une invention ?
**Philippe Ariès**, historien, soutient dans *L’Enfant et la vie familiale sous l’Ancien Régime* (1960) que le « **sentiment de l’enfance** » (reconnaître à l’enfant une spécificité, le protéger, l’éduquer) se développe à partir du XVIIe siècle, avec la famille moderne et l’école. Sa thèse est discutée par d’autres historiens, qui relèvent des attentions envers l’enfant bien antérieures, mais elle a ouvert le champ.

## Les rites de passage
**Arnold Van Gennep** (*Les Rites de passage*, 1909) décrit comment les sociétés marquent le passage d’un statut à un autre par un schéma en trois phases : **séparation**, **marge** (état intermédiaire), **agrégation** (réintégration dans un nouveau statut). Mariage, baptême, initiation en sont des exemples. Dans les sociétés contemporaines, les passages sont moins ritualisés et plus étalés dans le temps.

## La jeunesse : « un mot »
**Pierre Bourdieu**, dans un entretien de 1978 repris sous le titre « La jeunesse n’est qu’un mot », estime que la frontière entre les âges est un enjeu de lutte entre générations et que « les jeunes » forment un ensemble très hétérogène (un étudiant et un jeune ouvrier du même âge n’ont pas les mêmes conditions de vie).

**Olivier Galland** (*Sociologie de la jeunesse*) décrit l’**allongement de la jeunesse** et la dissociation des **seuils** de l’entrée dans la vie adulte : fin des études, premier emploi stable, départ du domicile parental, mise en couple, naissance d’un enfant. Leur ordre, autrefois assez fixe, se brouille : on peut travailler avant de quitter ses parents, ou vivre en couple avant d’avoir un emploi stable. Les inégalités sociales pèsent sur ces parcours : les jeunes de milieux populaires entrent plus tôt dans la vie active, mais dans des emplois plus précaires.

## Parcours de vie, cohortes et générations
- Le **parcours de vie** (*life course*, Glen Elder) étudie la succession des positions et des transitions d’une vie, dans leur contexte historique.
- Une **cohorte** regroupe des individus nés la même année (ou la même période) : c’est une catégorie statistique.
- Une **génération** est une cohorte qui a partagé des expériences historiques marquantes. **Karl Mannheim** (*Le Problème des générations*, 1928) distingue la **situation de génération** (appartenir à une même période de naissance) et l’**unité de génération** (partager une manière d’interpréter les mêmes événements). **Claudine Attias-Donfut** (*Sociologie des générations*, 1988) étudie les transferts entre générations.

On distingue **effet d’âge** (lié à l’âge), **effet de génération** (lié à l’époque de naissance) et **effet de période** (lié au moment de la mesure).

## La vieillesse
La **retraite** crée un nouvel âge de la vie à partir du XXe siècle (en France, système de retraites par répartition étendu après 1945). **Anne-Marie Guillemard**, dans *Le Déclin du social* (1986), étudie les politiques de la vieillesse. Les premières universités du troisième âge apparaissent dans les années 1970 (Toulouse, 1973, autour de Pierre Vellas). En gérontologie, on oppose la théorie du **désengagement** (Cumming et Henry, *Growing Old*, 1961 : le retrait progressif est un processus normal) et la théorie de l’**activité** (rester actif favorise un bon vieillissement). Les inégalités de santé, de revenus et de patrimoine entre retraités sont fortes.

!> L’erreur classique : traiter un âge comme une donnée biologique. Le même âge n’a pas la même signification selon le sexe, le milieu social, l’époque et le pays.

## Cas pratique
*Exemple fictif.* Deux personnes de 25 ans : Inès, étudiante en master, vit chez ses parents, sans emploi stable ; Karim, ouvrier depuis sept ans, est locataire, en couple, et père d’un enfant.

*Analyse.* Même âge, mais seuils franchis très différents : Karim a franchi la fin des études, l’emploi, la décohabitation, la conjugalité, la parentalité ; Inès n’en a franchi aucun : elle est encore en études. On voit que « jeunesse » n’a pas le même sens selon le milieu et le parcours.

*Conclusion.* Bourdieu a raison de souligner l’hétérogénéité de la jeunesse : l’âge ne suffit pas à définir une position sociale.`,
          },
          questions: [
            ['Quel auteur publie L’Enfant et la vie familiale sous l’Ancien Régime (1960) ?', ['Philippe Ariès', 'Arnold Van Gennep', 'Karl Mannheim', 'Olivier Galland'], 0, 'Il y avance la thèse du sentiment de l’enfance.'],
            ['Quelles sont les trois phases d’un rite de passage selon Van Gennep ?', ['Séparation, marge, agrégation', 'Naissance, mariage, mort', 'Initiation, sanction, oubli', 'Adaptation, but, intégration'], 0, 'Il publie Les Rites de passage en 1909.'],
            ['Quelle formule est associée à Bourdieu sur la jeunesse ?', ['« La jeunesse n’est qu’un mot »', '« Les faits sociaux sont des choses »', '« L’homme est un loup pour l’homme »', '« L’enfer, c’est les autres »'], 0, 'Il souligne l’hétérogénéité des jeunes et les luttes entre générations.'],
            ['Quel auteur étudie l’allongement de la jeunesse et les seuils d’entrée dans la vie adulte ?', ['Olivier Galland', 'Raymond Boudon', 'Howard Becker', 'Philippe Ariès'], 0, 'Fin des études, emploi, départ du domicile, couple, enfant.'],
            ['Quel auteur distingue situation de génération et unité de génération ?', ['Karl Mannheim', 'Émile Durkheim', 'Arlie Hochschild', 'Erving Goffman'], 0, 'Il publie Le Problème des générations en 1928.'],
            ['Qu’est-ce qu’une cohorte ?', ['Un ensemble d’individus nés la même année ou la même période', 'Un groupe d’amis', 'Un type de famille', 'Une classe sociale'], 0, 'C’est une catégorie statistique ; la génération y ajoute l’expérience partagée.'],
            ['Que désigne un effet de génération ?', ['Un effet lié à l’époque de naissance', 'Un effet lié à l’âge', 'Un effet lié à la date de la mesure', 'Un effet du hasard'], 0, 'L’effet d’âge, de génération et de période doivent être distingués.'],
            ['Quelle théorie gérontologique voit dans le retrait progressif un processus normal ?', ['La théorie du désengagement', 'La théorie de l’activité', 'La théorie des capabilités', 'La théorie de l’étiquetage'], 0, 'Elle est proposée par Cumming et Henry (1961).'],
            ['Où apparaissent en 1973 les premières universités du troisième âge, autour de Pierre Vellas ?', ['À Toulouse', 'À Paris', 'À Lyon', 'À Bordeaux'], 0, 'Elles se multiplient ensuite dans les années 1970.'],
            ['La jeunesse a le même sens pour tous les jeunes du même âge.', ['Vrai', 'Faux'], 1, 'Les conditions de vie diffèrent selon le milieu, le sexe, les études.'],
            ['Deux jeunes de 25 ans : l’un ouvrier, en couple et père ; l’autre étudiant chez ses parents. Quel constat ?', ['Ils n’ont pas franchi les mêmes seuils de la vie adulte', 'Ils ont exactement le même statut', 'L’âge suffit à les définir', 'L’un n’est pas jeune'], 0, 'Les seuils s’enchaînent différemment selon le milieu social.'],
            ['Qu’est-ce que le parcours de vie (life course) ?', ['L’étude de la succession des positions et transitions d’une vie dans leur contexte historique', 'Le calendrier des vacances', 'Le seul âge de retraite', 'Un test psychologique'], 0, 'Glen Elder en fait un cadre central de la sociologie des âges.'],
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
