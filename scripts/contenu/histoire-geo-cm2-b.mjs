// Histoire-Géo — CM2, lot B : la géographie de la France et de l’Europe (08/12/2026).
// Sommaire : docs/CADRAGE-PRIMAIRE.md. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/histoire-geo-cm2-b.mjs

export default {
  slug: 'histoire-geo',
  nom: 'Histoire-Géo',

  titreMigration: 'HISTOIRE-GÉO CM2 (B)',

  motif: 'Le primaire, lot CM2 : le territoire français, l’eau douce en France, l’Union européenne.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 8,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Le territoire français',
          axe: 'Géographie',
          fiche: {
            accroche: 'L’Hexagone, ses montagnes, ses fleuves et l’outre-mer.',
            retenir: [
              'La métropole est en Europe ; l’outre-mer est loin, sur d’autres océans.',
              'La France a 18 régions : 13 en métropole et 5 outre-mer.',
              'Alpes, Pyrénées, Loire, Seine, Rhône : des repères à connaître.',
            ],
            image: 'a small hexagon-shaped map of France in blue and white on a white background',
          },
          lecon: {
            titre: 'De l’Hexagone à l’outre-mer',
            cours: `Yanis colle une carte de France sur son mur. Il repère sa ville, puis la mer, puis les montagnes. « La France a la forme d’un hexagone », dit son père.

## La France métropolitaine
La **métropole** est la partie de la France située en Europe. On l’appelle l’**Hexagone**, car elle a six côtés. Elle est bordée par la Manche, l’océan Atlantique et la mer Méditerranée. Elle est découpée en 13 régions.

% carte france-regions

## Les montagnes
Les grandes montagnes sont les **Alpes**, les **Pyrénées**, le **Jura**, les **Vosges** et le **Massif central**. Le mont Blanc, dans les Alpes, est le plus haut sommet de France.

% carte france-reliefs

## Les fleuves
Les grands **fleuves** sont la Seine, la Loire, la Garonne et le Rhône. La Loire est le plus long.

% carte france-fleuves

## L’outre-mer
La France possède aussi des territoires loin de l’Europe : c’est l’**outre-mer**. Cinq sont des régions : la Guadeloupe, la Martinique, la Guyane, La Réunion et Mayotte. Avec elles, la France a 18 régions.

| Territoire | Où ? |
| Guadeloupe | mer des Caraïbes |
| La Réunion | océan Indien |
| Polynésie française | océan Pacifique |

!> Ne confonds pas métropole et outre-mer : la Guyane est en Amérique du Sud, pas en Europe.

> La France comprend la métropole, en Europe, et l’outre-mer, dispersé sur plusieurs océans.`,
          },
          questions: [
            ['Comment appelle-t-on la France métropolitaine à cause de sa forme ?', ['L’Hexagone', 'Le Pentagone', 'Le Triangle', 'Le Losange'], 0, 'Elle a six côtés : on l’appelle l’Hexagone.'],
            ['La métropole est la partie de la France située en Europe.', ['Vrai', 'Faux'], 0, 'L’outre-mer, lui, est loin de l’Europe.'],
            ['Quel est le plus long fleuve de France ?', ['La Loire', 'La Seine', 'Le Rhône', 'La Garonne'], 0, 'La Loire est le plus long fleuve de France.'],
            ['Quel fleuve est en violet sur la carte ?\n% carte france-seine', ['La Seine', 'La Loire', 'La Garonne', 'Le Rhône'], 0, 'C’est la Seine : elle traverse Paris et se jette dans la Manche.'],
            ['La Guadeloupe se trouve dans l’océan Indien.', ['Vrai', 'Faux'], 1, 'La Guadeloupe est dans la mer des Caraïbes. La Réunion est dans l’océan Indien.'],
            ['Le ___ est le plus haut sommet de France, dans les Alpes.', ['mont Blanc', 'mont Ventoux', 'puy de Dôme', 'mont Canigou'], 0, 'Le mont Blanc est le plus haut sommet de France.', 'cm2-hg-territoire-montblanc'],
            ['Quelle chaîne de montagnes sépare la France de l’Espagne ?', ['Les Pyrénées', 'Les Alpes', 'Le Jura', 'Les Vosges'], 0, 'Les Pyrénées forment la frontière entre la France et l’Espagne.'],
            ['Dans quelle mer se jette le fleuve en violet ?\n% carte france-rhone', ['La Méditerranée', 'L’Atlantique', 'La Manche', 'La mer du Nord'], 0, 'Le Rhône traverse Lyon et se jette dans la mer Méditerranée.'],
            ['La Réunion est un territoire français de l’océan Indien.', ['Vrai', 'Faux'], 0, 'La Réunion est une région d’outre-mer, dans l’océan Indien.'],
            ['Combien de régions la France compte-t-elle, outre-mer compris ?', ['18', '13', '22', '27'], 0, '13 en métropole plus 5 outre-mer : 18 régions.'],
            ['La Guyane est une région française située en Afrique.', ['Vrai', 'Faux'], 1, 'La Guyane est en Amérique du Sud.'],
            ['Quel océan borde l’ouest de la métropole ?', ['L’océan Atlantique', 'L’océan Pacifique', 'L’océan Indien', 'L’océan Arctique'], 0, 'L’océan Atlantique borde la côte ouest de la France.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’eau douce en France',
          axe: 'Géographie',
          fiche: {
            accroche: 'Du robinet à la rivière : le voyage de l’eau.',
            retenir: [
              'L’eau est captée, rendue potable, puis distribuée jusqu’au robinet.',
              'Après usage, l’eau sale est nettoyée dans une station d’épuration.',
              'L’eau douce est précieuse : on doit l’économiser et ne pas la polluer.',
            ],
            image: 'a clear water drop falling from a tap on a white background',
          },
          lecon: {
            titre: 'Le voyage de l’eau',
            cours: `Jade ouvre le robinet pour se brosser les dents. L’eau coule, claire et fraîche. D’où vient-elle ? Et où va-t-elle quand elle descend dans l’évier ?

## D’où vient l’eau du robinet ?
La pluie remplit les rivières et les **nappes phréatiques**, de l’eau cachée sous la terre. On **capte** l’eau dans une rivière ou une nappe. À la station de traitement, on la rend **potable** : on peut la boire sans danger. Elle attend dans un **château d’eau**, puis des tuyaux l’amènent chez nous.

## Le cycle domestique de l’eau

% cycle captage ; potabilisation ; distribution ; usage ; épuration

Après usage, l’eau sale part dans les égouts. Elle arrive à la **station d’épuration**, qui la nettoie avant de la rendre à la rivière.

## À quoi sert l’eau ?
On l’utilise à la maison pour boire, cuisiner et se laver : ce sont les usages **domestiques**. Les agriculteurs arrosent leurs champs, et les usines en ont besoin pour fabriquer des objets.

## Préserver l’eau
L’eau douce est précieuse, et parfois elle manque. Quelques gestes aident.

| Geste | Pourquoi |
| fermer le robinet en se brossant les dents | on évite de gaspiller |
| prendre une douche courte | un bain demande beaucoup plus d’eau |
| ne rien verser de toxique dans l’évier | on protège les rivières |

!> Une eau claire n’est pas toujours potable : seule l’eau traitée est sûre.

> L’eau du robinet est captée, traitée, distribuée, puis nettoyée : il faut l’économiser et la protéger.`,
          },
          questions: [
            ['Que veut dire « eau potable » ?', ['Une eau que l’on peut boire sans danger', 'Une eau qui vient seulement de la pluie', 'Une eau qui est toujours très froide', 'Une eau qui sert seulement à se laver'], 0, 'Une eau potable ne présente aucun danger pour la santé.'],
            ['Un château d’eau sert à stocker l’eau avant sa distribution.', ['Vrai', 'Faux'], 0, 'Il garde l’eau en réserve avant qu’elle arrive aux robinets.'],
            ['D’où vient l’eau que l’on capte ?', ['D’une rivière ou d’une nappe', 'Des égouts de la ville', 'De la mer, après traitement', 'Du château d’eau'], 0, 'On capte l’eau dans une rivière ou dans une nappe souterraine.'],
            ['Quelle étape nettoie l’eau avant de la rendre à la rivière ?\n% cycle captage ; potabilisation ; distribution ; usage ; épuration', ['L’épuration', 'Le captage', 'La distribution', 'La potabilisation'], 0, 'La station d’épuration nettoie l’eau sale.'],
            ['L’eau du robinet vient directement de la mer.', ['Vrai', 'Faux'], 1, 'Elle vient d’une rivière ou d’une nappe, puis elle est traitée.'],
            ['L’eau sale des égouts est nettoyée dans une station d’___.', ['épuration', 'irrigation', 'évaporation', 'infiltration'], 0, 'La station d’épuration nettoie l’eau avant de la rendre à la rivière.', 'cm2-hg-eau-epuration'],
            ['Quel geste économise de l’eau ?', ['Prendre une douche courte', 'Prendre un long bain', 'Laisser couler le robinet', 'Arroser en plein midi'], 0, 'Une douche courte utilise bien moins d’eau qu’un bain.'],
            ['Quelle étape vient juste après la distribution ?\n% cycle captage ; potabilisation ; distribution ; usage ; épuration', ['L’usage', 'L’épuration', 'Le captage', 'La potabilisation'], 0, 'Une fois distribuée, l’eau est utilisée : c’est l’usage.'],
            ['Une eau claire n’est pas toujours potable.', ['Vrai', 'Faux'], 0, 'Seule l’eau traitée est sûre à boire.'],
            ['Pourquoi ne faut-il pas verser de peinture dans l’évier ?', ['Elle pollue l’eau que l’on rejette', 'Elle bouche seulement les tuyaux', 'Elle rend l’eau plus chaude', 'Elle fait baisser la pression'], 0, 'Un produit toxique pollue les rivières.'],
            ['Chaque Français utilise moins de 10 litres d’eau par jour.', ['Vrai', 'Faux'], 1, 'Chaque Français en utilise environ 150 litres par jour chez lui.'],
            ['Parmi ces usages, lequel est un usage domestique ?', ['Cuisiner et se laver', 'Arroser un grand champ', 'Refroidir une machine d’usine', 'Faire tourner un moulin'], 0, 'Un usage domestique a lieu à la maison.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’Union européenne',
          axe: 'Géographie',
          fiche: {
            accroche: '27 pays, une monnaie, un drapeau : l’Europe qui s’unit.',
            retenir: [
              'L’Union européenne compte 27 pays ; le Royaume-Uni l’a quittée en 2020.',
              'Beaucoup de pays utilisent l’euro, en pièces et billets depuis 2002.',
              'Son drapeau est bleu avec douze étoiles d’or ; sa fête est le 9 mai.',
            ],
            image: 'a circle of twelve small golden stars on a blue square on a white background',
          },
          lecon: {
            titre: '27 pays unis',
            cours: `Tom a un billet de cinq euros dans la poche. En vacances en Espagne, puis en Italie, il paie avec le même billet. C’est possible grâce à l’Union européenne.

## Une Union de 27 pays
Après la Seconde Guerre mondiale, des pays veulent vivre en paix en travaillant ensemble. En 1957, six pays signent le traité de Rome : la France, l’Allemagne, l’Italie, la Belgique, les Pays-Bas et le Luxembourg. Aujourd’hui, l’**Union européenne** (UE) compte 27 pays. Le Royaume-Uni l’a quittée en 2020.

% carte europe-ue

## Des règles communes
Les habitants de l’UE peuvent voyager, étudier et travailler dans un autre pays de l’Union. Beaucoup de pays utilisent la même monnaie, l’**euro**, en pièces et en billets depuis 2002.

## Les symboles
| Symbole | Ce que c’est |
| le drapeau | fond bleu, douze étoiles d’or en cercle |
| l’hymne | l’« Ode à la joie », de Beethoven |
| la devise | « Unie dans la diversité » |
| la fête | le 9 mai, journée de l’Europe |

% drapeau Europe

!> Europe et Union européenne ne sont pas la même chose : tous les pays d’Europe ne sont pas dans l’UE.

> L’Union européenne réunit 27 pays, beaucoup partagent l’euro, et son drapeau a douze étoiles d’or.`,
          },
          questions: [
            ['Combien de pays compte l’Union européenne aujourd’hui ?', ['27', '25', '28', '30'], 0, 'L’UE compte 27 pays depuis la sortie du Royaume-Uni.'],
            ['Le drapeau européen est bleu avec douze étoiles d’or.', ['Vrai', 'Faux'], 0, 'Les douze étoiles forment un cercle sur fond bleu.'],
            ['Quelle monnaie utilisent beaucoup de pays de l’UE ?', ['L’euro', 'Le dollar', 'La livre', 'Le franc'], 0, 'L’euro est utilisé par beaucoup de pays de l’Union.'],
            ['Que montre la carte en bleu ?\n% carte europe-ue', ['Les pays de l’Union européenne', 'Les pays où l’on parle français', 'Les pays qui ont une mer', 'Les pays de plus de dix millions d’habitants'], 0, 'La carte colore en bleu les pays de l’Union européenne.'],
            ['Le Royaume-Uni fait toujours partie de l’UE.', ['Vrai', 'Faux'], 1, 'Il l’a quittée en 2020.'],
            ['La devise de l’Union européenne est « Unie dans la ___ ».', ['diversité', 'liberté', 'victoire', 'paix'], 0, 'Les pays sont différents mais unis : « Unie dans la diversité ».', 'cm2-hg-ue-diversite'],
            ['Combien de pays signent le traité de Rome en 1957 ?', ['Six', 'Neuf', 'Douze', 'Quinze'], 0, 'Six pays signent le traité de Rome, dont la France.'],
            ['Quel est ce drapeau ?\n% drapeau Europe', ['Celui de l’Union européenne', 'Celui de l’Union africaine', 'Celui de l’Union soviétique', 'Celui du Royaume-Uni'], 0, 'C’est le drapeau de l’Union européenne.'],
            ['Les citoyens de l’UE peuvent étudier dans un autre pays de l’UE.', ['Vrai', 'Faux'], 0, 'Ils peuvent aussi y travailler et y voyager.'],
            ['Quel est l’hymne de l’Union européenne ?', ['L’« Ode à la joie »', 'La Marseillaise', 'Le Chant du départ', 'La Danse hongroise'], 0, 'L’hymne européen est l’« Ode à la joie », de Beethoven.'],
            ['L’euro circule en pièces et en billets depuis 1957.', ['Vrai', 'Faux'], 1, 'L’euro circule depuis 2002. En 1957, c’est le traité de Rome.'],
            ['Quel jour fête-t-on l’Europe ?', ['Le 9 mai', 'Le 8 mai', 'Le 14 juillet', 'Le 1er mai'], 0, 'La journée de l’Europe est le 9 mai.'],
          ],
        },
      ],
    },
  ],
}
