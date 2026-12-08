// Français — CP, lot B : les mots, la conjugaison, le vocabulaire (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2). Règles : en-tête de francais-cp-a.mjs.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-cp-b.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CP (B)',

  motif: 'Le primaire, lot CP : les mots, le genre et le nombre, le verbe, être et avoir, le vocabulaire.',

  blocs: [
    {
      niveaux: ['CP'],
      positionDepart: 9,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les boîtes de mots',
          axe: 'Les mots',
          fiche: {
            accroche: 'Chaque mot a sa boîte. À toi de ranger !',
            retenir: ['Un nom, c’est une personne, un animal ou une chose : lapin.', 'Un verbe, c’est souvent une action : sauter.', 'Un adjectif dit comment c’est : petit, rouge, doux.'],
            image: 'four colorful toy boxes in a row with open lids',
          },
          lecon: {
            titre: 'Je range mes mots',
            cours: `Tu ranges tes jouets dans des boîtes ? Les mots aussi ont des boîtes !

% phrase [Le|déterminant] [petit|adjectif] [lapin|nom] [saute|verbe].

## La boîte des noms
Une personne, un animal ou une chose.

% image lapin ; bateau ; pomme

## La boîte des verbes
Ce qu’on fait : sauter, manger, dormir.

## Les autres boîtes
- **Déterminants** : le, la, les, un, une, des. Ils marchent devant le nom.
- **Adjectifs** : petit, rouge, doux. Ils disent comment c’est.

!> Danser, c’est un verbe. Une danse, c’est un nom !

> Le nom dit qui ou quoi. Le verbe dit ce qu’on fait. L’adjectif dit comment c’est.`,
          },
          questions: [
            ['Dans quelle boîte on range le mot lapin ?', ['les noms', 'les verbes', 'les adjectifs', 'les déterminants'], 0, 'Un lapin, c’est un animal. C’est un nom.'],
            ['Dans quelle boîte on range le mot manger ?', ['les verbes', 'les noms', 'les adjectifs', 'les déterminants'], 0, 'Manger, c’est une action. C’est un verbe.'],
            ['Le mot bateau est un nom.', ['Vrai', 'Faux'], 0, 'Oui ! Un bateau, c’est une chose. C’est un nom.'],
            ['Quel mot est un verbe ?', ['courir', 'école', 'rouge', 'une'], 0, 'Courir, c’est une action. C’est un verbe.'],
            ['Quel mot dit comment c’est ?', ['petit', 'chat', 'dormir', 'le'], 0, 'Petit dit comment c’est : c’est un adjectif.'],
            ['Le mot sauter est un nom.', ['Vrai', 'Faux'], 1, 'Non ! Sauter, c’est une action : c’est un verbe.'],
            ['Quel est le verbe ?\n% texte Le canard nage.', ['nage', 'Le', 'canard', 'il n’y en a pas'], 0, 'Que fait le canard ? Il nage. Le verbe, c’est nage.'],
            ['Quel est l’adjectif ?\n% texte Zoé a un vélo rouge.', ['rouge', 'vélo', 'Zoé', 'a'], 0, 'Comment est le vélo ? Il est rouge.'],
            ['Quel mot n’est pas dans la bonne boîte ?\n% texte pomme — tortue — livre — dormir', ['dormir', 'pomme', 'tortue', 'livre'], 0, 'Dormir est un verbe. Les autres sont des noms.'],
            ['Quel petit mot va devant le nom ?\n% texte … maison est grande.', ['La', 'Dort', 'Petit', 'Vite'], 0, 'La maison : le déterminant marche devant le nom.'],
            ['Quel mot est un nom de personne ?', ['le maître', 'le chien', 'la table', 'la poire'], 0, 'Le maître est une personne.'],
            ['Dans la phrase, il y a un adjectif.\n% texte Le gros chat dort.', ['Vrai', 'Faux'], 0, 'Oui ! Comment est le chat ? Il est gros.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Masculin et féminin',
          axe: 'Les mots',
          fiche: {
            accroche: 'Un ou une ? Tous les noms ont leur équipe !',
            retenir: ['Avec un ou le, le nom est masculin : un lapin.', 'Avec une ou la, le nom est féminin : une souris.', 'Souvent, le féminin prend un e : petit, petite.'],
            image: 'a cartoon rooster and a cartoon hen side by side',
          },
          lecon: {
            titre: 'L’équipe un et l’équipe une',
            cours: `Tous les noms ont une équipe !

## L’équipe un
On dit **un** ou **le**. Le nom est **masculin**.

% image lapin ; bateau ; sapin

un lapin, un bateau, un sapin

## L’équipe une
On dit **une** ou **la**. Le nom est **féminin**.

% image souris ; maison ; fleur

une souris, une maison, une fleur

## Le e du féminin
| Masculin | Féminin |
| un ami | une amie |
| petit | petite |
| grand | grande |

!> Devant une voyelle, on dit l’. Pour savoir, essaie avec un ou une : une école.

> Un, le : masculin. Une, la : féminin.`,
          },
          questions: [
            ['On dit un ou une ?\n% image poire', ['une', 'un', 'des', 'le'], 0, 'On dit une poire. Le mot est féminin.'],
            ['Le mot chapeau est masculin.', ['Vrai', 'Faux'], 0, 'Oui ! On dit un chapeau.'],
            ['Quel mot est féminin ?', ['lune', 'soleil', 'ballon', 'jardin'], 0, 'On dit une lune. C’est féminin.'],
            ['On dit un ou une ?\n% image poisson', ['un', 'une', 'la', 'des'], 0, 'On dit un poisson. Le mot est masculin.'],
            ['Quel mot est masculin ?', ['livre', 'robe', 'table', 'porte'], 0, 'On dit un livre. C’est masculin.'],
            ['Le mot voiture est masculin.', ['Vrai', 'Faux'], 1, 'Non ! On dit une voiture. C’est féminin.'],
            ['Tom est un garçon. Zoé est une…', ['fille', 'dame', 'fils', 'frère'], 0, 'Un garçon, une fille.'],
            ['Le chat est petit. La souris est ___.', ['petite', 'petit', 'petits', 'petis'], 0, 'La souris : c’est féminin. On ajoute e : petite.', 'cpf-genre-petite'],
            ['La femelle du chien, c’est…', ['la chienne', 'la chatte', 'le chiot', 'la poule'], 0, 'Un chien, une chienne.'],
            ['Lis. Quelle phrase est bien écrite ?', ['une grande maison', 'une grand maison', 'un grande maison', 'un grand maison'], 0, 'Une maison est féminin. On écrit grande, avec un e.'],
            ['Le mot école est féminin.', ['Vrai', 'Faux'], 0, 'Oui ! On dit une école.'],
            ['Un maître, une…', ['maîtresse', 'maison', 'matrice', 'mairie'], 0, 'Un maître, une maîtresse.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Singulier et pluriel',
          axe: 'Les mots',
          fiche: {
            accroche: 'Un seul, ou plusieurs ? Le s fait la différence.',
            retenir: ['Un seul : c’est le singulier. Un lapin.', 'Plusieurs : c’est le pluriel. Des lapins.', 'Au pluriel, on ajoute un s qu’on n’entend pas.'],
            image: 'one cartoon apple on the left and a pile of three apples on the right',
          },
          lecon: {
            titre: 'Le s qui ne fait pas de bruit',
            cours: `Regarde bien les mots.

## Un seul
% objets pomme 1

% mot une pomme

C’est le **singulier**.

## Plusieurs
% objets pomme 3

% mot des pomme[s]

C’est le **pluriel**. Le mot prend un **s**. Chut, il est muet !

## Les petits mots qui aident
| Un seul | Plusieurs |
| le, la | les |
| un, une | des |
| mon, ma | mes |

!> On n’entend pas le s. Alors regarde le petit mot devant !

> Avec les, des, mes ou deux, j’ajoute un s au nom.`,
          },
          questions: [
            ['Lis. Qu’est-ce qui va avec l’image ?\n% objets chaton 3', ['des chats', 'un chat', 'le chat', 'mon chat'], 0, 'Il y a trois chats. C’est le pluriel : des chats.'],
            ['Lis. Qu’est-ce qui va avec l’image ?\n% objets velo 1', ['un vélo', 'des vélos', 'les vélos', 'mes vélos'], 0, 'Il y a un seul vélo. C’est le singulier.'],
            ['Quand il y a plusieurs choses, c’est le pluriel.', ['Vrai', 'Faux'], 0, 'Oui ! Plusieurs, c’est le pluriel.'],
            ['Comment on écrit ?\n% objets fleur 4', ['des fleurs', 'des fleur', 'une fleurs', 'des fleures'], 0, 'Avec des, le nom prend un s : des fleurs.'],
            ['J’ai deux ___.', ['frères', 'frère', 'frèrs', 'frèret'], 0, 'Deux, c’est plusieurs. On ajoute un s.', 'cpf-nombre-freres'],
            ['Le s du pluriel s’entend toujours.', ['Vrai', 'Faux'], 1, 'Non ! Il est muet. On l’écrit, mais on ne l’entend pas.'],
            ['Comment on écrit ? Je mange une seule…', ['pomme', 'pommes', 'pomms', 'pommet'], 0, 'Une seule : c’est le singulier. Pas de s.'],
            ['___ lapins courent.', ['Les', 'Le', 'La', 'Un'], 0, 'Lapins a un s. Il y en a plusieurs : les lapins.', 'cpf-nombre-les'],
            ['Comment on écrit ?\n% objets cle 2', ['deux clés', 'deux clé', 'deux clées', 'deux clet'], 0, 'Deux clés : il y en a plusieurs. On ajoute un s.'],
            ['Il y a combien de noms au pluriel ?\n% texte Les canards ont un nid.', ['1', '2', '3', '0'], 0, 'Les canards : plusieurs. Un nid : un seul.'],
            ['Il y a un seul chien.\n% texte Mes chiens jouent.', ['Vrai', 'Faux'], 1, 'Non ! Mes chiens, avec un s : il y en a plusieurs.'],
            ['Lis. Quel groupe est bien écrit ?', ['des petits sapins', 'des petit sapins', 'un petits sapin', 'des petits sapin'], 0, 'Au pluriel, le s va sur petits et sur sapins.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le verbe change',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Le verbe, c’est un caméléon !',
            retenir: ['Le verbe change avec la personne : je chante, nous chantons.', 'Avec nous : ons. Avec vous : ez.', 'Le verbe change avec le temps : hier, maintenant, demain.'],
            image: 'a cute cartoon chameleon with rainbow colors on a branch',
          },
          lecon: {
            titre: 'Le verbe caméléon',
            cours: `Le verbe change, comme un caméléon !

## Il change avec la personne
| Qui ? | Le verbe |
| je | chante |
| tu | chantes |
| elle | chante |
| nous | chantons |
| vous | chantez |
| ils | chantent |

## Il change avec le temps
~ Hier, j’ai chanté. → Maintenant, je chante. → Demain, je chanterai.

## Un truc
Avec **nous**, on voit souvent **ons**. Avec **vous**, on voit souvent **ez**.

% mot nous jou[ons] ; vous jou[ez]

!> Avec ils, on écrit nt à la fin. Mais chut, on ne l’entend pas !

> Le verbe change avec la personne et avec le temps.`,
          },
          questions: [
            ['Nous ___ au ballon.', ['jouons', 'jouez', 'joue', 'jouent'], 0, 'Avec nous, on voit ons : nous jouons.', 'cpf-verbe-jouons'],
            ['Vous ___ une chanson.', ['chantez', 'chantons', 'chante', 'chantent'], 0, 'Avec vous, on voit ez : vous chantez.', 'cpf-verbe-chantez'],
            ['Demain, je mangerai : ça se passe plus tard.', ['Vrai', 'Faux'], 0, 'Oui ! Demain, c’est plus tard. C’est le futur.'],
            ['Qui chante ?\n% texte … chantons une chanson.', ['Nous', 'Vous', 'Je', 'Ils'], 0, 'Chantons finit par ons : c’est nous.'],
            ['Ça se passe quand ? Hier, Tom a joué.', ['avant', 'maintenant', 'plus tard', 'jamais'], 0, 'Hier, c’est avant. C’est le passé.'],
            ['Le verbe s’écrit toujours pareil.', ['Vrai', 'Faux'], 1, 'Non ! Il change avec la personne et le temps.'],
            ['Quelle phrase parle de demain ?', ['Je dormirai.', 'Je dors.', 'J’ai dormi.', 'Je dormais.'], 0, 'Je dormirai : ça va arriver plus tard.'],
            ['Les oiseaux ___.', ['chantent', 'chante', 'chantes', 'chantons'], 0, 'Les oiseaux, c’est ils. On écrit nt à la fin.', 'cpf-verbe-chantent'],
            ['Tu ___ vite.', ['marches', 'marche', 'marchent', 'marchons'], 0, 'Avec tu, il y a un s à la fin : tu marches.', 'cpf-verbe-marches'],
            ['Quel mot va au début ? … je suis allé au parc.', ['Hier', 'Demain', 'Plus tard', 'Bientôt'], 0, 'Je suis allé, c’est déjà fait : c’était hier.'],
            ['Zoé saute. Zoé et Tom…', ['sautent', 'sautez', 'sautons', 'sautera'], 0, 'Zoé et Tom, c’est ils : ils sautent.'],
            ['Quel mot est toujours le verbe ?\n% texte Il nage. / Il a nagé. / Il nagera.', ['nager', 'marcher', 'manger', 'jouer'], 0, 'Nage, nagé, nagera : c’est toujours le verbe nager.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Être et avoir au présent',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Deux verbes qu’on dit cent fois par jour !',
            retenir: ['Être : je suis, tu es, il est, nous sommes, vous êtes, ils sont.', 'Avoir : j’ai, tu as, il a, nous avons, vous avez, ils ont.', 'Il est content : être. Il a un vélo : avoir.'],
            image: 'a golden cartoon key and a golden crown side by side',
          },
          lecon: {
            titre: 'Les deux verbes stars',
            cours: `Deux verbes servent tout le temps. Apprends-les par cœur !

## Le verbe être
Il dit **comment je suis** : je suis content.

| Qui ? | Être |
| je | suis |
| tu | es |
| il, elle | est |
| nous | sommes |
| vous | êtes |
| ils, elles | sont |

## Le verbe avoir
Il dit **ce que j’ai** : j’ai un vélo.

| Qui ? | Avoir |
| j’ | ai |
| tu | as |
| il, elle | a |
| nous | avons |
| vous | avez |
| ils, elles | ont |

% phrase [Je|qui ?] [suis|verbe] content. [J’|qui ?] [ai|verbe] un vélo.

!> Ils sont, c’est être. Ils ont, c’est avoir !

> Être et avoir : je les récite chaque jour, comme une chanson.`,
          },
          questions: [
            ['Je ___ content.', ['suis', 'es', 'est', 'ai'], 0, 'Le verbe être avec je : je suis.', 'cpf-etre-suis'],
            ['Tu ___ un beau vélo.', ['as', 'a', 'ai', 'es'], 0, 'Le verbe avoir avec tu : tu as.', 'cpf-avoir-as'],
            ['Je suis grand. C’est quel verbe ?', ['être', 'avoir', 'suivre', 'aller'], 0, 'Je suis, tu es, il est : c’est le verbe être.'],
            ['On dit : nous sommes à l’école.', ['Vrai', 'Faux'], 0, 'Oui ! Le verbe être avec nous : nous sommes.'],
            ['Léa ___ un chat.', ['a', 'as', 'est', 'ai'], 0, 'Léa, c’est elle. Elle a un chat.', 'cpf-avoir-a'],
            ['Nous avons faim. C’est quel verbe ?', ['avoir', 'être', 'manger', 'aller'], 0, 'J’ai, tu as, nous avons : c’est le verbe avoir.'],
            ['Les chiens ___ gentils.', ['sont', 'ont', 'est', 'êtes'], 0, 'Comment sont-ils ? Gentils. C’est le verbe être : ils sont.', 'cpf-etre-sont'],
            ['Les enfants ___ un ballon.', ['ont', 'sont', 'a', 'avez'], 0, 'Qu’est-ce qu’ils ont ? Un ballon. C’est le verbe avoir.', 'cpf-avoir-ont'],
            ['On dit : vous sommes en retard.', ['Vrai', 'Faux'], 1, 'Non ! On dit : vous êtes en retard.'],
            ['Tom ___ en classe.', ['est', 'es', 'et', 'a'], 0, 'Tom, c’est il. Il est en classe.', 'cpf-etre-est'],
            ['Quel mot manque au début ?\n% texte … avez un beau dessin.', ['Vous', 'Nous', 'Ils', 'Tu'], 0, 'Le verbe avoir avec vous : vous avez.'],
            ['Lis. Quelle phrase est bien écrite ?', ['J’ai six ans.', 'Je suis six ans.', 'Je six ans.', 'J’es six ans.'], 0, 'L’âge, on l’a ! C’est le verbe avoir : j’ai six ans.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Contraires et synonymes',
          axe: 'Le vocabulaire',
          fiche: {
            accroche: 'Grand, petit ! Content, joyeux !',
            retenir: ['Deux contraires disent l’inverse : grand et petit.', 'Deux synonymes disent presque pareil : content et joyeux.', 'On peut fabriquer un contraire : faire, défaire.'],
            image: 'a big cartoon elephant next to a tiny cartoon mouse',
          },
          lecon: {
            titre: 'Pareil ou l’inverse ?',
            cours: `## Les contraires
Ils disent **l’inverse**. Comme le soleil et la lune, le jour et la nuit !

% image soleil ; lune

| Un mot | Son contraire |
| grand | petit |
| lourd | léger |
| ouvrir | fermer |

## Les synonymes
Ils disent **presque la même chose**.

| Un mot | Son synonyme |
| content | joyeux |
| un vélo | une bicyclette |
| finir | terminer |

## Fabriquer un contraire
On ajoute un petit bout devant.

% mot [dé]faire ; [in]visible ; [im]possible

!> Chaud et froid, ce sont des contraires. Chaud et brûlant se ressemblent !

> Contraires : l’inverse. Synonymes : presque pareil.`,
          },
          questions: [
            ['Quel est le contraire de grand ?', ['petit', 'gros', 'haut', 'fort'], 0, 'Grand et petit disent l’inverse.'],
            ['Content et joyeux veulent dire presque pareil.', ['Vrai', 'Faux'], 0, 'Oui ! Ce sont des synonymes.'],
            ['Quel est le contraire de ouvrir ?', ['fermer', 'entrer', 'casser', 'pousser'], 0, 'J’ouvre la porte, je ferme la porte.'],
            ['Quel mot veut dire presque pareil que finir ?', ['terminer', 'commencer', 'courir', 'jouer'], 0, 'Finir et terminer sont des synonymes.'],
            ['Quel est le contraire de froid ?', ['chaud', 'frais', 'glacé', 'mouillé'], 0, 'Froid et chaud disent l’inverse.'],
            ['Monter et descendre sont des synonymes.', ['Vrai', 'Faux'], 1, 'Non ! Ils disent l’inverse. Ce sont des contraires.'],
            ['Quel est le contraire de possible ?', ['impossible', 'facile', 'peut-être', 'repossible'], 0, 'On ajoute un petit bout devant : impossible.'],
            ['Quel mot veut dire presque pareil que bicyclette ?', ['vélo', 'voiture', 'trottinette', 'roue'], 0, 'Une bicyclette, c’est un vélo.'],
            ['Quel est le contraire de coller ?', ['décoller', 'recoller', 'collage', 'couper'], 0, 'Décoller, c’est l’inverse de coller.'],
            ['Le sac est lourd. Quel est le contraire de lourd ?', ['léger', 'gros', 'plein', 'grand'], 0, 'Lourd et léger disent l’inverse.'],
            ['Quel couple dit l’inverse ?', ['plein et vide', 'beau et joli', 'gros et énorme', 'vite et rapide'], 0, 'Un verre plein, un verre vide : c’est l’inverse.'],
            ['Quel mot est le plus fort ?', ['gigantesque', 'grand', 'moyen', 'petit'], 0, 'Gigantesque veut dire très, très grand.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Familles de mots',
          axe: 'Le vocabulaire',
          fiche: {
            accroche: 'Les mots aussi ont des cousins !',
            retenir: ['Les mots d’une famille se ressemblent et parlent de la même chose.', 'Dent, dentiste, dentifrice : c’est une famille.', 'Le poirier donne des poires.'],
            image: 'a cartoon pear tree with three smiling pears',
          },
          lecon: {
            titre: 'Les mots cousins',
            cours: `Tu as des cousins ? Les mots aussi !

## Une famille
% famille dent : dent ; dentiste ; dentifrice

On voit **dent** partout. Et ces mots parlent tous des dents.

## Fabriquer un cousin
% image poire

| Je pars de | Je fabrique |
| une poire | un poirier |
| un chant | un chanteur |
| une maison | une maisonnette |

Le **poirier** donne des poires. Le **chanteur** chante. La **maisonnette** est toute petite.

!> Poire et poireau se ressemblent. Mais ils ne sont pas cousins !

> Les mots d’une famille se ressemblent et parlent de la même chose.`,
          },
          questions: [
            ['Quel mot est de la famille de dent ?', ['dentiste', 'danse', 'doigt', 'dimanche'], 0, 'Le dentiste soigne les dents.'],
            ['Quel arbre donne des poires ?', ['le poirier', 'le pommier', 'le sapin', 'le cerisier'], 0, 'Poire, poirier : c’est la même famille.'],
            ['Chant et chanteur sont de la même famille.', ['Vrai', 'Faux'], 0, 'Oui ! Le chanteur chante un chant.'],
            ['Une toute petite maison, c’est une…', ['maisonnette', 'maîtresse', 'mairie', 'masse'], 0, 'On ajoute un petit bout à la fin : maisonnette.'],
            ['Quel mot est de la famille de fleur ?', ['fleuriste', 'feuille', 'farine', 'fleuve'], 0, 'Le fleuriste vend des fleurs.'],
            ['Poire et poireau sont de la même famille.', ['Vrai', 'Faux'], 1, 'Non ! La poire est un fruit. Le poireau est un légume.'],
            ['Quel mot n’est pas de la famille ?\n% texte jardin — jardinier — jambe — jardiner', ['jambe', 'jardin', 'jardinier', 'jardiner'], 0, 'La jambe ne parle pas du jardin.'],
            ['Faire encore une fois, c’est…', ['refaire', 'défaire', 'faire', 'parfaire'], 0, 'Le petit bout re veut dire : encore une fois.'],
            ['Une personne qui danse, c’est un…', ['danseur', 'dansant', 'dentiste', 'dansoir'], 0, 'Danser, danseur : c’est la même famille.'],
            ['Quel mot est de la famille de lait ?', ['laitier', 'laine', 'lettre', 'laver'], 0, 'Le laitier vend du lait.'],
            ['Une petite fille, c’est une fillette.', ['Vrai', 'Faux'], 0, 'Oui ! Fille, fillette : c’est la même famille.'],
            ['Quel est le papa de tous ces mots ?\n% texte terrain — enterrer — terrier', ['terre', 'tête', 'train', 'verre'], 0, 'On voit terre dans tous ces mots.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’ordre alphabétique',
          axe: 'Le vocabulaire',
          fiche: {
            accroche: 'Vingt-six lettres, toujours dans le même ordre.',
            retenir: ['L’alphabet a 26 lettres, de a jusqu’à z.', 'Pour ranger des mots, je regarde la première lettre.', 'Dans le dictionnaire, les mots sont dans l’ordre de l’alphabet.'],
            image: 'a colorful caterpillar made of round segments crawling on a leaf',
          },
          lecon: {
            titre: 'La chanson de l’alphabet',
            cours: `Chante l’alphabet avec moi !

% texte a b c d e f g / h i j k l m n / o p q r s t u / v w x y z

Il y a **26** lettres, toujours dans le même ordre.

## Ranger des mots
Je regarde la **première lettre**.

% image avion ; ballon ; citron

% mot [a]vion ; [b]allon ; [c]itron

## Le dictionnaire
Le dictionnaire range tous les mots dans cet ordre. Avion est au début. Zèbre est à la fin !

!> Ne range pas les mots du plus court au plus long. Seule la première lettre compte !

> Pour ranger des mots, je regarde la première lettre et je chante l’alphabet.`,
          },
          questions: [
            ['Quelle lettre vient juste après b ?', ['c', 'a', 'd', 'p'], 0, 'On chante : a, b, c.'],
            ['Quelle est la dernière lettre de l’alphabet ?', ['z', 'a', 'y', 'x'], 0, 'L’alphabet va de a jusqu’à z.'],
            ['L’alphabet a 26 lettres.', ['Vrai', 'Faux'], 0, 'Oui ! Vingt-six lettres, de a jusqu’à z.'],
            ['Quelle lettre vient juste avant m ?', ['l', 'n', 'k', 'o'], 0, 'On chante : k, l, m.'],
            ['Dans le dictionnaire, quel mot vient en premier ?', ['avion', 'lune', 'ballon', 'tortue'], 0, 'Avion commence par a, la première lettre.'],
            ['Le mot zèbre est au début du dictionnaire.', ['Vrai', 'Faux'], 1, 'Non ! Zèbre commence par z. Il est tout à la fin.'],
            ['Quelle lettre manque ?\n% texte d — e — … — g', ['f', 'h', 'c', 'v'], 0, 'On chante : d, e, f, g.'],
            ['Dans le dictionnaire, quel mot vient en dernier ?', ['vélo', 'fleur', 'maison', 'robe'], 0, 'On regarde la première lettre : v est après f, m et r.'],
            ['Lis. Quels mots sont bien rangés ?', ['bille, lapin, robe', 'lapin, bille, robe', 'robe, lapin, bille', 'bille, robe, lapin'], 0, 'On regarde la première lettre : b, l, r.'],
            ['Quel mot est entre chat et lion dans le dictionnaire ?', ['girafe', 'âne', 'mouton', 'zèbre'], 0, 'Dans l’alphabet, g est entre c et l.'],
            ['On range canard avant poisson.', ['Vrai', 'Faux'], 0, 'Oui ! Dans l’alphabet, c vient avant p.'],
            ['Quelle lettre manque ?\n% texte q — r — … — t', ['s', 'p', 'u', 'c'], 0, 'On chante : q, r, s, t.'],
          ],
        },
      ],
    },
  ],
}
