// ARCHITECTURE ET SYSTÈMES D’EXPLOITATION — L1 INFO (licence d’informatique, 1re année).
// Matière `info-architecture-systemes`, classe « L1 info ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; les valeurs binaires sont écrites en clair dans le texte.

const brut = {
  slug: 'info-architecture-systemes',
  nom: 'Architecture et systèmes d’exploitation',

  titreMigration: 'ARCHITECTURE L1 INFO — CODAGE DE L’INFORMATION, PORTES LOGIQUES, ARCHITECTURE DE VON NEUMANN (3 chapitres)',

  motif: `Contenu de la matière info-architecture-systemes de la licence d’informatique,
première année (classe « L1 info »).

Trois chapitres : le codage de l’information (binaire, entiers, flottants) ; les portes
logiques et les circuits ; l’architecture de von Neumann. Chaque chapitre : une leçon
rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le codage de l’information : binaire, entiers, flottants',
          axe: 'Architecture et systèmes — 1re année',
          lecon: {
            titre: 'Tout est bit : représenter nombres et textes',
            cours: `Un ordinateur ne manipule que deux états physiques (tension haute ou basse, courant ou non) : on les note **0** et **1**. Une unité d’information à deux valeurs est un **bit**. Huit bits forment un **octet**, qui prend 2 puissance 8 = **256 valeurs** (de 0 à 255 pour un entier non signé). Avec n bits, on distingue 2 puissance n valeurs.

## Le binaire
En base 2, le poids du rang k (en partant de 0 à droite) est 2 puissance k : 1, 2, 4, 8, 16, 32, 64, 128… Ainsi 1011 en binaire vaut 8 + 2 + 1 = **11**.

**Décimal vers binaire** : on retire les puissances de 2 les plus grandes, ou on divise successivement par 2 en lisant les restes de bas en haut. Pour 25 : 16 + 8 + 1, soit **11001**.

**Addition** : comme en décimal, avec la règle 1 + 1 = 10 (on pose 0, retenue 1). Ainsi 1100 + 0101 donne 10001, soit 12 + 5 = 17.

## L’hexadécimal
La base 16 utilise les chiffres 0 à 9 puis A à F (A vaut 10, F vaut 15). Un chiffre hexadécimal correspond exactement à **4 bits** : un octet s’écrit donc avec deux chiffres. Ainsi 10110100 se découpe en 1011 (B) et 0100 (4) : **B4**. Et FF vaut 15 × 16 + 15 = **255**. Cette base abrège le binaire sans calcul : c’est celle des couleurs web (#RRGGBB) et des adresses mémoire.

## Les entiers relatifs : le complément à deux
Pour coder des nombres négatifs sur n bits, on utilise le **complément à deux** : un nombre négatif est représenté par 2 puissance n moins sa valeur absolue. La plage disponible est de **−2 puissance (n−1)** à **2 puissance (n−1) moins 1** ; sur 8 bits, de **−128 à 127**. Le bit de poids fort vaut 1 pour un négatif.

Pour obtenir l’opposé d’un nombre : **inverser tous les bits, puis ajouter 1**. Ainsi −1 sur 8 bits s’écrit **11111111**. L’intérêt : l’addition binaire ordinaire reste valable, sans circuit spécial pour la soustraction. Si le résultat sort de la plage, il y a **débordement** : 01111111 (127) plus 1 donne 10000000, soit −128 en complément à deux.

## Les nombres à virgule : la norme IEEE 754
Un flottant s’écrit signe, exposant, mantisse : (−1) puissance s × 1,m × 2 puissance e. En **simple précision** (32 bits) : 1 bit de signe, 8 d’exposant (décalé de 127), 23 de mantisse. En **double précision** (64 bits) : 1, 11 (décalage 1 023) et 52. Beaucoup de décimaux n’ont pas d’écriture binaire finie : 0,1 s’écrit 0,000110011… en binaire, répété à l’infini, donc **arrondi**. Conséquence : en Python, 0.1 + 0.2 ne vaut pas exactement 0.3, et l’on ne compare jamais deux flottants avec l’égalité stricte, mais avec une tolérance.

## Les caractères
Le texte est codé nombre par nombre. L’**ASCII** utilise 7 bits, soit **128 caractères** (A vaut 65, a vaut 97, le chiffre 0 vaut 48). **Unicode** recense plus d’un million de positions possibles, et **UTF-8** les code sur **1 à 4 octets** : les caractères ASCII restent sur un octet, tandis que « é » en prend deux.

> Un même motif de bits n’a de sens que par la convention qui l’interprète : 01000001 est l’entier 65, ou la lettre A, ou une partie d’un pixel.

!> L’erreur classique : lire un octet 11111111 comme 255 alors qu’il s’agit d’un entier signé en complément à deux : il vaut alors −1. Il faut toujours connaître la convention.

## Cas pratique
*Situation.* Coder 156 sur un octet, l’écrire en hexadécimal, puis coder −5 sur 8 bits.

*Analyse.* 156 = 128 + 16 + 8 + 4, donc les bits de poids 128, 16, 8 et 4 valent 1 : **10011100**. En groupes de quatre : 1001 (9) et 1100 (C), soit **9C**. Pour −5 : 5 s’écrit 00000101 ; on inverse (11111010), puis on ajoute 1 : **11111011**, soit FB en hexadécimal.

*Conclusion.* Vérification : 11111011 lu comme un entier non signé vaut 251, et 251 − 256 = −5, ce qui confirme le complément à deux. 156 tient dans un octet non signé (0 à 255) mais pas en signé (maximum 127) : le même octet 10011100 vaudrait −100 en signé.`,
          },
          questions: [
            ['Que vaut 1011 écrit en binaire ?', ['9', '11', '13', '10'], 1, '8 + 0 + 2 + 1 = 11.'],
            ['Comment s’écrit 25 en binaire ?', ['10011', '11001', '11010', '10101'], 1, '25 = 16 + 8 + 1, soit 11001.'],
            ['Que vaut FF en hexadécimal ?', ['15', '16', '256', '255'], 3, '15 × 16 + 15 = 255, la plus grande valeur d’un octet non signé.'],
            ['Comment s’écrit 10110100 en hexadécimal ?', ['B4', '4B', 'A4', 'B2'], 0, 'Groupes de quatre bits : 1011 vaut B et 0100 vaut 4.'],
            ['Combien de valeurs distinctes un octet peut-il représenter ?', ['8', '128', '255', '256'], 3, '2 puissance 8 = 256 valeurs, de 0 à 255 en non signé.'],
            ['Quelle est la plage des entiers en complément à deux sur 8 bits ?', ['0 à 255', '−127 à 127', '−128 à 127', '−256 à 255'], 2, 'De −2 puissance 7 à 2 puissance 7 moins 1.'],
            ['Comment s’écrit −1 sur 8 bits en complément à deux ?', ['10000001', '11111111', '10000000', '01111111'], 1, '1 s’écrit 00000001 ; on inverse (11111110) puis on ajoute 1 : 11111111.'],
            ['Que donne 01111111 + 1 en complément à deux sur 8 bits ?', ['128', '−128 (débordement)', '0', '255'], 1, 'Le résultat 10000000 est interprété comme −128 : il y a débordement.'],
            ['Pourquoi 0.1 + 0.2 ne vaut-il pas exactement 0.3 en Python ?', ['Python est mal conçu', 'Ces décimaux n’ont pas d’écriture binaire finie et sont arrondis', 'Les flottants sont toujours faux', 'L’addition est approximative'], 1, 'Le codage IEEE 754 arrondit 0,1 et 0,2 : la somme diffère légèrement de 0,3.'],
            ['Quelle est la structure d’un flottant en double précision ?', ['1 bit de signe, 8 d’exposant, 23 de mantisse', '1 bit de signe, 11 d’exposant, 52 de mantisse', '1 bit de signe, 15 d’exposant, 48 de mantisse', '32 bits de mantisse seulement'], 1, 'Un double occupe 64 bits : 1 + 11 + 52.'],
            ['Que vaut 1100 + 0101 en binaire ?', ['10001', '10101', '01111', '10011'], 0, '12 + 5 = 17, soit 10001 en binaire.'],
            ['L’ASCII code 128 caractères sur 7 bits.', ['Vrai', 'Faux'], 0, '2 puissance 7 = 128 : c’est la taille de la table ASCII standard.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les portes logiques et les circuits',
          axe: 'Architecture et systèmes — 1re année',
          lecon: {
            titre: 'De la logique de Boole aux circuits additionneurs',
            cours: `Un circuit numérique manipule des signaux à deux valeurs, 0 (faux) et 1 (vrai). Sa brique élémentaire est la **porte logique**, qui réalise une fonction booléenne : une sortie en fonction d’une ou plusieurs entrées. On décrit son comportement par une **table de vérité**, qui liste la sortie pour toutes les combinaisons d’entrées : pour n entrées, il y a **2 puissance n lignes** (4 pour deux entrées, 8 pour trois).

## Les portes de base
| A | B | ET | OU | OU exclusif | NON-ET | NON-OU |
| 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

- **NON** inverse son entrée : NON(NON A) = A.
- **ET** vaut 1 seulement si toutes les entrées valent 1.
- **OU** vaut 1 si au moins une entrée vaut 1.
- **OU exclusif (XOR)** vaut 1 si les deux entrées **diffèrent** : XOR(1, 1) = 0.
- **NON-ET (NAND)** est un ET suivi d’un NON ; **NON-OU (NOR)** un OU suivi d’un NON.

Les portes NAND et NOR sont **universelles** : toute fonction booléenne se construit avec la seule porte NAND. C’est pourquoi l’industrie les emploie massivement.

## Algèbre de Boole
Quelques lois pour simplifier :
- **Lois de De Morgan** : NON(A ET B) = (NON A) OU (NON B), et NON(A OU B) = (NON A) ET (NON B).
- **Absorption** : A OU (A ET B) = A, et A ET (A OU B) = A.
- **Éléments neutres** : A ET 1 = A, A OU 0 = A ; **éléments absorbants** : A ET 0 = 0, A OU 1 = 1.
- **Distributivité** : A ET (B OU C) = (A ET B) OU (A ET C).

Simplifier une expression réduit le nombre de portes, donc la surface, la consommation et le temps de propagation du circuit.

## Additionner avec des portes
L’addition binaire se réalise avec des circuits combinatoires, dont la sortie dépend seulement des entrées présentes.
- **Demi-additionneur** (deux bits A et B) : somme S = A XOR B, retenue R = A ET B. Pour 1 + 1 : S = 0 et R = 1, soit 10 en binaire.
- **Additionneur complet** (A, B et une retenue entrante Cin) : S = A XOR B XOR Cin ; la retenue sortante vaut 1 si au moins deux des trois entrées valent 1. Pour 1 + 1 + 1 : S = 1 et Cout = 1, soit 11 (3 en décimal).

En chaînant des additionneurs complets (la retenue sortante de l’un alimente l’entrée du suivant), on additionne des nombres de plusieurs bits : **8 additionneurs complets** pour deux octets. C’est l’additionneur à propagation de retenue.

## Autres circuits courants
Le **multiplexeur** à deux entrées choisit, selon un bit de sélection s, l’une de deux entrées : sortie A si s vaut 0, sortie B si s vaut 1. Le **décodeur** active une seule de ses 2 puissance n sorties selon un code de n bits. Les circuits **séquentiels** (bascules, registres) ont en plus une mémoire : leur sortie dépend aussi de l’état précédent, ce qui permet de stocker un bit.

> L’ordinateur est un empilement : transistors, portes, additionneurs, UAL, processeur. Tout se ramène à de la logique booléenne.

!> L’erreur classique : confondre OU et OU exclusif. Le OU vaut 1 quand les deux entrées valent 1 ; le OU exclusif vaut alors 0.

## Cas pratique
*Situation.* Additionner 11 et 01 (soit 3 + 1) avec deux additionneurs complets, bit de poids faible d’abord.

*Analyse.* Rang 0 : A = 1, B = 1, retenue entrante 0. Somme = 1 XOR 1 XOR 0 = 0 ; au moins deux entrées valent 1, donc retenue sortante = 1. Rang 1 : A = 1, B = 0, retenue entrante 1. Somme = 1 XOR 0 XOR 1 = 0 ; deux entrées à 1, donc retenue sortante = 1.

*Conclusion.* Les sommes des deux rangs valent 0 et 0, et la dernière retenue vaut 1 : le résultat est **100** (4 en décimal), qui tient sur 3 bits grâce à la retenue finale. Si l’on s’était limité à 2 bits, la retenue finale non utilisée aurait signalé un débordement.`,
          },
          questions: [
            ['Que vaut A XOR B pour A = 1 et B = 1 ?', ['1', '0', '2', 'Indéterminé'], 1, 'Le OU exclusif vaut 1 quand les entrées diffèrent ; ici elles sont égales.'],
            ['Que vaut NAND(1, 1) ?', ['1', '0', '2', 'Indéterminé'], 1, 'NAND est la négation du ET : ET(1, 1) = 1, donc NAND = 0.'],
            ['Que vaut NOR(0, 0) ?', ['0', '1', '2', 'Indéterminé'], 1, 'OU(0, 0) = 0, et la négation donne 1.'],
            ['Quelle égalité exprime une loi de De Morgan ?', ['NON(A ET B) = (NON A) OU (NON B)', 'NON(A ET B) = (NON A) ET (NON B)', 'NON(A OU B) = (NON A) OU (NON B)', 'A ET B = A OU B'], 0, 'La négation d’un ET est le OU des négations.'],
            ['Que donne un demi-additionneur pour A = 1 et B = 1 ?', ['Somme 1, retenue 1', 'Somme 0, retenue 1', 'Somme 1, retenue 0', 'Somme 0, retenue 0'], 1, 'S = 1 XOR 1 = 0 et R = 1 ET 1 = 1 : le résultat est 10.'],
            ['Que donne un additionneur complet pour A = 1, B = 1 et Cin = 1 ?', ['S = 1 et Cout = 1', 'S = 0 et Cout = 1', 'S = 1 et Cout = 0', 'S = 0 et Cout = 0'], 0, '1 + 1 + 1 = 3 = 11 en binaire : somme 1, retenue 1.'],
            ['Combien de lignes compte la table de vérité d’une fonction à 3 entrées ?', ['3', '6', '8', '9'], 2, '2 puissance 3 = 8 combinaisons.'],
            ['Quelle porte est dite universelle ?', ['ET', 'OU exclusif', 'NON', 'NON-ET (NAND)'], 3, 'Toute fonction booléenne peut être réalisée avec des portes NAND seules.'],
            ['Combien d’additionneurs complets faut-il pour additionner deux nombres de 8 bits ?', ['2', '4', '8', '16'], 2, 'Un additionneur complet par rang de bit, chaînés par la retenue.'],
            ['Que vaut A OU (A ET B) ?', ['B', 'A', 'A ET B', '1'], 1, 'C’est la loi d’absorption : l’expression se simplifie en A.'],
            ['Que vaut NON(NON A) ?', ['A', 'NON A', '0', '1'], 0, 'Deux inversions successives rendent la valeur d’origine.'],
            ['Un multiplexeur à deux entrées A et B, avec le bit de sélection s = 1, transmet…', ['A', 'B', 'A ET B', 'Toujours 0'], 1, 'Par convention : s = 0 sélectionne A et s = 1 sélectionne B.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’architecture de von Neumann',
          axe: 'Architecture et systèmes — 1re année',
          lecon: {
            titre: 'Le plan d’un ordinateur : processeur, mémoire, bus',
            cours: `Décrite en 1945 par **John von Neumann** (avec les travaux d’Eckert, Mauchly et d’autres), l’architecture dite de **von Neumann** est le plan de presque tous les ordinateurs actuels. Son idée centrale : le **programme et les données sont rangés dans la même mémoire**, sous forme de nombres binaires. Un programme est donc une donnée comme une autre, ce qui permet de le charger, le modifier, le compiler.

## Les composants
- La **mémoire** : une suite de cases numérotées (les **adresses**), chacune contenant un mot binaire. Elle contient instructions et données.
- L’**unité arithmétique et logique (UAL)** : elle effectue les additions, comparaisons, opérations logiques.
- L’**unité de commande (UC)** : elle décode les instructions et pilote les autres composants.
- Les **registres** : petites mémoires très rapides à l’intérieur du processeur. Parmi eux, le **compteur ordinal (PC, pour program counter)** contient l’adresse de la prochaine instruction, et le **registre d’instruction (IR)** celle en cours d’exécution. Un **accumulateur** reçoit les résultats de l’UAL.
- Les **entrées-sorties** : clavier, écran, disque, réseau.
- Les **bus** : des fils reliant ces éléments. Le **bus d’adresses** indique quelle case est visée, le **bus de données** transporte son contenu, le **bus de contrôle** transporte les signaux (lecture, écriture).

L’UC, l’UAL et les registres forment le **processeur** (CPU).

## Taille de la mémoire adressable
Un bus d’adresses de n bits désigne **2 puissance n** adresses. Avec 16 bits : 65 536 cases, soit 64 Kio pour des cases d’un octet. Avec 32 bits : 2 puissance 32, soit **4 Gio**. Avec 64 bits, l’espace théorique est colossal (16 Eio) ; en pratique, les machines en exploitent moins.

## Le cycle d’exécution
Le processeur répète sans fin trois phases :
~ Chargement → Décodage → Exécution
1. **Chargement (fetch)** : lecture de l’instruction à l’adresse contenue dans le PC, copiée dans l’IR ; le PC est incrémenté (avec des instructions d’un mot, de 100 à 101).
2. **Décodage** : l’UC détermine l’opération et ses opérandes.
3. **Exécution** : l’UAL calcule, une donnée est lue ou écrite en mémoire, ou le PC est modifié (**saut**, pour les boucles et les conditions).

Une boucle ou un test n’est qu’un **saut** : une instruction qui écrit une nouvelle adresse dans le PC.

## Performance
La **fréquence** (en gigahertz) donne le nombre de cycles d’horloge par seconde ; une instruction demande un ou plusieurs cycles (le **CPI**, cycles par instruction). Temps d’exécution = nombre d’instructions × CPI / fréquence. Avec 2 millions d’instructions, un CPI de 1 et 2 GHz : 2 × 10 puissance 6 divisé par 2 × 10 puissance 9, soit **1 milliseconde**.

## Limites et variantes
Instructions et données partagent le même chemin vers la mémoire : c’est le **goulot d’étranglement de von Neumann**, car la mémoire est bien plus lente que le processeur. On le réduit par des **mémoires cache** (notion revue plus loin). L’architecture de **Harvard** sépare au contraire la mémoire d’instructions et celle de données, avec des bus distincts : on la trouve dans les microcontrôleurs. Les processeurs modernes combinent les deux idées.

> Un ordinateur est une machine qui répète « lire une instruction, la comprendre, l’exécuter » des milliards de fois par seconde.

!> L’erreur classique : croire que la mémoire « sait » ce qu’elle contient. Un même mot peut être une instruction, un entier ou un caractère : c’est l’usage qui lui donne son sens.

## Cas pratique
*Situation.* Une machine à accumulateur possède trois instructions : LOAD a charge le contenu de la case a dans l’accumulateur, ADD a l’additionne au contenu de a, STORE a range l’accumulateur dans la case a. Les cases 10 et 11 contiennent 7 et 5. Le programme, en mémoire à partir de l’adresse 0, est : LOAD 10, ADD 11, STORE 12.

*Analyse.* PC = 0 : l’instruction LOAD 10 est chargée, PC passe à 1, l’accumulateur reçoit 7. PC = 1 : ADD 11 ajoute 5, l’accumulateur vaut 12. PC = 2 : STORE 12 range 12 dans la case 12.

*Conclusion.* Après trois cycles, la case 12 contient **12** et le PC vaut 3. Le programme et les données cohabitent dans la même mémoire, aux adresses 0 à 2 pour les instructions et 10 à 12 pour les données : c’est bien l’architecture de von Neumann.`,
          },
          questions: [
            ['Quel registre contient l’adresse de la prochaine instruction à exécuter ?', ['Le compteur ordinal (PC)', 'L’accumulateur', 'Le bus de données', 'L’UAL'], 0, 'Le PC (program counter) pointe vers l’instruction suivante.'],
            ['Quel est l’ordre du cycle d’exécution d’une instruction ?', ['Exécution, chargement, décodage', 'Chargement, décodage, exécution', 'Décodage, exécution, chargement', 'Décodage, chargement, exécution'], 1, 'On charge l’instruction, on la décode, puis on l’exécute.'],
            ['Quelle idée caractérise l’architecture de von Neumann ?', ['Deux mémoires séparées pour instructions et données', 'Programme et données dans la même mémoire', 'Un processeur sans registres', 'Une mémoire sans adresses'], 1, 'C’est la mémoire unique qui distingue von Neumann de l’architecture de Harvard.'],
            ['Combien d’adresses un bus d’adresses de 16 bits peut-il désigner ?', ['1 024', '16 384', '65 536', '4 294 967 296'], 2, '2 puissance 16 = 65 536.'],
            ['Quelle quantité de mémoire un bus d’adresses de 32 bits permet-il d’adresser, en octets ?', ['4 Gio', '64 Kio', '16 Mio', '32 Gio'], 0, '2 puissance 32 octets, soit 4 Gio.'],
            ['Quel est le rôle de l’unité arithmétique et logique ?', ['Stocker les programmes', 'Effectuer les opérations arithmétiques et logiques', 'Relier le clavier', 'Décoder les instructions'], 1, 'L’UAL calcule ; le décodage est le travail de l’unité de commande.'],
            ['Quel composant décode les instructions et pilote les autres éléments ?', ['L’unité de commande', 'Le bus d’adresses', 'La mémoire', 'Le disque'], 0, 'L’UC interprète l’instruction et émet les signaux de contrôle.'],
            ['Qu’appelle-t-on le goulot d’étranglement de von Neumann ?', ['La surchauffe du processeur', 'Le chemin unique, trop lent, entre processeur et mémoire', 'Le manque de registres', 'La taille de l’écran'], 1, 'Instructions et données partagent le même accès à une mémoire plus lente que le processeur.'],
            ['Machine à accumulateur : les cases 10 et 11 contiennent 7 et 5 ; on exécute LOAD 10, ADD 11. Que contient l’accumulateur ?', ['7', '5', '12', '35'], 2, 'LOAD charge 7, ADD ajoute 5 : 12.'],
            ['Un programme de 2 millions d’instructions, à 1 cycle par instruction, sur un processeur à 2 GHz, s’exécute en environ…', ['1 ms', '1 s', '1 µs', '10 ms'], 0, '2 × 10 puissance 6 cycles divisés par 2 × 10 puissance 9 cycles par seconde donnent 10 puissance −3 s.'],
            ['L’architecture de Harvard sépare la mémoire d’instructions de celle des données.', ['Vrai', 'Faux'], 0, 'C’est sa caractéristique, par opposition à la mémoire unique de von Neumann.'],
            ['Une instruction est chargée à l’adresse 100 (instruction d’un mot, sans saut). Que vaut le PC après le chargement ?', ['99', '100', '101', '0'], 2, 'Le PC est incrémenté pour pointer l’instruction suivante.'],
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
