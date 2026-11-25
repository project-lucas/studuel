// SOURCES ET SCIENCES AUXILIAIRES — L3 HISTOIRE (licence d’histoire, 3e année).
// Matière `hist-sciences-auxiliaires`, classe « L3 histoire ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-sciences-auxiliaires',
  nom: 'Sources et sciences auxiliaires',

  titreMigration: 'SOURCES ET SCIENCES AUXILIAIRES L3 HISTOIRE — NUMISMATIQUE, DIPLOMATIQUE, HUMANITÉS NUMÉRIQUES (3 chapitres)',

  motif: `Contenu de la matière hist-sciences-auxiliaires de la licence d’histoire,
troisième année (classe « L3 histoire »).

Trois chapitres : la numismatique ; la diplomatique ; les humanités numériques.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La numismatique',
          axe: 'Sources et sciences auxiliaires — 3e année',
          lecon: {
            titre: 'La monnaie comme source : description, typologie, histoire monétaire',
            cours: `La **numismatique** est l’étude des monnaies et des médailles. Pour l’historien, la monnaie est à la fois un **objet** (métal, poids, fabrication), un **document** (images et légendes) et un **témoin économique** (circulation, valeur, politique monétaire). Elle se distingue de la **sigillographie** (sceaux) et de la **glyptique** (pierres gravées).

## Vocabulaire de base
| Terme | Définition |
| **Avers** | Face principale (souvent le portrait ou le type principal) |
| **Revers** | Face opposée |
| **Légende** | Inscription circulaire (nom, titre) |
| **Exergue** | Espace sous le type, souvent pour la date ou l’atelier |
| **Flan** | Pièce de métal vierge avant la frappe |
| **Coin** | Matrice gravée, en creux, qui sert à frapper |
| **Module** | Diamètre de la pièce |
| **Type** | Image principale gravée sur la monnaie |
| **Titre** | Proportion de métal fin dans l’alliage |
Les monnaies sont **frappées au marteau** (flan placé entre deux coins) pendant l’Antiquité et le Moyen Âge ; la **frappe au balancier** puis à la presse se développe à partir de la Renaissance. D’autres monnaies sont **coulées**, comme les monnaies de bronze de l’époque républicaine romaine (aes grave).

## Repères historiques
- **Origines** : les premières monnaies apparaissent en **Lydie** (Asie Mineure), à la fin du VIIe siècle av. J.-C., en électrum (alliage naturel d’or et d’argent). Athènes diffuse la **drachme** et le tétradrachme d’argent à la chouette (Ve siècle).
- **Monde romain** : **denier** d’argent (autour de 211 av. J.-C.), **aureus** d’or, **sesterce** de laiton ; Auguste organise un système stable. Au IIIe siècle, l’**antoninien** (introduit vers 215) se dévalue ; le **solidus** de Constantin (309-312) rétablit une monnaie d’or durable.
- **Haut Moyen Âge** : le **denier d’argent** carolingien, réformé sous Charlemagne (autour de 794), domine l’Occident. Les monnaies deviennent plus locales avec la féodalité, le droit de monnayage échappant au roi.
- **Moyen Âge central et final** : renaissance de l’or avec le **florin** de Florence (1252) et le **ducat** de Venise (1284) ; en France, l’**écu d’or** de Saint Louis (1266), puis le **franc** à cheval de Jean II le Bon (1360).
- **Époque moderne et contemporaine** : afflux d’argent américain, monnaies de compte (la livre tournois), réformes (**franc germinal**, 1803).

## Méthodes
- **Typologie** : classement par types, ateliers, souverains.
- **Études de coins** : on identifie des coins communs pour estimer l’importance d’une émission.
- **Métrologie** : mesure des poids pour reconstituer des étalons et des dévaluations.
- **Analyses physico-chimiques** : composition des alliages, qui révèle des altérations.
- **Corpus** : catalogues de référence (par exemple le *Roman Imperial Coinage*, RIC).
- **Contexte de découverte** : trouvailles isolées, **trésors** (dépôts volontaires) et fouilles stratigraphiques. Une monnaie trouvée dans une couche donne un **terminus post quem** (date après laquelle l’ensemble a été déposé). Un trésor n’est pas un échantillon de la monnaie en circulation, mais le choix d’un thésauriseur.

## Quelles questions pose-t-on à la monnaie ?
- **Économie** : circulation, volumes, dévaluation, rapports entre métaux, échanges lointains.
- **Pouvoir** : la monnaie est un support de **propagande**, de légitimation (portrait, titre, victoire).
- **Idéologie et culture** : images, symboles religieux.
- **Géographie** : zones d’influence, régions où circulent des monnaies étrangères.
Un historien ne doit pas confondre **valeur faciale** et **valeur intrinsèque**, ni supposer que la monnaie d’un site prouve des échanges directs.

> La monnaie est un document politique, économique et archéologique à la fois.

!> L’erreur classique : voir dans la monnaie un témoin direct de la « richesse » d’une société. Elle informe sur le pouvoir émetteur, les besoins de l’État et les usages, non pas mécaniquement sur la prospérité.

## Cas pratique
*Document.* Un **denier** frappé en 44 av. J.-C. porte à l’avers le portrait de César avec la légende le désignant dictateur à vie (**CAESAR DICT PERPETVO**). C’est la première fois qu’un Romain vivant apparaît sur le monnayage.

*Analyse.* L’image est un acte politique : elle rompt avec la tradition républicaine qui évitait de représenter des vivants et préfigure l’usage monarchique de la monnaie. Le type est émis par les monétaires, magistrats qui contrôlent la frappe. La diffusion de la pièce prouve que le message circule largement.

*Conclusion.* Cette monnaie est un document majeur pour l’étude du pouvoir de César, et elle illustre le rôle des images monétaires dans la propagande. Elle ne dit pas ce que pensait la population, mais comment le pouvoir voulait être vu.`,
          },
          questions: [
            ['Que désigne l’avers d’une monnaie ?', ['La face principale', 'Le bord', 'Le métal', 'Le poids'], 0, 'Le revers est la face opposée.'],
            ['Que désigne le flan ?', ['La pièce de métal vierge avant la frappe', 'Le coin gravé', 'Le diamètre', 'La légende'], 0, 'Il est placé entre deux coins pour être frappé.'],
            ['Que désigne l’exergue ?', ['L’espace sous le type, souvent pour une date ou un atelier', 'La tranche', 'Le portrait', 'L’alliage'], 0, 'Il porte souvent des marques complémentaires.'],
            ['Où apparaissent les premières monnaies, à la fin du VIIe siècle av. J.-C. ?', ['En Lydie', 'À Rome', 'En Égypte', 'En Gaule'], 0, 'Elles sont en électrum.'],
            ['Quel métal est le plus utilisé pour le denier romain ?', ['L’argent', 'L’or', 'Le cuivre pur', 'Le plomb'], 0, 'Le denier est la monnaie d’argent de base.'],
            ['Quelle monnaie d’or de Constantin reste stable pendant des siècles ?', ['Le solidus', 'L’antoninien', 'Le sesterce', 'L’as'], 0, 'Elle devient la base de la monnaie byzantine.'],
            ['Quelle monnaie domine l’Occident carolingien ?', ['Le denier d’argent', 'Le florin', 'L’écu', 'Le ducat'], 0, 'Il est réformé sous Charlemagne.'],
            ['Quelle ville frappe le florin à partir de 1252 ?', ['Florence', 'Venise', 'Gênes', 'Milan'], 0, 'C’est l’une des grandes monnaies d’or du Moyen Âge.'],
            ['Que permet une étude de coins ?', ['Estimer l’importance d’une émission', 'Dater un papyrus', 'Lire un sceau', 'Cartographier une route'], 0, 'On compte les coins différents utilisés.'],
            ['Que désigne le terminus post quem donné par une monnaie ?', ['La date après laquelle la couche a été formée', 'La date de la fin du monde', 'Le jour de la frappe exacte', 'Le nom du graveur'], 0, 'La monnaie la plus récente donne une borne inférieure.'],
            ['Pourquoi un trésor n’est-il pas un échantillon neutre de la monnaie en circulation ?', ['Il résulte du choix d’un thésauriseur', 'Il contient toujours toutes les monnaies', 'Il est toujours faux', 'Il est trop récent'], 0, 'Les gens thésaurisent surtout les bonnes pièces.'],
            ['Pourquoi le denier de César de 44 av. J.-C. est-il un document politique important ?', ['Il montre le portrait d’un Romain vivant, ce qui rompt avec la tradition républicaine', 'Il est en or pur', 'Il date de l’époque grecque', 'Il porte le nom d’Auguste'], 0, 'L’image préfigure l’usage monarchique de la monnaie.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La diplomatique',
          axe: 'Sources et sciences auxiliaires — 3e année',
          lecon: {
            titre: 'Critiquer les actes : formulaires, validation, faux',
            cours: `La **diplomatique** est la science qui étudie les **actes** écrits (chartes, diplômes, bulles, lettres) pour établir leur **authenticité**, leur date, leur fonction et leur mode de fabrication. Elle naît de la polémique : en 1675, le jésuite bollandiste **Daniel Papebroch** met en doute l’authenticité de diplômes mérovingiens. En 1681, le bénédictin maurist **Jean Mabillon** répond par *De re diplomatica*, qui fonde la discipline sur une critique rigoureuse des écritures, des formules et des sceaux. L’**École des chartes** (1821) forme ensuite des archivistes-paléographes.

## L’acte et la charte
Un **acte** est un écrit qui consigne un fait juridique (donation, vente, privilège, ordre). Le mot **charte** désigne souvent un acte médiéval sur parchemin, par opposition aux **lettres** missives. On distingue :
- les **actes publics** : issus d’une autorité (roi, pape, évêque, prince) ; ils sont rédigés dans une **chancellerie** ;
- les **actes privés** : entre particuliers ou institutions, souvent établis par un notaire ou par les parties ;
- les **actes solennels** et les **actes de gestion** (mandements, lettres closes).

## Les parties d’un acte
| Partie | Contenu |
| **Protocole** (début) | Invocation (« In nomine… »), suscription (qui parle), adresse (à qui), salut |
| **Texte** | Préambule, notification (« Sachent tous… »), exposé, **dispositif** (la décision), clauses (peines, garanties) |
| **Eschatocole** (fin) | Date, souscriptions et signes de validation, formule finale |
Les **signes de validation** donnent force à l’acte : **sceau**, monogramme, croix, signature, **chrisme**, souscriptions de témoins. Pour les actes pontificaux, la **bulle** de plomb. Les actes royaux français utilisent de plus en plus le sceau, avec le grand sceau de majesté.

## Du modèle à la copie
- **Formulaires** : recueils de modèles d’actes (Marculf, VIIe siècle).
- **Cartulaires** : recueils où une institution copie ses chartes (abbayes, évêchés) ; ces copies sont des sources de seconde main qu’il faut critiquer.
- **Vidimus** : acte qui reproduit et authentifie un acte antérieur.
- **Notaires** : à partir du XIIIe siècle, développement de l’acte notarié, puis des registres.

## La critique des actes
- **Critique externe** : support, écriture (paléographie), encre, sceau, forme matérielle.
- **Critique interne** : langue, formules, cohérence des noms, des titres, des dates. Un anachronisme dans le style ou dans les titres est un indice de faux.
- On distingue : l’**original**, l’**expédition** officielle, la **copie** (authentique ou figurée) et le **faux**.
Un faux n’est pas inutile : il informe sur l’époque où il a été fabriqué, sur les intérêts de l’institution qui le produit, souvent pour défendre un droit. Les monastères médiévaux ont produit de nombreux faux, parfois en recopiant des actes perdus dans un style plus récent : on parle de **fausses chartes** ou de **faux** « de bonne foi ».

## Des faux célèbres
- **Donation de Constantin** : texte prétendant que Constantin aurait donné à l’évêque de Rome pouvoir et territoires dans l’Empire d’Occident. Composé probablement au VIIIe siècle, il est démontré faux par **Lorenzo Valla** en **1440**.
- **Fausses décrétales du Pseudo-Isidore** (IXe siècle), recueil de textes juridiques en partie forgés.
- **Faux de Cluny**, de Saint-Denis ou de Reims, qui servaient à soutenir des privilèges.

## Débats et usages actuels
La diplomatique s’intéresse désormais à la **culture de l’écrit** : pourquoi, comment et pour qui on écrit, plus qu’à la seule distinction entre vrai et faux. Les travaux d’**Arthur Giry** (*Manuel de diplomatique*, 1894), de **Michel Parisse** et d’**Olivier Guyotjeannin** ont élargi le champ aux archives communales, notariales et administratives. Elle s’applique aussi aux actes contemporains.

> La diplomatique ne demande pas seulement si un acte est vrai : elle demande qui l’a écrit, pour quoi faire et selon quelles formes.

!> L’erreur classique : jeter un faux comme une source sans valeur. Un faux est un document historique : il révèle les enjeux de pouvoir et les usages du passé de ceux qui l’ont forgé.

## Cas pratique
*Document.* La **Donation de Constantin** prétend reproduire l’acte par lequel l’empereur, guéri de la lèpre par le pape Sylvestre, lui aurait cédé Rome et l’Occident. Lorenzo Valla la critique en 1440 dans son traité *De falso credita et ementita Constantini donatione*.

*Analyse.* Valla utilise des arguments philologiques et historiques : le latin du texte est celui d’un autre âge, des termes sont anachroniques, le contexte (Constantinople, titres) est incompatible avec le IVe siècle, et aucun témoin contemporain ne mentionne l’acte. Il montre aussi que cette donation est invraisemblable.

*Conclusion.* La démonstration de Valla est un moment fondateur de la critique des sources. Elle illustre que la critique interne (langue, anachronismes) et la mise en contexte permettent de démonter un faux, sans que le texte perde son intérêt comme témoin de la politique pontificale.`,
          },
          questions: [
            ['Quel bénédictin publie De re diplomatica en 1681 ?', ['Jean Mabillon', 'Daniel Papebroch', 'Arthur Giry', 'Lorenzo Valla'], 0, 'Il fonde la diplomatique en répondant à Papebroch.'],
            ['Quelle institution est créée en 1821 pour former des archivistes-paléographes ?', ['L’École des chartes', 'Le Collège de France', 'L’École normale', 'L’Académie française'], 0, 'Elle est vouée aux sciences auxiliaires.'],
            ['Que désigne le protocole d’un acte ?', ['Les formules du début : invocation, suscription, adresse, salut', 'La date seulement', 'Le sceau', 'Le dispositif'], 0, 'Il ouvre l’acte avant le texte.'],
            ['Que désigne le dispositif ?', ['La partie du texte qui exprime la décision', 'Le sceau', 'Le salut', 'La date'], 0, 'C’est le cœur juridique de l’acte.'],
            ['Que contient l’eschatocole ?', ['La date et les signes de validation', 'L’invocation', 'L’exposé', 'La suscription'], 0, 'C’est la fin de l’acte.'],
            ['Quel signe de validation est typique des actes pontificaux ?', ['La bulle de plomb', 'Le cachet de cire rouge', 'La signature numérique', 'Le timbre fiscal'], 0, 'Le mot « bulle » vient de ce sceau.'],
            ['Qu’est-ce qu’un cartulaire ?', ['Un recueil de copies de chartes', 'Un registre d’état civil', 'Un atlas', 'Un traité de droit'], 0, 'Les copies y sont de seconde main.'],
            ['Que désigne un vidimus ?', ['Un acte qui reproduit et authentifie un acte antérieur', 'Un acte faux', 'Un sceau', 'Un registre'], 0, 'Il atteste l’existence et le contenu de l’acte copié.'],
            ['Qui démontre en 1440 que la Donation de Constantin est un faux ?', ['Lorenzo Valla', 'Jean Mabillon', 'Pétrarque', 'Érasme'], 0, 'Il s’appuie sur la philologie et l’histoire.'],
            ['Quel indice signale un faux dans la critique interne ?', ['Un anachronisme de langue ou de titres', 'Un sceau en cire', 'Un parchemin ancien', 'Une écriture régulière'], 0, 'Les formes de langue et les titres trahissent une époque plus récente.'],
            ['Pourquoi un faux médiéval peut-il être utile à l’historien ?', ['Il révèle les intérêts de ceux qui l’ont forgé', 'Il est toujours exact', 'Il remplace l’original', 'Il n’a aucun intérêt'], 0, 'Il éclaire les enjeux de pouvoir et de droits.'],
            ['Quelle question la diplomatique actuelle pose-t-elle en plus de l’authenticité ?', ['Pourquoi, comment et pour qui on écrit', 'Quel est le prix du parchemin', 'Quel est le poids du sceau', 'Combien de pages compte l’acte'], 0, 'Elle étudie la culture de l’écrit.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les humanités numériques',
          axe: 'Sources et sciences auxiliaires — 3e année',
          lecon: {
            titre: 'Numériser, encoder, analyser : l’historien et le numérique',
            cours: `Les **humanités numériques** (*digital humanities*) désignent l’ensemble des pratiques de recherche en lettres, histoire et sciences sociales qui utilisent des outils informatiques pour **produire, traiter, analyser et diffuser** des données. Elles ne sont pas un simple outil : elles renouvellent des questions et des méthodes, et soulèvent des problèmes critiques. Le **Manifeste des Digital Humanities** (THATCamp Paris, 2010) en a défini les principes d’ouverture et de partage.

## Quelques jalons
- **1949** : le jésuite **Roberto Busa** lance, avec IBM, l’*Index Thomisticus*, index informatisé des œuvres de Thomas d’Aquin : on le considère comme l’un des actes de naissance du domaine.
- **1987** : création de la **TEI** (Text Encoding Initiative), standard d’encodage de textes en XML.
- **1997** : lancement de **Gallica**, bibliothèque numérique de la BnF ; **2004** : Google Books.
- **Années 2010** : OpenEdition, Hypothèses, Persée ; reconnaissance de textes manuscrits (**HTR**, par exemple avec Transkribus).
- **2016** : principes **FAIR** (faciles à trouver, accessibles, interopérables, réutilisables) pour les données de la recherche.

## Les grands axes
| Domaine | Exemples |
| **Numérisation** | Fac-similés, OCR (reconnaissance optique de caractères) pour les imprimés, HTR pour les manuscrits |
| **Édition numérique** | Encodage en XML-TEI : transcription, variantes, annotations |
| **Bases de données** | Prosopographie (individus), bases d’archives, inventaires |
| **SIG** | Systèmes d’information géographique : cartes, analyses spatiales, atlas historiques |
| **Analyse de textes** | Fouille, statistiques lexicales, *topic modeling* |
| **Analyse de réseaux** | Relations entre individus, correspondances, circulations |
| **Diffusion** | Sites de recherche, carnets de recherche, science ouverte |
Le **« distant reading »** (lecture à distance) de **Franco Moretti** (années 2000) propose d’analyser de très grands corpus par des méthodes quantitatives, par opposition à la lecture attentive d’un texte (close reading).

## Apports
- Accès facilité aux sources (archives en ligne, presse numérisée).
- Traitement de **grands corpus** impossibles à lire un par un.
- Visualisation (cartes, graphes, frises).
- Collaboration (projets collectifs, sciences participatives).
- Pérennité et réutilisation des données si les formats sont ouverts.

## Limites et critiques
- **Biais de numérisation** : tout n’est pas numérisé. Les fonds les plus consultés ou les plus accessibles sont favorisés, ce qui oriente la recherche. Une source non numérisée risque d’être oubliée.
- **Qualité des données** : l’OCR produit des erreurs, surtout pour les caractères anciens ; une recherche par mot-clé peut manquer des occurrences. Il faut connaître les taux d’erreur.
- **Critique de source** : un document numérisé reste un document, avec son contexte, son producteur et ses lacunes. Le support numérique ne dispense pas de la critique externe et interne.
- **Pérennité** : formats, plateformes et financements peuvent disparaître.
- **Inégalités** : compétences techniques et ressources sont inégalement distribuées.
- **Éthique** : données personnelles, droits d’auteur, usage d’outils d’intelligence artificielle dont les résultats doivent être vérifiés.

## Les compétences de l’historien numérique
Il faut savoir : décrire ses données (métadonnées), documenter ses méthodes (reproductibilité), choisir des formats ouverts, citer les outils utilisés, et garder un regard critique sur les résultats. Un résultat de traitement automatique est une hypothèse à vérifier dans les sources.

> Le numérique élargit l’accès et les échelles d’analyse, mais ne remplace jamais la critique des sources.

!> L’erreur classique : croire que « tout est en ligne » ou que le résultat d’une recherche plein texte est exhaustif. Les corpus numérisés sont partiels et filtrés.

## Cas pratique
*Situation.* Un étudiant veut étudier la place d’un mot (par exemple « grève ») dans la presse française d’un demi-siècle, à partir de **Gallica**.

*Analyse.* La recherche plein texte repose sur l’**OCR** : les erreurs de reconnaissance (lettres confondues, colonnes mal lues) font manquer des occurrences. Le corpus n’est pas représentatif de toute la presse : certains titres sont plus numérisés que d’autres, et la numérisation ne dit rien de la diffusion ou de la lecture réelle. L’étudiant doit donc définir son corpus, estimer le taux d’erreur par un échantillon vérifié à la main, croiser avec d’autres sources (archives, presse non numérisée) et documenter sa méthode.

*Conclusion.* Le numérique rend possible une analyse à grande échelle, mais seulement si l’on garde la critique du corpus, du support et des outils. Les chiffres obtenus doivent être présentés avec leurs limites.`,
          },
          questions: [
            ['Qui lance en 1949 l’Index Thomisticus avec IBM ?', ['Roberto Busa', 'Franco Moretti', 'Roy Rosenzweig', 'Jean Mabillon'], 0, 'Il est considéré comme un pionnier des humanités numériques.'],
            ['Que désigne la TEI ?', ['Un standard d’encodage de textes en XML', 'Un moteur de recherche', 'Une base de données géographique', 'Un format d’image'], 0, 'Text Encoding Initiative.'],
            ['Quelle bibliothèque numérique de la BnF est lancée en 1997 ?', ['Gallica', 'Persée', 'Cairn', 'Europeana'], 0, 'Elle donne accès à des millions de documents numérisés.'],
            ['Que désigne l’OCR ?', ['La reconnaissance optique de caractères imprimés', 'La reconnaissance de manuscrits uniquement', 'Un format de carte', 'Un indice bibliographique'], 0, 'Elle produit un texte exploitable, avec des erreurs.'],
            ['Que désigne l’HTR ?', ['La reconnaissance de textes manuscrits', 'Un protocole web', 'Un format de photographie', 'Un catalogue'], 0, 'Handwritten Text Recognition, comme dans Transkribus.'],
            ['À quoi servent les SIG ?', ['À produire des cartes et des analyses spatiales', 'À signer des actes', 'À numériser des sceaux', 'À fabriquer des monnaies'], 0, 'Systèmes d’information géographique.'],
            ['Que propose le « distant reading » de Franco Moretti ?', ['Analyser de grands corpus par des méthodes quantitatives', 'Lire un seul texte lentement', 'Recopier des manuscrits', 'Traduire des textes anciens'], 0, 'Il s’oppose au close reading.'],
            ['Que signifie FAIR pour les données de la recherche ?', ['Faciles à trouver, accessibles, interopérables, réutilisables', 'Fiables, anonymes, indexées, rapides', 'Fixes, archivées, imprimées, rangées', 'Financées, ouvertes, inscrites, rentables'], 0, 'Ces principes datent de 2016.'],
            ['Quel est un biais majeur de la numérisation ?', ['Tout n’est pas numérisé, ce qui oriente la recherche', 'Elle supprime les originaux', 'Elle est toujours exhaustive', 'Elle falsifie les textes'], 0, 'Les fonds non numérisés risquent d’être oubliés.'],
            ['Pourquoi une recherche plein texte peut-elle manquer des occurrences ?', ['Les erreurs d’OCR altèrent les mots', 'Les mots n’existent pas', 'Les moteurs refusent les noms propres', 'Les journaux sont secrets'], 0, 'Les caractères mal reconnus ne sont pas retrouvés.'],
            ['Que doit faire l’historien avec un résultat de traitement automatique ?', ['Le traiter comme une hypothèse à vérifier dans les sources', 'L’accepter tel quel', 'Le cacher', 'Le publier sans méthode'], 0, 'La critique de source reste indispensable.'],
            ['Pourquoi faut-il documenter ses méthodes dans un projet numérique ?', ['Pour permettre la reproductibilité et la critique', 'Pour allonger le mémoire', 'Pour éviter de citer des sources', 'Pour supprimer les erreurs'], 0, 'La transparence est un principe de la science ouverte.'],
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
