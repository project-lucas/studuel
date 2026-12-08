// EMC — CP, les 3 chapitres (08/12/2026).
// Programme : BO du 13/06/2024, CP : connaissance et maîtrise de soi, les règles
// collectives, être élève à l'école de la République. Marcel lit tout.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/emc-cp.mjs

export default {
  slug: 'emc',
  nom: 'EMC',

  titreMigration: 'EMC CP',

  motif: 'Le primaire, CP : mes émotions, les règles, les symboles.',

  blocs: [
    {
      niveaux: ['CP'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Mes émotions',
          axe: 'Vivre ensemble',
          fiche: {
            accroche: 'Joie, peur, colère : tout se dit.',
            retenir: ['Toutes les émotions ont le droit d’exister.', 'Je dis ce que je ressens avec des mots.', 'Je regarde aussi ce que ressentent les autres.'],
            image: 'three round smiley balls: one happy yellow, one sad blue, one angry red',
          },
          lecon: {
            titre: 'Ce que je ressens',
            cours: `Adam a perdu son doudou. Ses yeux sont pleins de larmes. Adam est **triste**.

## Les émotions
| Émotion | Quand ? |
| la joie | j’ai un cadeau |
| la tristesse | je perds un jouet |
| la peur | j’entends un gros bruit |
| la colère | on prend ma place |
| la surprise | je ne m’y attendais pas |
| le dégoût | ça sent mauvais |

## Le dire avec des mots
Je peux dire : « Je suis en colère. » Je ne tape pas. Je **respire** et je parle.

## Les autres aussi
Le visage montre l’émotion. Si un ami pleure, je le console.

!> Pleurer n’est pas pour les bébés. Tout le monde peut pleurer.

> Je dis mes émotions et j’écoute celles des autres.`,
          },
          questions: [
            ['Lou reçoit un beau cadeau. Que ressent Lou ?', ['de la joie', 'de la colère', 'de la peur', 'du dégoût'], 0, 'Un cadeau, ça rend heureux : c’est la joie.'],
            ['Sami a perdu son chat. Que ressent Sami ?', ['de la tristesse', 'de la joie', 'du dégoût', 'de la faim'], 0, 'Perdre son chat rend triste.'],
            ['Les grands ont parfois peur, eux aussi.', ['Vrai', 'Faux'], 0, 'Oui ! Tout le monde a des émotions.'],
            ['Je suis en colère. Que puis-je faire ?', ['respirer', 'taper', 'mordre', 'casser'], 0, 'Je respire, puis je dis ce qui m’énerve.'],
            ['Les garçons ne doivent jamais pleurer.', ['Vrai', 'Faux'], 1, 'Faux ! Filles et garçons ont le droit de pleurer.'],
            ['Un chien aboie très fort. Tu trembles. C’est…', ['la peur', 'la joie', 'le dégoût', 'la faim'], 0, 'Quand on tremble, on a souvent peur.'],
            ['Ton ami pleure. Que fais-tu ?', ['je le console', 'je ris', 'je pars', 'je le pousse'], 0, 'Je lui demande ce qui ne va pas et je l’aide.'],
            ['Que veut dire « Beurk, ça sent mauvais » ?', ['le dégoût', 'la joie', 'la colère', 'la surprise'], 0, '« Beurk » montre le dégoût.'],
            ['On voit parfois une émotion sur le visage.', ['Vrai', 'Faux'], 0, 'Oui ! La bouche, les yeux, tout le visage parle.'],
            ['Tom crie « Oh ! » en ouvrant la porte. Ses amis sont cachés. C’est…', ['la surprise', 'la tristesse', 'le dégoût', 'la faim'], 0, 'Tom ne s’y attendait pas : c’est la surprise.'],
            ['J’ai raté mon dessin. Que me dire ?', ['je vais réessayer', 'je suis nul', 'j’arrête tout', 'c’est ta faute'], 0, 'On apprend en se trompant : on réessaie !'],
            ['En colère, taper est une bonne idée.', ['Vrai', 'Faux'], 1, 'Non ! On dit sa colère avec des mots.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les règles de l’école',
          axe: 'Vivre ensemble',
          fiche: {
            accroche: 'Les règles protègent tout le monde.',
            retenir: ['Une règle protège et aide à vivre ensemble.', 'J’ai des droits et des devoirs.', 'Les adultes de l’école m’aident.'],
            image: 'a school bell and a raised hand sign board without text',
          },
          lecon: {
            titre: 'À quoi servent les règles ?',
            cours: `À la récré, tout le monde court dans l’escalier. Aïe ! Jade tombe. Il manquait une **règle**.

## Les règles protègent
Je marche dans les couloirs. Je lève le doigt pour parler. Je ne tape pas.

## Mes droits, mes devoirs
Un **droit**, c’est ce que je peux avoir. Un **devoir**, c’est ce que je dois faire.

| Mon droit | Mon devoir |
| apprendre | écouter |
| jouer | ne pas faire mal |
| parler | lever le doigt |

## Les adultes m’aident
Si on m’embête, je le dis à un **adulte**.

!> Dire à un adulte qu’un ami est en danger, ce n’est pas rapporter.

> Les règles sont les mêmes pour tous.`,
          },
          questions: [
            ['Que fais-tu pour parler en classe ?', ['je lève le doigt', 'je crie très fort', 'je cours partout', 'je tape du pied'], 0, 'On lève le doigt pour que chacun puisse parler.'],
            ['Les règles sont les mêmes pour tous.', ['Vrai', 'Faux'], 0, 'Oui ! C’est juste : tout le monde les suit.'],
            ['Dans le couloir, on…', ['marche', 'court', 'saute', 'crie'], 0, 'On marche, pour ne pas tomber.'],
            ['On peut abîmer les livres de l’école.', ['Vrai', 'Faux'], 1, 'Non ! Ils sont à tout le monde.'],
            ['Un grand t’embête. À qui le dis-tu ?', ['à un adulte', 'à personne', 'à mon doudou', 'au chat'], 0, 'Un adulte peut te protéger.'],
            ['Que fais-tu au feu rouge, à pied, avec un adulte ?', ['j’attends', 'je cours', 'je saute', 'je traverse'], 0, 'On attend que le bonhomme passe au vert.'],
            ['« Apprendre à lire », c’est un…', ['droit', 'jeu', 'danger', 'métier'], 0, 'Tous les enfants ont le droit d’apprendre.'],
            ['« Écouter la maîtresse », c’est un…', ['devoir', 'danger', 'cadeau', 'goûter'], 0, 'Un devoir, c’est ce que l’on doit faire.'],
            ['Tous les enfants du monde ont des droits.', ['Vrai', 'Faux'], 0, 'Oui ! Ils sont écrits dans un grand texte.'],
            ['Yanis a fait tomber Lina sans le vouloir. Que fait-il ?', ['il s’excuse', 'il rit', 'il se cache', 'il accuse Tom'], 0, 'On s’excuse et on aide à se relever.'],
            ['Il n’y a plus de place pour jouer au ballon. On…', ['joue chacun son tour', 'se bat', 'pousse les petits', 'crie plus fort'], 0, 'Chacun son tour : tout le monde joue.'],
            ['Se moquer d’un élève est permis.', ['Vrai', 'Faux'], 1, 'Non, se moquer fait mal. Le respect est une règle.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le drapeau et La Marseillaise',
          axe: 'La République',
          fiche: {
            accroche: 'Bleu, blanc, rouge : c’est la France !',
            retenir: ['Le drapeau français est bleu, blanc, rouge.', 'La Marseillaise est la chanson de la France.', 'On les voit et on l’entend aux grandes fêtes.'],
            image: 'a waving blue white red French flag on a pole',
          },
          lecon: {
            titre: 'Les couleurs de la France',
            cours: `Au match, les joueurs chantent, la main sur le cœur. Dans les tribunes, il y a du bleu, du blanc et du rouge. C’est la **France** !

## Le drapeau
Le drapeau français a trois couleurs. Le **bleu** est du côté du mât.

% drapeau France

On le voit sur la mairie et sur l’école.

## La chanson
L’**hymne** est la chanson d’un pays. L’hymne de la France s’appelle **La Marseillaise**.

On la chante le **14 juillet**, le jour de la fête nationale.

!> Le drapeau de l’Italie est vert, blanc, rouge. Ne confonds pas !

> Bleu, blanc, rouge : le drapeau. La Marseillaise : l’hymne.`,
          },
          questions: [
            ['De quelles couleurs est notre drapeau ?', ['bleu blanc rouge', 'vert blanc rouge', 'noir jaune rouge', 'bleu et jaune'], 0, 'Le drapeau français est bleu, blanc, rouge.'],
            ['Comment s’appelle l’hymne de la France ?', ['La Marseillaise', 'Frère Jacques', 'La Parisienne', 'Au clair de lune'], 0, 'L’hymne de la France, c’est La Marseillaise.'],
            ['Un hymne est la chanson d’un pays.', ['Vrai', 'Faux'], 0, 'Oui ! Chaque pays a son hymne.'],
            ['Où voit-on le drapeau français ?', ['sur la mairie', 'sur le lit', 'sur la vache', 'sur la lune'], 0, 'On le voit sur la mairie et sur l’école.'],
            ['Le drapeau français a quatre couleurs.', ['Vrai', 'Faux'], 1, 'Non, il en a trois : bleu, blanc, rouge.'],
            ['Quel est le drapeau de la France ?\n% drapeau Italie ; France ; Belgique', ['B', 'A', 'C', 'A et C'], 0, 'Le B est bleu, blanc, rouge.'],
            ['Quelle est la date de la fête nationale ?', ['le 14 juillet', 'le 25 décembre', 'le 1er janvier', 'le 8 mai'], 0, 'Le 14 juillet, il y a des feux d’artifice.'],
            ['Quelle couleur est au milieu du drapeau ?', ['le blanc', 'le bleu', 'le rouge', 'le vert'], 0, 'Bleu, blanc, rouge : le blanc est au milieu.'],
            ['On chante La Marseillaise avant un match de la France.', ['Vrai', 'Faux'], 0, 'Oui ! Les joueurs la chantent avant de jouer.'],
            ['Quelle couleur est du côté du mât ?', ['le bleu', 'le blanc', 'le rouge', 'le jaune'], 0, 'Le bleu est contre le mât.'],
            ['Ce drapeau est celui de la France.\n% drapeau Italie', ['Vrai', 'Faux'], 1, 'Non, il est vert, blanc, rouge : c’est l’Italie.'],
            ['Pendant La Marseillaise, on…', ['reste debout', 'court', 'mange', 'dort'], 0, 'On se lève et on chante, par respect.'],
          ],
        },
      ],
    },
  ],
}
