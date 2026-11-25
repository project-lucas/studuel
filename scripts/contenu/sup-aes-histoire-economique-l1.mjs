// HISTOIRE ÉCONOMIQUE ET SOCIALE — L1 AES (licence d’administration économique et sociale, 1re année).
// Matière `aes-histoire-economique`, classe « L1 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-histoire-economique',
  nom: 'Histoire économique et sociale',

  titreMigration: 'HISTOIRE ÉCONOMIQUE ET SOCIALE L1 AES — RÉVOLUTION INDUSTRIELLE, CRISES DE 1929 ET 2008, TRENTE GLORIEUSES (3 chapitres)',

  motif: `Contenu de la matière aes-histoire-economique de la licence AES,
première année (classe « L1 aes »).

Trois chapitres : la révolution industrielle ; les crises économiques de 1929 et 2008 ;
les Trente Glorieuses. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un
cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La révolution industrielle',
          axe: 'Histoire économique et sociale — 1re année',
          lecon: {
            titre: 'Du charbon et de la vapeur à la société industrielle',
            cours: `La **révolution industrielle** désigne le passage d’une économie surtout agricole et artisanale à une économie fondée sur la **production mécanisée**, l’usine, l’énergie du charbon puis de l’électricité et du pétrole. Elle débute en **Grande-Bretagne** dans la seconde moitié du XVIIIe siècle, gagne l’Europe occidentale et les États-Unis au XIXe siècle. On distingue deux phases.

## Pourquoi la Grande-Bretagne d’abord ?
Plusieurs facteurs se combinent :
- une **révolution agricole** : les **enclosures** (clôture des terres) et les nouvelles techniques augmentent les rendements, libèrent de la main-d’œuvre et nourrissent une population en croissance ;
- des **ressources** : charbon et fer abondants ;
- un **capital** disponible, des banques, un commerce maritime et colonial puissant ;
- un **marché intérieur** unifié et une stabilité politique après 1688 ;
- un climat favorable à l’**innovation** technique.

## La première révolution industrielle (vers 1760-1850)
Ses innovations clés :
| Domaine | Innovations |
| **Textile** | Spinning jenny de Hargreaves (années 1760), métier hydraulique d’Arkwright (1769), mule-jenny de Crompton (1779), métier à tisser mécanique de Cartwright (1785) |
| **Énergie** | Machine à vapeur, perfectionnée par James Watt à partir de 1769 |
| **Métallurgie** | Fonte au coke (famille Darby) |
| **Transports** | Chemin de fer : ligne Stockton-Darlington (1825), Liverpool-Manchester (1830), locomotive de Stephenson |

Les entreprises s’installent en **usines** (le factory system), l’énergie remplace la force humaine ou animale. En France, l’industrialisation est plus lente et progressive : elle s’accélère sous la monarchie de Juillet et le Second Empire, avec la loi de 1842 sur les grandes lignes de chemin de fer.

## La seconde révolution industrielle (vers 1870-1914)
Elle repose sur de nouvelles sources d’énergie et de nouvelles industries :
- **électricité** (dynamo, ampoule, tramway), **pétrole** et moteur à explosion ;
- **chimie** (colorants, engrais) et **sidérurgie** de l’acier (procédé Bessemer, 1856) ;
- l’**automobile** : en 1908, Ford lance le modèle T ;
- la **grande entreprise** (sociétés par actions, concentration, cartels, trusts).
L’organisation du travail évolue : le **taylorisme** (organisation scientifique du travail, division et chronométrage des tâches) puis le **fordisme** (chaîne de montage, production en série, salaires relevés pour créer une consommation de masse).

## Les conséquences sociales
- **Exode rural** et **urbanisation** : les villes industrielles s’étendent ;
- naissance d’une **classe ouvrière** : longues journées de travail, salaires faibles, travail des femmes et des enfants ;
- les ouvriers s’organisent : la **loi Le Chapelier** (1791) interdisait les coalitions, le droit de grève est reconnu en 1864 (loi Ollivier), les **syndicats** sont autorisés par la loi Waldeck-Rousseau (1884) ;
- une législation sociale apparaît : la loi de 1841 limite le travail des enfants dans les manufactures ;
- la « **question sociale** » naît : le libéralisme s’oppose aux socialismes et à la doctrine sociale de l’Église.

> L’industrialisation n’est pas un événement brutal mais un processus long et inégal selon les pays et les régions.

!> L’erreur classique : présenter la révolution industrielle comme simultanée dans toute l’Europe. La Grande-Bretagne est en avance, la France et l’Allemagne suivent avec des rythmes différents.

## Cas pratique
*Sujet.* « Pourquoi la révolution industrielle commence-t-elle en Grande-Bretagne ? »

*Plan.* (1) Des conditions préalables : agriculture productive, capitaux, ressources en charbon et fer, marché colonial. (2) Des innovations techniques décisives : textile, vapeur, métallurgie. (3) Des institutions favorables : stabilité politique, banque, droit de propriété.

*Conclusion.* La conjonction de facteurs agricoles, financiers, techniques et institutionnels, plutôt qu’une cause unique, explique l’avance britannique.`,
          },
          questions: [
            ['Dans quel pays la révolution industrielle débute-t-elle ?', ['La France', 'L’Allemagne', 'La Grande-Bretagne', 'Les États-Unis'], 2, 'Elle commence en Grande-Bretagne dans la seconde moitié du XVIIIe siècle.'],
            ['Quelle énergie est au cœur de la première révolution industrielle ?', ['Le pétrole', 'Le charbon', 'L’électricité', 'Le nucléaire'], 1, 'Le charbon alimente la machine à vapeur.'],
            ['Quel inventeur perfectionne la machine à vapeur à partir de 1769 ?', ['James Watt', 'Henry Ford', 'Thomas Edison', 'Frederick Taylor'], 0, 'Watt améliore sensiblement la machine de Newcomen.'],
            ['Que désignent les enclosures ?', ['La clôture des terres agricoles', 'La construction de prisons', 'Des usines textiles', 'Des taxes sur le pain'], 0, 'Elles transforment l’agriculture et libèrent de la main-d’œuvre.'],
            ['Quelle ligne de chemin de fer est ouverte en 1825 en Angleterre ?', ['Paris-Rouen', 'Stockton-Darlington', 'Berlin-Potsdam', 'Londres-Édimbourg'], 1, 'C’est l’une des premières lignes ouvertes avec traction à la vapeur.'],
            ['Quelles innovations caractérisent la seconde révolution industrielle ?', ['Électricité, pétrole, chimie, acier', 'Machine à vapeur seule', 'Métier à tisser manuel', 'Moulin à vent'], 0, 'Ces nouvelles énergies et industries marquent la période 1870-1914.'],
            ['Que désigne le taylorisme ?', ['L’organisation scientifique du travail par division et chronométrage des tâches', 'Un système de syndicats', 'Une doctrine socialiste', 'Un type de machine'], 0, 'Frederick Taylor cherche à accroître la productivité.'],
            ['Le fordisme repose sur…', ['La chaîne de montage et la production en série, avec des salaires permettant la consommation de masse', 'Le travail à domicile', 'L’artisanat de luxe', 'La production sur commande'], 0, 'Henry Ford veut que ses ouvriers puissent acheter les voitures.'],
            ['Quelle loi française de 1884 autorise les syndicats professionnels ?', ['La loi Le Chapelier', 'La loi Waldeck-Rousseau', 'La loi Ollivier', 'La loi Guizot'], 1, 'La loi Waldeck-Rousseau reconnaît la liberté syndicale.'],
            ['Quelle loi de 1791 interdit coalitions et corporations ?', ['La loi Le Chapelier', 'La loi Waldeck-Rousseau', 'La loi de 1841', 'La loi Ollivier'], 0, 'Elle interdit aux ouvriers de s’associer pour défendre leurs intérêts.'],
            ['Que fait la loi française de 1841 ?', ['Elle limite le travail des enfants dans les manufactures', 'Elle crée l’assurance maladie', 'Elle autorise le droit de grève', 'Elle fixe la journée de huit heures'], 0, 'C’est l’une des premières lois sociales françaises.'],
            ['La France s’industrialise au même rythme et à la même date que la Grande-Bretagne.', ['Vrai', 'Faux'], 1, 'Elle s’industrialise plus lentement, avec un décalage et des rythmes régionaux.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les crises économiques : 1929 et 2008',
          axe: 'Histoire économique et sociale — 1re année',
          lecon: {
            titre: 'De la Grande Dépression à la crise financière mondiale',
            cours: `Les **crises économiques** sont des ruptures brutales de l’activité. Deux d’entre elles dominent l’histoire contemporaine : la **Grande Dépression** (1929) et la **crise financière** de 2008.

## La crise de 1929
### Les causes
Dans les années 1920, les États-Unis connaissent une forte croissance, fondée sur la consommation de masse, l’automobile et le crédit. Plusieurs fragilités s’accumulent : **spéculation boursière** financée par le crédit, **inégalités** de revenus, **surproduction** agricole et industrielle, système bancaire fragile.

### Le déclenchement
Le **24 octobre 1929** (« jeudi noir ») puis le **29 octobre** (« mardi noir »), la Bourse de **Wall Street** s’effondre. Les épargnants sont ruinés, les banques font faillite, les entreprises licencient, la demande s’effondre : le cercle vicieux s’installe. Entre 1929 et 1933, la production américaine recule d’environ un quart ; vers 1933, environ **un quart de la population active** est au chômage.

### La contagion
La crise se propage à l’échelle mondiale : fin de l’étalon-or dans plusieurs pays, effondrement du commerce mondial amplifié par le **protectionnisme** (la loi Smoot-Hawley de 1930 relève les droits de douane américains). L’Allemagne est durement touchée : le chômage massif favorise la montée du nazisme. La France est atteinte plus tard (1931-1932).

### Les réponses
- **New Deal** du président **Franklin Roosevelt** (1933) : grands travaux, aides aux agriculteurs, loi **Glass-Steagall** séparant banques de dépôt et banques d’investissement, assurance des dépôts, droit syndical ;
- En France, le **Front populaire** (1936) : accords de Matignon, congés payés, semaine de quarante heures ;
- Sur le plan théorique, **Keynes** justifie l’intervention de l’État.

## La crise de 2008
### Les causes
Des **crédits immobiliers à risque** (**subprimes**) sont accordés aux États-Unis à des ménages peu solvables, dans un contexte de bulle immobilière et de taux bas. Ces créances sont regroupées et revendues sous forme de titres (**titrisation**) à des investisseurs du monde entier. Le risque est dilué et masqué.

### Le déclenchement
La baisse des prix de l’immobilier entraîne des défauts de paiement, puis des pertes pour les banques (2007). Le **15 septembre 2008**, la banque d’investissement **Lehman Brothers** fait faillite : la confiance disparaît, le marché interbancaire se bloque. La récession touche la plupart des économies en 2009.

### Les réponses
Les États sauvent les banques et lancent des **plans de relance**. Les **banques centrales** baissent fortement leurs taux et injectent des liquidités, puis achètent des titres (assouplissement quantitatif). La régulation financière est renforcée (exigences de fonds propres). En zone euro, la crise des **dettes souveraines** (Grèce, Irlande, Portugal, à partir de 2010) force à des plans d’aide et à l’austérité.

## Comparaison
| Point | 1929 | 2008 |
| Origine | Krach boursier, crédit, surproduction | Crédit immobilier, titrisation, bulle |
| Réaction des banques centrales | Insuffisante, étalon-or | Massive : baisse des taux, injection de liquidités |
| Intervention de l’État | Tardive, puis New Deal | Rapide : sauvetage des banques, relance |
| Résultat | Dépression longue | Récession profonde mais plus courte |

> Les crises financières naissent d’un excès de crédit et de confiance ; leur gravité dépend de la réponse des autorités.

!> L’erreur classique : dire que le krach d’octobre 1929 est l’unique cause de la Grande Dépression. Il révèle et amplifie des déséquilibres préexistants, aggravés ensuite par les faillites bancaires et le protectionnisme.

## Cas pratique
*Sujet.* « Comparer les réponses politiques aux crises de 1929 et de 2008. »

*Analyse.* En 1929-1932, les autorités laissent les faillites bancaires se multiplier, maintiennent l’étalon-or et relèvent les tarifs douaniers ; le New Deal vient en 1933. En 2008, l’expérience de 1929 conduit à agir vite : sauvetage de banques, injection de liquidités, relance budgétaire, coordination internationale (G20).

*Conclusion.* La mémoire de 1929 a influencé les décideurs de 2008, ce qui a évité une dépression comparable, au prix d’une hausse des dettes publiques.`,
          },
          questions: [
            ['En quelle année survient le krach de Wall Street ?', ['1914', '1929', '1939', '1973'], 1, 'L’effondrement de la Bourse de New York a lieu en octobre 1929.'],
            ['Quel jour est appelé « jeudi noir » ?', ['Le 24 octobre 1929', 'Le 15 septembre 2008', 'Le 1er janvier 1930', 'Le 4 mars 1933'], 0, 'Le 24 octobre 1929 voit l’effondrement des cours.'],
            ['Quel président lance le New Deal ?', ['Herbert Hoover', 'Franklin Roosevelt', 'Woodrow Wilson', 'Harry Truman'], 1, 'Roosevelt est élu en 1932 et prend ses fonctions en 1933.'],
            ['Que fait la loi Glass-Steagall de 1933 ?', ['Elle sépare banques de dépôt et banques d’investissement', 'Elle interdit la Bourse', 'Elle crée l’euro', 'Elle relève les droits de douane'], 0, 'Elle vise à limiter les risques pris avec les dépôts des clients.'],
            ['Quelle loi américaine de 1930 relève fortement les droits de douane ?', ['Smoot-Hawley', 'Glass-Steagall', 'Wagner', 'Marshall'], 0, 'Elle accentue le recul du commerce mondial.'],
            ['Que désignent les subprimes ?', ['Des crédits immobiliers accordés à des ménages peu solvables', 'Des obligations d’État', 'Des actions de banques', 'Des assurances-vie'], 0, 'Ces crédits risqués sont à l’origine de la crise de 2007-2008.'],
            ['Quelle banque d’investissement fait faillite le 15 septembre 2008 ?', ['Goldman Sachs', 'Lehman Brothers', 'Deutsche Bank', 'HSBC'], 1, 'Cette faillite précipite la crise de confiance mondiale.'],
            ['Qu’est-ce que la titrisation ?', ['La transformation de créances en titres négociables', 'L’achat d’or', 'La suppression de la monnaie', 'La baisse des impôts'], 0, 'Les crédits sont regroupés et revendus sous forme de titres.'],
            ['Quelle différence essentielle dans la réponse des banques centrales entre 1929 et 2008 ?', ['En 2008, elles injectent massivement des liquidités et baissent leurs taux', 'Elles ne font rien dans les deux cas', 'En 1929, elles injectent plus qu’en 2008', 'En 2008, elles rétablissent l’étalon-or'], 0, 'L’expérience de la Grande Dépression a conduit à agir vite et fort.'],
            ['Quels pays sont touchés par la crise des dettes souveraines de la zone euro à partir de 2010 ?', ['La Grèce, l’Irlande, le Portugal', 'La Suède et le Danemark', 'Le Japon et la Chine', 'Le Brésil et l’Argentine'], 0, 'Ces pays doivent recourir à des plans d’aide.'],
            ['Vers 1933, environ un quart de la population active américaine est au chômage.', ['Vrai', 'Faux'], 0, 'C’est l’ordre de grandeur du chômage au plus fort de la crise.'],
            ['Quelle mesure du Front populaire en France (1936) fait suite à la crise ?', ['Les congés payés et la semaine de quarante heures', 'La suppression des syndicats', 'L’abolition de l’impôt', 'Le retour à l’étalon-or'], 0, 'Les accords de Matignon améliorent la condition des salariés.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les Trente Glorieuses',
          axe: 'Histoire économique et sociale — 1re année',
          lecon: {
            titre: 'Croissance, plein emploi et État-providence en France (1945-1973)',
            cours: `L’expression « **Trente Glorieuses** » est due à l’économiste **Jean Fourastié** (1979, *Les Trente Glorieuses ou la révolution invisible*). Elle désigne la période de **forte croissance** qui va de **1945 à 1973** dans les pays développés, en particulier en France. Le taux de croissance annuel moyen du PIB français est d’environ **5 %**, le plein emploi est la règle, le niveau de vie augmente fortement.

## Les causes de la croissance
- **La reconstruction** après 1945 : besoins immenses en logements, infrastructures, équipements.
- **L’aide américaine** : le **plan Marshall** (1948-1952) apporte des dollars et des biens ; les accords de **Bretton Woods** (1944) organisent un système monétaire stable autour du dollar.
- **Le rôle de l’État** : le **Commissariat général au Plan** (1946, Jean Monnet) oriente l’investissement ; les **nationalisations** de 1945-1946 (EDF, Gaz de France, Renault, charbonnages, grandes banques) donnent à l’État des leviers.
- **La démographie** : le baby-boom (1945-1965) soutient la demande.
- **La productivité** : la modernisation de l’agriculture libère des travailleurs (exode rural), l’industrie adopte le **fordisme**.
- **Une énergie abondante et bon marché** : le pétrole importé.
- **L’ouverture des échanges** : la CECA (1951), puis le **traité de Rome** (1957) qui crée la **Communauté économique européenne** et le marché commun.

## Les transformations de la société
- **Consommation de masse** : automobile, électroménager, télévision, logement collectif ; apparition des supermarchés et de la grande distribution.
- **Urbanisation** : grands ensembles, villes nouvelles.
- **Tertiarisation et salarisation** : l’agriculture ne représente plus qu’une faible part de l’emploi ; les classes moyennes salariées se développent.
- **État-providence** : création de la **Sécurité sociale** (ordonnances d’octobre 1945), allocations familiales, retraites, assurance maladie ; **SMIG** (1950) puis **SMIC** (1970) ; démocratisation de l’enseignement.
- **Relations sociales** : conventions collectives, accords de Grenelle (1968).

## Un calcul de croissance
Si le PIB augmente de 5 % par an pendant 30 ans, il est multiplié par 1,05 à la puissance 30, soit environ **4,3**. C’est l’ordre de grandeur de la transformation que Fourastié appelle la « révolution invisible ».

## La fin de la période
Plusieurs ruptures mettent fin à cette croissance :
1. **1971** : les États-Unis mettent fin à la convertibilité du dollar en or (le 15 août, décision du président Nixon), fin du système de Bretton Woods ;
2. **octobre 1973** : le **premier choc pétrolier** (guerre du Kippour, quadruplement du prix du baril) ;
3. un ralentissement de la productivité, la saturation de certains marchés, la concurrence de nouveaux pays industrialisés ;
4. l’apparition de la **stagflation** (inflation et chômage simultanés) et du chômage de masse.

## Limites et critiques
La croissance est inégale : travail pénible pour de nombreux ouvriers, inégalités persistantes, immigrés logés dans de mauvaises conditions, coût environnemental peu perçu, décolonisation.

> Les Trente Glorieuses reposent sur un compromis : forte croissance, redistribution sociale et intervention de l’État.

!> L’erreur classique : voir les Trente Glorieuses comme une période sans difficultés. Elles s’accompagnent de tensions sociales (grèves de 1947-1948, 1968), de guerres coloniales et d’inégalités.

## Cas pratique
*Sujet.* « La fin des Trente Glorieuses est-elle due au seul choc pétrolier ? »

*Analyse.* Le choc de 1973 est un déclencheur visible, mais des facteurs plus profonds apparaissent avant : fin de Bretton Woods (1971), essoufflement des gains de productivité du fordisme, saturation de la demande d’équipement, concurrence internationale.

*Conclusion.* Le choc pétrolier révèle un épuisement du modèle de croissance plus qu’il ne le provoque seul.`,
          },
          questions: [
            ['Qui est l’auteur de l’expression « Trente Glorieuses » ?', ['Jean Fourastié', 'John Maynard Keynes', 'Jean Monnet', 'Charles de Gaulle'], 0, 'Fourastié la popularise dans son ouvrage de 1979.'],
            ['Quelles dates délimitent habituellement les Trente Glorieuses ?', ['1914-1944', '1945-1973', '1960-1990', '1973-2003'], 1, 'De la fin de la Seconde Guerre mondiale au premier choc pétrolier.'],
            ['Quel est le taux de croissance annuel moyen du PIB français pendant cette période ?', ['Environ 1 %', 'Environ 2 %', 'Environ 5 %', 'Environ 10 %'], 2, 'La croissance est d’environ 5 % par an.'],
            ['Quel dispositif américain aide à la reconstruction de l’Europe entre 1948 et 1952 ?', ['Le plan Marshall', 'Le New Deal', 'Le plan Young', 'Le plan Dawes'], 0, 'Le plan Marshall finance la reconstruction économique de l’Europe de l’Ouest.'],
            ['Quel organisme de planification est créé en France en 1946 ?', ['Le Commissariat général au Plan', 'La Banque de France', 'L’INSEE', 'La Cour des comptes'], 0, 'Dirigé par Jean Monnet, il fixe des objectifs d’investissement.'],
            ['Quelle institution sociale est créée en 1945 en France ?', ['La Sécurité sociale', 'Le RSA', 'Le chômage partiel', 'La CSG'], 0, 'Les ordonnances d’octobre 1945 organisent la Sécurité sociale.'],
            ['Quel traité de 1957 crée la Communauté économique européenne ?', ['Le traité de Rome', 'Le traité de Maastricht', 'Le traité de Versailles', 'Le traité de Paris'], 0, 'Le traité de Rome institue un marché commun entre six pays.'],
            ['En quelle année survient le premier choc pétrolier ?', ['1956', '1968', '1973', '1981'], 2, 'Le prix du baril quadruple à l’automne 1973.'],
            ['Que décide le président Nixon en août 1971 ?', ['L’arrêt de la convertibilité du dollar en or', 'La création de l’euro', 'Le plan Marshall', 'La nationalisation des banques'], 0, 'C’est la fin du système de Bretton Woods.'],
            ['Si le PIB croît de 5 % par an pendant 30 ans, il est multiplié environ par…', ['1,5', '2,5', '4,3', '30'], 2, '1,05 à la puissance 30 vaut environ 4,3.'],
            ['La période est marquée par un chômage de masse.', ['Vrai', 'Faux'], 1, 'Elle correspond au contraire à une situation de plein emploi, le chômage de masse apparaît après 1973.'],
            ['Que désigne la stagflation ?', ['La coexistence d’une inflation élevée et d’un chômage important', 'Une baisse générale des prix', 'Une hausse des salaires sans inflation', 'Une croissance rapide sans emploi'], 0, 'Phénomène qui apparaît après les chocs pétroliers.'],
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
