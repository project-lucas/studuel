// ANTHROPOLOGIE — L3 SOCIO (licence de sociologie, 3e année).
// Matière `socio-anthropologie`, classe « L3 socio ». Les deux titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-anthropologie',
  nom: 'Anthropologie',

  titreMigration: 'ANTHROPOLOGIE L3 SOCIO — ANTHROPOLOGIE DU CONTEMPORAIN, ANTHROPOLOGIE DE LA NATURE (2 chapitres)',

  motif: `Contenu de la matière socio-anthropologie de la licence de sociologie,
troisième année (classe « L3 socio »).

Deux chapitres : l’anthropologie du contemporain (Augé, Appadurai, mondialisation, ville, numérique) ;
l’anthropologie de la nature (Descola, Viveiros de Castro, Ingold, Anthropocène).
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’anthropologie du contemporain',
          axe: 'Anthropologie — 3e année',
          lecon: {
            titre: 'Surmodernité, flux mondiaux, villes, humanitaire et mondes numériques',
            cours: `L’anthropologie, longtemps tournée vers les sociétés lointaines et petites, étudie aujourd’hui aussi les mondes **contemporains** : villes, entreprises, hôpitaux, réseaux, migrations. Ce déplacement a obligé la discipline à repenser son objet (la « culture » n’est plus un monde clos), sa méthode (le terrain multiple) et sa position (on enquête aussi « chez soi »).

## Repenser l’objet : Marc Augé
**Marc Augé** (1935-2023) parle de **surmodernité**, marquée par trois excès :
- **excès de temps** : accélération de l’histoire, surabondance d’événements ;
- **excès d’espace** : rétrécissement de la planète, images et déplacements ;
- **individualisation des références** : chacun interprète le monde pour soi.

Dans *Non-lieux* (1992), il oppose le **lieu anthropologique**, à la fois **identitaire, relationnel et historique** (un village, un quartier), au **non-lieu**, espace de transit où l’on est anonyme et lié par des contrats ou des consignes (aéroport, autoroute, supermarché, gare). Dans *Un ethnologue dans le métro* (1986), il applique le regard ethnologique à la vie quotidienne parisienne.

## Les flux mondiaux : Arjun Appadurai
**Arjun Appadurai** (*Modernity at Large*, 1996) décrit la mondialisation par cinq **flux** (*scapes*) disjoints :
| Flux | Contenu |
|---|---|
| **Ethnoscapes** | Migrants, touristes, exilés |
| **Mediascapes** | Médias et images |
| **Technoscapes** | Techniques et savoir-faire |
| **Financescapes** | Capitaux |
| **Ideoscapes** | Idéologies, idées politiques |

Ces flux ne se calent pas les uns sur les autres : il faut penser des **cultures en circulation** plutôt que des sociétés closes. Voir aussi **Ulf Hannerz** (*Cultural Complexity*, 1992) sur la créolisation.

## Repenser la méthode : la crise de la représentation
L’ouvrage collectif de **James Clifford** et **George Marcus**, *Writing Culture* (1986), met en cause l’autorité du texte ethnographique : l’anthropologue construit une représentation, il n’est pas un témoin transparent. **Marcus** (1995) propose l’**ethnographie multi-située** : suivre des personnes, objets, récits à travers plusieurs lieux. **Gupta** et **Ferguson** (1992) critiquent l’idée de culture liée à un lieu.

## Quelques domaines
- **Anthropologie urbaine** : *Exploring the City* (Hannerz, 1980), **Michel Agier** (*Anthropologie de la ville*, 2009).
- **Anthropologie des sciences** : *La Vie de laboratoire* de **Latour** et **Woolgar** (1979), ethnographie d’un laboratoire.
- **Anthropologie de la santé et de l’humanitaire** : **Didier Fassin**, *La Raison humanitaire* (2010) ; **Michel Agier** sur les camps de réfugiés (*Aux bords du monde, les réfugiés*, 2002).
- **Anthropologie numérique** : **Tom Boellstorff** (*Coming of Age in Second Life*, 2008), **Daniel Miller** et **Don Slater** (*The Internet*, 2000).
- **Anthropologie du travail et des organisations**, de la consommation, de la finance.

## Apports et débats
| Apport | Débat |
|---|---|
| Attention aux pratiques ordinaires et à l’intérieur des sociétés complexes | Frontière floue avec la sociologie |
| Outils de la comparaison et du terrain prolongé | Risque d’exotiser le proche |
| Réflexivité sur la production du savoir | Complexité du « terrain » sans lieu unique |

!> L’erreur classique : croire que les non-lieux sont des espaces « sans sociabilité ». Chez Augé, un lieu peut être un non-lieu pour certains usages, et le non-lieu n’abolit pas les relations, il en change la forme (contrats, consignes, anonymat).

## Cas pratique
*Exemple fictif.* Un étudiant observe la gare d’une grande ville : panneaux d’information, portiques, voyageurs pressés. Il remarque que des commerçants du quartier, des sans-abri et des agents y ont des habitudes et une histoire communes.

*Analyse.* Pour les voyageurs de passage, la gare est un **non-lieu** (anonymat, circulation, consignes). Pour les commerçants et les agents, elle est un **lieu** partiellement identitaire, relationnel et historique. Le statut dépend des usages.

*Conclusion.* Augé invite à parler de degrés et de **palimpsestes** (lieux et non-lieux se mêlent) plutôt que d’une opposition stricte.`,
          },
          questions: [
            ['Quel ouvrage de 1992 oppose lieu anthropologique et non-lieu ?', ['Non-lieux de Marc Augé', 'Un ethnologue dans le métro', 'Modernity at Large', 'Writing Culture'], 0, 'Augé y définit les espaces de transit de la surmodernité.'],
            ['Quels sont les trois traits du lieu anthropologique chez Augé ?', ['Identitaire, relationnel, historique', 'Économique, politique, religieux', 'Public, privé, commercial', 'Urbain, rural, industriel'], 0, 'Le non-lieu manque de ces trois caractères.'],
            ['Quels excès caractérisent la surmodernité selon Augé ?', ['Excès de temps, d’espace et individualisation des références', 'Excès de lois, d’armées et d’impôts', 'Excès de bruit, de lumière et de vitesse', 'Excès de nature, de culture et de société'], 0, 'Ces trois figures de l’excès structurent son analyse.'],
            ['Combien de flux (scapes) Appadurai distingue-t-il ?', ['Cinq', 'Trois', 'Sept', 'Deux'], 0, 'Ethnoscapes, mediascapes, technoscapes, financescapes, ideoscapes.'],
            ['Que désignent les ethnoscapes ?', ['Les flux de personnes : migrants, touristes, exilés', 'Les flux de capitaux', 'Les flux d’images', 'Les flux de techniques'], 0, 'C’est le flux des personnes en mouvement.'],
            ['Quel ouvrage collectif de 1986 remet en cause l’autorité du texte ethnographique ?', ['Writing Culture', 'Les Argonautes du Pacifique occidental', 'Tristes Tropiques', 'La Pensée sauvage'], 0, 'Clifford et Marcus parlent de crise de la représentation.'],
            ['Que propose George Marcus en 1995 ?', ['L’ethnographie multi-située', 'L’ethnographie en laboratoire', 'L’ethnographie sans terrain', 'L’ethnographie exclusivement numérique'], 0, 'Elle suit des personnes, objets ou récits à travers plusieurs sites.'],
            ['Quelle ethnographie de 1979 porte sur la vie d’un laboratoire ?', ['La Vie de laboratoire de Latour et Woolgar', 'La Raison humanitaire', 'The Internet de Miller et Slater', 'L’Homme pluriel'], 0, 'C’est un classique de l’anthropologie des sciences.'],
            ['Quel auteur a écrit La Raison humanitaire (2010) ?', ['Didier Fassin', 'Michel Agier', 'Marc Augé', 'Arjun Appadurai'], 0, 'Fassin analyse les gouvernements humanitaires de la souffrance.'],
            ['Pour Augé, un non-lieu abolit toute relation.', ['Vrai', 'Faux'], 1, 'Il en change la forme : contrats, consignes, anonymat.'],
            ['Qui a écrit Coming of Age in Second Life (2008) ?', ['Tom Boellstorff', 'Daniel Miller', 'Don Slater', 'Ulf Hannerz'], 0, 'C’est une ethnographie d’un monde virtuel.'],
            ['Un voyageur de passage vit une gare comme un non-lieu alors qu’un agent qui y travaille depuis vingt ans la vit comme un lieu. Qu’illustre ce cas ?', ['Que le statut dépend des usages', 'Que Augé a tort', 'Que la gare est un lieu pour tous', 'Que les gares n’existent pas'], 0, 'On parle de degrés et de palimpsestes plutôt que d’une opposition stricte.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’anthropologie de la nature',
          axe: 'Anthropologie — 3e année',
          lecon: {
            titre: 'Nature et culture, ontologies, perspectivisme et Anthropocène',
            cours: `L’anthropologie de la nature interroge une évidence occidentale : la séparation entre **nature** et **culture**. Elle étudie comment les sociétés conçoivent leurs relations avec les animaux, les plantes, les esprits, l’environnement, et ce que ces conceptions disent de leur façon de s’organiser.

## Le point de départ : Lévi-Strauss
**Claude Lévi-Strauss** (1908-2009) fait de l’opposition **nature/culture** un outil d’analyse (*Les Structures élémentaires de la parenté*, 1949 ; *Le Cru et le cuit*, 1964, où la cuisine marque le passage de la nature à la culture). Mais l’anthropologie ultérieure juge que cette opposition est elle-même une construction historique occidentale.

## Philippe Descola : quatre ontologies
**Philippe Descola** (né en 1949), ancien élève de Lévi-Strauss, étudie les **Achuar** d’Amazonie (*La Nature domestique*, 1986 ; *Les Lances du crépuscule*, 1993) : ils traitent plantes et animaux comme des **personnes** avec lesquelles on entretient des relations sociales. Dans *Par-delà nature et culture* (2005), il propose une typologie fondée sur deux critères : ce que les êtres ont en commun ou non par leur **intériorité** (âme, conscience) et par leur **physicalité** (corps, matière).

| Ontologie | Intériorité (humains / non-humains) | Physicalité |
|---|---|---|
| **Naturalisme** (Occident moderne) | Différente | Similaire |
| **Animisme** (Amazonie, Sibérie) | Similaire | Différente |
| **Totémisme** (Australie) | Similaire | Similaire |
| **Analogisme** (Chine ancienne, Mésoamérique) | Différente | Différente |

Il s’agit d’un schème de mise en relation : le **naturalisme** est celui où les humains partagent avec les non-humains une continuité des corps mais pas des esprits ; l’**animisme** attribue aux animaux une intériorité semblable à celle des humains dans des corps différents.

## Viveiros de Castro : le perspectivisme
**Eduardo Viveiros de Castro** (*Métaphysiques cannibales*, 2009 en traduction française) décrit pour des peuples amazoniens un **perspectivisme** : tous les êtres se voient comme des humains, et c’est le **corps** qui donne un point de vue spécifique. Le jaguar voit le sang comme de la bière de manioc. Il parle de **multinaturalisme** (une culture, plusieurs natures), par opposition au multiculturalisme occidental (une nature, plusieurs cultures).

## Autres voies
- **Tim Ingold** (*The Perception of the Environment*, 2000) : le « **dwelling** » (habiter), l’être humain n’est pas séparé de son milieu mais s’y inscrit par la pratique.
- **Eduardo Kohn** (*How Forests Think*, 2013) : une anthropologie « au-delà de l’humain ».
- **Anna Tsing** (*The Mushroom at the End of the World*, 2015 ; traduit en 2017 sous le titre *Le Champignon de la fin du monde*) : ethnographie du matsutake et des **ruines** capitalistes ; **ethnographies multi-espèces**.
- **Donna Haraway**, *Staying with the Trouble* (2016) : « faire parent » avec d’autres espèces.

## L’Anthropocène
Le terme, proposé par le chimiste **Paul Crutzen** (2000), désigne une époque où l’humanité devient une force géologique. Il a suscité de nombreuses discussions : **Latour** (*Face à Gaïa*, 2015) invite à repenser la politique, d’autres préfèrent « **Capitalocène** » pour souligner la responsabilité d’un système économique plutôt que de l’espèce entière.

## Les biens communs
**Garrett Hardin** (« La tragédie des biens communs », 1968) soutient que des ressources partagées sont condamnées à l’épuisement. **Elinor Ostrom** (*Governing the Commons*, 1990, Nobel d’économie 2009) montre à partir d’enquêtes que des communautés peuvent gérer durablement des communs par des **règles** qu’elles se donnent.

!> L’erreur classique : opposer des peuples « proches de la nature » à des Occidentaux « coupés d’elle ». Il s’agit de manières différentes de relier êtres humains et non-humains, pas d’un degré de proximité.

## Cas pratique
*Exemple fictif.* Un groupe pense que les animaux de chasse ont une âme comparable à celle des humains, avec laquelle on négocie par des rites avant la chasse ; leurs corps diffèrent selon les espèces.

*Analyse.* L’intériorité est jugée **similaire** et la physicalité **différente** : c’est une configuration **animiste** selon Descola. Les rites de chasse sont des relations sociales avec des non-humains.

*Conclusion.* Descola invite à lire ces pratiques comme une ontologie cohérente, non comme une croyance erronée.`,
          },
          questions: [
            ['Quel ouvrage de Descola (2005) propose une typologie d’ontologies ?', ['Par-delà nature et culture', 'La Nature domestique', 'Les Lances du crépuscule', 'Tristes Tropiques'], 0, 'Il distingue naturalisme, animisme, totémisme et analogisme.'],
            ['Quelles sont les quatre ontologies de Descola ?', ['Naturalisme, animisme, totémisme, analogisme', 'Matérialisme, idéalisme, dualisme, monisme', 'Individualisme, holisme, structuralisme, fonctionnalisme', 'Magie, religion, science, art'], 0, 'Elles croisent intériorité et physicalité.'],
            ['Quelle ontologie suppose une intériorité différente et une physicalité similaire entre humains et non-humains ?', ['Le naturalisme', 'L’animisme', 'Le totémisme', 'L’analogisme'], 0, 'C’est l’ontologie de l’Occident moderne.'],
            ['Quelle ontologie suppose une intériorité similaire et une physicalité différente ?', ['L’animisme', 'Le naturalisme', 'Le totémisme', 'L’analogisme'], 0, 'Les animaux sont dotés d’une âme comparable dans des corps différents.'],
            ['Quel peuple d’Amazonie Descola a-t-il étudié ?', ['Les Achuar', 'Les Nuer', 'Les Trobriandais', 'Les Hopi'], 0, 'Il a étudié leur rapport aux plantes et aux animaux.'],
            ['Quel auteur propose le perspectivisme amérindien ?', ['Eduardo Viveiros de Castro', 'Tim Ingold', 'Bruno Latour', 'Claude Lévi-Strauss'], 0, 'Tous les êtres se voient humains ; le corps donne le point de vue.'],
            ['Que désigne le multinaturalisme ?', ['Une culture, plusieurs natures', 'Une nature, plusieurs cultures', 'Une nature sans culture', 'Plusieurs sciences'], 0, 'Il s’oppose au multiculturalisme occidental.'],
            ['Quel concept de Tim Ingold insiste sur l’inscription des êtres dans leur milieu ?', ['L’habiter (dwelling)', 'La structure élémentaire', 'L’habitus', 'La configuration'], 0, 'Il vient de The Perception of the Environment (2000).'],
            ['Qui a proposé le terme Anthropocène en 2000 ?', ['Paul Crutzen', 'Bruno Latour', 'Philippe Descola', 'Donna Haraway'], 0, 'Le chimiste de l’atmosphère le propose au tournant des années 2000.'],
            ['Elinor Ostrom soutient que des communautés peuvent gérer durablement des biens communs.', ['Vrai', 'Faux'], 0, 'Elle montre que des règles locales peuvent éviter l’épuisement.'],
            ['Quel article de 1968 de Garrett Hardin soutient que des ressources partagées sont condamnées à l’épuisement ?', ['La tragédie des biens communs', 'La logique de l’action collective', 'Le don', 'Du contrat social'], 0, 'Ostrom discute cette thèse à partir d’enquêtes.'],
            ['Un groupe pense que les animaux de chasse ont une âme semblable à celle des humains dans des corps différents. De quelle ontologie s’agit-il selon Descola ?', ['L’animisme', 'Le naturalisme', 'Le totémisme', 'L’analogisme'], 0, 'Intériorité similaire, physicalité différente.'],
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
