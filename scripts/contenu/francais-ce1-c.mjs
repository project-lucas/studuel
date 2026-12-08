// Français — CE1, lot C : le vocabulaire, l'orthographe et la lecture (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2).
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-ce1-c.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CE1 (C)',

  motif: 'Le primaire, lot CE1 : familles de mots, synonymes et contraires, catégories, orthographe, lecture.',

  blocs: [
    {
      niveaux: ['CE1'],
      positionDepart: 15,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Familles de mots',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'Un bout devant, un bout derrière : un nouveau mot !',
            retenir: ['Les mots d’une famille ont un morceau pareil : le radical.', 'Le préfixe est devant : refaire, défaire.', 'Le suffixe est derrière : chanteur, maisonnette.'],
            image: 'colorful building blocks stacked together with one extra block on each side',
          },
          lecon: {
            titre: 'La machine à fabriquer des mots',
            cours: `Avec un mot, on peut en fabriquer plein d’autres. C’est une **famille** !

% famille chant : chant ; chanter ; chanteur ; chantonner

Le morceau qui reste pareil s’appelle le **radical**.

## Le préfixe : devant
| Préfixe | Sens | Exemple |
| re | encore | refaire |
| dé | le contraire | défaire |
| para | contre | parapluie |
| multi | plusieurs | multicolore |

% image parapluie

## Le suffixe : derrière
- **eur** ou **euse** : la personne qui fait. Une danseuse.
- **ette** : tout petit. Une fillette.

!> Attention aux faux cousins ! Le chat et le château ne sont pas de la même famille.

> Préfixe devant, suffixe derrière, et le radical au milieu.`,
          },
          questions: [
            ['Quel mot est de la famille de jardin ?', ['jardinier', 'jambon', 'jaune', 'matin'], 0, 'Le jardinier travaille au jardin.'],
            ['Faire encore une fois, c’est…', ['refaire', 'défaire', 'surfaire', 'bien faire'], 0, 'Le préfixe re veut dire : encore.'],
            ['Chat et château sont de la même famille.', ['Vrai', 'Faux'], 1, 'Non ! Un chat est un animal. Ils ne parlent pas de la même chose.'],
            ['Une personne qui coiffe, c’est une…', ['coiffeuse', 'coiffure', 'coiffe', 'coiffette'], 0, 'Le suffixe euse désigne la personne qui fait.'],
            ['Une petite fille, c’est une…', ['fillette', 'famille', 'filleule', 'filerie'], 0, 'Le suffixe ette veut dire petit.'],
            ['Le parasol protège du soleil.', ['Vrai', 'Faux'], 0, 'Oui ! Le préfixe para veut dire contre.'],
            ['Multicolore, ça veut dire…', ['de plusieurs couleurs', 'd’une seule couleur', 'sans couleur', 'tout noir'], 0, 'Le préfixe multi veut dire plusieurs.'],
            ['Quel mot n’est pas de la famille ?\n% texte dent — dentiste — danse — dentifrice', ['danse', 'dent', 'dentiste', 'dentifrice'], 0, 'La danse ne parle pas des dents.'],
            ['Quel est le contraire de boutonner ?', ['déboutonner', 'reboutonner', 'un bouton', 'boutonnière'], 0, 'Le préfixe dé veut dire le contraire.'],
            ['Quel est le radical de fleuriste et fleurir ?', ['fleur', 'iste', 'ir', 'feu'], 0, 'On voit fleur dans les deux mots.'],
            ['Un antivol, ça sert à…', ['empêcher le vol', 'voler haut', 'faire voler', 'aider un voleur'], 0, 'Le préfixe anti veut dire contre. L’antivol protège le vélo.'],
            ['Dans maisonnette, ette est un suffixe.', ['Vrai', 'Faux'], 0, 'Oui ! Il est derrière le radical. Une maisonnette est petite.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Synonymes et contraires',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'Ne répète pas : trouve un autre mot !',
            retenir: ['Deux synonymes veulent dire presque pareil : auto, voiture.', 'Deux contraires disent l’inverse : chaud, froid.', 'in, im, dé fabriquent des contraires : invisible.'],
            image: 'two cartoon twins holding hands, one pink and one blue teddy bear',
          },
          lecon: {
            titre: 'Les jumeaux et les opposés',
            cours: `Tom raconte : la voiture est belle. La voiture est rapide. La voiture est bleue. Oh, que de **voitures** !

## Les synonymes
Pour ne pas répéter, on prend un **synonyme**. Il veut dire presque pareil.

% image voiture

= la voiture, l’auto, l’automobile

## Les contraires
Ils disent **l’inverse**.

| Un mot | Son contraire |
| propre | sale |
| facile | difficile |
| monter | descendre |

On en fabrique avec **in**, **im** ou **dé**.

% mot [in]visible ; [im]poli ; [dé]monter

!> Un synonyme doit aller dans la phrase. Relis-la toujours !

> Synonymes : presque pareil. Contraires : l’inverse.`,
          },
          questions: [
            ['Quel mot veut dire presque pareil que joli ?', ['beau', 'laid', 'grand', 'vieux'], 0, 'Joli et beau sont des synonymes.'],
            ['Quel est le contraire de propre ?', ['sale', 'lavé', 'neuf', 'blanc'], 0, 'Propre et sale disent l’inverse.'],
            ['Rapide et lent sont des synonymes.', ['Vrai', 'Faux'], 1, 'Non ! Ils disent l’inverse. Ce sont des contraires.'],
            ['Quel mot veut dire presque pareil que demander ?', ['questionner', 'répondre', 'écouter', 'crier'], 0, 'Demander et questionner sont des synonymes.'],
            ['Quel est le contraire de visible ?', ['invisible', 'revisible', 'visite', 'transparent'], 0, 'On ajoute in devant : invisible.'],
            ['Une automobile, c’est une voiture.', ['Vrai', 'Faux'], 0, 'Oui ! Ce sont des synonymes.'],
            ['Quel est le contraire de commencer ?', ['finir', 'débuter', 'continuer', 'partir'], 0, 'Commencer et finir disent l’inverse. Débuter est un synonyme.'],
            ['Quel mot est le plus fort que content ?', ['ravi', 'triste', 'calme', 'sage'], 0, 'Ravi veut dire très content.'],
            ['Quel est le contraire de poli ?', ['impoli', 'gentil', 'inpoli', 'dépoli'], 0, 'Devant p, on met im : impoli.'],
            ['Quel mot peut remplacer bateau ?\n% texte Le bateau quitte le port.', ['navire', 'train', 'marin', 'poisson'], 0, 'Un navire, c’est un gros bateau.'],
            ['Quel est le contraire de : La soupe est chaude ?', ['La soupe est froide.', 'La soupe est bonne.', 'La soupe est tiède.', 'La soupe brûle.'], 0, 'Le contraire de chaude, c’est froide.'],
            ['Quel couple dit presque pareil ?', ['finir et terminer', 'ouvrir et fermer', 'plein et vide', 'rire et pleurer'], 0, 'Finir et terminer sont des synonymes.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ranger les mots',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'Par famille d’idées, ou par ordre alphabétique !',
            retenir: ['Un mot étiquette range plein de mots : fruit.', 'L’ordre alphabétique : je regarde la première lettre.', 'Si elle est pareille, je regarde la deuxième.'],
            image: 'a neat bookshelf with colorful books and a small label on each shelf',
          },
          lecon: {
            titre: 'Chaque mot à sa place',
            cours: `Ta chambre est en désordre ? On range ! Les mots aussi se rangent.

## Le mot étiquette
Pomme, poire, fraise : ce sont tous des **fruits**. Fruit est le **mot étiquette**.

% image pomme ; poire ; fraise ; citron

| Mot étiquette | Mots rangés dedans |
| animal | lapin, souris |
| véhicule | vélo, avion |
| vêtement | robe, chapeau |

## L’ordre alphabétique
C’est l’ordre du **dictionnaire**. Je regarde la première lettre. Si c’est la même, je regarde la **deuxième**.

% mot b[a]teau ; b[i]lle ; b[o]nbon

!> On ne range pas du plus court au plus long !

> Même première lettre ? Je regarde la deuxième !`,
          },
          questions: [
            ['Pomme, poire, fraise : ce sont des…', ['fruits', 'légumes', 'animaux', 'jouets'], 0, 'On les range avec l’étiquette fruits.'],
            ['Quel mot est un véhicule ?', ['avion', 'robe', 'poire', 'lapin'], 0, 'L’avion transporte des gens : c’est un véhicule.'],
            ['Dans le dictionnaire, quel mot vient en premier ?', ['ballon', 'souris', 'lapin', 'fleur'], 0, 'On regarde la première lettre : b est avant f, l et s.'],
            ['Une tortue est un animal.', ['Vrai', 'Faux'], 0, 'Oui ! Animal est le mot étiquette.'],
            ['Quel mot est l’étiquette des autres ?', ['vêtement', 'robe', 'pull', 'chapeau'], 0, 'La robe, le pull et le chapeau sont des vêtements.'],
            ['Dans le dictionnaire, zéro vient avant abeille.', ['Vrai', 'Faux'], 1, 'Non ! La lettre a vient avant z.'],
            ['Quel mot est un intrus ?\n% texte vélo — bateau — citron — voiture', ['citron', 'vélo', 'bateau', 'voiture'], 0, 'Le citron est un fruit. Les autres sont des véhicules.'],
            ['Ces mots commencent pareil. Lequel est le premier du dictionnaire ?', ['canard', 'citron', 'cochon', 'crayon'], 0, 'Tous commencent par c. On regarde la deuxième lettre : a.'],
            ['Lis. Quels mots sont bien rangés ?', ['lapin, lion, loup', 'lion, lapin, loup', 'loup, lion, lapin', 'lapin, loup, lion'], 0, 'On regarde la deuxième lettre : a, i, o.'],
            ['Quel mot est entre main et mur dans le dictionnaire ?', ['mer', 'lac', 'nid', 'âne'], 0, 'On regarde la deuxième lettre : a, e, u.'],
            ['Quelle est l’étiquette ?\n% texte marteau — scie — tournevis', ['outils', 'jouets', 'meubles', 'fruits'], 0, 'Ils servent à bricoler : ce sont des outils.'],
            ['Dans le dictionnaire, poire vient avant pomme.', ['Vrai', 'Faux'], 0, 'Oui ! Les deux commencent par po. Puis i vient avant m.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’orthographe des mots',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'Les accents, la cédille et les lettres cachées.',
            retenir: ['é, è, ê : trois accents, trois façons d’écrire.', 'Devant a, o, u, j’écris ç pour siffler : garçon.', 'Lettre muette : je cherche un mot de la famille.'],
            image: 'a cartoon detective magnifying glass over a hidden letter tile',
          },
          lecon: {
            titre: 'Les détectives des lettres',
            cours: `Pour bien écrire, il faut être un détective !

% mot v[é]lo ; m[è]re ; f[ê]te

## Les accents
- L’accent **aigu** : le vélo.
- L’accent **grave** : la mère.
- L’accent **circonflexe** : la fête.

## La lettre c
Devant a, o et u, je mets une **cédille** pour qu’elle siffle.

% mot gar[ç]on ; le[ç]on ; [c]itron

## Les lettres muettes
Je cherche un mot de la famille.

= un lit, la literie ; froid, froide

## Les mots invariables
Toujours, jamais, avec, dans : ils s’écrivent **toujours pareil**.

!> Devant m, b et p, j’écris m : une jambe, une lampe.

> Je cherche l’accent, la cédille et la lettre cachée.`,
          },
          questions: [
            ['Quel mot va avec l’image ?\n% image velo', ['vélo', 'velo', 'vèlo', 'vêlo'], 0, 'On met un accent aigu : vélo.'],
            ['Comment on écrit ? Tom n’est pas une fille, c’est un…', ['garçon', 'garcon', 'garsson', 'garçom'], 0, 'La cédille fait siffler la lettre c : garçon.'],
            ['Dans le mot chat, la lettre t est muette.', ['Vrai', 'Faux'], 0, 'Oui ! On l’entend dans chaton.'],
            ['Comment on écrit ? La maman, c’est la…', ['mère', 'mére', 'mêre', 'mere'], 0, 'On met un accent grave : mère.'],
            ['Le soir, j’allume la ___.', ['lampe', 'lanpe', 'lempe', 'lamppe'], 0, 'Devant p, on écrit m : lampe.', 'ce1-ortho-lampe'],
            ['Quel mot t’aide à écrire la fin de long ?', ['longue', 'loin', 'lire', 'lent'], 0, 'Dans longue, on entend g. Alors long finit par g.'],
            ['Comment on écrit ? Le contraire de chaud, c’est…', ['froid', 'froi', 'froit', 'froix'], 0, 'On pense à froide : il y a un d à la fin.'],
            ['Le mot citron prend une cédille.', ['Vrai', 'Faux'], 1, 'Non ! Devant i, la lettre c siffle déjà toute seule.'],
            ['Tom joue ___ Awa.', ['avec', 'avèc', 'avek', 'avecs'], 0, 'Avec est un mot invariable. On l’apprend par cœur.', 'ce1-ortho-avec'],
            ['Quel mot est bien écrit ?\n% image gateau', ['gâteau', 'gateau', 'gâto', 'gàteau'], 0, 'On met un accent circonflexe : gâteau.'],
            ['Le contraire de jamais, c’est ___.', ['toujours', 'toujour', 'toujourd', 'tousjours'], 0, 'Toujours finit par un s muet. Il ne change jamais.', 'ce1-ortho-toujours'],
            ['Un mot invariable change au pluriel.', ['Vrai', 'Faux'], 1, 'Non ! Il s’écrit toujours pareil. Comme dans, avec, souvent.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comprendre un texte',
          axe: 'La lecture',
          fiche: {
            accroche: 'Deviens un détective de la lecture !',
            retenir: ['Je cherche : qui, où, quand, quoi, pourquoi.', 'Je cherche qui se cache derrière il ou elle.', 'Je trouve des indices pour deviner ce qui n’est pas écrit.'],
            image: 'a magnifying glass resting on an open storybook with little footprints',
          },
          lecon: {
            titre: 'Le détective de la lecture',
            cours: `Lis ce texte tout seul, sans te presser.

% texte Samedi, Lou entend un bruit dans le jardin. / Elle prend sa lampe et sort. / Deux yeux brillent sous le sapin. / Miaou ! Lou sourit. / Elle court chercher du lait.

## Les réponses écrites
- **Qui ?** Lou.
- **Quand ?** Samedi.
- **Où ?** Dans le jardin.

## Les réponses cachées
Qui est sous le sapin ? Le texte ne le dit pas. Cherche les **indices** !

~ deux yeux → miaou → du lait

% image chaton

C’est un **chat** !

!> Ne devine pas au hasard. Montre du doigt le mot qui t’aide.

> Je lis, je cherche les indices, et je vérifie dans le texte.`,
          },
          questions: [
            ['Où va Noé ?\n% texte Noé met son maillot et prend sa serviette. / Il va à la piscine avec papa.', ['à la piscine', 'à l’école', 'au lit', 'au marché'], 0, 'Le texte dit : il va à la piscine.'],
            ['Quand part Jade ?\n% texte Lundi, Jade prépare sa valise. / Elle part mardi en train.', ['mardi', 'lundi', 'samedi', 'ce soir'], 0, 'Lundi, elle prépare sa valise. Elle part mardi.'],
            ['Tom a gagné la course.\n% texte Tom court très vite. / Il arrive juste après Awa.', ['Vrai', 'Faux'], 1, 'Non ! Il arrive juste après Awa.'],
            ['Qui est elle ?\n% texte La poule voit le renard. / Vite, elle se cache !', ['la poule', 'le renard', 'la ferme', 'une souris'], 0, 'Elle, c’est la poule. Le renard, ce serait il.'],
            ['Quelle saison est-ce ?\n% texte Les feuilles tombent. / Malo ramasse des marrons.', ['l’automne', 'l’été', 'le printemps', 'l’hiver'], 0, 'Les feuilles tombent, il y a des marrons : c’est l’automne.'],
            ['Inès a un frère.\n% texte Inès prête son vélo à son petit frère.', ['Vrai', 'Faux'], 0, 'Oui ! Le texte parle de son petit frère.'],
            ['Qui parle ?\n% texte « Ouvre grand la bouche, je regarde tes dents. »', ['le dentiste', 'le boulanger', 'la coiffeuse', 'le pompier'], 0, 'Il regarde les dents : c’est le dentiste.'],
            ['Pourquoi Sami rougit ?\n% texte Sami a mangé le dernier gâteau. / « Qui l’a pris ? » dit maman. / Sami rougit.', ['il se sent coupable', 'il a trop chaud', 'il a encore faim', 'il est malade'], 0, 'C’est lui qui a pris le gâteau. Il est gêné.'],
            ['Que va faire Lina ?\n% texte Lina bâille. / Elle pose son livre et éteint la lampe.', ['dormir', 'manger', 'jouer', 'lire encore'], 0, 'Elle bâille et elle éteint : elle va dormir.'],
            ['Combien d’enfants jouent ?\n% texte Zoé et Adam jouent aux billes. / Yanis arrive et joue aussi.', ['3', '2', '1', '4'], 0, 'Zoé, Adam, puis Yanis : ça fait trois enfants.'],
            ['Le chien est content.\n% texte Le chien remue la queue. / Son maître est rentré !', ['Vrai', 'Faux'], 0, 'Oui ! Il remue la queue : c’est l’indice.'],
            ['Que s’est-il passé en premier ?\n% texte Awa a de la farine sur le nez. / Le gâteau cuit dans le four.', ['Awa a fait la pâte.', 'Awa a mangé le gâteau.', 'Le gâteau a brûlé.', 'Awa a lavé le four.'], 0, 'La farine est un indice : elle a fait la pâte avant.'],
          ],
        },
      ],
    },
  ],
}
