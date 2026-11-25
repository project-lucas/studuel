// SOCIOLOGIE POLITIQUE — L1 SOCIO (licence de sociologie, 1re année).
// Matière `socio-politique`, classe « L1 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-politique',
  nom: 'Sociologie politique',

  titreMigration: 'SOCIOLOGIE POLITIQUE L1 SOCIO — POUVOIR ET DOMINATION, ÉTAT, VOTE ET PARTICIPATION (3 chapitres)',

  motif: `Contenu de la matière socio-politique de la licence de sociologie,
première année (classe « L1 socio »).

Trois chapitres : le pouvoir et la domination ; l’État ; le vote et la participation
politique. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le pouvoir et la domination',
          axe: 'Sociologie politique — 1re année',
          lecon: {
            titre: 'Puissance, domination, légitimité : Weber, Foucault, Bourdieu',
            cours: `La **sociologie politique** étudie les rapports de **pouvoir** dans la société : comment on obtient l’obéissance, comment elle se justifie, comment elle se transforme. Elle ne se limite pas aux gouvernants : elle s’intéresse aussi aux institutions, aux partis, aux citoyens et aux rapports de pouvoir dans la vie quotidienne.

## Puissance et domination chez Weber
**Max Weber** (*Économie et société*) distingue :
- la **puissance** (*Macht*) : toute chance de faire triompher sa volonté dans une relation sociale, même contre des résistances ;
- la **domination** (*Herrschaft*) : la chance de trouver des personnes prêtes à obéir à un ordre. Elle suppose des obéissants qui y trouvent un motif, une **croyance en la légitimité**.

Weber distingue trois types de domination **légitime** :
| Type | Fondement de la légitimité | Exemple |
| Légale-rationnelle | Croyance en la légalité de règles impersonnelles | Une administration, un gouvernement élu |
| Traditionnelle | Caractère sacré de la coutume | Une monarchie héréditaire |
| Charismatique | Qualités exceptionnelles d’un chef | Un prophète, un leader populaire |

Dans *Le Savant et le politique* (1919), il définit l’**État** par le **monopole de la violence physique légitime** sur un territoire.

## La définition du pouvoir par Dahl
Robert Dahl (1957) propose une définition par la relation : A a du pouvoir sur B dans la mesure où il peut obtenir de B qu’il fasse ce qu’il n’aurait pas fait sans cela. Steven Lukes (*Le pouvoir : une vue radicale*, 1974) en distingue **trois dimensions** : le pouvoir de **décider** (qui l’emporte dans les décisions), le pouvoir de **contrôler l’agenda** (empêcher qu’un sujet soit débattu, thèse de Bachrach et Baratz, 1962) et le pouvoir de **façonner les préférences** (faire accepter l’ordre existant comme naturel).

## Foucault : un pouvoir diffus
Michel Foucault (*Surveiller et punir*, 1975) analyse un pouvoir qui ne s’exerce pas seulement par la loi et la violence, mais par des **dispositifs de discipline** : prison, école, caserne, hôpital, qui surveillent, normalisent, produisent des corps dociles. Le pouvoir est partout, relationnel et productif, pas seulement répressif.

## Bourdieu : la violence symbolique
Pierre Bourdieu appelle **violence symbolique** une domination qui s’exerce avec l’adhésion, souvent inconsciente, de ceux qui la subissent, parce qu’elle apparaît comme naturelle et légitime (*La Domination masculine*, 1998 ; *La Reproduction*, 1970).

## Autres approches
- **Gramsci** (*Cahiers de prison*) parle d’**hégémonie** culturelle : une classe dominante gouverne autant par le consentement que par la contrainte.
- **Pierre Clastres** (*La Société contre l’État*, 1974) montre que certaines sociétés organisent leur vie pour empêcher la concentration du pouvoir.

## Domination et légitimité aujourd’hui
Une autorité est d’autant plus stable qu’elle est jugée légitime : les règles sont respectées sans contrainte permanente. Le déclin de la confiance dans les institutions, les scandales, les inégalités perçues peuvent éroder cette légitimité.

> Le pouvoir n’est pas seulement la force : il s’appuie sur des croyances qui rendent l’obéissance acceptable.

!> L’erreur classique : confondre puissance et domination. La puissance peut s’exercer par la contrainte seule ; la domination suppose une obéissance fondée sur la croyance en la légitimité.

## Cas pratique
*Exemple fictif.* Trois situations : (1) un maire fait appliquer un règlement voté par le conseil municipal ; (2) le chef d’une communauté est obéi parce que sa famille dirige le village depuis toujours ; (3) un mouvement social suit une porte-parole dont l’éloquence galvanise les foules.

*Analyse.* (1) domination **légale-rationnelle** : on obéit à des règles impersonnelles. (2) domination **traditionnelle** : la coutume fonde la légitimité. (3) domination **charismatique** : la qualité personnelle de la porte-parole fonde l’adhésion.

*Conclusion.* La grille de Weber aide à identifier **pourquoi** on obéit, non seulement **comment** on est contraint.`,
          },
          questions: [
            ['Quelle définition correspond à la domination chez Weber ?', ['La chance de trouver des personnes prêtes à obéir à un ordre', 'La force physique brute', 'Un impôt', 'La victoire électorale'], 0, 'Elle suppose une croyance en la légitimité.'],
            ['Quels sont les trois types de domination légitime selon Weber ?', ['Légale-rationnelle, traditionnelle, charismatique', 'Militaire, économique, religieuse', 'Familiale, sociale, scolaire', 'Locale, nationale, mondiale'], 0, 'Ils reposent sur des fondements de légitimité différents.'],
            ['Comment Weber définit-il l’État dans Le Savant et le politique ?', ['Par le monopole de la violence physique légitime', 'Par un territoire sans autorité', 'Par le budget', 'Par la monnaie'], 0, 'Le monopole de la contrainte légitime sur un territoire.'],
            ['Une obéissance fondée sur le respect de la coutume relève de la domination…', ['Traditionnelle', 'Charismatique', 'Légale-rationnelle', 'Économique'], 0, 'La coutume ancienne fonde la légitimité.'],
            ['Quel ouvrage de Foucault étudie les dispositifs de discipline ?', ['Surveiller et punir', 'La Distinction', 'Les Mots et les choses', 'La Société contre l’État'], 0, 'Publié en 1975.'],
            ['Que désigne la violence symbolique chez Bourdieu ?', ['Une domination acceptée parce qu’elle paraît naturelle et légitime', 'Une violence physique', 'Un geste artistique', 'Un conflit armé'], 0, 'Elle s’exerce avec l’adhésion de ceux qui la subissent.'],
            ['Quel penseur parle d’hégémonie culturelle ?', ['Antonio Gramsci', 'Max Weber', 'Émile Durkheim', 'Claude Lévi-Strauss'], 0, 'Dans les Cahiers de prison.'],
            ['Quelle idée soutient Pierre Clastres dans La Société contre l’État ?', ['Certaines sociétés empêchent la concentration du pouvoir', 'Toutes les sociétés ont un État', 'Le pouvoir est toujours militaire', 'L’État n’existe pas'], 0, 'Il montre des sociétés qui refusent la séparation entre chef et groupe.'],
            ['Pour Lukes, la deuxième dimension du pouvoir consiste à…', ['Contrôler l’agenda des sujets débattus', 'Voter', 'Menacer', 'Corrompre'], 0, 'Empêcher qu’un sujet soit mis en débat est une forme de pouvoir.'],
            ['Un chef est suivi pour ses qualités exceptionnelles. Quel type de domination ?', ['Charismatique', 'Traditionnelle', 'Légale-rationnelle', 'Économique'], 0, 'L’adhésion se fonde sur le charisme du chef.'],
            ['Puissance et domination sont synonymes chez Weber.', ['Vrai', 'Faux'], 1, 'La domination suppose une obéissance fondée sur la légitimité ; la puissance peut être pure contrainte.'],
            ['Un fonctionnaire applique un règlement parce qu’il est conforme à la loi. Quelle légitimité ?', ['Légale-rationnelle', 'Charismatique', 'Traditionnelle', 'Sacrée'], 0, 'Il obéit à des règles impersonnelles.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’État',
          axe: 'Sociologie politique — 1re année',
          lecon: {
            titre: 'Naissance, fonctions et transformations de l’État',
            cours: `L’**État** est l’organisation politique qui exerce, sur une population et un territoire, un pouvoir souverain. Juridiquement, on lui reconnaît trois éléments : un **territoire**, une **population** et une **autorité** souveraine. Sociologiquement, on le décrit comme un ensemble d’institutions (administration, armée, justice, police, fisc) qui détiennent des ressources de contrainte et de légitimation.

## Définitions classiques
- **Max Weber** : l’État est une communauté humaine qui revendique, avec succès, le **monopole de la violence physique légitime** sur un territoire.
- **Thomas Hobbes** (*Léviathan*, 1651) : les hommes cèdent des droits à un souverain pour sortir de la guerre de tous contre tous.
- **Karl Marx** : l’État tend à servir les intérêts de la classe dominante.
- **Pierre Bourdieu** : l’État détient le monopole de la **violence symbolique légitime** : il impose des catégories (état civil, diplômes, noms) perçues comme naturelles (*La Noblesse d’État*, 1989).

## La formation de l’État moderne
**Norbert Elias** (*La Dynamique de l’Occident*, 1939) explique que l’État se construit par la concentration progressive de deux **monopoles** : celui de la **force militaire** et celui de l’**impôt**, qui se renforcent mutuellement. **Charles Tilly** (*Coercition, capital et États européens*, 1990) résume : la guerre fait l’État, et l’État fait la guerre. L’État-nation se développe en Europe à partir du XVIe siècle et se consolide avec les révolutions du XVIIIe et du XIXe siècle.

## Les fonctions de l’État
| Fonction | Contenu |
| **Régalienne** | Sécurité, justice, défense, diplomatie, monnaie |
| **Économique** | Régulation, politique budgétaire, entreprises publiques |
| **Sociale** | Redistribution, protection sociale, santé, éducation |
| **Culturelle** | Langue, école, patrimoine, mémoire nationale |

L’**État-providence** se développe au XXe siècle. Le rapport de William Beveridge (1942) inspire la protection sociale britannique ; en France, la **Sécurité sociale** est créée en 1945.

## Organisation et séparation des pouvoirs
**Montesquieu** (*De l’esprit des lois*, 1748) défend la **séparation des pouvoirs** législatif, exécutif et judiciaire pour limiter l’arbitraire. L’**État de droit** soumet l’État lui-même aux règles juridiques, avec des juges indépendants. On distingue aussi :
- l’**État unitaire** (un seul centre de décision, comme la France, même si elle est décentralisée) ;
- l’**État fédéral** (compétences partagées entre l’État central et des entités fédérées, comme l’Allemagne ou les États-Unis).

## Les transformations contemporaines
- **Décentralisation** : transfert de compétences aux collectivités locales (lois de 1982-1983 en France).
- **Européanisation** et **mondialisation** : une part des décisions se prend à l’échelle européenne ou internationale.
- **Privatisations** et **nouvelle gestion publique** : l’État se fait plus gestionnaire et régulateur, parfois moins producteur.
- **Contestation** : les citoyens attendent beaucoup de l’État tout en le critiquant.

> L’État n’est pas seulement une administration : c’est un pouvoir qui monopolise des ressources et impose des catégories de pensée.

!> L’erreur classique : confondre État et gouvernement. Le gouvernement change à chaque élection ; l’État désigne l’organisation durable des institutions.

## Cas pratique
*Exemple fictif.* Un étudiant doit classer quatre politiques publiques : (1) le maintien de l’ordre dans une manifestation ; (2) le versement d’allocations familiales ; (3) la politique monétaire d’un pays ; (4) l’enseignement obligatoire.

*Analyse.* (1) fonction **régalienne** (sécurité) ; (2) fonction **sociale** (redistribution, État-providence) ; (3) fonction **économique** (ou régalienne selon que la monnaie est considérée comme attribut de souveraineté) ; (4) fonction **sociale** et **culturelle** (éducation).

*Conclusion.* Les fonctions de l’État se croisent, mais la grille régalien / économique / social aide à situer une politique publique.`,
          },
          questions: [
            ['Quels éléments définissent juridiquement un État ?', ['Un territoire, une population et une autorité souveraine', 'Un parti, un syndicat, une église', 'Une monnaie et une armée seulement', 'Un drapeau et un hymne seulement'], 0, 'La définition classique associe ces trois éléments.'],
            ['Que représente le Léviathan de Hobbes ?', ['Un souverain auquel on cède des droits pour assurer la paix', 'Un monstre marin sans sens politique', 'Une révolution', 'Une constitution fédérale'], 0, 'Hobbes publie Léviathan en 1651.'],
            ['Quel sociologue explique la formation de l’État par le monopole de la force et de l’impôt ?', ['Norbert Elias', 'Émile Durkheim', 'Marcel Mauss', 'Erving Goffman'], 0, 'Dans La Dynamique de l’Occident (1939).'],
            ['Quelle formule résume la thèse de Charles Tilly ?', ['La guerre fait l’État', 'L’État fait le marché', 'L’État fait le droit', 'Le marché fait l’État'], 0, 'Dans les États européens, la guerre a stimulé la construction de l’État.'],
            ['Quelles sont les fonctions régaliennes ?', ['Sécurité, justice, défense, diplomatie', 'Culture, santé, loisirs', 'Commerce, agriculture, tourisme', 'Éducation, sports, jeux'], 0, 'Ce sont les fonctions traditionnelles de souveraineté.'],
            ['En quelle année la Sécurité sociale est-elle créée en France ?', ['1945', '1936', '1958', '1982'], 0, 'Les ordonnances de 1945 la mettent en place.'],
            ['Qui défend la séparation des pouvoirs dans De l’esprit des lois (1748) ?', ['Montesquieu', 'Rousseau', 'Hobbes', 'Tocqueville'], 0, 'Législatif, exécutif, judiciaire.'],
            ['Que signifie État de droit ?', ['Un État soumis lui-même aux règles juridiques', 'Un État sans lois', 'Un État gouverné par un seul parti', 'Un État sans juge'], 0, 'Les gouvernants sont soumis au droit.'],
            ['Quelle est la différence entre État et gouvernement ?', ['L’État est durable, le gouvernement change avec les élections', 'Il n’y en a aucune', 'Le gouvernement est durable, l’État change souvent', 'L’État est toujours fédéral'], 0, 'Le gouvernement est une équipe au pouvoir ; l’État est l’organisation durable.'],
            ['La France est un État fédéral.', ['Vrai', 'Faux'], 1, 'La France est un État unitaire décentralisé.'],
            ['Qui parle de monopole de la violence symbolique légitime ?', ['Pierre Bourdieu', 'Max Weber', 'Karl Marx', 'Thomas Hobbes'], 0, 'Dans ses travaux sur l’État.'],
            ['Le versement d’allocations familiales relève surtout de la fonction…', ['Sociale (État-providence)', 'Régalienne', 'Judiciaire', 'Diplomatique'], 0, 'Il s’agit de redistribution et de protection sociale.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le vote et la participation politique',
          axe: 'Sociologie politique — 1re année',
          lecon: {
            titre: 'Qui vote, pourquoi et comment : abstention, déterminants, calculs',
            cours: `Voter est l’acte le plus visible de la participation politique, mais il n’en est qu’une forme. La sociologie électorale cherche à comprendre **qui vote**, **pour qui** et **pourquoi**.

## Les droits de vote en France
| Date | Événement |
| 1848 | Suffrage universel masculin |
| 1944 | Droit de vote des femmes (exercé en 1945) |
| 1974 | Majorité et droit de vote à 18 ans (loi du 5 juillet 1974) |

## Les modèles explicatifs du vote
| Modèle | Idée | Auteurs |
| **Déterminants sociaux** | Le vote dépend de l’appartenance sociale : classe, religion, lieu de vie | Lazarsfeld (*The People’s Choice*, 1944), école de Columbia ; André Siegfried (*Tableau politique de la France de l’Ouest*, 1913) |
| **Identification partisane** | On s’attache à un parti, souvent hérité | École de Michigan (*The American Voter*, 1960) |
| **Choix rationnel** | L’électeur compare les offres pour maximiser son intérêt | Anthony Downs (*An Economic Theory of Democracy*, 1957) |

La théorie de Columbia résume : « on pense politiquement comme on est socialement ». Le modèle du choix rationnel est critiqué : le coût de l’information est élevé, et l’intérêt personnel n’épuise pas les motifs de vote (appartenance, valeurs).

## Les facteurs du vote en France
Les enquêtes électorales montrent l’influence de l’âge, de la profession, du diplôme, du revenu, du lieu de résidence, de la religion et de la socialisation familiale. Les liens sont **probabilistes** : ils décrivent des tendances, non des destins individuels. On observe un **vote volatil** de plus en plus fréquent : les électeurs changent plus facilement de choix d’une élection à l’autre.

## Calculs électoraux
- **Inscrits** : personnes sur les listes électorales.
- **Votants** : personnes qui ont déposé un bulletin.
- **Suffrages exprimés** = votants − bulletins blancs − bulletins nuls.
- **Taux de participation** = votants ÷ inscrits × 100.
- **Taux d’abstention** = (inscrits − votants) ÷ inscrits × 100.
- **Score d’un candidat** = voix ÷ suffrages exprimés × 100.

Exemple fictif : une commune de 10 000 inscrits ; 6 200 votants, dont 100 bulletins blancs et 100 nuls ; le candidat A obtient 2 400 voix.
- Participation : 6 200 ÷ 10 000 × 100 = **62 %** ; abstention : **38 %**.
- Suffrages exprimés : 6 200 − 100 − 100 = **6 000**.
- Score de A : 2 400 ÷ 6 000 × 100 = **40 %** des suffrages exprimés ; soit 2 400 ÷ 10 000 × 100 = **24 %** des inscrits.

## L’abstention
L’abstention n’est pas un bloc homogène : on distingue l’**abstention sociologique** (électeurs éloignés du jeu politique, souvent moins diplômés, plus jeunes ou précaires), l’**abstention politique** (choix de protester ou de ne pas se reconnaître dans l’offre) et l’**abstention intermittente** (on vote à certaines élections seulement). Daniel Gaxie (*Le Cens caché*, 1978) montre que le sentiment de compétence politique est inégalement distribué, ce qui produit une sélection sociale de la participation. Pierre Bourdieu (« L’opinion publique n’existe pas », 1973) critique l’idée que les sondages mesurent des opinions déjà formées.

## Participation non conventionnelle
La participation politique comprend aussi la **pétition**, la **manifestation**, la **grève**, le **boycott**, l’action associative, l’engagement en ligne. Barnes et Kaase (*Political Action*, 1979) distinguent les formes **conventionnelles** (voter, adhérer à un parti) et **non conventionnelles** (manifester, boycotter).

> Voter n’est pas un acte purement individuel : il est inscrit dans des appartenances sociales et des rapports de pouvoir.

!> L’erreur classique : calculer le score d’un candidat sur les inscrits au lieu des suffrages exprimés. Le pourcentage officiel se calcule sur les exprimés.

## Cas pratique
*Exemple fictif.* Dans une autre commune, 8 000 inscrits, 5 600 votants, 80 blancs et 120 nuls ; le candidat B obtient 2 600 voix.

*Analyse.* Participation : 5 600 ÷ 8 000 × 100 = 70 % ; abstention 30 %. Exprimés : 5 600 − 80 − 120 = 5 400. Score de B : 2 600 ÷ 5 400 × 100 ≈ **48,1 %**.

*Conclusion.* Il faut identifier les bonnes bases de calcul avant d’interpréter un résultat électoral.`,
          },
          questions: [
            ['En quelle année le suffrage universel masculin est-il instauré en France ?', ['1848', '1789', '1944', '1974'], 0, 'La Deuxième République l’établit en 1848.'],
            ['Que dit la loi du 5 juillet 1974 ?', ['La majorité et le droit de vote passent à 18 ans', 'Le vote devient obligatoire', 'Les femmes votent', 'Le vote par correspondance est généralisé'], 0, 'Elle abaisse la majorité de 21 à 18 ans.'],
            ['Quel modèle résume « on pense politiquement comme on est socialement » ?', ['Les déterminants sociaux (Columbia)', 'Le choix rationnel', 'L’identification partisane', 'Le vote sanction'], 0, 'Lazarsfeld et l’école de Columbia.'],
            ['Quel auteur propose un modèle du choix rationnel en 1957 ?', ['Anthony Downs', 'Paul Lazarsfeld', 'André Siegfried', 'Daniel Gaxie'], 0, 'An Economic Theory of Democracy.'],
            ['Qui a écrit Le Cens caché (1978) ?', ['Daniel Gaxie', 'Pierre Bourdieu', 'Max Weber', 'Anthony Downs'], 0, 'Gaxie étudie l’inégalité des compétences politiques.'],
            ['Quelle est la formule du taux de participation ?', ['votants ÷ inscrits × 100', 'exprimés ÷ votants × 100', 'blancs ÷ inscrits × 100', 'abstentionnistes ÷ votants × 100'], 0, 'On rapporte les votants aux inscrits.'],
            ['Une commune compte 5 000 inscrits et 3 500 votants. Quel est le taux d’abstention ?', ['30 %', '70 %', '35 %', '15 %'], 0, '(5 000 − 3 500) ÷ 5 000 × 100 = 30 %.'],
            ['Avec 3 500 votants, 60 blancs et 40 nuls, combien y a-t-il de suffrages exprimés ?', ['3 400', '3 500', '3 440', '3 560'], 0, '3 500 − 60 − 40 = 3 400.'],
            ['Un candidat obtient 1 360 voix sur 3 400 exprimés. Quel est son score ?', ['40 %', '38,9 %', '34 %', '13,6 %'], 0, '1 360 ÷ 3 400 × 100 = 40 %.'],
            ['Quelle est la caractéristique de l’abstention intermittente ?', ['On vote à certaines élections seulement', 'On ne vote jamais', 'On vote blanc toujours', 'On vote par procuration'], 0, 'Elle n’est ni systématique ni définitive.'],
            ['Le score officiel d’un candidat se calcule sur les inscrits.', ['Vrai', 'Faux'], 1, 'Il se calcule sur les suffrages exprimés.'],
            ['Quelle forme de participation est « non conventionnelle » selon Barnes et Kaase ?', ['La manifestation', 'Le vote', 'L’adhésion à un parti', 'La candidature à une élection'], 0, 'Manifestation, pétition, boycott en font partie.'],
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
