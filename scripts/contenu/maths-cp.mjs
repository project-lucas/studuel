// Mathématiques — CP : LE MODÈLE DU PRIMAIRE (08/12/2026, une seule fiche).
//
// Lucas juge un gabarit sur pièce avant toute série : cette fiche est le modèle
// à valider. Pas de migration tant qu'elle ne l'est pas.
//
// PROGRAMME : BO n° 41 du 31/10/2024, en vigueur au CP, CE1 et CE2 depuis la
// rentrée 2025 (calendrier officiel de juillet 2026). Les titres de `axe` sont
// les domaines du programme.
//
// ÉCRIRE POUR UN CP — les règles de la série :
//   · des phrases de dix mots au plus, un seul verbe, aucun mot savant sans son
//     image (« les amis de 10 ») ;
//   · tout sera DIT par Marcel (lib/primaire) : relire à voix haute ; pas
//     d'inversion (« Il manque combien de billes ? ») ;
//   · les objets à compter sont des ronds ● ○ par paquets de cinq (la voix ne
//     les dit pas : c'est à l'élève de les compter) ;
//   · réponses d'un nombre ou d'un mot ; une erreur proposée est une erreur
//     qu'un CP fait vraiment (compter le départ, se tromper d'un) ;
//   · explication en une ou deux phrases, qui redonne le calcul.
//
// ⚠️ Le slug `maths` porte plusieurs modules : toujours `--modules maths-cp`.

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CP — LES COMPLÉMENTS À 10 (modèle du primaire)',

  motif: `Premier contenu du PRIMAIRE : les matières du CP sont ouvertes depuis la 241,
sans un seul chapitre. Cette fiche est le modèle de la série.`,

  blocs: [
    {
      niveaux: ['CP'],
      positionDepart: 9,
      chapitres: [
        {
          titre: 'Les compléments à 10',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Deux nombres qui font 10, ce sont des amis !',
            retenir: ['9 et 1, 8 et 2 : ça fait 10.', '7 et 3, 6 et 4 : ça fait 10.', '5 et 5 : ça fait 10 aussi !'],
            image: 'two glossy violet cartoon gloves held up showing ten fingers',
          },
          lecon: {
            titre: 'Les amis de 10',
            cours: `Regarde tes mains. Tu as **10 doigts** !

## Combien il manque ?
Lève **7 doigts**. Compte les doigts baissés : il y en a **3**.

% boite 7+3

= 7 + 3 = 10

Il manque **3** pour aller de 7 à 10. On dit que 7 et 3 sont **amis**.

## Les amis de 10
| J’ai | Il manque | Ça fait 10 |
| ●●●●● ●●●● | ○ | 9 + 1 = 10 |
| ●●●●● ●●● | ○○ | 8 + 2 = 10 |
| ●●●●● ●● | ○○○ | 7 + 3 = 10 |
| ●●●●● ● | ○○○○ | 6 + 4 = 10 |
| ●●●●● | ○○○○○ | 5 + 5 = 10 |

## Dans les deux sens
7 et 3, ça fait **10**. Et 3 et 7, ça fait **10** aussi !

% boite 3+7

!> Pour aller de 7 à 10, ne compte pas le 7. On dit : 8, 9, 10. Ça fait 3.

> Les amis de 10 : 9 et 1, 8 et 2, 7 et 3, 6 et 4, 5 et 5.`,
          },
          questions: [
            // Débutant (les six premières)
            ['7 + ___ = 10', ['3', '2', '4', '7'], 0, '7 et 3 sont amis. 7 + 3 = 10.', 'cp-complement-10-de-7'],
            ['Qui est l’ami de 9 pour faire 10 ?', ['1', '2', '9', '0'], 0, 'Il manque juste 1. 9 + 1 = 10.'],
            ['5 + 5 = 10', ['Vrai', 'Faux'], 0, 'Une main, c’est 5 doigts. Deux mains, c’est 10 doigts !'],
            ['Il manque combien de ronds pour faire 10 ?\n% boite 8', ['2', '3', '8', '1'], 0, 'Il y a 8 ronds. 8 + 2 = 10.'],
            ['6 + ___ = 10', ['4', '3', '5', '6'], 0, '6 et 4 sont amis. 6 + 4 = 10.', 'cp-complement-10-de-6'],
            ['6 + 3 = 10', ['Vrai', 'Faux'], 1, 'Non, 6 + 3 = 9. L’ami de 6, c’est 4.'],
            // Intermédiaire (les six suivantes)
            ['___ + 2 = 10', ['8', '7', '9', '2'], 0, 'L’ami de 2, c’est 8. 8 + 2 = 10.', 'cp-complement-10-de-2'],
            ['Quels nombres sont amis pour faire 10 ?', ['3 et 7', '4 et 7', '5 et 6', '8 et 3'], 0, '3 + 7 = 10. Les autres font 11 !'],
            ['Léa a 6 billes. Elle en veut 10. Il lui manque combien de billes ?', ['4', '5', '10', '16'], 0, 'De 6 à 10, il manque 4. 6 + 4 = 10.'],
            ['La boîte a 10 œufs. Tom en prend 3. Il reste combien d’œufs ?', ['7', '6', '8', '13'], 0, '3 et 7 sont amis. Si on enlève 3, il reste 7.'],
            ['1 + 9, c’est pareil que 9 + 1.', ['Vrai', 'Faux'], 0, 'Oui ! 1 + 9 = 10 et 9 + 1 = 10.'],
            ['Ton pion va de la case 4 à la case 10. Il avance de combien ?', ['6', '7', '5', '10'], 0, 'On dit : 5, 6, 7, 8, 9, 10. Ça fait 6 cases.'],
          ],
        },
      ],
    },
  ],
}
