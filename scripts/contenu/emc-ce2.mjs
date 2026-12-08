// EMC — CE2, les 3 chapitres (08/12/2026).
// Programme : BO du 13/06/2024, CE2 « Apprendre ensemble et vivre ensemble » : le bien commun,
// les institutions et la commune, les valeurs de la République.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/emc-ce2.mjs

export default {
  slug: 'emc',
  nom: 'EMC',

  titreMigration: 'EMC CE2',

  motif: 'Le primaire, CE2 : le bien commun, la commune, les valeurs.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Le bien commun',
          axe: 'Vivre ensemble',
          fiche: {
            accroche: 'Ce qui est à tous, on en prend soin.',
            retenir: ['Le bien commun appartient à tout le monde.', 'L’intérêt général passe avant mon intérêt.', 'Des services publics aident chacun.'],
            image: 'a green park bench with a tree and a recycling bin',
          },
          lecon: {
            titre: 'Le banc de tout le monde',
            cours: `Au parc, quelqu’un a cassé le banc. Les mamies ne peuvent plus s’asseoir, les enfants non plus. À qui était ce banc ? À **tout le monde** !

## Qu’est-ce que le bien commun ?
Le parc, l’école, la rivière, l’air : on les partage. C’est le **bien commun**. On en prend soin.

## Mon intérêt ou celui de tous ?
Sami voudrait le ballon pour lui seul. Mais si tout le monde joue, c’est mieux. L’**intérêt général**, c’est ce qui est bon pour le groupe.

## Les services publics
L’État et les communes paient des **services** pour tous.

| Service public | Il sert à |
| l’école | apprendre |
| l’hôpital | soigner |
| les pompiers | secourir |
| la police | protéger |

!> Jeter un papier par terre gêne tout le monde, même si c’est « petit ».

> Le bien commun est à tous : je le respecte.`,
          },
          questions: [
            ['Qu’est-ce qui est un bien commun ?', ['le parc', 'mon doudou', 'mon vélo', 'mon goûter'], 0, 'Le parc appartient à tous.'],
            ['Qui vient éteindre un incendie ?', ['les pompiers', 'les facteurs', 'les boulangers', 'les coiffeurs'], 0, 'Les pompiers sont un service public.'],
            ['On a le droit d’abîmer un banc public.', ['Vrai', 'Faux'], 1, 'Non, il est à tout le monde.'],
            ['Que fais-tu de ton papier dans la rue ?', ['je le jette à la poubelle', 'je le jette par terre', 'je le lance', 'je l’enterre'], 0, 'La rue est un bien commun.'],
            ['L’école est un service public.', ['Vrai', 'Faux'], 0, 'Oui ! Elle est ouverte à tous les enfants.'],
            ['L’intérêt général, c’est…', ['ce qui est bon pour tous', 'ce qui est bon pour moi', 'le prix des choses', 'un jeu'], 0, 'On pense au groupe avant de penser à soi.'],
            ['Pour choisir le jeu de la récré, la classe peut…', ['voter', 'se battre', 'crier', 'partir'], 0, 'Le vote permet à chacun de donner son avis.'],
            ['Lina veut arracher des fleurs du parc pour sa chambre. Pourquoi non ?', ['elles sont à tous', 'elles sont laides', 'elles sont lourdes', 'elles sont en plastique'], 0, 'Tout le monde doit pouvoir les regarder.'],
            ['Économiser l’eau, c’est penser à l’intérêt de tous.', ['Vrai', 'Faux'], 0, 'Oui ! L’eau est une ressource partagée.'],
            ['Qui paie l’hôpital public ?', ['tous, par les impôts', 'les enfants seuls', 'les malades seuls', 'personne'], 0, 'Les impôts payés par tous financent les services publics.'],
            ['Si chacun prend le ballon pour soi, que se passe-t-il ?', ['personne ne joue bien', 'tout le monde gagne', 'le jeu est plus beau', 'il y a plus de ballons'], 0, 'On joue mieux ensemble.'],
            ['Un déchet jeté dans la rivière ne gêne que le pêcheur.', ['Vrai', 'Faux'], 1, 'Non, il pollue l’eau, les poissons et tout le monde.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le maire et le président',
          axe: 'La République',
          fiche: {
            accroche: 'Qui décide dans ta ville, dans ton pays ?',
            retenir: ['Le maire dirige la commune.', 'Le président de la République dirige le pays.', 'On les choisit en votant.'],
            image: 'a blue white red tricolour sash on a wooden desk',
          },
          lecon: {
            titre: 'Qui commande ?',
            cours: `La classe de Jade visite la **mairie**. Une dame porte une écharpe bleu, blanc, rouge. C’est la **maire** !

## Le maire et la commune
La **commune** est une ville ou un village. Le **maire** s’occupe des écoles, des routes, des fêtes. Il travaille avec le **conseil municipal**.

## Le président de la République
Le **président** dirige la France. Il travaille au palais de l’**Élysée**, à Paris. Il est élu pour **5 ans**.

## Le vote
En France, à **18 ans**, on peut **voter**. On choisit le président directement. Les habitants élisent leurs conseillers municipaux, qui choisissent le maire.

| Élu | Il dirige | Pour |
| le maire | la commune | 6 ans |
| le président | la France | 5 ans |

!> Le maire ne commande pas à toute la France : seulement à sa commune.

> Le maire dirige la commune, le président dirige le pays.`,
          },
          questions: [
            ['Qui dirige la commune ?', ['le maire', 'le président', 'le policier', 'le juge'], 0, 'Le maire dirige la commune.'],
            ['Où travaille le président de la République ?', ['à l’Élysée', 'à la mairie', 'à Versailles', 'à l’école'], 0, 'Le palais de l’Élysée est à Paris.'],
            ['On peut voter à 18 ans en France.', ['Vrai', 'Faux'], 0, 'Oui ! C’est l’âge de la majorité.'],
            ['Le maire porte parfois…', ['une écharpe tricolore', 'une couronne dorée', 'un casque de pompier', 'une longue cape noire'], 0, 'L’écharpe est bleu, blanc, rouge.'],
            ['Une commune, c’est une ville ou un village.', ['Vrai', 'Faux'], 0, 'Oui ! Chaque commune a une mairie.'],
            ['Pour combien d’années le président est-il élu ?', ['5 ans', '1 an', '10 ans', '20 ans'], 0, 'Le mandat dure 5 ans.'],
            ['La route devant l’école est abîmée. À qui en parler ?', ['à la mairie', 'à l’Élysée', 'aux pompiers', 'à l’hôpital'], 0, 'La commune s’occupe des rues.'],
            ['Le maire décide pour toute la France.', ['Vrai', 'Faux'], 1, 'Non, seulement pour sa commune.'],
            ['Qui choisit le maire ?', ['le conseil municipal', 'le président du pays', 'l’ancien maire', 'la directrice d’école'], 0, 'Les conseillers, élus par les habitants, le choisissent.'],
            ['Un bébé vient de naître. Où ses parents le déclarent-ils ?', ['à la mairie', 'à l’Élysée', 'à l’école', 'à la caserne'], 0, 'La mairie écrit les naissances : c’est l’état civil.'],
            ['Louis a 10 ans. Peut-il voter ?', ['non, pas avant 18 ans', 'oui, dès 10 ans', 'oui, s’il est sage', 'oui, avec un parent'], 0, 'Il faut être majeur : 18 ans.'],
            ['La France est dirigée par un roi.', ['Vrai', 'Faux'], 1, 'Non, c’est une République avec un président.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Liberté, Égalité, Fraternité',
          axe: 'La République',
          fiche: {
            accroche: 'Trois mots qui veulent dire beaucoup.',
            retenir: ['Liberté : faire des choix, sans nuire aux autres.', 'Égalité : mêmes droits pour tous.', 'Fraternité : s’aider et se respecter.'],
            image: 'three golden medals tied with a blue white red ribbon',
          },
          lecon: {
            titre: 'Trois mots sur le mur',
            cours: `Au-dessus de la porte de l’école, trois mots sont gravés. Tu les vois chaque matin. Que veulent-ils dire ?

## Liberté
Je peux penser, parler et croire ce que je veux. Mais ma liberté s’arrête où commence celle des autres : je ne peux pas faire mal.

## Égalité
Les filles et les garçons, les riches et les pauvres ont **les mêmes droits**. La loi est la même pour tous.

## Fraternité
On s’**aide** comme une grande famille.

| Le mot | Un exemple |
| Liberté | choisir sa religion ou n’en avoir aucune |
| Égalité | voter à 18 ans, fille ou garçon |
| Fraternité | aider un camarade |

À l’école, la **laïcité** permet à chacun de croire ou non, sans imposer aux autres.

!> Être libre ne veut pas dire tout faire : il y a des lois.

> Liberté, Égalité, Fraternité : la devise de la République.`,
          },
          questions: [
            ['Que veut dire « égalité » ?', ['mêmes droits pour tous', 'être le plus fort', 'avoir la même taille', 'aimer le même jeu'], 0, 'Tous ont les mêmes droits.'],
            ['Aider un camarade tombé, c’est…', ['la fraternité', 'la liberté', 'la colère', 'le jeu'], 0, 'La fraternité, c’est s’aider.'],
            ['Filles et garçons ont les mêmes droits en France.', ['Vrai', 'Faux'], 0, 'Oui ! C’est l’égalité.'],
            ['Pouvoir croire ou ne pas croire, c’est…', ['la liberté', 'la fraternité', 'l’égalité', 'le sport'], 0, 'C’est la liberté de conscience.'],
            ['Être libre, c’est pouvoir tout faire, même faire mal.', ['Vrai', 'Faux'], 1, 'Non, il y a des lois qui protègent les autres.'],
            ['Où est écrite la devise ?', ['sur la mairie', 'sur les maisons', 'sur les magasins', 'sur les voitures'], 0, 'Elle est sur les bâtiments publics.'],
            ['Un élève dit : « Les filles ne savent pas jouer au foot. » Que dis-tu ?', ['c’est faux, elles aussi', 'c’est vrai, c’est trop dur', 'c’est la loi qui le dit', 'seules les grandes peuvent'], 0, 'C’est un stéréotype : filles et garçons peuvent jouer.'],
            ['À l’école, personne n’oblige les autres à croire. C’est…', ['la laïcité', 'la politesse', 'le vote', 'la récré'], 0, 'La laïcité protège la liberté de croire ou non.'],
            ['Mettre la musique très fort la nuit, est-ce une liberté ?', ['non, cela gêne les autres', 'oui, on fait ce qu’on veut', 'oui, si on est chez soi', 'oui, si on est adulte'], 0, 'Ma liberté s’arrête où commence celle des autres.'],
            ['Donner un goûter à un ami qui n’en a pas, c’est de la fraternité.', ['Vrai', 'Faux'], 0, 'Oui ! On partage et on s’aide.'],
            ['Les riches doivent-ils suivre la même loi que les autres ?', ['oui, la loi est pour tous', 'non, ils sont riches', 'seulement parfois', 'seulement les adultes'], 0, 'L’égalité : la même loi pour tous.'],
            ['Inès et Tom ont le même devoir. Inès est notée plus sévèrement. C’est contraire…', ['à l’égalité', 'à la liberté', 'à la laïcité', 'à la politesse'], 0, 'L’égalité : on traite chacun de la même façon.'],
          ],
        },
      ],
    },
  ],
}
