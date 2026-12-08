// Mathématiques — CE1, lot A : les nombres jusqu'à 1 000, les fractions, le calcul mental (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2) : fractions ≤ 1, dénominateurs 2, 3, 4, 5, 6, 8, 10.
// Au CE1, Marcel lit tout à voix haute : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-ce1-a.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CE1 (A)',

  motif: 'Le primaire, lot CE1 : les nombres jusqu’à 1 000, les premières fractions, le calcul mental.',

  blocs: [
    {
      niveaux: ['CE1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les nombres jusqu’à 1 000',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Dix dizaines, et hop : une centaine !',
            retenir: ['10 unités font 1 dizaine. 10 dizaines font 1 centaine.', 'Dans 245 : 2 centaines, 4 dizaines, 5 unités.', '10 centaines font 1 000 : mille !'],
            image: 'a big toy chest full of colorful wooden cubes sorted in stacks',
          },
          lecon: {
            titre: 'Les paquets de cent',
            cours: `Tom a tant de cubes qu’il fait des paquets de **100**. Une centaine, c’est dix dizaines.

## Centaines, dizaines, unités
% blocs 245

Il y a **2 centaines**, **4 dizaines** et **5 unités**.

= 200 + 40 + 5 = 245

## Chaque chiffre a sa place
% numeration 245

À gauche, les centaines. Au milieu, les dizaines. À droite, les unités.

## Jusqu’à mille
On compte de 100 en 100 : 100, 200, 300… jusqu’à **1 000**.

% droite 0 1000 100 nombres

!> 305 et 350, ce n’est pas pareil ! Le zéro garde la place vide.

> 1 centaine, c’est 10 dizaines. C’est aussi 100 unités.`,
          },
          questions: [
            ['Quel nombre on voit ?\n% blocs 234', ['234', '243', '432', '9'], 0, '2 centaines, 3 dizaines et 4 unités : 234.'],
            ['Dans 582, quel est le chiffre des centaines ?', ['5', '8', '2', '58'], 0, 'Les centaines sont à gauche. C’est le 5.'],
            ['Une centaine, c’est 10 dizaines.', ['Vrai', 'Faux'], 0, 'Oui ! Dix paquets de 10, ça fait 100.'],
            ['Quel nombre vient juste après 399 ?', ['400', '300', '398', '310'], 0, '399 plus 1, ça fait 400.'],
            ['300 + 20 + 6 = ?', ['326', '362', '632', '30 206'], 0, '3 centaines, 2 dizaines, 6 unités : 326.'],
            ['Dans 407, il y a 4 dizaines.', ['Vrai', 'Faux'], 1, 'Non, il y a 4 centaines, zéro dizaine et 7 unités.'],
            ['Quel nombre on voit ?\n% blocs 305', ['305', '350', '35', '503'], 0, '3 centaines, zéro dizaine, 5 unités : 305.'],
            ['Lina a 4 boîtes de 100 perles et 7 perles. Ça fait combien ?', ['407', '470', '47', '11'], 0, '4 centaines, c’est 400. Et 7 de plus : 407.'],
            ['On compte de 10 en 10 : 270, 280, 290, ___', ['300', '291', '2100', '310'], 0, '290 plus 10, ça fait 300.', 'ce1-n1000-300'],
            ['Avec 25 paquets de 10 images, ça fait combien d’images ?', ['250', '25', '35', '205'], 0, '25 dizaines, c’est 250.'],
            ['Quel nombre est sur le point ?\n% droite 0 1000 100 : 700=A', ['700', '600', '70', '800'], 0, 'On avance de 100 en 100 : A est sur 700.'],
            ['10 centaines, ça fait 1 000.', ['Vrai', 'Faux'], 0, 'Oui ! Dix fois cent, ça fait mille.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comparer, encadrer, ranger',
          axe: 'Nombres entiers',
          fiche: {
            accroche: 'Qui a le plus de points ? On compare !',
            retenir: ['Je compare d’abord les centaines, puis les dizaines, puis les unités.', '< veut dire plus petit que. > veut dire plus grand que.', 'Encadrer : 340 < 347 < 350.'],
            image: 'a winners podium with three steps and a golden star on top',
          },
          lecon: {
            titre: 'Qui est le plus grand ?',
            cours: `Awa a 352 points. Noé a 325 points. Qui gagne ?

## Comparer
Je regarde les **centaines** : 3 et 3, pareil ! Alors je regarde les **dizaines** : 5 et 2.

= 352 > 325

Awa gagne ! Le signe s’ouvre toujours du côté du **plus grand**.

## Ranger
Du plus petit au plus grand, c’est l’ordre **croissant**.

% droite 0 1000 100 : 200=A 500=B 900=C

## Encadrer
Je coince le nombre entre deux dizaines.

= 340 < 347 < 350

% droite 340 350 1 : 347=?

!> 99 est plus petit que 102. Il n’a que deux chiffres !

> D’abord les centaines, puis les dizaines, puis les unités.`,
          },
          questions: [
            ['Quel est le plus grand nombre ?', ['421', '412', '142', '241'], 0, '421 et 412 ont 4 centaines. 421 a plus de dizaines.'],
            ['99 est plus grand que 102.', ['Vrai', 'Faux'], 1, 'Non ! 102 a une centaine. 99 n’en a pas.'],
            ['Quel est le plus petit nombre ?', ['305', '350', '503', '530'], 0, '305 a 3 centaines et zéro dizaine. C’est le plus petit.'],
            ['Quel nombre est entre 200 et 300 ?', ['250', '150', '320', '199'], 0, '250 est plus grand que 200 et plus petit que 300.'],
            ['Quel signe il faut mettre ?\n% texte 618 … 681', ['<', '>', '=', '+'], 0, '618 est plus petit que 681.'],
            ['540 est plus petit que 600.', ['Vrai', 'Faux'], 0, 'Oui ! 5 centaines, c’est moins que 6 centaines.'],
            ['Quelle liste va du plus petit au plus grand ?', ['89, 98, 189', '98, 89, 189', '189, 98, 89', '89, 189, 98'], 0, '89, puis 98, puis 189.'],
            ['347 est entre quelles dizaines ?', ['340 et 350', '300 et 310', '350 et 360', '330 et 340'], 0, '340, puis 347, puis 350.'],
            ['Zoé saute à 128 cm. Adam saute à 131 cm. Qui saute le plus loin ?', ['Adam', 'Zoé', 'C’est pareil', 'On ne sait pas'], 0, '131 est plus grand que 128 : 3 dizaines, c’est plus que 2.'],
            ['Quel point est sur le plus grand nombre ?\n% droite 0 1000 100 : 300=A 800=B 100=C 600=D', ['B', 'A', 'C', 'D'], 0, 'Plus on va à droite, plus c’est grand. C’est B.'],
            ['Je suis plus grand que 599 et plus petit que 601.', ['600', '598', '602', '500'], 0, 'Entre 599 et 601, il y a 600.'],
            ['Quel est le plus grand nombre avec 2, 7 et 4 ?', ['742', '724', '472', '427'], 0, 'On met le plus grand chiffre devant : 7, puis 4, puis 2.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Partager en parts égales',
          axe: 'Fractions',
          fiche: {
            accroche: 'Un gâteau, des parts égales : c’est une fraction !',
            retenir: ['Une fraction, c’est une ou plusieurs parts égales d’un tout.', 'En bas : en combien de parts on coupe. En haut : combien on en prend.', '1/2 : un demi. 1/3 : un tiers. 1/4 : un quart.'],
            image: 'a round pizza cut in four equal slices, one slice pulled out',
          },
          lecon: {
            titre: 'Le partage du gâteau',
            cours: `Jade coupe un gâteau en **4 parts égales**. Elle en prend une. Elle a **un quart** du gâteau.

% fraction disque 1/4 légende

## Le haut et le bas
- **En bas** : le nombre de parts du gâteau. C’est le **dénominateur**.
- **En haut** : le nombre de parts qu’on prend. C’est le **numérateur**.

## Les noms
| On écrit | On dit |
| 1/2 | un demi |
| 1/3 | un tiers |
| 1/4 | un quart |
| 1/5 | un cinquième |

% fraction barre 1/2 ; 1/3 ; 1/4

## Prendre plusieurs parts
% fraction barre 3/4 légende

!> Les parts doivent être égales. Sinon, ce n’est pas un quart !

> En bas, je coupe. En haut, je prends.`,
          },
          questions: [
            ['Quelle fraction est coloriée ?\n% fraction disque 1/2', ['1/2', '1/3', '1/4', '2/2'], 0, 'Il y a 2 parts égales. Une est coloriée : un demi.'],
            ['Quelle fraction est coloriée ?\n% fraction barre 1/3', ['1/3', '1/2', '1/4', '2/3'], 0, 'Il y a 3 parts égales. Une est coloriée : un tiers.'],
            ['Pour faire une fraction, les parts doivent être égales.', ['Vrai', 'Faux'], 0, 'Oui ! Toutes les parts ont la même taille.'],
            ['Comment on écrit un quart ?', ['1/4', '4/1', '1/2', '1/3'], 0, 'Une part sur quatre : 1 en haut, 4 en bas.'],
            ['On coupe une tarte en 6 parts égales. Une part, c’est…', ['1/6', '6/6', '1/2', '5/6'], 0, 'Une part sur six : un sixième.'],
            ['Dans la fraction 3/4, le 4 dit combien de parts on prend.', ['Vrai', 'Faux'], 1, 'Non ! Le 4 est en bas : il dit en combien de parts on coupe.'],
            ['Quelle fraction est coloriée ?\n% fraction disque 3/4', ['3/4', '1/4', '4/3', '3/3'], 0, 'Il y a 4 parts. Trois sont coloriées : trois quarts.'],
            ['Sami coupe sa pizza en 8 et mange 3 parts. Il a mangé…', ['3/8', '8/3', '1/3', '5/8'], 0, 'Trois parts sur huit : 3/8.'],
            ['Quelle fraction n’est pas coloriée ?\n% fraction barre 2/5', ['3/5', '2/5', '1/5', '5/5'], 0, 'Il y a 5 parts. Trois sont blanches : trois cinquièmes.'],
            ['La moitié d’un gâteau, c’est un demi.', ['Vrai', 'Faux'], 0, 'Oui ! Deux parts égales, et on en prend une.'],
            ['4/4 d’une pizza, c’est…', ['la pizza entière', 'la moitié', 'un quart', 'rien du tout'], 0, 'On prend les 4 parts sur 4 : toute la pizza !'],
            ['Il faut combien de quarts pour faire un gâteau entier ?', ['4', '2', '3', '1'], 0, 'On a coupé en 4 parts : il faut 4 quarts.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comparer des fractions',
          axe: 'Fractions',
          fiche: {
            accroche: 'Qui a la plus grosse part ?',
            retenir: ['Mêmes parts : le plus grand nombre de parts gagne. 3/4 > 2/4.', 'Une seule part : moins on coupe, plus la part est grosse.', '1/2 > 1/3 > 1/4 : le demi est le plus gros.'],
            image: 'two chocolate bars side by side, one cut in two big pieces and one cut in four small pieces',
          },
          lecon: {
            titre: 'La plus grosse part',
            cours: `Tu as faim. Tu préfères un demi-gâteau, ou un quart de gâteau ?

% fraction disque 1/2 ; 1/4

Le **demi**, bien sûr ! C’est plus gros.

## Une seule part
Plus on coupe, plus les parts sont **petites**.

% fraction barre 1/2 ; 1/3 ; 1/4

= 1/2 > 1/3 > 1/4

## Les mêmes parts
Si les parts ont la même taille, on **compte** les parts.

% fraction barre 1/4 ; 3/4

= 3/4 > 1/4

!> 8 est plus grand que 2. Mais 1/8 est plus petit que 1/2 !

> Mêmes parts : je compte. Une seule part : moins on coupe, plus c’est gros.`,
          },
          questions: [
            ['Quelle barre est la plus coloriée ?\n% fraction barre 1/5 ; 4/5 ; 2/5 ; 3/5', ['B', 'A', 'C', 'D'], 0, 'B a 4 parts coloriées. C’est le plus.'],
            ['Quelle est la plus grosse part ?', ['1/2', '1/4', '1/8', '1/10'], 0, 'On coupe en 2 seulement : la part est grosse.'],
            ['3/4 est plus grand que 1/4.', ['Vrai', 'Faux'], 0, 'Oui ! 3 quarts, c’est plus qu’un quart.'],
            ['Quelle est la plus petite fraction ?', ['2/6', '5/6', '4/6', '3/6'], 0, 'Ce sont tous des sixièmes. Le moins, c’est 2.'],
            ['Inès mange 1/3 du gâteau. Tom mange 1/6. Qui mange le plus ?', ['Inès', 'Tom', 'C’est pareil', 'On ne sait pas'], 0, 'Un tiers, c’est plus gros qu’un sixième.'],
            ['1/8 est plus grand que 1/2.', ['Vrai', 'Faux'], 1, 'Non ! On coupe en 8 : les parts sont toutes petites.'],
            ['Quelle liste va du plus petit au plus grand ?', ['1/4, 1/3, 1/2', '1/2, 1/3, 1/4', '1/3, 1/2, 1/4', '1/4, 1/2, 1/3'], 0, 'Le quart est le plus petit. Le demi est le plus grand.'],
            ['Quelle fraction est plus grande que 3/5 ?', ['4/5', '2/5', '1/5', '3/5'], 0, 'Ce sont des cinquièmes : 4, c’est plus que 3.'],
            ['Quelle fraction est égale à 1 ?', ['6/6', '1/6', '5/6', '3/6'], 0, '6 parts sur 6 : on a tout. C’est 1.'],
            ['Quel signe il faut mettre ?\n% texte 1/5 … 1/10', ['>', '<', '=', '+'], 0, 'Un cinquième est plus gros qu’un dixième.'],
            ['Zoé a bu 2/8 du jus. Malo en a bu 5/8. Qui a bu le moins ?', ['Zoé', 'Malo', 'C’est pareil', 'On ne sait pas'], 0, '2 huitièmes, c’est moins que 5 huitièmes.'],
            ['Plus on coupe en parts, plus les parts sont petites.', ['Vrai', 'Faux'], 0, 'Oui ! Un dixième est bien plus petit qu’un demi.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ajouter et soustraire des fractions',
          axe: 'Fractions',
          fiche: {
            accroche: 'Un quart, encore un quart : ça fait deux quarts !',
            retenir: ['Avec les mêmes parts, on compte les parts : 1/4 + 2/4 = 3/4.', 'Le nombre du bas ne change pas.', 'On peut aussi enlever : 5/6 − 2/6 = 3/6.'],
            image: 'a pie with three of its eight slices on a separate plate',
          },
          lecon: {
            titre: 'Les parts s’ajoutent',
            cours: `Lou mange **un** quart de pizza. Puis encore **deux** quarts. Lou a mangé **trois** quarts !

% fraction disque 3/4

## Ajouter
On compte les parts, comme des billes.

= 1/4 + 2/4 = 3/4

Le nombre du bas **ne change pas**. Ce sont toujours des quarts.

## Enlever
Il y avait 5 parts. On en mange 2. Il en reste 3.

% fraction barre 5/6 ; 3/6

= 5/6 − 2/6 = 3/6

!> On n’ajoute pas les nombres du bas ! 1/4 + 2/4, ce n’est pas 3/8.

> Je compte les parts en haut. En bas, ça reste pareil.`,
          },
          questions: [
            ['1/3 + 1/3 = ?', ['2/3', '2/6', '1/3', '3/3'], 0, 'Un tiers et encore un tiers : deux tiers.'],
            ['2/5 + 1/5 = ?', ['3/5', '3/10', '1/5', '2/5'], 0, '2 parts et 1 part : 3 cinquièmes.'],
            ['Quand on ajoute des quarts, ça reste des quarts.', ['Vrai', 'Faux'], 0, 'Oui ! Le nombre du bas ne change pas.'],
            ['4/6 − 1/6 = ?', ['3/6', '5/6', '3/0', '4/5'], 0, '4 parts, on en enlève 1 : il reste 3 sixièmes.'],
            ['Awa mange 2/8 du gâteau, puis 3/8. En tout, ça fait…', ['5/8', '5/16', '1/8', '6/8'], 0, '2 parts et 3 parts : 5 huitièmes.'],
            ['1/4 + 2/4 = 3/8', ['Vrai', 'Faux'], 1, 'Non ! On ne touche pas au bas : ça fait 3/4.'],
            ['On mange une part coloriée. Il reste quelle fraction ?\n% fraction barre 4/5', ['3/5', '5/5', '4/4', '1/5'], 0, '4 parts moins 1 part : il reste 3 cinquièmes.'],
            ['Il manque combien pour faire un gâteau entier ?\n% fraction disque 2/3', ['1/3', '2/3', '3/3', '1/2'], 0, 'Il y a 2 tiers. Il manque un tiers.'],
            ['5/10 + 4/10 = ?', ['9/10', '9/20', '1/10', '10/10'], 0, '5 parts et 4 parts : 9 dixièmes.'],
            ['Tom a 7/8 d’une pizza. Il en donne 3/8. Il lui reste…', ['4/8', '10/8', '3/8', '4/0'], 0, '7 parts moins 3 parts : il reste 4 huitièmes.'],
            ['1/2 + 1/2, ça fait un gâteau entier.', ['Vrai', 'Faux'], 0, 'Oui ! Deux moitiés font un tout.'],
            ['Il faut ajouter combien à 1/6 pour avoir 4/6 ?', ['3/6', '5/6', '4/6', '1/6'], 0, 'De 1 sixième à 4 sixièmes, il manque 3 sixièmes.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les tables d’addition',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Par cœur, et dans les deux sens !',
            retenir: ['7 + 5 = 12, alors 5 + 7 = 12 aussi.', 'Je passe par 10 : 8 + 5, c’est 10 + 3.', 'À l’envers : 12 − 5 = 7.'],
            image: 'two colorful dice and a small scoreboard',
          },
          lecon: {
            titre: 'Passe par dix !',
            cours: `8 + 5, ça fait combien ? Voici l’astuce des champions.

## Passer par 10
Je donne 2 ronds au 8 pour faire **10**. Il reste 3.

% boite 8+5

= 8 + 5 = 10 + 3 = 13

## Les presque doubles
Je connais 6 + 6 = 12. Alors **6 + 7**, c’est un de plus : 13.

## Dans l’autre sens
Les trois nombres sont amis : 7, 5 et 12.

% schema 12 : 7 ; 5

- 7 + 5 = 12
- 5 + 7 = 12
- 12 − 5 = 7

!> Si tu sais 9 + 4, tu sais aussi 4 + 9. Deux pour le prix d’un !

> Je passe par 10, ou je pense au double.`,
          },
          questions: [
            ['8 + 4 = ?', ['12', '11', '13', '14'], 0, '8 plus 2, ça fait 10. Encore 2 : 12.'],
            ['Il y a combien de ronds en tout ?\n% boite 9+6', ['15', '14', '16', '13'], 0, '9 plus 1, ça fait 10. Encore 5 : 15.'],
            ['7 + 5 et 5 + 7, ça fait pareil.', ['Vrai', 'Faux'], 0, 'Oui ! On peut changer l’ordre : ça fait 12.'],
            ['6 + 7 = ?', ['13', '12', '14', '11'], 0, '6 plus 6, ça fait 12. Un de plus : 13.'],
            ['9 + ___ = 14', ['5', '4', '6', '15'], 0, '9 plus 5, ça fait 14.', 'ce1-tadd-9-5'],
            ['8 + 8 = 18', ['Vrai', 'Faux'], 1, 'Non ! Le double de 8, c’est 16.'],
            ['15 − 7 = ?', ['8', '7', '9', '12'], 0, '8 plus 7, ça fait 15. Alors 15 moins 7, ça fait 8.'],
            ['Quel nombre manque ?\n% schema 13 : 8 ; ?', ['5', '6', '4', '21'], 0, '8 plus 5, ça fait 13.'],
            ['Tom a 7 billes. Il en gagne 9. Il en a combien ?', ['16', '15', '17', '2'], 0, '7 plus 9, ça fait 16.'],
            ['Quel calcul fait 11 ?', ['6 + 5', '7 + 5', '8 + 2', '6 + 6'], 0, '6 plus 5, ça fait 11.'],
            ['14 − 6 = ?', ['8', '9', '7', '20'], 0, '8 plus 6, ça fait 14. Il reste 8.'],
            ['9 + 8 = 17', ['Vrai', 'Faux'], 0, 'Oui ! 9 plus 9, ça fait 18. Un de moins : 17.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les tables de multiplication',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Le super-pouvoir du calcul rapide !',
            retenir: ['3 × 5, c’est 5 + 5 + 5 = 15.', '× 2 : le double. × 5 : finit par 0 ou 5. × 10 : finit par 0.', '3 × 4 et 4 × 3, ça fait pareil.'],
            image: 'a cartoon superhero cape with a big multiplication cross on it',
          },
          lecon: {
            titre: 'Le super-pouvoir des tables',
            cours: `Il y a 4 rangées de 5 fraises. Compter une par une ? Trop long !

% objets fraise 4x5

= 4 × 5 = 20

## Les trois plus faciles
| Table | Le secret |
| de 2 | c’est le double |
| de 5 | ça finit par 0 ou 5 |
| de 10 | ça finit par 0 |

## On peut tourner
% objets bille 2x6

2 × 6 et 6 × 2, ça fait **pareil** : 12.

## Avancer par bonds
Pour la table de 3, je saute de 3 en 3.

% droite 0 30 3 nombres

!> 3 × 4, ce n’est pas 3 + 4. C’est 4 + 4 + 4 !

> Cinq minutes par jour, et les tables sont dans ta tête.`,
          },
          questions: [
            ['5 × 2 = ?', ['10', '7', '12', '52'], 0, 'C’est le double de 5 : 10.'],
            ['Il y a combien de bonbons ?\n% objets bonbon 3x5', ['15', '8', '10', '20'], 0, '3 rangées de 5 : 5, 10, 15.'],
            ['3 × 4 et 4 × 3, ça fait pareil.', ['Vrai', 'Faux'], 0, 'Oui ! Les deux font 12.'],
            ['4 × 10 = ?', ['40', '14', '400', '44'], 0, '4 paquets de 10 : 40.'],
            ['Dans la table de 5, les résultats finissent par…', ['0 ou 5', '1 ou 2', '3 ou 8', '5 ou 6'], 0, '5, 10, 15, 20 : ça finit par 0 ou 5.'],
            ['3 × 3 = 6', ['Vrai', 'Faux'], 1, 'Non ! 3 plus 3 plus 3, ça fait 9.'],
            ['6 × 3 = ?', ['18', '9', '15', '21'], 0, 'On saute de 3 en 3 : 3, 6, 9, 12, 15, 18.'],
            ['Une araignée a 8 pattes. 2 araignées ont combien de pattes ?', ['16', '10', '18', '14'], 0, '2 fois 8, ça fait 16.'],
            ['5 × ___ = 35', ['7', '6', '8', '30'], 0, '5 fois 7, ça fait 35.', 'ce1-tmul-5-7'],
            ['4 × 6 = ?', ['24', '10', '20', '28'], 0, '2 fois 6, ça fait 12. Le double : 24.'],
            ['Quel calcul fait 12 ?', ['3 × 4', '3 × 5', '2 × 5', '4 × 4'], 0, '3 fois 4, ça fait 12.'],
            ['Léo a 4 sachets de 5 billes et 2 billes. Ça fait combien ?', ['22', '20', '11', '40'], 0, '4 fois 5, ça fait 20. Plus 2 : 22.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Dizaines et centaines entières',
          axe: 'Calcul mental',
          fiche: {
            accroche: 'Ajouter 30 ou 200, sans poser l’opération !',
            retenir: ['Ajouter 30, c’est ajouter 3 dizaines : 45 + 30 = 75.', 'Ajouter 200, c’est ajouter 2 centaines : 345 + 200 = 545.', 'Les autres chiffres ne bougent pas.'],
            image: 'a cartoon elevator moving up between floors of a tall colorful tower',
          },
          lecon: {
            titre: 'Un seul chiffre bouge',
            cours: `L’ascenseur monte de plusieurs étages d’un coup. Les nombres aussi !

## Ajouter des dizaines
45 + 30 : j’ajoute **3 dizaines**. Les unités ne bougent pas.

= 45 + 30 = 75

% droite 45 75 10 : 45 75

## Ajouter des centaines
345 + 200 : j’ajoute **2 centaines**.

= 345 + 200 = 545

% numeration 545

## Enlever
C’est pareil, mais on descend.

= 86 − 40 = 46

= 720 − 300 = 420

!> 45 + 30, ce n’est pas 48. On ajoute 3 dizaines, pas 3 unités !

> Je cherche le chiffre qui bouge. Les autres restent.`,
          },
          questions: [
            ['42 + 20 = ?', ['62', '44', '64', '22'], 0, '4 dizaines plus 2 dizaines : 62.'],
            ['300 + 400 = ?', ['700', '340', '70', '7'], 0, '3 centaines plus 4 centaines : 700.'],
            ['25 + 30 = 28', ['Vrai', 'Faux'], 1, 'Non ! On ajoute 3 dizaines : ça fait 55.'],
            ['78 − 50 = ?', ['28', '73', '38', '20'], 0, '7 dizaines moins 5 dizaines : il reste 28.'],
            ['156 + 200 = ?', ['356', '158', '176', '256'], 0, '1 centaine plus 2 centaines : 356.'],
            ['Quand j’ajoute 100, les unités ne changent pas.', ['Vrai', 'Faux'], 0, 'Oui ! Seul le chiffre des centaines bouge.'],
            ['Zoé a 64 images. Elle en gagne 30. Elle en a combien ?', ['94', '67', '34', '84'], 0, '64 plus 30, ça fait 94.'],
            ['850 − 300 = ?', ['550', '820', '450', '847'], 0, '8 centaines moins 3 centaines : 550.'],
            ['47 + ___ = 87', ['40', '4', '30', '50'], 0, 'De 4 dizaines à 8 dizaines, il faut 4 dizaines : 40.', 'ce1-diz-40'],
            ['80 + 50 = ?', ['130', '13', '120', '85'], 0, '8 dizaines plus 5 dizaines : 13 dizaines, c’est 130.'],
            ['Un livre a 280 pages. Sami en a lu 100. Il en reste combien ?', ['180', '270', '380', '279'], 0, '280 moins 100, ça fait 180.'],
            ['90 + 10 = 100', ['Vrai', 'Faux'], 0, 'Oui ! 9 dizaines plus 1 dizaine : 10 dizaines, c’est 100.'],
          ],
        },
      ],
    },
  ],
}
