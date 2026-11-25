// FAMILLE ET GENRE — L1 SOCIO (licence de sociologie, 1re année).
// Matière `socio-famille-genre`, classe « L1 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-famille-genre',
  nom: 'Famille et genre',

  titreMigration: 'FAMILLE ET GENRE L1 SOCIO — TRANSFORMATIONS DE LA FAMILLE, SOCIALISATION, SEXE ET GENRE (3 chapitres)',

  motif: `Contenu de la matière socio-famille-genre de la licence de sociologie,
première année (classe « L1 socio »).

Trois chapitres : les transformations de la famille ; la socialisation ; sexe et genre.
Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique résolu, et
12 questions.`,

  blocs: [
    {
      niveaux: ['L1 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les transformations de la famille',
          axe: 'Famille et genre — 1re année',
          lecon: {
            titre: 'De la famille traditionnelle à la famille relationnelle',
            cours: `La **famille** est un groupe social fondé sur des liens de **parenté** (alliance, filiation) et, souvent, une résidence commune. Elle est l’un des premiers objets de la sociologie : on y apprend à vivre ensemble, on y hérite de ressources, on y noue les premiers liens affectifs. Mais les formes de la famille changent selon les époques et les sociétés.

## Les grands modèles historiques
- **Frédéric Le Play** (1806-1882) distingue la famille **patriarcale**, la famille **souche** (un seul enfant hérite et reste avec les parents) et la famille **instable** (apparue avec l’industrialisation). Il craint la désagrégation de la famille.
- **Talcott Parsons** (1955) décrit la **famille nucléaire** (un couple et ses enfants) comme adaptée à la société industrielle : le père tient un rôle « instrumental » (travail salarié), la mère un rôle « expressif » (soutien affectif).
- **Philippe Ariès** (*L’Enfant et la vie familiale sous l’Ancien Régime*, 1960) montre que le sentiment moderne de l’enfance et de la famille se construit progressivement : la famille devient un espace d’affection et d’éducation.
- **François de Singly** (*Le Soi, le couple et la famille*, 1996) parle de **famille relationnelle** : la famille contemporaine vise l’épanouissement personnel de chacun, dans un cadre d’autonomie.

## Les principales évolutions en France
| Évolution | Repères |
| Contraception et IVG | Loi Neuwirth (1967), loi Veil sur l’IVG (1975) |
| Divorce | Réforme du 11 juillet 1975 qui l’introduit par consentement mutuel |
| PACS | Pacte civil de solidarité, créé en 1999 |
| Autorité parentale | Autorité parentale conjointe, loi de 2002 |
| Mariage pour tous | Loi du 17 mai 2013 : mariage ouvert aux couples de même sexe |

Autres tendances : baisse du nombre de mariages, hausse de la **cohabitation** hors mariage, hausse du nombre de naissances hors mariage (plus de la moitié des naissances depuis le milieu des années 2000), développement des familles **monoparentales** et **recomposées**, recul de l’âge à la maternité, baisse de l’indicateur de fécondité par rapport à l’après-guerre.

## La famille, entre institution et choix
On parle d’**individualisation** : les membres de la famille revendiquent l’autonomie, la qualité des relations, la possibilité de se séparer. La famille n’a pas disparu : elle reste un lieu majeur de solidarité (aides financières, garde des enfants, soutien aux parents âgés), mais elle est moins prescrite par des règles et plus négociée.

## Typologie à connaître
| Type | Définition |
| Famille nucléaire (ou conjugale) | Parents et enfants |
| Famille monoparentale | Un seul parent avec un ou plusieurs enfants |
| Famille recomposée | Au moins un enfant né d’une union précédente de l’un des conjoints |
| Couple sans enfant | Deux adultes en couple |
| Famille élargie | Plusieurs générations ou branches vivant ensemble |

## Inégalités
Les transformations ne touchent pas tous les milieux de la même façon : les familles monoparentales, dont les parents sont le plus souvent des mères, sont plus exposées à la pauvreté monétaire.

> La famille d’aujourd’hui est moins institutionnelle et plus relationnelle, mais elle reste un lieu central de solidarités et d’inégalités.

!> L’erreur classique : parler de « disparition » de la famille. Elle se transforme et se diversifie ; la majorité des enfants grandit avec au moins un parent et des liens familiaux denses.

## Cas pratique
*Exemple fictif.* Julie vit avec son compagnon Malik et leur fille de 4 ans. Malik a un fils de 11 ans d’une précédente union, qui vit chez eux une semaine sur deux. Julie et Malik sont pacsés.

*Analyse.* Il s’agit d’une **famille recomposée** (un enfant d’une union précédente), avec **cohabitation** formalisée par un **PACS** (loi de 1999). Elle illustre la pluralité des formes de vie familiale et la place de la **garde alternée** dans les arrangements contemporains.

*Conclusion.* Les catégories simples (« famille nucléaire ») ne suffisent plus : la sociologie parle de pluralité des formes familiales.`,
          },
          questions: [
            ['Quelle famille Le Play décrit-il où un seul enfant hérite et reste avec ses parents ?', ['La famille souche', 'La famille instable', 'La famille nucléaire', 'La famille recomposée'], 0, 'La famille souche transmet le patrimoine à un seul héritier.'],
            ['Que désigne la famille nucléaire ?', ['Un couple et ses enfants', 'Plusieurs générations réunies', 'Un parent seul', 'Une famille de scientifiques'], 0, 'Les parents et leurs enfants vivant ensemble.'],
            ['Qui a écrit L’Enfant et la vie familiale sous l’Ancien Régime ?', ['Philippe Ariès', 'Talcott Parsons', 'François de Singly', 'Émile Durkheim'], 0, 'Ariès publie cet ouvrage en 1960.'],
            ['Qu’est-ce que la famille relationnelle selon François de Singly ?', ['Une famille tournée vers l’épanouissement personnel de chacun', 'Une famille fondée sur la hiérarchie', 'Une famille étendue', 'Une famille sans enfant'], 0, 'Elle vise l’autonomie et la qualité des relations.'],
            ['En quelle année le PACS est-il créé ?', ['1999', '1975', '2013', '1967'], 0, 'Le Pacte civil de solidarité date de 1999.'],
            ['Quelle loi de 1975 introduit le divorce par consentement mutuel ?', ['La réforme du divorce du 11 juillet 1975', 'La loi Neuwirth', 'La loi du 17 mai 2013', 'La loi sur la parité'], 0, 'La réforme de 1975 élargit les cas de divorce.'],
            ['Quelle loi de 1967 autorise la contraception ?', ['La loi Neuwirth', 'La loi Veil', 'La loi Roudy', 'La loi Taubira'], 0, 'La loi Neuwirth autorise la contraception.'],
            ['Quelle loi ouvre le mariage aux couples de même sexe ?', ['La loi du 17 mai 2013', 'La loi du 17 janvier 1975', 'La loi du 4 mars 2002', 'La loi du 15 novembre 1999'], 0, 'La loi de 2013, dite du mariage pour tous.'],
            ['Dans la typologie, une famille recomposée est…', ['Une famille où au moins un enfant est né d’une union précédente', 'Une famille avec un seul enfant', 'Une famille sans mariage', 'Une famille d’agriculteurs'], 0, 'L’un des conjoints a un enfant d’une précédente union.'],
            ['La famille a disparu dans les sociétés contemporaines.', ['Vrai', 'Faux'], 1, 'Elle s’est transformée et reste un lieu majeur de solidarités.'],
            ['Pourquoi parle-t-on d’individualisation de la famille ?', ['Les membres revendiquent autonomie et épanouissement personnel', 'Il n’y a plus de familles', 'Les familles vivent seules', 'Les enfants décident de tout'], 0, 'La famille est plus négociée que prescrite.'],
            ['Dans la théorie de Parsons, quel rôle tient la mère dans la famille nucléaire ?', ['Expressif (soutien affectif)', 'Instrumental (travail salarié)', 'Politique', 'Économique'], 0, 'Le père tient le rôle instrumental, la mère le rôle expressif.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La socialisation',
          axe: 'Famille et genre — 1re année',
          lecon: {
            titre: 'Devenir membre de la société : normes, rôles et dispositions',
            cours: `La **socialisation** est le processus par lequel un individu apprend et **intériorise** les normes, les valeurs, les rôles et les manières de faire de son groupe. Elle fait de l’enfant un membre de la société, mais continue tout au long de la vie.

## Les deux temps de la socialisation
Peter Berger et Thomas Luckmann (*La construction sociale de la réalité*, 1966) distinguent :
| Type | Moment | Agents principaux | Contenu |
| **Primaire** | Enfance | Famille, proches | Langage, valeurs de base, premiers rôles |
| **Secondaire** | Adolescence et vie adulte | École, pairs, travail, médias, associations | Rôles spécialisés, connaissances, normes d’un milieu |

Émile Durkheim voyait déjà dans l’éducation la « socialisation méthodique de la jeune génération ».

## Les mécanismes
- **Transmission** : les parents enseignent explicitement (consignes, règles).
- **Imitation** et **identification** : l’enfant copie des modèles proches.
- **Sanctions et renforcements** : récompenses et punitions, formelles ou informelles.
- **Prise de rôle** : George Herbert Mead (*L’esprit, le soi et la société*, 1934) montre que l’enfant apprend à se voir à travers le regard d’autrui. Il passe du **jeu libre** (*play*), où il imite un rôle, au **jeu organisé** (*game*), où il doit anticiper le comportement de tous les participants, puis à l’**autrui généralisé** (les attentes de la société).

## Habitus et dispositions
Pierre Bourdieu appelle **habitus** l’ensemble des dispositions durables incorporées par la socialisation : manières de parler, de goûter, de se tenir. L’habitus est « structuré » par les conditions sociales d’origine et « structurant » des pratiques futures.

Bernard Lahire (*L’homme pluriel*, 1998) nuance : l’individu contemporain est exposé à des socialisations multiples (famille, école, pairs, travail), si bien que ses dispositions sont **plurielles** et parfois contradictoires.

## Des socialisations différenciées
- **Selon le milieu** : Melvin Kohn (1959) observe que les parents de milieux ouvriers valorisent plutôt la conformité, ceux des milieux plus aisés l’autonomie. Annette Lareau (*Unequal Childhoods*, 2003) oppose la **cultivation concertée** (activités organisées, dialogue avec les adultes) des milieux favorisés à l’**accomplissement naturel de la croissance** des milieux populaires.
- **Selon le genre** : jouets, vêtements, tâches confiées, attentes scolaires diffèrent pour filles et garçons.

## Autres formes de socialisation
- **Socialisation anticipatrice** (Robert Merton) : adopter les valeurs d’un groupe auquel on souhaite appartenir.
- **Resocialisation** : changement profond de normes, par exemple en entrant dans une **institution totale** (hôpital psychiatrique, prison, armée), étudiée par Goffman.
- **Socialisation inversée** : les jeunes transmettent aux parents (usages numériques).

## Critiques
On reproche aux théories de la socialisation de présenter l’individu comme trop passif. Les travaux récents soulignent que l’enfant participe à sa socialisation, qu’il réinterprète et résiste.

> On ne naît pas membre de la société : on le devient par des apprentissages qui laissent des traces durables, différentes selon les milieux.

!> L’erreur classique : confondre socialisation et simple conformisme. L’individu intériorise des normes mais peut les adapter, les contester, les combiner.

## Cas pratique
*Exemple fictif.* Deux enfants de 8 ans : l’un fréquente trois activités organisées par semaine et discute avec ses parents de ses choix ; l’autre joue librement avec ses cousins dans le quartier et obéit aux consignes des adultes sans les discuter.

*Analyse.* Selon Lareau, on peut y lire deux styles éducatifs : la **cultivation concertée** et l’**accomplissement naturel de la croissance**. Ces styles préparent différemment à l’école, qui valorise la prise de parole et l’autonomie. Il faut toutefois éviter la caricature : chaque famille combine des pratiques variées.

*Conclusion.* La socialisation familiale contribue à reproduire des écarts sociaux, mais n’explique pas à elle seule les trajectoires individuelles.`,
          },
          questions: [
            ['Que désigne la socialisation primaire ?', ['L’apprentissage de l’enfance, surtout dans la famille', 'Le travail en entreprise', 'La socialisation par les médias seulement', 'La formation universitaire'], 0, 'Elle concerne les premières années de la vie.'],
            ['Quels auteurs distinguent socialisation primaire et secondaire en 1966 ?', ['Berger et Luckmann', 'Durkheim et Mauss', 'Weber et Marx', 'Goffman et Becker'], 0, 'Dans La construction sociale de la réalité.'],
            ['Quel auteur oppose le play et le game ?', ['George Herbert Mead', 'Pierre Bourdieu', 'Max Weber', 'Émile Durkheim'], 0, 'Mead décrit l’apprentissage de la prise de rôle par le jeu.'],
            ['Que signifie « autrui généralisé » chez Mead ?', ['Les attentes de la société intégrées par l’individu', 'Une personne célèbre', 'Un ami d’enfance', 'Un étranger'], 0, 'L’enfant intériorise les attentes du groupe dans son ensemble.'],
            ['Qu’est-ce que l’habitus selon Bourdieu ?', ['Un ensemble de dispositions durables incorporées', 'Un uniforme scolaire', 'Une loi', 'Un salaire minimum'], 0, 'Manières d’agir, de penser et de sentir issues de la socialisation.'],
            ['Quel sociologue parle d’« homme pluriel » ?', ['Bernard Lahire', 'Pierre Bourdieu', 'Max Weber', 'François de Singly'], 0, 'Lahire insiste sur la pluralité des dispositions individuelles.'],
            ['Selon Annette Lareau, la « cultivation concertée » est surtout observée dans…', ['Les milieux favorisés', 'Les milieux populaires', 'Les seules zones rurales', 'Les pays pauvres'], 0, 'Activités organisées et dialogue y sont plus fréquents.'],
            ['Qu’est-ce qu’une institution totale étudiée par Goffman ?', ['Un lieu coupé du monde où les personnes vivent sous un règlement commun', 'Une entreprise familiale', 'Un parti', 'Une école privée'], 0, 'Hôpital psychiatrique, prison ou caserne en sont des exemples.'],
            ['La socialisation anticipatrice consiste à…', ['Adopter les valeurs d’un groupe auquel on veut appartenir', 'Quitter un groupe', 'Éviter toute règle', 'Imiter ses parents seulement'], 0, 'Merton la définit par l’adoption anticipée des normes d’un groupe de référence.'],
            ['La socialisation s’arrête à l’adolescence.', ['Vrai', 'Faux'], 1, 'Elle continue à l’âge adulte (travail, couple, parentalité).'],
            ['Un enfant joue au docteur en imitant un rôle. Pour Mead, c’est…', ['Le play (jeu libre)', 'Le game (jeu organisé)', 'La resocialisation', 'L’anomie'], 0, 'Il imite un rôle d’autrui, première étape de la prise de rôle.'],
            ['Quelle idée résume la critique des théories trop déterministes ?', ['L’enfant participe aussi à sa propre socialisation', 'La socialisation n’existe pas', 'Seules les institutions comptent', 'Les parents n’ont aucun rôle'], 0, 'L’individu réinterprète et résiste aux normes qu’on lui transmet.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Sexe et genre',
          axe: 'Famille et genre — 1re année',
          lecon: {
            titre: 'Du sexe au genre : construction sociale des différences',
            cours: `La sociologie distingue le **sexe**, ensemble de caractéristiques biologiques (chromosomes, hormones, organes), et le **genre**, ensemble de rôles, de normes, d’attentes et de représentations que chaque société associe au masculin et au féminin. Le genre est un **construit social** : il varie dans le temps et selon les sociétés.

## Aux origines de la notion
- **Simone de Beauvoir** (*Le Deuxième Sexe*, 1949) écrit : « On ne naît pas femme, on le devient. » Elle montre que la féminité est le résultat d’un apprentissage et d’une situation sociale.
- **Margaret Mead** (*Mœurs et sexualité en Océanie*, 1935) compare trois sociétés de Nouvelle-Guinée et constate que les tempéraments associés aux sexes varient d’une société à l’autre.
- **Ann Oakley** (*Sex, Gender and Society*, 1972) popularise la distinction entre sexe et genre.
- **Gayle Rubin** (1975) parle de **système sexe/genre** : l’ensemble des arrangements par lesquels une société transforme la différence des sexes en inégalité.
- **Christine Delphy** voit dans le genre le produit de la hiérarchie entre hommes et femmes.

## Les grands concepts
| Concept | Auteur | Idée |
| Valence différentielle des sexes | Françoise Héritier (*Masculin/Féminin*, 1996) | Partout, le masculin est valorisé par rapport au féminin |
| Domination masculine | Pierre Bourdieu (*La Domination masculine*, 1998) | Des structures qui paraissent naturelles légitiment l’infériorité féminine |
| Doing gender | West et Zimmerman (1987) | Le genre se fait dans les interactions quotidiennes |
| Performativité | Judith Butler (*Trouble dans le genre*, 1990) | Le genre est produit par la répétition de gestes et de discours |
| Arrangement des sexes | Erving Goffman (1977) | Les interactions mettent en scène la différence |

## Division sexuelle du travail
Elle désigne la répartition des tâches entre hommes et femmes : aux femmes le travail **domestique** et de soin (*care*), aux hommes le travail **professionnel** valorisé. Même lorsque les femmes travaillent, elles assurent une part plus grande du travail domestique (**double journée**). Sur le marché du travail, on parle de :
- **ségrégation horizontale** : hommes et femmes occupent des métiers différents (les femmes sont plus nombreuses dans les métiers du soin, de l’enseignement, de l’administration) ;
- **ségrégation verticale** : les femmes sont moins nombreuses dans les postes de direction, ce que l’on appelle le **plafond de verre**.

## Repères juridiques en France
| Date | Événement |
| 1944 | Ordonnance du 21 avril : droit de vote et d’éligibilité des femmes (exercé en 1945) |
| 1965 | Les femmes mariées peuvent ouvrir un compte et travailler sans l’autorisation de leur mari |
| 1972 | Principe « à travail égal, salaire égal » |
| 1983 | Loi Roudy sur l’égalité professionnelle |
| 2000 | Loi sur la parité en politique |

## Mesurer une inégalité
Exemple fictif : le salaire mensuel moyen des femmes est de 2 000 euros, celui des hommes de 2 400 euros. L’**écart de rémunération** = (2 400 − 2 000) ÷ 2 400 × 100 = **16,7 %** : les femmes gagnent en moyenne 16,7 % de moins que les hommes. Attention à la base du calcul : rapporter l’écart au salaire des femmes donnerait 20 %.

## Critiques et débats
Le genre croise d’autres rapports sociaux : classe, origine, âge, orientation sexuelle (**intersectionnalité**). On discute aussi la place de la biologie : la sociologie ne nie pas l’existence du sexe biologique, mais montre que les différences sont interprétées socialement.

> Le genre n’est pas une « nature » : c’est une construction sociale qui organise les rôles, les trajectoires et les inégalités.

!> L’erreur classique : croire que « genre » est synonyme de « femmes ». Le genre concerne les rapports entre masculin et féminin, donc autant les hommes que les femmes.

## Cas pratique
*Exemple fictif.* Un directeur dit à une candidate : « Vous êtes douée avec les gens, vous seriez parfaite à l’accueil, mais le poste de direction commerciale est plutôt pour un homme. »

*Analyse.* La phrase mobilise des stéréotypes de genre : aux femmes les métiers relationnels (ségrégation horizontale), aux hommes les postes de direction (ségrégation verticale). Elle illustre le **plafond de verre**, et pourrait relever de la **discrimination** si elle fonde une décision d’embauche.

*Conclusion.* On distingue ce qui relève de la biologie (le sexe) de ce qui est attribué socialement (le genre) pour interroger l’évidence apparente de ces attentes.`,
          },
          questions: [
            ['Qui écrit « On ne naît pas femme, on le devient » ?', ['Simone de Beauvoir', 'Judith Butler', 'Christine Delphy', 'Margaret Mead'], 0, 'La phrase ouvre le second volume du Deuxième Sexe (1949).'],
            ['Que désigne le genre ?', ['Les rôles et normes associés au masculin et au féminin par une société', 'Les chromosomes', 'Les hormones', 'Un diplôme'], 0, 'Il est une construction sociale, distincte du sexe biologique.'],
            ['Quelle anthropologue compare trois sociétés de Nouvelle-Guinée en 1935 ?', ['Margaret Mead', 'Françoise Héritier', 'Gayle Rubin', 'Ann Oakley'], 0, 'Elle montre la variation des tempéraments associés aux sexes.'],
            ['Quel concept de Françoise Héritier désigne la hiérarchie entre masculin et féminin ?', ['La valence différentielle des sexes', 'Le plafond de verre', 'La double journée', 'L’habitus'], 0, 'Elle observe que le masculin est partout valorisé par rapport au féminin.'],
            ['Quel ouvrage de Bourdieu traite de la domination masculine ?', ['La Domination masculine', 'La Distinction', 'Les Héritiers', 'Le Sens pratique'], 0, 'Publié en 1998.'],
            ['Quelle idée résume « Doing gender » ?', ['Le genre se fait dans les interactions quotidiennes', 'Le genre est inné', 'Le genre n’existe pas', 'Le genre ne concerne que les enfants'], 0, 'West et Zimmerman (1987) montrent que chacun « fait » son genre dans les interactions.'],
            ['Quel terme désigne le fait que les femmes sont moins présentes aux postes de direction ?', ['Plafond de verre', 'Ségrégation horizontale', 'Double journée', 'Valence différentielle'], 0, 'Les femmes se heurtent à une barrière invisible vers les postes élevés.'],
            ['Quelle date marque le droit de vote des femmes en France par ordonnance ?', ['21 avril 1944', '1789', '1965', '1999'], 0, 'L’ordonnance de 1944 est appliquée aux élections de 1945.'],
            ['Salaire moyen des femmes : 1 800 euros ; des hommes : 2 400 euros. Quel est l’écart de rémunération rapporté au salaire des hommes ?', ['25 %', '33,3 %', '75 %', '6 %'], 0, '(2 400 − 1 800) ÷ 2 400 × 100 = 25 %.'],
            ['Un métier est massivement féminin (aide à domicile) et un autre masculin (ouvrier du bâtiment). Quel phénomène illustre-t-on ?', ['La ségrégation horizontale', 'Le plafond de verre', 'L’anomie', 'La mobilité structurelle'], 0, 'Les hommes et les femmes occupent des métiers différents.'],
            ['Le genre est identique à la différence biologique de sexe.', ['Vrai', 'Faux'], 1, 'Le genre est la construction sociale des différences ; le sexe désigne la biologie.'],
            ['Quelle loi de 2000 vise l’égal accès aux mandats électoraux ?', ['La loi sur la parité', 'La loi Roudy', 'La loi Neuwirth', 'La loi Veil'], 0, 'La loi du 6 juin 2000 sur la parité.'],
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
