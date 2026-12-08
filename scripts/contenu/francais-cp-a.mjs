// Français — CP, lot A : la lecture et la phrase (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2).
// Marcel lit l'énoncé à voix haute, jamais les figures ; il ne lit pas les réponses d'un exercice
// de lecture (`% image`, `% mot`, « Lis… », « Comment on écrit… », texte à trou) : lib/primaire.ts.
// Donc : jamais le mot à trouver dans l'énoncé, et jamais un son isolé que la voix dirait mal.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-cp-a.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CP (A)',

  motif: 'Le primaire, lot CP : les sons, les lettres muettes, comprendre un texte, la phrase.',

  blocs: [
    {
      niveaux: ['CP'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les premiers sons',
          axe: 'La lecture',
          fiche: {
            accroche: 'Deux lettres se donnent la main, et on lit !',
            retenir: ['Les voyelles : a, e, i, o, u, y.', 'Une consonne et une voyelle font une syllabe : l et a, la.', 'Des syllabes mises ensemble font un mot : vé-lo, vélo.'],
            image: 'two colorful alphabet blocks snapping together like puzzle pieces',
          },
          lecon: {
            titre: 'Les lettres se donnent la main',
            cours: `Lire, c’est comme un jeu de construction !

## Les voyelles
Il y en a six. Elles chantent toutes seules.

% mot [a] ; [e] ; [i] ; [o] ; [u] ; [y]

## La syllabe
Une **consonne** et une **voyelle** se donnent la main. Ça fait une **syllabe**.

~ l + a → la
~ m + i → mi

On met les syllabes ensemble. Et voilà un **mot** !

% syllabes vé-lo ; do-mi-no

% image velo

!> Lis toujours de gauche à droite. Les mots la et al, ce n’est pas pareil !

> Les lettres font des syllabes. Les syllabes font des mots.`,
          },
          questions: [
            ['Quel mot va avec l’image ?\n% image lune', ['lune', 'luge', 'une', 'dune'], 0, 'On lit : lu, ne. C’est la lune.'],
            ['Quel mot va avec l’image ?\n% image velo', ['vélo', 'vole', 'lavé', 'loto'], 0, 'On lit : vé, lo. C’est un vélo.'],
            ['La lettre a est une voyelle.', ['Vrai', 'Faux'], 0, 'Oui ! Les voyelles sont a, e, i, o, u et y.'],
            ['Quel mot commence comme lapin ?', ['lavabo', 'salade', 'tapis', 'cheval'], 0, 'Lapin, lavabo : on entend pareil au début.'],
            ['Quel mot va avec l’image ?\n% image robe', ['robe', 'rode', 'bore', 'rose'], 0, 'On lit : ro, be. C’est une robe.'],
            ['Quel mot rime avec vélo ?', ['stylo', 'tapis', 'lune', 'fusée'], 0, 'Vélo, stylo : on entend pareil à la fin.'],
            ['Tape dans tes mains : domino. Il y a combien de syllabes ?', ['3', '2', '4', '1'], 0, 'On tape trois fois : do, mi, no.'],
            ['Lis le mot. C’est quelle image ?\n% image robe ; bateau ; tortue ; poire : tortue', ['C', 'A', 'B', 'D'], 0, 'On lit : tor, tue. La tortue est sur l’image C.'],
            ['La lettre m est une voyelle.', ['Vrai', 'Faux'], 1, 'Non, m est une consonne. Elle a besoin d’une voyelle pour chanter.'],
            ['Quel mot est bien écrit ?\n% image tortue', ['tortue', 'totrue', 'trotue', 'tortu'], 0, 'On écrit : tor, tue. L’ordre des lettres compte !'],
            ['Dans quel mot on entend deux syllabes ?', ['moto', 'domino', 'nez', 'animal'], 0, 'Moto : mo, to. On tape deux fois.'],
            ['Lis les mots. Lequel est un animal ?', ['rat', 'riz', 'rue', 'roi'], 0, 'On lit : rat. C’est un petit animal.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les sons ou, on, an, in, oi',
          axe: 'La lecture',
          fiche: {
            accroche: 'Deux lettres ensemble, un seul son !',
            retenir: ['o et u : ou, comme dans loup. o et i : oi, comme dans roi.', 'o et n : on, comme dans ballon. i et n : in, comme dans lapin.', 'a et n, ou bien e et n : le même son, comme dans maman et dent.'],
            image: 'a cute cartoon wolf cub howling at a small moon',
          },
          lecon: {
            titre: 'Deux lettres, un seul son',
            cours: `Parfois, deux lettres se collent. Elles font **un seul son** !

## Le loup et le roi
% mot l[ou]p ; s[ou]ris

% mot r[oi] ; p[oi]re

## Les sons du nez
Pince ton nez et dis : ballon. Tu sens ? Ça vibre !

% mot ball[on] ; mais[on]

% mot lap[in] ; sap[in]

% mot mam[an] ; d[en]t

!> Dans lion, regarde bien l’ordre : o puis n. Si tu écris no, ça change tout !

> Quand deux lettres se collent, elles font un nouveau son.`,
          },
          questions: [
            ['Quel mot va avec l’image ?\n% image souris', ['souris', 'soris', 'sonris', 'surouis'], 0, 'On lit : sou, ris. C’est une souris.'],
            ['Quel mot va avec l’image ?\n% image ballon', ['ballon', 'ballou', 'ballan', 'balloi'], 0, 'À la fin, on entend comme dans maison. On écrit o et n.'],
            ['Dans le mot loup, on entend le même son que dans poule.', ['Vrai', 'Faux'], 0, 'Oui ! Loup, poule : c’est le même son.'],
            ['Quel mot rime avec lapin ?', ['sapin', 'ballon', 'souris', 'roi'], 0, 'Lapin, sapin : on entend pareil à la fin.'],
            ['Quel mot va avec l’image ?\n% image poire', ['poire', 'poure', 'pire', 'poine'], 0, 'Les lettres o et i se collent. On lit : poire.'],
            ['Quel mot rime avec roi ?', ['moi', 'loup', 'lion', 'main'], 0, 'Roi, moi : on entend pareil à la fin.'],
            ['Quel mot va avec l’image ?\n% image poisson', ['poisson', 'poussin', 'boisson', 'poison'], 0, 'On lit : poi, sson. C’est un poisson.'],
            ['Quel mot rime avec maman ?', ['ruban', 'maison', 'genou', 'matin'], 0, 'Maman, ruban : on entend pareil à la fin.'],
            ['Dans le mot lapin, on entend le même son que dans maison.', ['Vrai', 'Faux'], 1, 'Non ! Lapin rime avec sapin. Maison rime avec ballon.'],
            ['Lis le mot. C’est quelle image ?\n% image lapin ; sapin ; souris ; soleil : sapin', ['B', 'A', 'C', 'D'], 0, 'Le mot commence par la lettre s et finit comme lapin : sapin.'],
            ['Quel mot est bien écrit ?\n% image voiture', ['voiture', 'vouture', 'viture', 'vointure'], 0, 'On entend comme dans roi. On écrit o et i.'],
            ['Lis les mots. Lequel se mange ?', ['bonbon', 'bouton', 'balcon', 'biberon'], 0, 'On lit : bon, bon. Ça se mange, miam !'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les lettres qui changent de son',
          axe: 'La lecture',
          fiche: {
            accroche: 'c, g et s : trois lettres qui se déguisent !',
            retenir: ['c devant e ou i chante comme s : citron. Sinon : canard.', 'g devant e ou i chante comme j : girafe. Sinon : gâteau.', 's entre deux voyelles chante comme z : rose. Avec deux s : poisson.'],
            image: 'three cartoon theater masks hanging on a ribbon',
          },
          lecon: {
            titre: 'Trois lettres déguisées',
            cours: `Trois lettres aiment se déguiser : **c**, **g** et **s**.

## La lettre c
% mot [c]anard ; [c]itron

Devant e et i, elle chante comme dans **serpent**.

## La lettre g
% mot [g]âteau ; [g]irafe

Devant e et i, elle chante comme dans **jardin**.

## La lettre s
% mot [s]oleil ; ro[s]e ; poi[ss]on

Entre deux voyelles, elle chante comme dans **zèbre**. Avec deux s, elle siffle !

!> Un poisson et un poison, ce n’est pas pareil. Le poison est dangereux !

> Pour bien lire c, g et s, je regarde la lettre d’après.`,
          },
          questions: [
            ['Quel mot va avec l’image ?\n% image citron', ['citron', 'cotron', 'cutron', 'catron'], 0, 'Devant la lettre i, c chante comme dans serpent.'],
            ['Quel mot va avec l’image ?\n% image canard', ['canard', 'cinard', 'cenard', 'sanard'], 0, 'Devant la lettre a, c chante comme dans cadeau.'],
            ['Quel mot commence comme girafe ?', ['genou', 'gâteau', 'gomme', 'guitare'], 0, 'Girafe, genou : g chante comme dans jardin.'],
            ['Dans le mot rose, la lettre s chante comme dans zèbre.', ['Vrai', 'Faux'], 0, 'Oui ! Elle est entre deux voyelles.'],
            ['Quel mot commence comme cadeau ?', ['carotte', 'citron', 'cerise', 'cinéma'], 0, 'Cadeau, carotte : on entend pareil au début.'],
            ['Quel mot va avec l’image ?\n% image gateau', ['gâteau', 'cadeau', 'bateau', 'radeau'], 0, 'Le mot commence par g : gâteau.'],
            ['Quel mot va avec l’image ?\n% image poisson', ['poisson', 'poison', 'poizon', 'poinson'], 0, 'Avec deux s, ça siffle. C’est un poisson !'],
            ['Dans le mot cerise, la lettre c chante comme dans canard.', ['Vrai', 'Faux'], 1, 'Non ! Devant e, elle chante comme dans serpent.'],
            ['Dans quel mot s chante comme dans zèbre ?', ['fusée', 'tasse', 'salade', 'poussin'], 0, 'Dans fusée, s est entre deux voyelles.'],
            ['Lis le mot. C’est quelle image ?\n% image bougie ; ballon ; cadeau ; gateau : bougie', ['A', 'B', 'C', 'D'], 0, 'On lit : bou, gie. C’est la bougie.'],
            ['Quel mot est bien écrit ?\n% image couronne', ['couronne', 'couroine', 'gouronne', 'ceuronne'], 0, 'On lit : cou, ronne. C’est une couronne.'],
            ['Dans quel mot g chante comme dans gâteau ?', ['gomme', 'nuage', 'girafe', 'plage'], 0, 'Devant la lettre o, g chante comme dans gâteau.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'm devant m, b, p',
          axe: 'La lecture',
          fiche: {
            accroche: 'La règle secrète de la jambe et de la lampe.',
            retenir: ['Devant m, b ou p, la lettre n devient m.', 'On écrit : une jambe, une lampe, emmener.', 'Attention au mot bonbon : il garde son n !'],
            image: 'a cute glowing bedside lamp with a star-shaped base',
          },
          lecon: {
            titre: 'La règle de la lampe',
            cours: `Regarde bien ces deux mots.

% mot d[an]se ; l[am]pe

On entend **le même son**. Mais on n’écrit pas pareil !

## La règle
Devant les lettres **m**, **b** et **p**, n se change en **m**.

% mot ja[mb]e ; la[mp]e ; ti[mb]re ; po[mp]ier

## Pour s’en souvenir
Les lettres m, b et p sont copines. On ferme la bouche pour les dire !

!> Le mot bonbon n’obéit pas. Il garde son n !

% image bonbon

> Devant m, b et p, j’écris m.`,
          },
          questions: [
            ['Comment on écrit ? Je saute sur une seule…', ['jambe', 'janbe', 'jonbe', 'jamde'], 0, 'Devant b, on écrit m : jambe.'],
            ['Devant la lettre p, on écrit m.', ['Vrai', 'Faux'], 0, 'Oui ! Comme dans lampe.'],
            ['Comment on écrit ? Le soir, j’allume la…', ['lampe', 'lanpe', 'lompe', 'lamqe'], 0, 'Devant p, on écrit m : lampe.'],
            ['Quel mot va avec l’image ?\n% image bonbon', ['bonbon', 'bombom', 'bonbom', 'bombon'], 0, 'Bonbon est une exception : il garde son n.'],
            ['Dans quel mot on voit n ?', ['danse', 'jambe', 'lampe', 'timbre'], 0, 'Devant la lettre s, on garde n : danse.'],
            ['Devant la lettre d, on écrit m.', ['Vrai', 'Faux'], 1, 'Non ! C’est devant m, b et p. On écrit : dindon.'],
            ['Comment on écrit ? Il éteint le feu, c’est le…', ['pompier', 'ponpier', 'pompié', 'ponpié'], 0, 'Devant p, on écrit m : pompier.'],
            ['Comment on écrit ? Je colle sur la lettre un…', ['timbre', 'tinbre', 'tembre', 'timbe'], 0, 'Devant b, on écrit m : timbre.'],
            ['Les lettres copines de m sont b, p et…', ['m', 't', 'd', 's'], 0, 'On écrit m devant m, b et p.'],
            ['Je dors dans ma ___.', ['chambre', 'chanbre', 'chombre', 'chamdre'], 0, 'Devant b, on écrit m : chambre.', 'cpf-mbp-chambre'],
            ['Attention, tu vas ___ !', ['tomber', 'tonber', 'tomder', 'tonder'], 0, 'Devant b, on écrit m : tomber.', 'cpf-mbp-tomber'],
            ['Comment on écrit ? Boum, boum, je joue du…', ['tambour', 'tanbour', 'tomdour', 'tandour'], 0, 'Devant b, on écrit m : tambour.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les lettres muettes',
          axe: 'La lecture',
          fiche: {
            accroche: 'Chut ! Certaines lettres ne font pas de bruit.',
            retenir: ['Une lettre muette s’écrit, mais ne s’entend pas.', 'Pour la trouver, je cherche un mot de la famille : petit, petite.', 'La lettre h est souvent muette : un homme, une horloge.'],
            image: 'a small cartoon bell wrapped in a soft scarf, quiet',
          },
          lecon: {
            titre: 'Les lettres qui font chut !',
            cours: `Dis le mot **chat**. Tu entends la lettre t ? Non ! Elle se tait.

## Elles ne font pas de bruit
% mot cha(t) ; lou(p) ; gro(s) ; tortu(e)

Les lettres en gris sont **muettes**.

## L’astuce
Cherche un mot de la famille. La lettre se réveille !

| On n’entend pas | On entend |
| un chat | un chaton |
| petit | petite |
| grand | grande |

!> Au début d’un mot, h est muette aussi : un homme.

% mot (h)omme ; (h)orloge

> Une lettre muette s’écrit, mais ne s’entend pas.`,
          },
          questions: [
            ['Quelle lettre est muette ?\n% mot petit', ['t', 'p', 'i', 'e'], 0, 'On entend la lettre t dans petite. Dans petit, elle se tait.'],
            ['Quel mot va avec l’image ?\n% image souris', ['souris', 'souri', 'sourit', 'sourie'], 0, 'Il y a une lettre muette à la fin : s.'],
            ['Dans le mot loup, on entend la lettre p.', ['Vrai', 'Faux'], 1, 'Non, la lettre p est muette. Chut !'],
            ['Une lettre muette, on l’écrit quand même.', ['Vrai', 'Faux'], 0, 'Oui ! On l’écrit, mais on ne l’entend pas.'],
            ['Quelle lettre est muette ?\n% mot hibou', ['h', 'i', 'b', 'o'], 0, 'On lit hibou sans dire la lettre h. Elle se tait.'],
            ['Quel mot t’aide à trouver la fin de grand ?', ['grande', 'grain', 'graine', 'gras'], 0, 'Dans grande, on entend d. Alors grand finit par d.'],
            ['Comment on écrit ? C’est le papa du chaton.', ['chat', 'cha', 'chas', 'chad'], 0, 'Dans chaton, on entend t. Alors on écrit chat.'],
            ['Comment on écrit ? Le contraire de petit, c’est…', ['grand', 'gran', 'grant', 'grans'], 0, 'On pense à grande. Il y a un d à la fin.'],
            ['Quelle lettre est muette ?\n% mot gros', ['s', 'g', 'r', 'o'], 0, 'On l’entend dans grosse. Dans gros, elle se tait.'],
            ['Je bois du ___.', ['lait', 'lai', 'laid', 'lais'], 0, 'On pense à laitier. Il y a un t muet à la fin.', 'cpf-muettes-lait'],
            ['Dans quel mot la dernière lettre s’entend ?', ['sac', 'rat', 'loup', 'nid'], 0, 'Sac : on entend bien la fin. Les autres se taisent.'],
            ['Dans le mot tortue, la dernière lettre est muette.\n% image tortue', ['Vrai', 'Faux'], 0, 'Oui ! Tortue finit par e. On ne l’entend pas.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comprendre un petit texte',
          axe: 'La lecture',
          fiche: {
            accroche: 'Lis, ferme les yeux, et regarde le film !',
            retenir: ['Je lis tout le texte, sans me presser.', 'Je cherche : qui ? où ? quand ? quoi ?', 'Je relis le texte pour vérifier ma réponse.'],
            image: 'an open storybook with a tiny castle popping out of the pages',
          },
          lecon: {
            titre: 'Le film dans ma tête',
            cours: `Lis ce petit texte tout seul.

% texte Ce matin, il pleut. / Lina prend son parapluie rouge. / Elle va à l’école avec Tom.

## Le film dans ta tête
Tu as vu les images ? Alors tu as **compris** !

% image parapluie

## Les questions magiques
- **Qui ?** Lina et Tom.
- **Quand ?** Ce matin.
- **Où ?** Ils vont à l’école.
- **Quoi ?** Lina prend son parapluie.

## Deviner
Pourquoi un parapluie ? Le texte le dit : il pleut !

!> Ne réponds pas au hasard. Relis le texte !

> Je lis, je fais le film dans ma tête, et je relis pour vérifier.`,
          },
          questions: [
            ['De quelle couleur est le chat ?\n% texte Tom a un petit chat. / Son chat est noir.', ['noir', 'blanc', 'roux', 'gris'], 0, 'Le texte dit : son chat est noir.'],
            ['Où est le lapin ?\n% texte Le lapin a peur. / Il se cache sous le lit.', ['sous le lit', 'sur le lit', 'sous la table', 'dans le jardin'], 0, 'Le texte dit : il se cache sous le lit.'],
            ['Lina mange une pomme.\n% texte Lina a faim. / Elle mange une poire.', ['Vrai', 'Faux'], 1, 'Non, elle mange une poire.'],
            ['Qui a le vélo ?\n% texte Awa a un vélo. / Noé a une moto. / Zoé a un bateau.', ['Awa', 'Noé', 'Zoé', 'Tom'], 0, 'Le texte dit : Awa a un vélo.'],
            ['C’est quel moment ?\n% texte La lune brille. / Tout le monde dort.', ['la nuit', 'le matin', 'midi', 'le goûter'], 0, 'La lune brille et tout le monde dort : c’est la nuit.'],
            ['Papa fait un gâteau.\n% texte Papa est dans la cuisine. / Il fait un gâteau pour Sami.', ['Vrai', 'Faux'], 0, 'Oui ! Papa fait un gâteau pour Sami.'],
            ['Il fait quel temps ?\n% texte Malo ouvre son parapluie. / Ses bottes sont mouillées.', ['il pleut', 'il neige', 'il fait beau', 'il y a du vent'], 0, 'Un parapluie et des bottes mouillées : il pleut !'],
            ['C’est quel animal ?\n% texte Je nage tout le temps. / Je n’ai pas de pattes. / Je vis dans l’eau.', ['un poisson', 'un canard', 'une tortue', 'un lapin'], 0, 'Il nage et il n’a pas de pattes : c’est un poisson.'],
            ['Pourquoi Jade est triste ?\n% texte Jade pleure. / Son ballon est parti dans le ciel.', ['son ballon est parti', 'elle a faim', 'elle est tombée', 'il fait froid'], 0, 'Son ballon est parti dans le ciel. C’est triste.'],
            ['C’est une fête pour qui ?\n% texte Inès invite Tom. / Il y a un gâteau et sept bougies. / Inès souffle !', ['Inès', 'Tom', 'Sami', 'Papa'], 0, 'C’est Inès qui souffle les bougies : c’est son anniversaire.'],
            ['Léo arrive le premier.\n% texte Léo court vite. / Mais Zoé court plus vite que lui.', ['Vrai', 'Faux'], 1, 'Non ! Zoé court plus vite que Léo.'],
            ['Que fait Yanis en premier ?\n% texte Yanis met son pyjama. / Puis il se brosse les dents. / Après, il lit un livre.', ['il met son pyjama', 'il lit un livre', 'il dort', 'il se brosse les dents'], 0, 'En premier, il met son pyjama.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La phrase',
          axe: 'La phrase',
          fiche: {
            accroche: 'Une majuscule, un point, et une idée !',
            retenir: ['Une phrase commence par une majuscule.', 'Une phrase finit par un point.', 'Une phrase veut dire quelque chose.'],
            image: 'a small cartoon train with three wagons and a red caboose',
          },
          lecon: {
            titre: 'Le petit train des mots',
            cours: `Une phrase, c’est un petit train de mots !

% phrase [Le chat|qui ?] [dort|fait quoi ?].

## Les trois secrets
1. Elle commence par une **majuscule**.
2. Elle finit par un **point**.
3. Elle **veut dire** quelque chose.

## L’ordre des mots
Les mots ont une place, comme les wagons.

| Ça va | Ça ne va pas |
| Le lapin saute. | Saute lapin le. |

!> Le bout de la ligne, ce n’est pas la fin de la phrase. Cherche le point !

> Une phrase : une majuscule, un point, et ça veut dire quelque chose.`,
          },
          questions: [
            ['Une phrase commence toujours par…', ['une majuscule', 'un point', 'un chiffre', 'une virgule'], 0, 'Une phrase commence par une majuscule.'],
            ['Une phrase finit par…', ['un point', 'une majuscule', 'une virgule', 'un mot long'], 0, 'À la fin d’une phrase, il y a un point.'],
            ['C’est une phrase.\n% texte Le canard nage.', ['Vrai', 'Faux'], 0, 'Oui ! Une majuscule, un point, et ça veut dire quelque chose.'],
            ['C’est une phrase.\n% texte Nage canard le.', ['Vrai', 'Faux'], 1, 'Non, les mots ne sont pas dans l’ordre. Ça ne veut rien dire.'],
            ['Lis. Quelle phrase va avec l’image ?\n% image chaton', ['C’est un chat.', 'C’est un chien.', 'C’est un rat.', 'C’est un lion.'], 0, 'Sur l’image, il y a un chat.'],
            ['Il manque quoi ?\n% texte Tom joue au ballon', ['le point', 'la majuscule', 'un mot', 'rien du tout'], 0, 'Il manque le point à la fin.'],
            ['Il manque quoi ?\n% texte la souris mange.', ['la majuscule', 'le point', 'un mot', 'rien du tout'], 0, 'Une phrase commence par une majuscule : La souris mange.'],
            ['Il y a combien de phrases ?\n% texte Il neige. Zoé sort. Elle fait une boule.', ['3', '2', '1', '4'], 0, 'On compte les points : il y en a trois.'],
            ['Lis. Quelle phrase est dans le bon ordre ?', ['Léa lit un livre.', 'Un lit Léa livre.', 'Lit livre Léa un.', 'Livre un Léa lit.'], 0, 'Qui ? Léa. Fait quoi ? Elle lit un livre.'],
            ['On remet dans l’ordre. Quel mot vient en premier ?\n% texte vole — L’avion — très — haut.', ['L’avion', 'vole', 'très', 'haut'], 0, 'L’avion a une majuscule. La phrase : L’avion vole très haut.'],
            ['Il y a combien de mots ?\n% texte Le lapin mange.', ['3', '2', '4', '1'], 0, 'On compte : Le, lapin, mange. Trois mots.'],
            ['Le mot lapin tout seul, c’est une phrase.', ['Vrai', 'Faux'], 1, 'Non ! Une phrase raconte quelque chose : Le lapin saute.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les types de phrases et la négation',
          axe: 'La phrase',
          fiche: {
            accroche: 'Raconter, demander, ordonner, ou dire non !',
            retenir: ['Pour poser une question, j’écris un point d’interrogation : ?', 'Pour crier ou s’étonner, j’écris un point d’exclamation : !', 'Pour dire non, j’encadre le verbe : ne… pas.'],
            image: 'a big question mark balloon and an exclamation mark balloon floating together',
          },
          lecon: {
            titre: 'Le point qui change tout',
            cours: `Regarde le point à la fin. Il change tout !

## Trois phrases
| La phrase | Elle sert à |
| Tu manges. | raconter |
| Tu manges ? | demander |
| Mange ta soupe ! | donner un ordre |

Le point qui crie sert aussi quand on est surpris. Quel beau gâteau !

% image gateau

## Dire non
Pour dire le contraire, on ajoute **ne** et **pas**.

% phrase Le chat [ne|non] dort [pas|non].

!> Il faut les deux ! On n’écrit pas : je dors pas. On écrit : je ne dors pas.

> Le point dit si je raconte, si je demande ou si je crie. Ne… pas, c’est pour dire non.`,
          },
          questions: [
            ['Cette phrase sert à quoi ?\n% texte Tu viens ?', ['demander', 'raconter', 'crier', 'dire non'], 0, 'Elle finit par un point d’interrogation : elle demande.'],
            ['Cette phrase sert à quoi ?\n% texte Tom mange une poire.', ['raconter', 'demander', 'donner un ordre', 'dire non'], 0, 'Elle finit par un point tout simple : elle raconte.'],
            ['Cette phrase pose une question.\n% texte Où est ma clé ?', ['Vrai', 'Faux'], 0, 'Oui ! Il y a un point d’interrogation à la fin.'],
            ['Quelle phrase dit non ?', ['Il ne pleut pas.', 'Il pleut.', 'Il pleut beaucoup.', 'Il pleut ce matin.'], 0, 'On voit ne et pas : la phrase dit non.'],
            ['Cette phrase donne un ordre.\n% texte Le soleil brille.', ['Vrai', 'Faux'], 1, 'Non, elle raconte. Un ordre, c’est : Range ta chambre !'],
            ['Quelle phrase donne un ordre ?', ['Ferme la porte !', 'La porte est rouge.', 'Où est la porte ?', 'La porte est ouverte.'], 0, 'On demande de faire quelque chose : c’est un ordre.'],
            ['Lis. Quel est le bon point ?\n% texte Comment tu t’appelles', ['?', '.', '!', ','], 0, 'C’est une question : on met un point d’interrogation.'],
            ['Quel est le contraire de : Lina dort ?', ['Lina ne dort pas.', 'Lina dort bien.', 'Lina dort encore.', 'Lina a dormi.'], 0, 'Pour dire non, on ajoute ne et pas.'],
            ['Lis. Quel est le bon point ?\n% texte Comme il est beau, ton vélo', ['!', '?', ',', ':'], 0, 'On est surpris et content : on met un point d’exclamation.'],
            ['Le chien ne mange ___.', ['pas', 'ne', 'non', 'plat'], 0, 'On encadre le verbe avec ne et pas.', 'cpf-neg-pas'],
            ['Cette phrase dit que Malo a peur.\n% texte Malo n’a pas peur.', ['Vrai', 'Faux'], 1, 'Non ! On voit n’ et pas : Malo n’a pas peur.'],
            ['Quelle phrase est bien écrite ?', ['Je ne sais pas.', 'Je sais pas.', 'Je ne sais.', 'Je pas sais.'], 0, 'Il faut les deux petits mots : ne et pas.'],
          ],
        },
      ],
    },
  ],
}
