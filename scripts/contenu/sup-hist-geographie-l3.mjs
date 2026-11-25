// GÉOGRAPHIE — L3 HISTOIRE (licence d’histoire, 3e année).
// Matière `hist-geographie`, classe « L3 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-geographie',
  nom: 'Géographie',

  titreMigration: 'GÉOGRAPHIE L3 HISTOIRE — GÉOPOLITIQUE, AMÉNAGEMENT DU TERRITOIRE, CROQUIS ET COMPOSITION (3 chapitres)',

  motif: `Contenu de la matière hist-geographie de la licence d’histoire,
troisième année (classe « L3 histoire »).

Trois chapitres : la géopolitique ; l’aménagement du territoire ;
le croquis et la composition de géographie. Chaque chapitre :
une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La géopolitique',
          axe: 'Géographie — 3e année',
          lecon: {
            titre: 'Rivalités de pouvoir sur des territoires : outils et grandes questions',
            cours: `La **géopolitique** étudie les **rivalités de pouvoirs sur des territoires**, à différentes échelles, et les **représentations** que les acteurs s’en font. Le mot est forgé en 1899 par le Suédois **Rudolf Kjellén** ; il est longtemps associé à l’expansionnisme allemand, notamment à la *Geopolitik* de Karl Haushofer, ce qui lui vaut un discrédit durable en France. Il est réhabilité par **Yves Lacoste** et la revue *Hérodote* (1976), à partir de son livre *La géographie, ça sert d’abord à faire la guerre*.

## Les grandes théories classiques
| Auteur | Idée | Date |
| **Friedrich Ratzel** | L’État est un organisme qui a besoin d’un « espace vital » (*Lebensraum*) | *Politische Geographie*, 1897 |
| **Alfred Mahan** | La puissance maritime commande la puissance mondiale | 1890 |
| **Halford Mackinder** | Qui tient le **Heartland** (cœur de l’Eurasie) tient le monde | 1904 |
| **Nicholas Spykman** | Le **Rimland** (frange côtière de l’Eurasie) est décisif | 1942 |
Ces théories ont inspiré les stratégies de grandes puissances. Leur déterminisme géographique est aujourd’hui critiqué : le territoire ne dicte pas la politique, il est construit par les acteurs.

## Les outils de l’analyse
- **Les acteurs** : États, organisations internationales (ONU, OTAN, OMC), firmes transnationales, ONG, groupes armés, diasporas, médias.
- **Les échelles** : du local au mondial. Un même conflit se lit à plusieurs échelles (par exemple un différend frontalier a des enjeux locaux, régionaux, mondiaux).
- **Les représentations** : discours, cartes, symboles, mémoires qui justifient les revendications. Une carte n’est pas neutre.
- **Les ressources et les flux** : énergie (pétrole, gaz), eau, minerais, routes maritimes, données.
- **Les frontières** : lignes de séparation, mais aussi **zones de contact** ; elles peuvent être naturelles ou arbitraires (partage de l’Afrique, accords Sykes-Picot de 1916).

## Les types de puissance
- **Hard power** : contrainte militaire et économique.
- **Soft power** (**Joseph Nye**, 1990) : influence par l’attraction, la culture, les valeurs.
- **Sharp power** : influence par l’information et la manipulation.
La puissance se mesure aussi par la capacité à maîtriser des espaces stratégiques : océans, espace extra-atmosphérique, cyberespace.

## Les espaces stratégiques
- **Les mers et les détroits** : Ormuz, Malacca, Bab-el-Mandeb, Suez, Bosphore. Le **droit de la mer** (convention de **Montego Bay**, 1982) fixe la mer territoriale (12 milles) et la **zone économique exclusive** (200 milles). La mer de Chine méridionale est un exemple de contestation.
- **L’Arctique** : fonte des glaces, nouvelles routes et ressources potentielles.
- **L’Eurasie** : rivalités de la Russie, de la Chine, de l’Europe, des États-Unis.
- **Le Moyen-Orient** : hydrocarbures, rivalités régionales, conflit israélo-palestinien.
- **L’Afrique** : ressources, présence chinoise, crises sahéliennes.

## Les grands débats
- **Fukuyama** annonce en 1989 la « fin de l’histoire » après la victoire du libéralisme ; **Samuel Huntington** (*Le choc des civilisations*, 1996) prévoit au contraire des conflits de civilisations ; **Zbigniew Brzezinski** (*Le grand échiquier*, 1997) réfléchit à la domination américaine sur l’Eurasie. Ces thèses sont critiquées pour leur simplisme.
- Le monde actuel est qualifié de **multipolaire** ou d’« apolaire » : montée de la Chine, retour de rivalités entre grandes puissances, guerres comme celle déclenchée en Ukraine le 24 février 2022, rôle des puissances moyennes.

> La géopolitique étudie moins la carte des États que les rapports de force et les représentations qui s’y jouent.

!> L’erreur classique : voir la géographie comme un destin (déterminisme). Les territoires sont des constructions politiques et les rapports de force évoluent.

## Cas pratique
*Document.* Une carte du **détroit d’Ormuz**, entre le golfe Persique et le golfe d’Oman, indique les voies de navigation, les terminaux pétroliers, les îles contestées et les bases militaires.

*Analyse.* Le détroit est un passage obligé : on évalue qu’environ un cinquième du pétrole consommé dans le monde y transite. Il est bordé par l’Iran et par Oman. Tout incident y a des conséquences économiques mondiales. La carte révèle des enjeux à plusieurs échelles : local (îles), régional (rivalité entre l’Iran et les monarchies du Golfe), mondial (dépendance énergétique, présence navale américaine).

*Conclusion.* Ormuz illustre un point de passage stratégique où se combinent ressources, flux et rapports de force. Il faut toutefois mentionner la source et la date de la carte, car les chiffres de flux évoluent et la carte reflète toujours un point de vue.`,
          },
          questions: [
            ['Qui lance en 1976 la revue Hérodote et réhabilite la géopolitique en France ?', ['Yves Lacoste', 'Paul Vidal de la Blache', 'Fernand Braudel', 'Pierre Gourou'], 0, 'Il publie aussi La géographie, ça sert d’abord à faire la guerre.'],
            ['Comment Yves Lacoste définit-il la géopolitique ?', ['Comme l’étude des rivalités de pouvoirs sur des territoires', 'Comme la description des paysages', 'Comme l’étude des climats', 'Comme la cartographie des routes'], 0, 'Il y ajoute les représentations des acteurs.'],
            ['Quelle théorie de 1904 attribue un rôle décisif au Heartland ?', ['Celle de Mackinder', 'Celle de Mahan', 'Celle de Ratzel', 'Celle de Spykman'], 0, 'Il désigne le cœur de l’Eurasie.'],
            ['Qui insiste sur l’importance de la puissance maritime ?', ['Alfred Mahan', 'Halford Mackinder', 'Karl Haushofer', 'Joseph Nye'], 0, 'Son livre date de 1890.'],
            ['Quelle zone Nicholas Spykman juge-t-il décisive ?', ['Le Rimland', 'Le Heartland', 'L’Arctique', 'L’Afrique centrale'], 0, 'Il désigne la frange côtière de l’Eurasie.'],
            ['Que désigne le soft power selon Joseph Nye ?', ['L’influence par l’attraction et la culture', 'La force militaire', 'Un traité de commerce', 'Un blocus'], 0, 'Il s’oppose au hard power.'],
            ['Quelle convention de 1982 fixe la zone économique exclusive à 200 milles ?', ['Montego Bay', 'Genève', 'Bretton Woods', 'Vienne'], 0, 'C’est la convention des Nations unies sur le droit de la mer.'],
            ['Quel détroit relie le golfe Persique au golfe d’Oman ?', ['Ormuz', 'Malacca', 'Bab-el-Mandeb', 'Gibraltar'], 0, 'Il voit passer une part importante du pétrole mondial.'],
            ['Quel auteur annonce en 1989 la « fin de l’histoire » ?', ['Francis Fukuyama', 'Samuel Huntington', 'Zbigniew Brzezinski', 'Henry Kissinger'], 0, 'Il pense que le libéralisme l’a emporté.'],
            ['Quelle thèse Samuel Huntington défend-il ?', ['Le choc des civilisations', 'La fin des États', 'La paix perpétuelle', 'La suprématie de l’espace'], 0, 'Selon lui, les conflits futurs opposeront des aires culturelles.'],
            ['Quelle critique adresse-t-on aux théories classiques comme celles de Ratzel ?', ['Elles relèvent d’un déterminisme géographique', 'Elles ignorent la mer', 'Elles ne parlent que d’économie', 'Elles datent du XXIe siècle'], 0, 'On leur oppose la construction politique des territoires.'],
            ['Pourquoi faut-il toujours critiquer une carte géopolitique ?', ['Elle exprime un point de vue, une date et une source', 'Elle est toujours exacte', 'Elle est toujours fausse', 'Elle ne contient pas de données'], 0, 'Une carte est une représentation construite, pas un reflet neutre.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’aménagement du territoire',
          axe: 'Géographie — 3e année',
          lecon: {
            titre: 'Organiser l’espace : politiques, acteurs et débats en France',
            cours: `L’**aménagement du territoire** désigne l’ensemble des politiques publiques qui visent à organiser l’espace (équipements, activités, logements, transports) et à réduire les déséquilibres entre territoires. Il se distingue de l’**urbanisme**, qui s’occupe de l’organisation des villes. En France, il est étroitement lié à l’action de l’État et à une longue tradition de volontarisme.

## Les origines
En 1947, **Jean-François Gravier** publie *Paris et le désert français* : il dénonce la concentration des richesses et du pouvoir dans la capitale. En 1950, le ministre de la Reconstruction **Eugène Claudius-Petit** présente un plan national d’aménagement du territoire. Dans l’après-guerre, la planification (plans de Jean Monnet) et la reconstruction préparent une politique d’ensemble.

## L’époque volontariste (années 1960-1970)
- **La DATAR** (Délégation à l’aménagement du territoire et à l’action régionale) est créée en **1963**. Elle coordonne l’action de l’État.
- **Les métropoles d’équilibre** (huit, dont Lyon-Saint-Étienne-Grenoble, Marseille, Toulouse, Bordeaux, Nantes-Saint-Nazaire, Lille, Nancy-Metz et Strasbourg) doivent faire contrepoids à Paris.
- **Les villes nouvelles** de la région parisienne (schéma directeur de 1965, Paul Delouvrier) : Cergy-Pontoise, Évry, Marne-la-Vallée, Saint-Quentin-en-Yvelines, Sénart.
- **Les grands équipements** : autoroutes, ports (Fos), industrie délocalisée en province, stations de ski, aménagement du littoral du Languedoc.
- **Le TGV** : première ligne Paris-Lyon ouverte en 1981.

## La décentralisation et l’Europe (depuis 1982)
Les **lois Defferre** de 1982-1983 transfèrent des compétences aux communes, départements et régions. La région devient une collectivité territoriale. L’**Union européenne** finance des projets par ses fonds structurels (FEDER). La loi **Voynet** (1999) introduit les « pays » et les agglomérations. Les **pôles de compétitivité** (2004-2005) organisent la coopération entre entreprises, universités et laboratoires. La **loi NOTRe** (2015) redéfinit les compétences et amène le passage de 22 à 13 régions métropolitaines (2016). L’**ANCT** (Agence nationale de la cohésion des territoires, 2020) a repris les missions de la DATAR et de ses successeurs.

## Les acteurs
| Acteur | Rôle |
| **L’État** | Grandes infrastructures, planification, cohésion |
| **Les régions** | Développement économique, transports régionaux, schémas d’aménagement (SRADDET) |
| **Les départements** | Solidarités, routes, collèges |
| **Les communes et intercommunalités** | Urbanisme, services de proximité (documents d’urbanisme comme le PLU) |
| **L’Union européenne** | Fonds, politique de cohésion |
| **Les acteurs privés** | Promoteurs, entreprises, associations |

## Les enjeux contemporains
- **Les inégalités territoriales** : métropoles dynamiques, villes moyennes en difficulté, ruralité. Le géographe **Christophe Guilluy** a popularisé en 2014 l’idée d’une « France périphérique », notion discutée par d’autres chercheurs.
- **La politique de la ville** : quartiers prioritaires, rénovation urbaine (ANRU, 2003).
- **La transition écologique** : la loi Climat et résilience de 2021 fixe l’objectif de **zéro artificialisation nette** des sols en 2050.
- **Les services publics** : accès aux soins, aux transports, au numérique (fracture numérique).
- **Les mobilités** et l’étalement urbain.

## Les débats
Faut-il soutenir les territoires en difficulté (équité) ou investir dans ceux qui sont les plus dynamiques (efficacité) ? Faut-il faire de l’**égalité** ou de l’**équité** territoriale un objectif ? L’aménagement est aussi un lieu de conflits locaux (projets contestés, comme celui de l’aéroport de Notre-Dame-des-Landes, abandonné en 2018).

> L’aménagement du territoire cherche un équilibre entre cohésion, efficacité et durabilité.

!> L’erreur classique : réduire l’aménagement à l’action de l’État. Aujourd’hui, de nombreux acteurs interviennent : collectivités, Europe, entreprises, habitants.

## Cas pratique
*Document.* **Euralille**, projet lancé à la fin des années 1980 à l’initiative de Pierre Mauroy, maire de Lille, autour de la gare **TGV Lille-Europe** (ouverte en 1994) ; l’architecte Rem Koolhaas en dirige l’urbanisme. Le projet associe un centre d’affaires, un centre commercial, des logements.

*Analyse.* L’arrivée du TGV et du tunnel sous la Manche donne à Lille une position de carrefour entre Paris, Londres et Bruxelles. Les acteurs sont l’État, la ville, la région, des investisseurs privés. Le projet transforme un quartier délaissé en centre tertiaire, mais ses effets sociaux sont discutés (quartiers voisins moins bénéficiaires).

*Conclusion.* Euralille montre qu’une infrastructure de transport peut servir de levier de reconversion d’une ville industrielle, avec des limites : il faut juger les effets à toutes les échelles et pour tous les habitants.`,
          },
          questions: [
            ['Quel ouvrage de 1947 de J.-F. Gravier dénonce la concentration parisienne ?', ['Paris et le désert français', 'La France périphérique', 'Le territoire en danger', 'Géographie universelle'], 0, 'Il inspire la politique d’aménagement du territoire.'],
            ['En quelle année est créée la DATAR ?', ['1963', '1947', '1982', '1999'], 0, 'Elle est une délégation interministérielle.'],
            ['Qu’étaient les métropoles d’équilibre ?', ['Huit grandes villes chargées de faire contrepoids à Paris', 'Des villes nouvelles de la région parisienne', 'Des ports francs', 'Des zones rurales'], 0, 'Lyon, Marseille, Toulouse ou Bordeaux en faisaient partie.'],
            ['Quelle ville nouvelle fait partie du schéma directeur de la région parisienne de 1965 ?', ['Cergy-Pontoise', 'Sophia-Antipolis', 'Fos-sur-Mer', 'Euralille'], 0, 'Elle fait partie de cinq villes nouvelles.'],
            ['Quelle ligne à grande vitesse ouvre en 1981 ?', ['Paris-Lyon', 'Paris-Lille', 'Paris-Bordeaux', 'Paris-Strasbourg'], 0, 'Elle inaugure le TGV.'],
            ['Que font les lois Defferre de 1982-1983 ?', ['Elles transfèrent des compétences aux collectivités territoriales', 'Elles créent la DATAR', 'Elles abolissent les communes', 'Elles créent l’Union européenne'], 0, 'C’est l’acte I de la décentralisation.'],
            ['Quelle loi de 2015 conduit à la réduction du nombre de régions ?', ['La loi NOTRe', 'La loi Voynet', 'La loi Climat et résilience', 'La loi Veil'], 0, 'On passe de 22 à 13 régions métropolitaines.'],
            ['Que vise l’objectif ZAN ?', ['Zéro artificialisation nette des sols', 'Zone d’activité nationale', 'Zonage d’aide numérique', 'Zéro accident de la nature'], 0, 'Il est fixé pour 2050 par la loi de 2021.'],
            ['Qui a popularisé l’idée de « France périphérique » ?', ['Christophe Guilluy', 'Jean Gottmann', 'Paul Claval', 'Michel Lussault'], 0, 'La notion est discutée par d’autres géographes.'],
            ['Quel projet des années 1980-1990 est lié à la gare TGV Lille-Europe ?', ['Euralille', 'Sophia-Antipolis', 'La Défense', 'Cité Descartes'], 0, 'Pierre Mauroy et Rem Koolhaas en sont des figures.'],
            ['Quelle différence existe-t-il entre aménagement du territoire et urbanisme ?', ['L’aménagement organise l’espace à toutes échelles, l’urbanisme la ville', 'Aucune', 'L’urbanisme est national, l’aménagement local', 'L’aménagement ne concerne que les routes'], 0, 'L’urbanisme se concentre sur l’organisation des villes.'],
            ['Pourquoi dit-on que l’aménagement n’est plus l’affaire de l’État seul ?', ['Régions, communes, Europe et acteurs privés interviennent', 'L’État a disparu', 'Seule l’Europe décide', 'Les communes n’ont aucun rôle'], 0, 'La décentralisation a multiplié les acteurs.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le croquis et la composition de géographie',
          axe: 'Géographie — 3e année',
          lecon: {
            titre: 'Méthode : problématiser, cartographier, composer',
            cours: `La **composition de géographie** et le **croquis** sont des exercices centraux des concours (CAPES, agrégation) et des examens de licence. Ils demandent d’**organiser une démonstration** et de **traduire un raisonnement en image**. L’un ne va pas sans l’autre : la carte est une argumentation graphique, non une illustration.

## La composition : démarche
1. **Analyser le sujet** : mots-clés, limites spatiales et chronologiques, notions à définir. Un sujet comme « Les espaces ruraux en France » demande de définir « espace rural » et de préciser l’espace (France métropolitaine ?).
2. **Formuler une problématique** : question qui organise la réflexion, par exemple : « Dans quelle mesure la diversité des espaces ruraux français traduit-elle des recompositions plutôt qu’un déclin ? »
3. **Construire un plan** : généralement en deux ou trois parties, thématique et problématisé, avec des transitions. Éviter le plan en catalogue (inventaire sans argument).
4. **Mobiliser des exemples localisés** : chaque affirmation s’appuie sur un cas précis, avec des chiffres exacts et une échelle.
5. **Introduire et conclure** : l’introduction amène le sujet, le définit, énonce la problématique et annonce le plan ; la conclusion répond à la question et ouvre.

## Le croquis : les règles
Un croquis comprend **un titre**, **une légende organisée** et **une nomenclature** de lieux. Il présente :
- un **titre** qui énonce le propos (et non un simple intitulé) ;
- une **légende structurée en parties** (par exemple : 1. Les facteurs de l’organisation ; 2. Les dynamiques ; 3. Les limites) avec des titres correspondant à une argumentation ;
- un **fond de carte** pertinent, une **échelle** et une **orientation** ;
- une **nomenclature** limitée aux lieux utiles, bien placés ;
- une **hiérarchisation** visuelle des phénomènes.

## La sémiologie graphique
**Jacques Bertin** (*Sémiologie graphique*, 1967) définit les **variables visuelles** (taille, valeur, grain, couleur, orientation, forme) et trois modes d’implantation :
| Implantation | Exemple | Signe |
| **Ponctuelle** | Une ville, un port | Cercle, carré, pictogramme |
| **Linéaire** | Une route, un flux, une frontière | Trait, flèche |
| **Zonale (surfacique)** | Une région, un espace agricole | Aplat de couleur, hachures |
On adapte le signe à l’information : **quantité** (taille proportionnelle), **ordre** (dégradé de valeur), **différence** (couleur ou forme). Les flèches expriment des flux, avec une largeur proportionnelle quand c’est utile.

## Les erreurs à éviter
- Un titre descriptif et vague.
- Une légende en liste, sans logique.
- Des couleurs qui se ressemblent ou qui contredisent les usages (le bleu est réservé à l’eau, par exemple), sans logique d’ensemble entre teintes et hiérarchie.
- Une surcharge d’informations, ou une nomenclature qui masque la carte.
- Un oubli de l’échelle ou de l’orientation.
- Des noms de lieux mal localisés ou orthographiés.

## Le rôle de la carte dans la composition
Les cartes peuvent être intégrées à la composition : croquis ou schémas qui appuient une démonstration. Dans l’épreuve de croquis, la **légende** est la partie argumentative : elle montre que le candidat a compris l’organisation de l’espace.

> Un bon croquis démontre quelque chose : sa légende est un plan, ses figurés un argument.

!> L’erreur classique : faire un croquis qui recopie le fond de carte ou un inventaire de lieux sans organisation. On attend une synthèse spatiale.

## Cas pratique
*Sujet.* Croquis : « L’organisation du territoire français : centralité de Paris et recompositions ».

*Démarche.* On définit d’abord le message : Paris domine, mais des métropoles régionales s’affirment, et des espaces moins dynamiques demeurent. La **légende** peut être organisée en trois parties : 1. Un territoire polarisé par la capitale (Paris en gros cercle, réseau de lignes à grande vitesse en traits épais) ; 2. Des métropoles et des littoraux dynamiques (cercles de tailles différentes, aplats colorés pour les littoraux et les couloirs) ; 3. Des espaces en difficulté ou en reconversion (hachures). On choisit des couleurs cohérentes, on place les villes principales, on met un titre qui énonce la thèse.

*Conclusion.* Ce croquis ne se contente pas de situer des lieux : il hiérarchise, organise et exprime une idée centrale. La légende fait office de plan et la carte de démonstration graphique.`,
          },
          questions: [
            ['Que doit énoncer le titre d’un croquis ?', ['Le propos que la carte démontre', 'Le nom de l’auteur', 'Uniquement le lieu', 'La date de réalisation seulement'], 0, 'Il annonce l’idée de la carte et ne se limite pas à un simple intitulé.'],
            ['Comment doit être organisée la légende ?', ['En parties hiérarchisées qui structurent l’argument', 'En liste alphabétique', 'En ordre aléatoire', 'En un seul bloc de texte'], 0, 'Elle fait office de plan.'],
            ['Quel auteur publie Sémiologie graphique en 1967 ?', ['Jacques Bertin', 'Yves Lacoste', 'Roger Brunet', 'Paul Claval'], 0, 'Il définit les variables visuelles.'],
            ['Quelle implantation convient à une route ?', ['Linéaire', 'Ponctuelle', 'Zonale', 'Aucune'], 0, 'Un trait représente un phénomène linéaire.'],
            ['Quelle implantation convient à une ville ?', ['Ponctuelle', 'Linéaire', 'Zonale', 'Aucune'], 0, 'Un cercle ou un carré la représente.'],
            ['Quelle variable visuelle traduit une quantité ?', ['La taille', 'La couleur seule', 'L’orientation', 'La forme'], 0, 'On utilise des tailles proportionnelles.'],
            ['Que représente un aplat de couleur ?', ['Un espace (implantation zonale)', 'Un flux', 'Un point', 'Une frontière'], 0, 'Il remplit une surface.'],
            ['Quelle est la première étape d’une composition de géographie ?', ['L’analyse du sujet', 'La rédaction de la conclusion', 'Le choix des couleurs', 'La recherche d’une citation'], 0, 'On définit les termes et on délimite le sujet.'],
            ['Quelle est la fonction de la problématique ?', ['Organiser la réflexion autour d’une question', 'Résumer le plan', 'Citer les auteurs', 'Donner la bibliographie'], 0, 'Elle guide la démonstration.'],
            ['Quel défaut caractérise un plan en catalogue ?', ['Il fait un inventaire sans argument', 'Il est trop court', 'Il est chronologique', 'Il comporte des transitions'], 0, 'Il décrit sans démontrer.'],
            ['Que doit comporter un croquis, outre le titre et la légende ?', ['Une échelle, une orientation et une nomenclature utile', 'Une citation', 'Un texte de dix lignes', 'Une photographie'], 0, 'Ces éléments rendent la carte lisible.'],
            ['Pourquoi faut-il éviter la surcharge d’informations dans un croquis ?', ['Elle rend la démonstration illisible', 'Elle est interdite par la loi', 'Elle donne trop de points', 'Elle fait gagner du temps'], 0, 'Un croquis doit hiérarchiser et simplifier.'],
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
