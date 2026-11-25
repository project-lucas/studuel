// HISTOIRE DE L’ART ET ARCHÉOLOGIE — L1 HISTOIRE (licence d’histoire, 1re année).
// Matière `hist-art-archeologie`, classe « L1 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-art-archeologie',
  nom: 'Histoire de l’art et archéologie',

  titreMigration: 'HISTOIRE DE L’ART ET ARCHÉOLOGIE L1 HISTOIRE — ART GREC ET ROMAIN, ROMAN ET GOTHIQUE, MÉTHODES (3 chapitres)',

  motif: `Contenu de la matière hist-art-archeologie de la licence d’histoire,
première année (classe « L1 histoire »).

Trois chapitres : l’art grec et romain ; l’art roman et l’art gothique ; les méthodes de
l’archéologie. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’art grec et romain',
          axe: 'Histoire de l’art et archéologie — 1re année',
          lecon: {
            titre: 'Du kouros au Panthéon : idéal grec et puissance romaine',
            cours: `L’art de l’Antiquité classique est un art **de la cité** et de ses dieux : temples, sculptures, vases, puis, chez les Romains, monuments du pouvoir. Il fournit à l’art occidental un vocabulaire que la Renaissance, le néoclassicisme et d’autres mouvements ne cesseront de reprendre.

## L’art grec : grandes périodes
| Période | Dates approximatives | Traits |
| Géométrique | IXe-VIIIe siècle av. J.-C. | Décor abstrait sur les vases |
| Archaïque | VIIe-VIe siècle | **Kouroi** et **korai**, visage au « sourire archaïque », vases à figures noires |
| Classique | Ve-IVe siècle | Équilibre et idéal, naturalisme maîtrisé |
| Hellénistique | de 323 à 31 av. J.-C. | Mouvement, expression, pathétique, réalisme |

## L’architecture grecque
Le temple est la demeure du dieu, non le lieu du culte collectif (celui-ci se fait devant, à l’autel). Plan : **naos** (salle de la statue) précédé du **pronaos**, entouré d’une colonnade (**péristyle**). On distingue trois **ordres** : **dorique** (sobre, colonne sans base), **ionique** (volutes au chapiteau) et **corinthien** (chapiteau de feuilles d’acanthe, plus tardif).
Le **Parthénon** d’Athènes, temple d’Athéna, est bâti entre 447 et 438 av. J.-C. par les architectes **Ictinos** et **Callicratès** sous la direction de **Phidias**, sur l’initiative de **Périclès**. Il est d’ordre dorique avec des éléments ioniques (frise continue).

## La sculpture
- **Archaïque** : le kouros (jeune homme nu) est frontal, rigide.
- **Classique** : **Polyclète** théorise les proportions (le **Canon**) avec le **Doryphore** ; le **contrapposto** (hanchement) donne vie à la pose. **Myron** (Discobole), **Phidias** (Athéna Parthénos), **Praxitèle** (Aphrodite de Cnide, IVe siècle) en sont les maîtres.
- **Hellénistique** : mouvement et émotions (**Victoire de Samothrace**, **Laocoon**, autel de Pergame).

## Les vases
Les céramiques à **figures noires** (VIIe-VIe siècle) puis à **figures rouges** (à partir de vers 530 av. J.-C.) racontent mythes et scènes de la vie. Ils sont des sources pour l’historien comme pour l’historien de l’art.

## L’art romain
Rome emprunte à la Grèce et à l’Étrurie, mais invente. Ses apports :
- **Architecture** : maîtrise de l’**arc**, de la **voûte**, de la **coupole**, usage du **béton** (opus caementicium) qui permet de grands espaces. Le **Colisée** (inauguré en 80 sous Titus, Flaviens), le **Panthéon** (reconstruit sous Hadrien, vers 118-128), les aqueducs, les thermes, les basiliques, les arcs de triomphe.
- **Sculpture** : le **portrait** réaliste à la fin de la République ; la sculpture officielle, comme l’**Auguste de Prima Porta**, idéalise l’empereur. Les reliefs historiques (Ara Pacis, colonne Trajane, dédiée en 113) racontent les exploits du pouvoir.
- **Peinture et mosaïque** : décors muraux de **Pompéi** (ensevelie par l’éruption du Vésuve en **79**), mosaïques de sol.

## L’art au service du pouvoir
L’art romain est **politique** : il célèbre l’empereur, construit un paysage urbain (forums), diffuse des modèles dans tout l’Empire (romanisation).

> L’art grec cherche l’idéal et la mesure ; l’art romain, la grandeur et la puissance, sans cesser d’emprunter à la Grèce.

!> L’erreur classique : croire que les statues antiques étaient blanches. Le marbre était peint, et l’architecture colorée. La blancheur est le résultat du temps et d’un idéal ultérieur.

## Cas pratique
*Œuvre.* Le Parthénon, temple d’Athéna (447-438 av. J.-C.).

*Méthode.* Identifier (nom, lieu, date, auteurs, commanditaire), décrire (plan, ordre, matériaux), analyser (proportions, décor, frise), interpréter (fonction politique et religieuse), situer dans l’histoire.

*Analyse.* Édifié sous Périclès avec les ressources de la ligue de Délos, il célèbre la puissance d’Athènes et Athéna. La frise des Panathénées montre une procession civique. Son architecture dorique est affinée par des **corrections optiques** (courbure légère des lignes) pour corriger les déformations de la perspective.

*Conclusion.* L’édifice est à la fois un acte religieux, un manifeste politique et un modèle artistique durable. Une partie de la sculpture est conservée au British Museum (marbres rapportés par lord Elgin au début du XIXe siècle), objet de débats sur la restitution.`,
          },
          questions: [
            ['Quels ordres architecturaux grecs connaît-on ?', ['Dorique, ionique, corinthien', 'Roman, gothique, baroque', 'Toscan seulement', 'Byzantin, arabe, perse'], 0, 'Trois ordres définis par colonnes et chapiteaux.'],
            ['Quel chapiteau porte des volutes ?', ['Ionique', 'Dorique', 'Corinthien', 'Toscan'], 0, 'L’ordre ionique est reconnaissable à ses volutes.'],
            ['Qui dirige le chantier du Parthénon ?', ['Phidias', 'Praxitèle', 'Polyclète', 'Myron'], 0, 'Phidias supervise sous Périclès.'],
            ['À quelle déesse le Parthénon est-il dédié ?', ['Athéna', 'Héra', 'Artémis', 'Aphrodite'], 0, 'Athéna, protectrice d’Athènes.'],
            ['Que désigne le contrapposto ?', ['Un hanchement qui donne vie à la pose', 'Un style de vase', 'Un type de colonne', 'Un matériau'], 0, 'Il rompt avec la raideur archaïque.'],
            ['Quelle technique permet les grandes voûtes romaines ?', ['Le béton romain et l’arc', 'Le fer forgé', 'Le verre', 'L’acier'], 0, 'Le mortier et l’arc libèrent l’espace.'],
            ['Quel édifice est inauguré en 80 sous Titus ?', ['Le Colisée', 'Le Panthéon', 'La colonne Trajane', 'L’Ara Pacis'], 0, 'L’amphithéâtre flavien.'],
            ['Quel événement conserve les peintures de Pompéi ?', ['L’éruption du Vésuve en 79', 'Un incendie en 64', 'Un séisme en 17', 'Une inondation'], 0, 'La ville est ensevelie sous les cendres.'],
            ['Les statues grecques étaient peintes à l’origine.', ['Vrai', 'Faux'], 0, 'Le marbre était polychrome.'],
            ['À quelle période appartient la Victoire de Samothrace ?', ['Hellénistique', 'Archaïque', 'Géométrique', 'Médiévale'], 0, 'Elle exprime le mouvement et le pathétique.'],
            ['Quel monument raconte les guerres de Trajan en spirale ?', ['La colonne Trajane', 'L’Ara Pacis', 'Le Panthéon', 'Le Colisée'], 0, 'Un relief continu enroulé, dédié en 113.'],
            ['Pourquoi l’art romain est-il dit politique ?', ['Il célèbre le pouvoir et organise l’espace public', 'Il refuse les portraits', 'Il est anonyme', 'Il ignore les dieux'], 0, 'Monuments et portraits servent l’image du pouvoir.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’art roman et l’art gothique',
          axe: 'Histoire de l’art et archéologie — 1re année',
          lecon: {
            titre: 'Du mur épais à la lumière : deux architectures de la foi',
            cours: `Les XIe-XIIe siècles voient l’essor de l’art **roman**, puis, à partir du milieu du XIIe, de l’art **gothique**. Ces deux styles sont d’abord des architectures religieuses, liées à la croissance démographique, au rôle de l’Église et des grands ordres monastiques, aux pèlerinages et à l’essor des villes.

## L’art roman (XIe-XIIe siècles)
Le mot « roman » est inventé au XIXe siècle pour désigner un art qui descend de l’architecture romaine.
- **Voûte en berceau** (ou d’arêtes) en pierre : lourde, elle exige des **murs épais**.
- **Arcs en plein cintre** (demi-cercle).
- **Contreforts** extérieurs qui épaulent les murs.
- **Ouvertures étroites** : peu de lumière, intérieur sombre.
- **Plan en croix latine** avec **nef**, **transept**, **chœur**, et un **chevet** à **chapelles rayonnantes** autour d’un **déambulatoire**, pour permettre aux pèlerins de circuler.
Exemples : **Saint-Sernin de Toulouse**, **Sainte-Foy de Conques**, **Vézelay**, **Cluny III** (en grande partie détruite). La sculpture est un art du **chapiteau** et du **tympan** (le portail de Conques montre un Jugement dernier), qui sert à instruire les fidèles.

## L’art gothique (milieu XIIe-XVe siècle)
Né en **Île-de-France**, le gothique est attaché à l’abbaye de **Saint-Denis**, dont l’abbé **Suger** fait reconstruire le chœur (consacré en 1144). Il réunit trois techniques :
- l’**arc brisé** (pointu), qui reporte les poussées vers le bas ;
- la **croisée d’ogives** : voûte renforcée par deux arcs diagonaux (les ogives) qui concentrent les forces sur des piliers ;
- l’**arc-boutant**, arc extérieur qui reçoit les poussées de la voûte et les transmet à des contreforts.
Résultat : des murs allégés, **vastes baies**, **vitraux** qui laissent entrer la **lumière**, hauteur accrue.

| Élément | Roman | Gothique |
| Arc | Plein cintre | Brisé |
| Voûte | Berceau, arêtes | Croisée d’ogives |
| Murs | Épais | Allégés, évidés |
| Lumière | Faible | Abondante (vitraux, rosaces) |
| Hauteur | Modérée | Élevée |

## Les grands chantiers
- **Notre-Dame de Paris** : commencée vers 1163.
- **Chartres** : reconstruite après l’incendie de 1194, célèbre pour ses vitraux.
- **Reims** (début en 1211), **Amiens** (vers 1220) : sommets du gothique classique.
- **Beauvais** : voûte du chœur effondrée en 1284, preuve des limites de la hauteur.
- La **Sainte-Chapelle** (consacrée en 1248, Louis IX) incarne le gothique **rayonnant**, puis vient le **flamboyant** (XVe siècle).

## Les cathédrales et la ville
La **cathédrale** est le siège de l’évêque ; elle est aussi un symbole de la ville : elle est financée par l’évêque, le chapitre, les bourgeois, les corporations et les dons des fidèles. Les chantiers durent des décennies, voire des siècles, et mobilisent de nombreux corps de métier (tailleurs de pierre, maçons, verriers, charpentiers).

## La sculpture et le décor
La sculpture gothique devient plus **naturaliste** : statues-colonnes, puis figures indépendantes, sourire de l’ange de Reims. Les **vitraux** racontent la Bible. L’**enluminure** des manuscrits se développe.

> Le gothique n’est pas seulement un style : c’est une réponse technique qui transforme l’espace et la lumière.

!> L’erreur classique : dire que le gothique est un art « barbare », comme l’ont pensé des auteurs de la Renaissance qui lui ont donné son nom (en référence aux Goths). Ce terme était péjoratif ; l’art gothique est une grande innovation technique.

## Cas pratique
*Sujet.* « Comparer deux élévations : une nef romane et une nef gothique. »

*Analyse.* Nef romane (type Saint-Sernin) : voûte en berceau, arcs en plein cintre, peu de baies, tribunes. Nef gothique (type Amiens) : voûtes sur croisée d’ogives, arcs brisés, triforium et grandes fenêtres hautes (claire-voie), arcs-boutants.

*Conclusion.* Le passage du roman au gothique correspond à une recherche de légèreté et de lumière, rendue possible par des innovations de structure et par le rôle croissant des villes.`,
          },
          questions: [
            ['Quelle voûte est typique de l’art roman ?', ['Le berceau', 'La croisée d’ogives', 'La voûte en éventail', 'Le dôme sur pendentifs'], 0, 'Lourde, elle impose des murs épais.'],
            ['Quel arc est caractéristique du gothique ?', ['L’arc brisé', 'L’arc en plein cintre', 'L’arc outrepassé', 'L’arc plat'], 0, 'Il redistribue les poussées.'],
            ['Que permet l’arc-boutant ?', ['Reporter les poussées de la voûte vers l’extérieur', 'Éclairer la nef', 'Décorer le portail', 'Fermer le chœur'], 0, 'Il est relié à un contrefort.'],
            ['Quel abbé fait reconstruire le chœur de Saint-Denis ?', ['Suger', 'Bernard', 'Abélard', 'Pierre le Vénérable'], 0, 'Chœur consacré en 1144.'],
            ['Quelle ville accueille la cathédrale dont la reconstruction suit l’incendie de 1194 ?', ['Chartres', 'Reims', 'Amiens', 'Beauvais'], 0, 'Chartres est célèbre pour ses vitraux.'],
            ['Que désigne le déambulatoire ?', ['Le passage circulant autour du chœur', 'Le portail principal', 'Le clocher', 'Le cloître'], 0, 'Il permet aux pèlerins de circuler.'],
            ['Quel édifice de 1248 est un chef-d’œuvre du gothique rayonnant ?', ['La Sainte-Chapelle', 'Saint-Sernin', 'Cluny III', 'Vézelay'], 0, 'Elle est bâtie sous Louis IX.'],
            ['Quel effondrement de 1284 montre les limites de la hauteur gothique ?', ['La voûte du chœur de Beauvais', 'La tour de Pise', 'Le pont d’Avignon', 'La flèche de Chartres'], 0, 'Les constructeurs avaient poussé la hauteur à l’extrême.'],
            ['La croisée d’ogives est une voûte renforcée par deux arcs diagonaux.', ['Vrai', 'Faux'], 0, 'Elle concentre les forces sur des piliers.'],
            ['Pourquoi les églises romanes sont-elles sombres ?', ['Les murs épais portent peu d’ouvertures', 'Elles n’ont pas de toit', 'Les vitraux sont noirs', 'Elles sont souterraines'], 0, 'La voûte en berceau impose des murs massifs.'],
            ['Qui finance les cathédrales gothiques ?', ['L’évêque, le chapitre, les bourgeois et les dons des fidèles', 'Uniquement le roi', 'Uniquement le pape', 'Les paysans par la dîme seule'], 0, 'Financements variés, chantiers longs.'],
            ['Pourquoi le mot « gothique » est-il à l’origine péjoratif ?', ['Il est inventé par des auteurs de la Renaissance qui jugeaient cet art barbare', 'Il vient de la ville de Gotha', 'Il date de Charlemagne', 'Il décrit l’art byzantin'], 0, 'Le terme renvoie aux Goths, perçus comme barbares.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les méthodes de l’archéologie',
          axe: 'Histoire de l’art et archéologie — 1re année',
          lecon: {
            titre: 'Prospecter, fouiller, dater : faire parler les traces matérielles',
            cours: `L’**archéologie** étudie les sociétés du passé à partir de leurs **vestiges matériels** (bâtiments, objets, ossements, sols, paysages). Elle ne se limite pas à la recherche de trésors : elle reconstitue des modes de vie, des techniques, des échanges, des pratiques funéraires. Elle travaille aussi sur les périodes **sans écriture** (préhistoire) et complète les textes pour les autres.

## Une fouille détruit : d’où l’exigence d’enregistrer
Fouiller un site, c’est le détruire en le lisant. L’archéologue doit donc **enregistrer** toutes les informations : position des objets, couches, relations, photographies, relevés, journal de fouille. Ce qui n’est pas noté est perdu.

## Découvrir : la prospection
- **Prospection pédestre** : ramassage systématique d’objets en surface.
- **Prospection aérienne** : repère les structures par les traces dans les cultures.
- **Prospection géophysique** : mesure électrique, magnétique, radar, qui révèle des structures enfouies sans fouille.
- **LiDAR** : relevé laser aéroporté qui, après filtrage de la végétation, révèle le relief et des vestiges sous forêt.
- **Sources** : cartes, archives, toponymie.

## Fouiller : la stratigraphie
Un site est constitué de **couches** (strates), formées dans le temps. Principe de base : la **loi de superposition** : dans une série non perturbée, la couche la plus basse est la plus ancienne. On définit des **unités stratigraphiques (US)** (couche, fosse, mur) numérotées, et on établit leurs relations (antérieur, postérieur) dans un diagramme (matrice de Harris). On fouille **couche par couche**, dans l’ordre inverse de la formation.

## Dater
| Datation | Méthode | Principe |
| **Relative** | Stratigraphie, typologie du mobilier (céramique), sériation | Établit un avant et un après |
| **Absolue** | **Carbone 14** | Mesure la décroissance du carbone 14 dans la matière organique ; demi-vie de **5 730 ans** ; limite d’environ 50 000 ans |
| **Absolue** | **Dendrochronologie** | Compare les cernes des bois avec une courbe de référence ; précision à l’année |
| **Absolue** | **Thermoluminescence** | Date la dernière chauffe d’une céramique ou d’un silex |
| **Absolue** | **Archéomagnétisme** | Utilise l’orientation du champ magnétique fixée dans les terres cuites |

Le carbone 14 donne une date « brute » exprimée en années **BP** (avant le présent, 1950), qu’il faut **calibrer**, car la concentration atmosphérique a varié.

## Étudier le mobilier
Chaque catégorie de vestiges a sa discipline : **céramologie**, **lithique** (silex), **archéozoologie** (os d’animaux), **carpologie** (graines), **anthracologie** (charbons de bois), **anthropologie** (ossements humains), **archéométrie** (analyses physico-chimiques).

## Cadre institutionnel en France
L’**archéologie préventive** précède les travaux d’aménagement (routes, constructions) pour sauver les vestiges : encadrée par la **loi du 17 janvier 2001**, elle est réalisée par l’**Inrap** (créé en 2002) et d’autres opérateurs. L’**archéologie programmée** répond à des questions scientifiques. Le **Code du patrimoine** protège les vestiges ; les découvertes doivent être déclarées.

## Quelques repères historiques
Les fouilles de **Pompéi** commencent au XVIIIe siècle (à partir de 1748). **Heinrich Schliemann** fouille Troie à partir de 1870. L’archéologie moderne naît avec l’exigence de méthode stratigraphique.

> Un objet seul vaut peu ; c’est son contexte (où, avec quoi, dans quelle couche) qui lui donne un sens.

!> L’erreur classique : croire que le carbone 14 date les roches ou les objets minéraux. Il ne date que la matière organique (os, bois, charbons) et ne remonte pas au-delà d’environ 50 000 ans.

## Cas pratique
*Situation.* Un échantillon de charbon de bois contient 25 % du carbone 14 initial. Demi-vie : 5 730 ans.

*Analyse.* Après une demi-vie, il reste 50 % ; après deux, 25 %. L’âge brut est donc d’environ 2 × 5 730 = **11 460 ans BP**.

*Conclusion.* Cet âge doit être calibré, et interprété avec la stratigraphie : on ne date que la mort de l’arbre, non nécessairement l’usage du charbon. Le contexte permet de savoir si l’échantillon est bien lié au niveau fouillé.`,
          },
          questions: [
            ['Que dit la loi de superposition ?', ['La couche la plus basse est la plus ancienne (série non perturbée)', 'La couche la plus haute est la plus ancienne', 'Les couches sont toutes contemporaines', 'Les couches se datent par leur épaisseur'], 0, 'Principe de base de la stratigraphie.'],
            ['Que désigne une unité stratigraphique ?', ['Une couche, une fosse ou un mur individualisé et numéroté', 'Une région', 'Un instrument', 'Un objet'], 0, 'Elle sert à l’enregistrement.'],
            ['Quelle est la demi-vie du carbone 14 ?', ['5 730 ans', '57 ans', '57 300 ans', '1 000 ans'], 0, 'Environ 5 730 ans.'],
            ['Que date le carbone 14 ?', ['La matière organique', 'Les roches', 'Les métaux', 'Le verre seulement'], 0, 'Os, bois, charbons, jusqu’à environ 50 000 ans.'],
            ['Quelle méthode compare les cernes d’un bois à une courbe de référence ?', ['La dendrochronologie', 'La thermoluminescence', 'Le LiDAR', 'La typologie'], 0, 'Elle peut dater à l’année.'],
            ['Que révèle le LiDAR ?', ['Le relief et les vestiges sous la végétation', 'L’âge des os', 'La composition d’un métal', 'La langue d’un texte'], 0, 'Un relevé laser aéroporté.'],
            ['Quelle loi encadre l’archéologie préventive en France ?', ['La loi du 17 janvier 2001', 'La loi de 1905', 'La loi Ferry', 'La loi de 1881'], 0, 'Elle est mise en œuvre par l’Inrap.'],
            ['Pourquoi dit-on qu’une fouille détruit le site ?', ['On ne peut pas la refaire : il faut tout enregistrer', 'Parce qu’on casse les objets', 'Parce qu’on déplace le site', 'Parce que les fouilles sont interdites'], 0, 'L’archive du terrain est unique.'],
            ['La datation relative établit un avant et un après sans année précise.', ['Vrai', 'Faux'], 0, 'Elle s’appuie sur la stratigraphie et la typologie.'],
            ['Il reste 25 % du carbone 14 initial : quel âge brut ?', ['Environ 11 460 ans', 'Environ 5 730 ans', 'Environ 2 865 ans', 'Environ 23 000 ans'], 0, 'Deux demi-vies.'],
            ['Quelle discipline étudie les charbons de bois ?', ['L’anthracologie', 'La carpologie', 'L’archéozoologie', 'La céramologie'], 0, 'Elle renseigne sur l’environnement et le combustible.'],
            ['Pourquoi le contexte d’un objet est-il essentiel ?', ['Il donne le sens et la date de l’objet', 'Il est sans importance', 'Il sert à vendre', 'Il remplace les analyses'], 0, 'Hors contexte, un objet perd l’essentiel de sa valeur.'],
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
