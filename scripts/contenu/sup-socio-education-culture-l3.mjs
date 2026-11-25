// SOCIOLOGIE DE L’ÉDUCATION ET DE LA CULTURE — L3 SOCIO (licence de sociologie, 3e année).
// Matière `socio-education-culture`, classe « L3 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-education-culture',
  nom: 'Sociologie de l’éducation et de la culture',

  titreMigration: 'SOCIOLOGIE DE L’ÉDUCATION ET DE LA CULTURE L3 SOCIO — VILLE, JEUNESSE, NUMÉRIQUE (3 chapitres)',

  motif: `Contenu de la matière socio-education-culture de la licence de sociologie,
troisième année (classe « L3 socio »).

Trois chapitres : la sociologie urbaine ; la sociologie de la jeunesse ; la sociologie du numérique.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La sociologie urbaine',
          axe: 'Sociologie de l’éducation et de la culture — 3e année',
          lecon: {
            titre: 'Modes de vie urbains, ségrégation, gentrification et droit à la ville',
            cours: `La **sociologie urbaine** étudie la ville comme **forme sociale** : ses modes de vie, la répartition des groupes dans l’espace, les inégalités territoriales, les politiques urbaines. Elle est née avec l’école de Chicago, mais se prolonge par des courants critiques et des enquêtes contemporaines.

## Les classiques
- **Georg Simmel** (« Les grandes villes et la vie de l’esprit », 1903) décrit l’**attitude blasée** que la densité des stimuli impose au citadin, et sa liberté face au contrôle du petit groupe.
- **Louis Wirth** (« Urbanism as a Way of Life », 1938) définit la ville par trois critères : la **taille**, la **densité** et l’**hétérogénéité**, qui produisent anonymat, relations segmentées et affaiblissement des liens traditionnels.
- Le modèle des **zones concentriques** de Burgess (voir l’école de Chicago) inspire l’écologie urbaine.

## L’approche critique
**Henri Lefebvre** (*Le Droit à la ville*, 1968) soutient que l’espace urbain est **produit** socialement et réclame un droit des habitants à participer à sa fabrication. **Manuel Castells** (*La Question urbaine*, 1972) lie l’urbain aux **consommations collectives** (logement, transports) et aux conflits sociaux. **David Harvey** relie la ville à l’accumulation du capital.

## La ségrégation
La **ségrégation** désigne la **séparation** inégale des groupes dans l’espace. On la mesure notamment par l’**indice de dissimilarité** (Duncan et Duncan, 1955) :

D = ½ × somme sur les quartiers de |part du groupe A dans le quartier − part du groupe B dans le quartier|, chaque part étant rapportée au total du groupe dans la ville.

D vaut 0 en l’absence de ségrégation et 1 en cas de séparation complète. Il s’interprète comme la **part de l’un des groupes qui devrait déménager** pour égaliser la répartition.

Les causes sont multiples : **marché du logement**, politiques d’urbanisme, stratégies résidentielles (entre-soi des classes aisées), discriminations. **Éric Maurin** (*Le Ghetto français*, 2004) parle de ségrégation par le haut ; **Loïc Wacquant** (*Parias urbains*, 2006) compare ghetto noir américain et banlieues françaises en soulignant des différences. Le concept d’**effets de quartier** interroge l’influence du voisinage sur les trajectoires.

## Gentrification
La **gentrification** (terme de **Ruth Glass**, Londres, 1964) est le remplacement progressif de classes populaires par des classes moyennes ou supérieures dans un quartier ancien. Elle s’accompagne de rénovation, de hausse des loyers, d’évolution commerciale. **Jacques Donzelot** (*La Ville à trois vitesses*, 2004) propose trois processus : **relégation** (quartiers populaires), **périurbanisation** (classes moyennes) et **gentrification** (centres).

## Les politiques urbaines en France
- **Grands ensembles** des années 1950-1970, étudiés par **Chamboredon** et **Lemaire** (« Proximité spatiale et distance sociale », 1970) ;
- **politique de la ville** depuis les années 1980 (ZUS, puis **quartiers prioritaires** en 2014) ;
- loi **SRU** (2000) imposant un quota de logements sociaux aux communes (20 %, porté à 25 % en 2013, avec exceptions) ;
- **rénovation urbaine** (ANRU, 2003).

!> L’erreur classique : réduire la ségrégation à la pauvreté. Elle concerne aussi l’entre-soi des plus aisés, qui est tout aussi spatialement marqué.

## Cas pratique
*Exemple fictif.* Une ville a quatre quartiers. Cadres (groupe A, 100 personnes) : 40, 30, 20, 10. Ouvriers (groupe B, 100 personnes) : 10, 20, 30, 40.

*Analyse.* Parts : A = 0,40 / 0,30 / 0,20 / 0,10 ; B = 0,10 / 0,20 / 0,30 / 0,40. Écarts absolus : 0,30 ; 0,10 ; 0,10 ; 0,30, soit une somme de 0,80. D = ½ × 0,80 = 0,40.

*Conclusion.* 40 % des cadres (ou 40 % des ouvriers) devraient déménager pour obtenir une répartition identique dans tous les quartiers : la ségrégation est marquée sans être totale.`,
          },
          questions: [
            ['Quel auteur décrit l’attitude blasée du citadin dans Les grandes villes et la vie de l’esprit (1903) ?', ['Georg Simmel', 'Louis Wirth', 'Henri Lefebvre', 'Émile Durkheim'], 0, 'La densité des stimuli impose cette attitude.'],
            ['Quels trois critères définissent la ville selon Wirth (1938) ?', ['Taille, densité, hétérogénéité', 'Commerce, industrie, administration', 'Murailles, marché, cathédrale', 'Population, revenu, éducation'], 0, 'Ils expliquent anonymat et segmentation des relations.'],
            ['Quel ouvrage de Lefebvre (1968) revendique un droit des habitants à participer à la production de l’espace urbain ?', ['Le Droit à la ville', 'La Question urbaine', 'La Ville à trois vitesses', 'Le Ghetto français'], 0, 'Lefebvre voit l’espace comme produit social.'],
            ['Quel auteur a écrit La Question urbaine (1972) ?', ['Manuel Castells', 'Éric Maurin', 'Jacques Donzelot', 'Loïc Wacquant'], 0, 'Il met l’accent sur les consommations collectives.'],
            ['Que mesure l’indice de dissimilarité ?', ['La séparation inégale de deux groupes dans l’espace', 'La densité de population', 'Le prix du logement', 'La mobilité résidentielle'], 0, 'Il varie de 0 (aucune ségrégation) à 1 (séparation complète).'],
            ['Dans l’exemple fictif (cadres 40-30-20-10, ouvriers 10-20-30-40), quelle valeur prend D ?', ['0,40', '0,80', '0,20', '0,10'], 0, 'D = ½ × (0,30 + 0,10 + 0,10 + 0,30) = 0,40.'],
            ['Comment interprète-t-on un indice D de 0,40 ?', ['40 % d’un groupe devrait déménager pour égaliser la répartition', '40 % des habitants sont pauvres', '40 % des logements sont sociaux', '40 % des quartiers sont mixtes'], 0, 'C’est l’interprétation usuelle de l’indice de dissimilarité.'],
            ['Qui a forgé le terme gentrification en 1964 ?', ['Ruth Glass', 'Jane Jacobs', 'Louis Wirth', 'David Harvey'], 0, 'Elle l’emploie à propos de Londres.'],
            ['Quels trois processus Donzelot identifie-t-il dans La Ville à trois vitesses ?', ['Relégation, périurbanisation, gentrification', 'Industrialisation, tertiarisation, mondialisation', 'Fusion, scission, expansion', 'Exode, retour, étalement'], 0, 'Ils décrivent des trajectoires différentes selon les groupes.'],
            ['La loi SRU de 2000 impose un quota de logements sociaux aux communes.', ['Vrai', 'Faux'], 0, 'Le quota a été porté à 25 % en 2013, avec exceptions.'],
            ['Quel article de 1970 de Chamboredon et Lemaire étudie les grands ensembles ?', ['Proximité spatiale et distance sociale', 'Urbanism as a Way of Life', 'Le Droit à la ville', 'La Question urbaine'], 0, 'Il montre que la proximité spatiale ne supprime pas la distance sociale.'],
            ['La ségrégation ne concerne que les quartiers pauvres.', ['Vrai', 'Faux'], 1, 'Elle concerne aussi l’entre-soi des plus aisés.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La sociologie de la jeunesse',
          axe: 'Sociologie de l’éducation et de la culture — 3e année',
          lecon: {
            titre: 'Générations, âge adulte, cultures juvéniles et précarité',
            cours: `La **jeunesse** n’est pas une catégorie naturelle : elle est **construite socialement** et varie selon les époques, les pays, les milieux. La sociologie de la jeunesse étudie ses seuils, ses cultures et ses inégalités.

## Une catégorie construite
**Pierre Bourdieu**, dans un entretien de 1978 repris sous le titre « La jeunesse n’est qu’un mot », soutient que la division entre jeunes et vieux est une **frontière sociale** et un enjeu de pouvoir : on ne peut parler d’une jeunesse unique alors que les jeunes étudiants et les jeunes ouvriers vivent des conditions très différentes. **Karl Mannheim** (*Le Problème des générations*, 1928) distingue la **génération** comme ensemble de personnes ayant vécu les mêmes événements marquants à l’âge de la formation.

## Âge, période, cohorte
Pour interpréter des écarts, on distingue trois effets :
| Effet | Question |
|---|---|
| **Âge** | L’écart tient-il au moment de la vie ? |
| **Période** | Tient-il à une année précise (crise, réforme) ? |
| **Cohorte** (génération) | Tient-il au moment de naissance ? |

**Louis Chauvel** (*Le Destin des générations*, 1998) montre que les générations nées après 1950 ont connu des trajectoires moins favorables que celles nées avant, malgré un niveau d’études plus élevé : il évoque un **déclassement générationnel**.

## Devenir adulte : un processus
Les **seuils** classiques (fin des études, premier emploi stable, départ du foyer parental, mise en couple, parentalité) se succèdent moins linéairement. **Olivier Galland** (*Sociologie de la jeunesse*, 1991) parle de **post-adolescence** et d’allongement de la jeunesse. **Cécile Van de Velde** (*Devenir adulte*, 2008) compare quatre modèles européens :
| Pays | Modèle |
|---|---|
| Danemark | « Se trouver » : autonomie précoce, soutien de l’État |
| Royaume-Uni | « S’assumer » : indépendance rapide, endettement |
| France | « Se placer » : importance du diplôme et du statut |
| Espagne | « S’installer » : dépendance familiale longue, stabilité visée |

## Cultures juvéniles
- Le **Centre for Contemporary Cultural Studies** de Birmingham (*Resistance Through Rituals*, 1975, Hall et Jefferson ; **Dick Hebdige**, *Subculture*, 1979) interprète les **subcultures** (punks, skinheads) comme des formes de résistance symbolique de la jeunesse populaire.
- **Michel Maffesoli** (*Le Temps des tribus*, 1988) parle de **néo-tribus**.
- **Dominique Pasquier** (*Cultures lycéennes*, 2005) montre que la popularité chez les lycéens repose sur des règles de conformité, et non sur la contestation.
- La culture juvénile est aussi une **culture de pairs** : sociabilité, amitiés, réseaux numériques.

## Inégalités et précarité
- **Études et diplômes** : inégalités d’accès aux filières.
- **Insertion professionnelle** : chômage plus élevé chez les jeunes, **temps partiel** et **CDD** fréquents au début de carrière.
- **Ressources** : dépendance à l’égard de la famille, aides publiques limitées (le RSA est longtemps resté inaccessible aux moins de 25 ans sans activité préalable).
- **NEET** : jeunes ni en emploi, ni en études, ni en formation.
- **Autonomie résidentielle** : âge de départ du domicile parental très variable en Europe (plus précoce au Nord, plus tardif au Sud).

!> L’erreur classique : parler « des jeunes » comme d’un bloc. Origine sociale, diplôme, genre et territoire séparent profondément les trajectoires.

## Cas pratique
*Exemple fictif.* Part des diplômés du supérieur à 30 ans : 10 % pour la cohorte née en 1950, 25 % pour celle de 1970, 45 % pour celle de 1990.

*Analyse.* En comparant à âge égal (30 ans), on neutralise l’effet de l’âge et on met en évidence un **effet de cohorte** (ou de période) : l’élévation du niveau d’études est liée à la génération, non à l’âge. Entre 1950 et 1990, la part de diplômés est multipliée par 4,5 (45 / 10). Un taux de NEET de 120 sur 1 000 jeunes de 15 à 29 ans serait de 12 %.

*Conclusion.* Comparer à âge égal entre cohortes permet de séparer l’effet de la génération de l’effet de l’âge.`,
          },
          questions: [
            ['Quel entretien de Bourdieu (1978) affirme que la jeunesse n’est qu’un mot ?', ['La jeunesse n’est qu’un mot', 'L’opinion publique n’existe pas', 'La Distinction', 'Le Sens pratique'], 0, 'Il critique l’idée d’une jeunesse unique.'],
            ['Quel auteur a écrit Le Problème des générations (1928) ?', ['Karl Mannheim', 'Louis Chauvel', 'Olivier Galland', 'Émile Durkheim'], 0, 'Il définit la génération par des expériences communes à l’âge de formation.'],
            ['Quels trois effets distingue-t-on pour interpréter des écarts ?', ['Âge, période, cohorte', 'Sexe, classe, race', 'Capital, champ, habitus', 'Offre, demande, prix'], 0, 'On cherche à les séparer lors de l’analyse.'],
            ['Quel ouvrage de Chauvel (1998) met en évidence un déclassement générationnel ?', ['Le Destin des générations', 'Sociologie de la jeunesse', 'Devenir adulte', 'Cultures lycéennes'], 0, 'Il montre des trajectoires moins favorables après 1950.'],
            ['Quel auteur parle de post-adolescence ?', ['Olivier Galland', 'Dominique Pasquier', 'Michel Maffesoli', 'Dick Hebdige'], 0, 'Il décrit l’allongement de la jeunesse.'],
            ['Quel ouvrage de Van de Velde compare quatre modèles européens du passage à l’âge adulte ?', ['Devenir adulte', 'Le Temps des tribus', 'Subculture', 'La Distinction'], 0, 'Elle compare le Danemark, le Royaume-Uni, la France et l’Espagne.'],
            ['Quel modèle correspond à la France chez Van de Velde ?', ['Se placer', 'Se trouver', 'S’assumer', 'S’installer'], 0, 'Il met l’accent sur le diplôme et le statut.'],
            ['Quel centre de recherche a étudié les subcultures comme résistance symbolique ?', ['Le CCCS de Birmingham', 'L’école de Chicago', 'L’École de Francfort', 'Le Collège de France'], 0, 'Hall, Jefferson et Hebdige en sont des figures.'],
            ['Qui parle de néo-tribus dans Le Temps des tribus (1988) ?', ['Michel Maffesoli', 'Pierre Bourdieu', 'Louis Chauvel', 'Dominique Pasquier'], 0, 'Il décrit des regroupements affinitaires éphémères.'],
            ['Les NEET sont des jeunes ni en emploi, ni en études, ni en formation.', ['Vrai', 'Faux'], 0, 'Le terme vient de l’anglais Not in Education, Employment or Training.'],
            ['Dans l’exemple fictif, de combien la part de diplômés est-elle multipliée entre les cohortes 1950 et 1990 ?', ['4,5', '3,5', '10', '1,8'], 0, '45 divisé par 10.'],
            ['Comparer des cohortes au même âge permet surtout d’isoler…', ['L’effet de cohorte', 'L’effet de période uniquement', 'L’effet de sexe', 'L’effet d’échantillonnage'], 0, 'À âge égal, l’écart tient à la génération ou à la période.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La sociologie du numérique',
          axe: 'Sociologie de l’éducation et de la culture — 3e année',
          lecon: {
            titre: 'Usages, fractures, sociabilités en ligne, données et plateformes',
            cours: `La **sociologie du numérique** étudie les usages des technologies d’information et de communication (internet, réseaux sociaux, smartphones, plateformes) et leurs effets sociaux : sociabilité, culture, inégalités, travail, politique. Elle évite à la fois l’enthousiasme technophile et la dénonciation globale.

## La sociologie des usages
Les **usages** ne se déduisent pas des techniques : les utilisateurs les **détournent**, les **adaptent**, les abandonnent. **Michel de Certeau** (*L’Invention du quotidien*, 1980) parle de **tactiques** ; **Josiane Jouët** et **Jacques Perriault** (*La Logique de l’usage*, 1989) étudient la façon dont des objets s’insèrent dans les pratiques. Les usages sont **socialement différenciés** : ils reflètent l’âge, le diplôme, le genre.

## La société en réseaux
**Manuel Castells** (*La Société en réseaux*, 1996) soutient que la forme dominante d’organisation sociale est le **réseau**, rendu possible par les technologies numériques. **Mark Granovetter** (« The Strength of Weak Ties », 1973) a montré que les **liens faibles** (connaissances) servent mieux la recherche d’emploi que les liens forts ; ce résultat est souvent mobilisé pour les réseaux sociaux en ligne.

## La sociabilité en ligne
Les réseaux sociaux ne remplacent pas la sociabilité hors ligne : ils la **prolongent** le plus souvent et reflètent les liens existants (**Antonio Casilli**, *Les Liaisons numériques*, 2010). **Dominique Cardon** (*Le Design de la visibilité*, 2008) étudie les stratégies de présentation de soi en ligne, en écho à Goffman. Les enquêtes (par exemple celles de Dominique Pasquier sur les adolescents) montrent un usage tourné vers les amis déjà connus.

## Les fractures numériques
| Niveau | Contenu |
|---|---|
| **Premier niveau** | **Accès** à l’équipement et à la connexion |
| **Deuxième niveau** (Eszter Hargittai, 2002) | **Compétences** et usages |
| **Troisième niveau** | **Bénéfices** tirés de l’usage (emploi, droits, capital social) |

Une personne peut avoir un smartphone sans savoir effectuer une démarche administrative en ligne : c’est l’**illectronisme**, que l’INSEE estimait autour de 15 % de la population en 2021. La dématérialisation des services publics accroît le risque de **non-recours** aux droits.

## Données, algorithmes, plateformes
- Les **traces numériques** nourrissent des analyses de masse (*big data*) mais soulèvent des questions de **vie privée** (RGPD, 2018).
- **Shoshana Zuboff** (*L’Âge du capitalisme de surveillance*, 2019) soutient que les plateformes extraient des données comportementales pour prédire et orienter les comportements.
- **Dominique Cardon** (*À quoi rêvent les algorithmes*, 2015) montre que les algorithmes classent l’information selon quatre grandes logiques (popularité, autorité, réputation, prédiction).
- **Cathy O’Neil** (*Weapons of Math Destruction*, 2016) alerte sur les biais des algorithmes de décision.
- Les **bulles de filtres** (Pariser, 2011) sont discutées : les effets d’enfermement sont réels mais plus modérés que prévu, selon plusieurs enquêtes.

## École et numérique
Les **usages scolaires** reproduisent des inégalités : les élèves de milieux favorisés utilisent plus souvent l’outil à des fins informatives et culturelles, les autres surtout pour les loisirs.

!> L’erreur classique : opposer « monde réel » et « monde virtuel ». Les pratiques en ligne sont prolongées et inscrites dans les rapports sociaux hors ligne.

## Cas pratique
*Exemple fictif.* Dans une enquête, 95 % des cadres et 85 % des ouvriers possèdent un smartphone ; 80 % des cadres et 45 % des ouvriers déclarent effectuer sans difficulté une démarche administrative en ligne.

*Analyse.* Écart d’accès : 95 − 85 = 10 points. Écart de compétence : 80 − 45 = 35 points. La fracture de premier niveau est faible, celle de second niveau est forte.

*Conclusion.* Mesurer le seul équipement masque l’essentiel : les inégalités se jouent surtout dans les compétences et les bénéfices tirés de l’usage.`,
          },
          questions: [
            ['Quel auteur parle de tactiques dans L’Invention du quotidien (1980) ?', ['Michel de Certeau', 'Manuel Castells', 'Dominique Cardon', 'Mark Granovetter'], 0, 'Il décrit les détournements des usagers.'],
            ['Quel ouvrage de Castells (1996) décrit la société en réseaux ?', ['La Société en réseaux', 'La Question urbaine', 'Le Droit à la ville', 'La Distinction'], 0, 'Le réseau est la forme dominante d’organisation sociale.'],
            ['Quel article de 1973 montre la force des liens faibles ?', ['The Strength of Weak Ties de Granovetter', 'La Logique de l’usage', 'Le Design de la visibilité', 'La Culture des sentiments'], 0, 'Les connaissances aident davantage à trouver un emploi.'],
            ['Que désigne la fracture numérique de deuxième niveau ?', ['Les inégalités de compétences et d’usages', 'Les inégalités d’accès à l’équipement', 'Les inégalités de revenus', 'Les inégalités territoriales d’antenne'], 0, 'Hargittai la met en avant en 2002.'],
            ['Que désigne l’illectronisme ?', ['L’incapacité à utiliser les outils numériques pour des démarches courantes', 'La peur d’internet', 'La dépendance aux écrans', 'La fraude en ligne'], 0, 'Il touche une part notable de la population.'],
            ['Quel ouvrage de Zuboff (2019) analyse le capitalisme de surveillance ?', ['L’Âge du capitalisme de surveillance', 'À quoi rêvent les algorithmes', 'Weapons of Math Destruction', 'La Société en réseaux'], 0, 'Elle décrit l’extraction de données comportementales.'],
            ['Qui a écrit À quoi rêvent les algorithmes (2015) ?', ['Dominique Cardon', 'Antonio Casilli', 'Cathy O’Neil', 'Eli Pariser'], 0, 'Il distingue quatre logiques de classement de l’information.'],
            ['Qui a écrit Weapons of Math Destruction (2016) ?', ['Cathy O’Neil', 'Shoshana Zuboff', 'Eli Pariser', 'Danah Boyd'], 0, 'Elle alerte sur les biais des algorithmes de décision.'],
            ['Que décrit la bulle de filtres de Pariser (2011) ?', ['L’enfermement dans des contenus conformes à ses goûts par les algorithmes', 'Une panne de réseau', 'Un filtre anti-virus', 'Un dispositif législatif'], 0, 'Les enquêtes en mesurent des effets plus modérés que prévu.'],
            ['Les réseaux sociaux remplacent la sociabilité hors ligne.', ['Vrai', 'Faux'], 1, 'Ils la prolongent le plus souvent et reflètent les liens existants.'],
            ['Dans l’exemple fictif, quel est l’écart de compétence (démarche en ligne sans difficulté) entre cadres et ouvriers ?', ['35 points', '10 points', '45 points', '80 points'], 0, '80 − 45 = 35 points.'],
            ['Quelle conclusion tire-t-on de l’exemple fictif (écart d’accès de 10 points, écart de compétence de 35) ?', ['Les inégalités se jouent surtout dans les compétences et les bénéfices', 'Il n’y a plus d’inégalités', 'L’équipement est le seul enjeu', 'Les ouvriers refusent le numérique'], 0, 'La fracture de premier niveau est faible, celle de deuxième niveau est forte.'],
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
