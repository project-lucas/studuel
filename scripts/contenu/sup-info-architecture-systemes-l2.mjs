// ARCHITECTURE ET SYSTÈMES D’EXPLOITATION — L2 INFO (licence d’informatique, 2e année).
// Matière `info-architecture-systemes`, classe « L2 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.
// Pas de signe dollar ni de joker étoile dans les commandes citées : on les décrit avec des mots.

const brut = {
  slug: 'info-architecture-systemes',
  nom: 'Architecture et systèmes d’exploitation',

  titreMigration: 'ARCHITECTURE ET SYSTÈMES L2 INFO — PROCESSEUR ET ASSEMBLEUR, HIÉRARCHIE MÉMOIRE, PROCESSUS ET ORDONNANCEMENT, SHELL UNIX (4 chapitres)',

  motif: `Contenu de la matière info-architecture-systemes de la licence d’informatique,
deuxième année (classe « L2 info »).

Quatre chapitres : le processeur et l’assembleur ; la hiérarchie mémoire et le cache ; les
processus et l’ordonnancement ; le shell et les commandes Unix. Chaque chapitre : une leçon
rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le processeur et l’assembleur',
          axe: 'Architecture et systèmes — 2e année',
          lecon: {
            titre: 'Du programme au cycle d’instruction',
            cours: `Le **processeur** (CPU) exécute les instructions d’un programme stockées en mémoire. Il comprend une **unité arithmétique et logique** (UAL), qui calcule, une **unité de contrôle**, qui séquence les opérations, et des **registres**, mémoires minuscules et ultra-rapides à l’intérieur de la puce.

## Les registres essentiels
| Registre | Rôle |
| Compteur ordinal (PC) | adresse de la prochaine instruction à exécuter |
| Registre d’instruction (IR) | instruction en cours de traitement |
| Pointeur de pile (SP) | adresse du sommet de la pile |
| Registres généraux | données et résultats intermédiaires |
| Registre d’état (drapeaux) | résultat de la dernière opération : zéro (Z), négatif (N), retenue (C), débordement (O) |

## Le cycle d’instruction
Le processeur répète sans fin trois phases : **chercher** (lire en mémoire l’instruction à l’adresse du PC, puis avancer le PC), **décoder** (identifier l’opération et ses opérandes) et **exécuter** (calculer, accéder à la mémoire, modifier le PC dans le cas d’un saut). Un **saut** n’est rien d’autre qu’une écriture dans le PC.

## Le langage d’assemblage
Un programme en **assembleur** est la forme lisible du **langage machine** : chaque ligne correspond à une instruction. Il dépend de l’architecture (x86, ARM, RISC-V…) ; un programme assembleur n’est pas portable. La syntaxe utilisée ici est simplifiée, avec la **destination à gauche**.
| Instruction | Effet |
| MOV AX, 5 | AX reçoit 5 (opérande **immédiat**) |
| MOV AX, BX | AX reçoit le contenu de BX (adressage **registre**) |
| ADD AX, CX | AX reçoit AX + CX |
| CMP AX, BX | compare, positionne les drapeaux sans stocker de résultat |
| JMP étiquette | saut inconditionnel |
| JE, JNE, JL, JNZ | sauts conditionnels selon les drapeaux (égal, différent, inférieur, non nul) |
| PUSH, POP | empile, dépile (le SP décroît à l’empilement sur x86) |
| CALL, RET | appel de sous-programme (empile l’adresse de retour), retour |

Les **modes d’adressage** précisent où se trouve l’opérande : **immédiat** (dans l’instruction), **registre**, **direct** (adresse écrite dans l’instruction), **indirect** (l’adresse est dans un registre). Les structures de haut niveau (conditions, boucles) se traduisent par des comparaisons suivies de sauts conditionnels.

## CISC et RISC
Les architectures **CISC** (x86) offrent beaucoup d’instructions complexes, de tailles variables, pouvant accéder directement à la mémoire. Les architectures **RISC** (ARM, RISC-V) ont un jeu réduit d’instructions simples, de taille fixe, avec accès à la mémoire seulement par des instructions **charger** et **ranger** (architecture load/store), ce qui facilite le **pipeline**.

## Performance
Le **pipeline** découpe l’exécution en étages (par exemple cinq : chercher, décoder, exécuter, accéder à la mémoire, écrire) pour traiter plusieurs instructions à la fois. Idéalement, n instructions demandent **k + n − 1 cycles** pour k étages, contre k × n sans pipeline. Les **aléas** (dépendance de données, saut conditionnel mal prédit) provoquent des bulles. Le temps d’exécution vaut **nombre d’instructions × CPI ÷ fréquence**, où le CPI est le nombre moyen de cycles par instruction.

> Le processeur ne comprend ni boucle ni fonction : il ne connaît que des instructions simples, des registres, la mémoire et des sauts.

!> L’erreur classique : confondre MOV AX, 5 (valeur 5 placée dans AX) avec un accès à l’adresse 5 de la mémoire, qui relève du mode direct.

## Cas pratique
*Situation.* Soit ce programme : **MOV AX, 0** ; **MOV CX, 4** ; puis, après l’étiquette **boucle** : **ADD AX, CX** ; **DEC CX** (décrémente CX et positionne Z) ; **JNZ boucle** (saute si CX n’est pas nul). Quelle valeur contient AX à la fin, et combien d’instructions sont exécutées ?

*Analyse.* Tour 1 : AX = 0 + 4 = 4, CX devient 3, saut. Tour 2 : AX = 7, CX = 2. Tour 3 : AX = 9, CX = 1. Tour 4 : AX = 10, CX = 0, le saut n’est pas pris. Les deux initialisations s’exécutent une fois, les trois instructions de la boucle quatre fois : 2 + 4 × 3 = 14 instructions.

*Conclusion.* AX vaut **10** (la somme 4 + 3 + 2 + 1) en 14 instructions. Avec 3 GHz et un CPI de 1,5, un programme de 2 milliards d’instructions dure 2 milliards × 1,5 ÷ 3 milliards = 1 seconde : le temps dépend à la fois du nombre d’instructions, du CPI et de la fréquence.`,
          },
          questions: [
            ['Que contient le compteur ordinal (PC) ?', ['L’adresse de la prochaine instruction à exécuter', 'Le résultat de la dernière opération', 'L’adresse du sommet de la pile', 'Le nombre d’instructions déjà exécutées'], 0, 'Le PC désigne l’instruction suivante ; un saut consiste à y écrire une nouvelle adresse.'],
            ['Quelles sont les trois phases du cycle d’instruction ?', ['Compiler, lier, exécuter', 'Chercher, décoder, exécuter', 'Lire, écrire, effacer', 'Charger, sauvegarder, quitter'], 1, 'Le processeur lit l’instruction, l’identifie, puis la réalise, en boucle.'],
            ['Après MOV AX, 0 ; MOV CX, 4 puis la boucle ADD AX, CX ; DEC CX ; JNZ boucle, que vaut AX à la fin ?', ['4', '10', '6', '24'], 1, 'AX accumule 4, 3, 2 puis 1 : 4 + 3 + 2 + 1 = 10.'],
            ['Combien d’instructions sont exécutées par le programme précédent ?', ['6', '8', '12', '14'], 3, 'Deux initialisations plus trois instructions répétées quatre fois : 2 + 12 = 14.'],
            ['Quel est l’effet de CMP AX, BX suivi de JE étiquette ?', ['AX reçoit BX', 'Saut vers l’étiquette si AX est égal à BX', 'Saut si AX est supérieur à BX', 'Échange de AX et BX'], 1, 'CMP positionne les drapeaux (notamment Z) et JE saute quand ils indiquent l’égalité.'],
            ['Un programme de 2 milliards d’instructions, de CPI 1,5, tourne sur un processeur à 3 GHz. Quel est son temps d’exécution ?', ['0,5 s', '1 s', '2 s', '3 s'], 1, 'Temps = 2 milliards × 1,5 ÷ 3 milliards de cycles par seconde = 1 s.'],
            ['Dans un pipeline idéal à 5 étages, combien de cycles faut-il pour exécuter 100 instructions ?', ['500', '104', '100', '105'], 1, 'k + n − 1 = 5 + 100 − 1 = 104 cycles, contre 500 sans pipeline.'],
            ['Sur x86, que fait PUSH AX ?', ['Il augmente SP et copie AX', 'Il diminue SP puis écrit AX au sommet de la pile', 'Il vide AX', 'Il saute à l’adresse contenue dans AX'], 1, 'La pile croît vers les adresses basses : SP est diminué avant d’y écrire la valeur.'],
            ['Dans MOV AX, 5, quel est le mode d’adressage de l’opérande source ?', ['Direct', 'Indirect', 'Immédiat', 'Registre'], 2, 'La valeur 5 est contenue dans l’instruction elle-même.'],
            ['Quelle caractéristique est typique d’une architecture RISC ?', ['Instructions de taille variable et accès mémoire dans toutes les instructions', 'Jeu d’instructions réduit et simple, mémoire accessible seulement par charger et ranger', 'Absence de registres', 'Absence de pipeline'], 1, 'Cette simplicité rend le pipeline plus efficace.'],
            ['Un programme en assembleur x86 s’exécute à l’identique sur un processeur ARM.', ['Vrai', 'Faux'], 1, 'L’assembleur correspond au jeu d’instructions d’une architecture précise : il n’est pas portable.'],
            ['Que fait l’instruction CALL ?', ['Elle empile l’adresse de retour puis saute au sous-programme', 'Elle arrête le programme', 'Elle copie le PC dans AX sans sauter', 'Elle vide la pile'], 0, 'RET dépile cette adresse et la replace dans le PC.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La hiérarchie mémoire et le cache',
          axe: 'Architecture et systèmes — 2e année',
          lecon: {
            titre: 'Concilier vitesse, capacité et coût',
            cours: `Une mémoire à la fois grande, rapide et bon marché n’existe pas. Les ordinateurs empilent donc plusieurs niveaux : plus on s’éloigne du processeur, plus la mémoire est **vaste et lente**.

## Les niveaux et leurs ordres de grandeur
| Niveau | Capacité typique | Temps d’accès (ordre de grandeur) |
| Registres | quelques centaines d’octets | moins d’une nanoseconde |
| Cache L1 | dizaines de Kio | environ 1 ns |
| Cache L2 | centaines de Kio à quelques Mio | quelques ns |
| Cache L3 | plusieurs Mio à dizaines de Mio | dizaines de ns |
| Mémoire vive (RAM) | gigaoctets | environ 100 ns |
| SSD | centaines de gigaoctets | environ 100 µs |
| Disque dur | téraoctets | environ 10 ms |

La RAM est environ cent fois plus lente que le cache L1 : sans cache, le processeur passerait l’essentiel de son temps à attendre.

## La localité
Les caches fonctionnent parce que les programmes sont **localisés** :
- **localité temporelle** : une donnée utilisée récemment sera probablement réutilisée bientôt (variable de boucle) ;
- **localité spatiale** : si une adresse est accédée, ses voisines le seront probablement (parcours d’un tableau).

Le cache stocke donc des **lignes** (ou blocs) de plusieurs octets, typiquement **64 octets** : lire un octet charge toute sa ligne.

## Succès et échec
Un **succès** (hit) signifie que la donnée est dans le cache ; un **échec** (miss) oblige à aller la chercher au niveau inférieur. Avec un taux de succès h, un temps d’accès au cache tc et un temps d’accès à la mémoire tm, le **temps d’accès moyen** vaut **h × tc + (1 − h) × tm**. On distingue les échecs **obligatoires** (première référence), de **capacité** (le cache est trop petit) et de **conflit** (deux adresses se disputent la même place).

## Organisation du cache
Une adresse se décompose en trois champs : **étiquette** (tag), **index** et **déplacement** (offset). Le déplacement désigne l’octet dans la ligne ; l’index choisit l’emplacement dans le cache ; l’étiquette vérifie qu’il s’agit bien de la bonne ligne.
- **À correspondance directe** : chaque ligne mémoire n’a qu’un emplacement possible (index = numéro de ligne modulo nombre de lignes). Simple, mais source de conflits.
- **Totalement associatif** : une ligne peut aller n’importe où ; flexible mais coûteux à rechercher.
- **Associatif par ensembles** (n voies) : l’index désigne un ensemble de n emplacements, compromis le plus courant.

Quand un ensemble est plein, une **politique de remplacement** choisit la ligne évincée : **LRU** (la moins récemment utilisée), FIFO ou aléatoire.

## Politique d’écriture
En **écriture immédiate** (write-through), toute écriture va aussi en mémoire. En **écriture différée** (write-back), la donnée n’est écrite en mémoire que lorsque la ligne modifiée (marquée « sale ») est évincée : moins de trafic mémoire.

## Écrire du code favorable au cache
En C, une matrice est rangée **ligne par ligne**. Parcourir par lignes accède à des adresses contiguës (bonne localité spatiale) ; parcourir par colonnes saute d’une ligne entière à chaque accès et provoque beaucoup d’échecs : l’écart de vitesse peut dépasser un facteur 10.

> Le cache est invisible dans le langage de programmation mais pas dans les performances : deux programmes de même complexité en O peuvent différer fortement.

!> L’erreur classique : croire que le cache stocke des octets isolés. Il charge des lignes entières, d’où l’intérêt d’exploiter les voisins d’une donnée déjà lue.

## Cas pratique
*Situation.* Un cache à correspondance directe de 32 Kio, à lignes de 64 octets, sert des adresses de 32 bits. Décomposer l’adresse puis calculer le temps moyen si tc = 1 ns, tm = 100 ns et h = 95 %.

*Analyse.* Nombre de lignes : 32 768 ÷ 64 = 512, soit 2 puissance 9 : l’index compte **9 bits**. Une ligne de 64 octets, soit 2 puissance 6 : le déplacement compte **6 bits**. L’étiquette reçoit le reste : 32 − 9 − 6 = **17 bits**. Pour l’adresse 4100 : déplacement 4100 mod 64 = 4, numéro de ligne 4100 ÷ 64 = 64 (division entière), index 64 mod 512 = 64, étiquette 64 ÷ 512 = 0.

Temps moyen : 0,95 × 1 + 0,05 × 100 = 0,95 + 5 = 5,95 ns. Avec un taux de succès de 99 % : 0,99 + 1 = 1,99 ns.

*Conclusion.* Passer de 95 % à 99 % de succès divise presque par 3 le temps d’accès moyen : un échec coûte tellement plus cher qu’un succès que quelques points de taux de succès pèsent lourd.`,
          },
          questions: [
            ['Quel est l’ordre des mémoires du plus rapide au plus lent ?', ['RAM, cache L1, registres, disque', 'Registres, cache L1, RAM, disque', 'Cache L1, registres, disque, RAM', 'Registres, RAM, cache L1, disque'], 1, 'La vitesse décroît et la capacité croît en s’éloignant du processeur.'],
            ['Quel parcours illustre la localité spatiale ?', ['Relire sans cesse la même variable', 'Lire un tableau élément par élément dans l’ordre des indices', 'Lire des cases au hasard', 'Écrire dans un fichier'], 1, 'Les adresses voisines de celle qui vient d’être lue sont accédées juste après.'],
            ['Avec tc = 1 ns, tm = 100 ns et un taux de succès de 95 %, quel est le temps d’accès moyen ?', ['5,95 ns', '100 ns', '1 ns', '95 ns'], 0, '0,95 × 1 + 0,05 × 100 = 5,95 ns.'],
            ['Avec les mêmes temps et un taux de succès de 99 %, quel est le temps d’accès moyen ?', ['0,99 ns', '1,99 ns', '10 ns', '99 ns'], 1, '0,99 × 1 + 0,01 × 100 = 1,99 ns.'],
            ['Combien de lignes contient un cache de 32 Kio dont les lignes font 64 octets ?', ['64', '256', '512', '1 024'], 2, '32 768 ÷ 64 = 512.'],
            ['Combien de bits de déplacement faut-il pour des lignes de 64 octets ?', ['4', '6', '8', '64'], 1, '64 = 2 puissance 6 : il faut 6 bits pour désigner un octet dans la ligne.'],
            ['Pour un cache direct de 512 lignes de 64 octets avec des adresses de 32 bits, combien de bits compte l’étiquette ?', ['9', '15', '17', '23'], 2, '32 − 9 (index) − 6 (déplacement) = 17 bits.'],
            ['Pour l’adresse 4100 avec des lignes de 64 octets, quel est le déplacement dans la ligne ?', ['4', '64', '0', '100'], 0, '4100 = 64 × 64 + 4 : le déplacement est le reste, 4.'],
            ['Pourquoi parcourir une matrice C par colonnes est-il plus lent que par lignes ?', ['Le processeur ne sait pas lire les colonnes', 'La matrice est rangée ligne par ligne : le parcours par colonnes saute d’une ligne entière à chaque accès et perd la localité spatiale', 'Les colonnes sont stockées sur disque', 'Le compilateur refuse le parcours par colonnes'], 1, 'Chaque accès tombe dans une autre ligne de cache, d’où de nombreux échecs.'],
            ['Que fait une politique d’écriture différée (write-back) ?', ['Elle écrit toujours en mémoire immédiatement', 'Elle n’écrit en mémoire que lorsque la ligne modifiée est évincée', 'Elle ne conserve jamais les modifications', 'Elle désactive le cache'], 1, 'On réduit le trafic mémoire en regroupant plusieurs écritures sur la même ligne.'],
            ['Qu’est-ce qu’un échec de conflit ?', ['Deux adresses partageant le même emplacement s’évincent mutuellement alors que le cache n’est pas plein', 'La première lecture d’une donnée', 'Un cache trop petit pour tout contenir', 'Une panne de mémoire'], 0, 'C’est un défaut des caches à correspondance directe ou à peu de voies.'],
            ['La politique de remplacement LRU évince…', ['La ligne la plus récemment utilisée', 'La ligne la moins récemment utilisée', 'La ligne la plus grosse', 'Une ligne tirée au sort obligatoirement'], 1, 'Elle suppose qu’une donnée longtemps inutilisée a peu de chances de servir bientôt.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les processus et l’ordonnancement',
          axe: 'Architecture et systèmes — 2e année',
          lecon: {
            titre: 'Partager le processeur entre plusieurs programmes',
            cours: `Un **programme** est un fichier inerte contenant des instructions ; un **processus** est un programme **en cours d’exécution**, avec son espace mémoire, ses registres, ses fichiers ouverts et un identifiant (**PID**). Plusieurs processus coexistent grâce à l’**ordonnanceur** du système d’exploitation, qui décide à tout instant lequel utilise le processeur.

## Les états d’un processus
| État | Signification |
| Prêt | prêt à s’exécuter, attend le processeur |
| Élu (en exécution) | utilise actuellement le processeur |
| Bloqué | attend un événement (fin d’une entrée-sortie, signal) |
| Terminé | a fini, son statut peut être lu par son parent |

Les transitions : prêt vers élu (choix de l’ordonnanceur), élu vers prêt (**préemption**, quand le temps alloué est écoulé), élu vers bloqué (demande d’entrée-sortie), bloqué vers prêt (l’événement est arrivé). Le système conserve pour chaque processus un **bloc de contrôle** (PCB) : PID, état, registres sauvegardés, priorité, mémoire.

## Le changement de contexte
Passer d’un processus à un autre exige de **sauvegarder** les registres du premier dans son PCB, puis de **restaurer** ceux du second. Ce **changement de contexte** est un pur surcoût : aucune instruction utile n’est exécutée pendant ce temps.

## Processus et fils d’exécution
Un **fil d’exécution** (thread) est une suite d’instructions à l’intérieur d’un processus. Les threads d’un même processus **partagent** le même espace d’adressage (tas, données) mais ont chacun leur pile et leurs registres. Les processus, eux, sont isolés les uns des autres.

## Créer un processus sous Unix
L’appel **fork** duplique le processus appelant. Il renvoie **0 dans le processus fils** et le **PID du fils dans le père** (ou une valeur négative en cas d’échec). Deux processus poursuivent ensuite le même code. Le père peut attendre la fin du fils avec **wait**, et le fils peut se transformer en un autre programme avec la famille **exec**. Deux **fork** successifs, sans condition, produisent **4** processus ; n appels successifs en produisent 2 puissance n.

## Les algorithmes d’ordonnancement
Les critères d’évaluation sont le **temps d’attente** (temps passé à l’état prêt), le **temps de rotation** (de l’arrivée à la fin) et le **temps de réponse** (jusqu’à la première exécution).
- **FCFS** (premier arrivé, premier servi) : simple, sans préemption, mais un long processus retarde tous les suivants (**effet de convoi**).
- **SJF** (le plus court d’abord) : on élit le processus dont la durée est la plus courte ; il **minimise le temps d’attente moyen** quand tous les processus sont prêts, mais exige de connaître les durées.
- **Tourniquet** (Round Robin) : chaque processus reçoit tour à tour un **quantum** de temps ; s’il n’a pas fini, il retourne à la fin de la file. Un quantum trop petit multiplie les changements de contexte ; trop grand, il se rapproche de FCFS.
- **Priorités** : le processus de priorité la plus haute passe d’abord. Risque de **famine** (un processus de faible priorité n’est jamais élu), traité par le **vieillissement**, qui augmente progressivement la priorité de ceux qui attendent.

> L’ordonnancement n’augmente pas la quantité de travail accompli ; il choisit à qui la donner, donc la réactivité perçue.

!> L’erreur classique : confondre temps d’attente (temps passé prêt) et temps de rotation (attente plus exécution plus blocages).

## Cas pratique
*Situation.* Trois processus P1 (durée 6), P2 (durée 3) et P3 (durée 1) arrivent tous à l’instant 0, dans cet ordre. Comparer le temps d’attente moyen en FCFS, en SJF et en tourniquet de quantum 2.

*Analyse.* **FCFS** : P1 s’exécute de 0 à 6, P2 de 6 à 9, P3 de 9 à 10. Les attentes sont 0, 6 et 9, moyenne 15 ÷ 3 = **5**. **SJF** : P3 de 0 à 1, P2 de 1 à 4, P1 de 4 à 10. Attentes 4, 1 et 0, moyenne 5 ÷ 3, soit environ **1,67**. **Tourniquet, quantum 2** : P1 de 0 à 2 (reste 4), P2 de 2 à 4 (reste 1), P3 de 4 à 5 (terminé), P1 de 5 à 7 (reste 2), P2 de 7 à 8 (terminé), P1 de 8 à 10 (terminé). L’attente d’un processus vaut sa fin moins sa durée : 10 − 6 = 4, 8 − 3 = 5 et 5 − 1 = 4, moyenne 13 ÷ 3, soit environ **4,33**.

*Conclusion.* SJF donne la meilleure attente moyenne (environ 1,67), FCFS la plus mauvaise (5) à cause de l’effet de convoi, et le tourniquet (environ 4,33) assure une répartition équitable du processeur au prix de changements de contexte.`,
          },
          questions: [
            ['Quelle différence y a-t-il entre un programme et un processus ?', ['Aucune', 'Un processus est un programme en cours d’exécution, avec son état et sa mémoire', 'Un programme est plus rapide', 'Un processus n’existe que sur disque'], 1, 'Le programme est un fichier ; le processus est son exécution vivante.'],
            ['Quand un processus élu demande une lecture sur disque, dans quel état passe-t-il ?', ['Prêt', 'Terminé', 'Bloqué', 'Élu'], 2, 'Il attend la fin de l’entrée-sortie et libère le processeur.'],
            ['Que renvoie fork dans le processus fils ?', ['Le PID du père', '0', '1', 'Une valeur négative'], 1, 'Dans le père, fork renvoie le PID du fils : c’est ainsi que chaque processus se reconnaît.'],
            ['Combien de processus existent après deux fork successifs exécutés sans condition par un processus initial ?', ['2', '3', '4', '8'], 2, 'Le premier fork double (2), le second double encore chacun (4).'],
            ['Quel est le temps d’attente moyen en FCFS pour des durées 6, 3 et 1 arrivant ensemble dans cet ordre ?', ['5', '1,67', '3', '10'], 0, 'Les attentes sont 0, 6 et 9 : moyenne 15 ÷ 3 = 5.'],
            ['Quel est le temps d’attente moyen en SJF pour les mêmes processus ?', ['5', '3', 'Environ 1,67', '0'], 2, 'L’ordre P3, P2, P1 donne des attentes 0, 1 et 4 : moyenne 5 ÷ 3.'],
            ['En tourniquet de quantum 2 pour les durées 6, 3 et 1 (dans cet ordre, arrivée à 0), à quel instant P3 se termine-t-il ?', ['3', '5', '6', '10'], 1, 'P1 puis P2 prennent 2 unités chacun, puis P3 s’exécute de 4 à 5.'],
            ['SJF minimise le temps d’attente moyen lorsque tous les processus sont prêts.', ['Vrai', 'Faux'], 0, 'Servir les plus courts d’abord réduit le plus l’attente cumulée.'],
            ['Qu’est-ce que la famine ?', ['Un processus qui n’est jamais élu faute de priorité suffisante', 'Une panne de mémoire', 'Un quantum trop grand', 'Un processus qui consomme tout le processeur'], 0, 'Le vieillissement l’évite en faisant monter la priorité de ceux qui attendent.'],
            ['Pourquoi le changement de contexte est-il un surcoût ?', ['Il détruit les processus', 'Le système sauvegarde et restaure des registres sans exécuter d’instruction utile', 'Il augmente la mémoire', 'Il ralentit le disque'], 1, 'Plus on change de processus, plus le temps perdu en gestion augmente.'],
            ['Que partagent les threads d’un même processus ?', ['Leur pile', 'Leurs registres', 'L’espace d’adressage (tas et données)', 'Rien du tout'], 2, 'Chaque thread a sa pile et ses registres mais voit la même mémoire globale.'],
            ['Quel est l’inconvénient d’un quantum de tourniquet trop petit ?', ['Les processus ne s’exécutent jamais', 'Trop de changements de contexte, donc un surcoût élevé', 'L’effet de convoi', 'La famine'], 1, 'Chaque quantum écoulé coûte un changement de contexte : trop courts, ils dominent le temps utile.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Le shell et les commandes Unix',
          axe: 'Architecture et systèmes — 2e année',
          lecon: {
            titre: 'Piloter un système Unix en ligne de commande',
            cours: `Le **shell** est le programme qui lit les commandes saisies au clavier et les exécute (bash, zsh…). Il donne accès à toute la puissance d’Unix et se prête à l’automatisation par des **scripts**. Sous Unix, tout est organisé en **fichiers** dans une **arborescence** unique dont la racine est **/**.

## Se repérer dans l’arborescence
Un **chemin absolu** commence par **/** (par exemple **/home/lucas/doc**) ; un **chemin relatif** part du répertoire courant. Le point **.** désigne le répertoire courant, deux points **..** son parent, le tilde **~** le répertoire personnel. Depuis /home/lucas, **cd ../..** mène à /.
| Commande | Effet |
| pwd | affiche le répertoire courant |
| ls -l | liste détaillée (droits, propriétaire, taille, date) |
| cd rep | change de répertoire |
| mkdir rep | crée un répertoire |
| cp, mv | copie, déplace ou renomme |
| rm, rm -r | supprime un fichier, un répertoire et son contenu (sans corbeille) |
| cat, head, tail | affiche un fichier, ses premières ou dernières lignes |
| grep motif fichier | lignes contenant le motif (**-v** : celles qui ne le contiennent pas) |
| wc -l | compte les lignes |
| sort, uniq | trie, supprime les doublons **adjacents** |
| find | cherche des fichiers dans une arborescence |

## Les droits d’accès
**ls -l** affiche par exemple **-rwxr-xr--** : le premier caractère indique le type (tiret pour un fichier ordinaire, d pour un répertoire), puis trois groupes de trois droits pour le **propriétaire**, le **groupe** et les **autres**. Chaque droit vaut r (lecture, 4), w (écriture, 2) ou x (exécution, 1), additionnés en un chiffre octal. Ainsi **rwxr-xr--** se note **754** : 7 pour rwx, 5 pour r-x, 4 pour r--. Le droit **rw-r--r--** se note **644**. La commande **chmod 754 fichier** applique ces droits.

## Flux, redirections et tubes
Chaque commande dispose de trois flux : l’**entrée standard** (descripteur 0), la **sortie standard** (1) et la **sortie d’erreur** (2). Les **redirections** les détournent :
- **commande > fichier** écrit la sortie dans le fichier, en **écrasant** son contenu ;
- **commande >> fichier** **ajoute** à la fin ;
- **commande < fichier** lit l’entrée depuis le fichier ;
- **commande 2> erreurs.txt** redirige seulement les erreurs.

Le **tube** (symbole |) branche la sortie d’une commande sur l’entrée de la suivante. C’est la philosophie Unix : de petits outils, chacun fait une tâche, assemblés en chaîne. La commande **cat acces.log | grep ERREUR | wc -l** compte les lignes du fichier qui contiennent ERREUR.

## Codes de retour et enchaînement
Toute commande se termine avec un **code de retour** : **0** pour un succès, une autre valeur pour un échec. **cmd1 && cmd2** n’exécute cmd2 que si cmd1 a réussi ; **cmd1 || cmd2** n’exécute cmd2 que si cmd1 a échoué ; **cmd1 ; cmd2** exécute les deux dans tous les cas.

## Les processus depuis le shell
**ps** liste les processus, **commande &** lance en arrière-plan, **kill PID** envoie par défaut le signal **SIGTERM** (demande de terminaison), **kill -9 PID** le signal **SIGKILL** (arrêt forcé non interceptable) ; **Ctrl+C** envoie SIGINT au programme au premier plan. Le shell reconnaît aussi des jokers : l’étoile remplace une suite quelconque de caractères, le point d’interrogation un seul caractère ; c’est le shell qui les développe, avant de lancer la commande.

> Un tube est une chaîne de montage : chaque commande reçoit la sortie de la précédente et ne connaît rien du reste.

!> L’erreur classique : écrire **sort fichier > fichier**. Le shell vide le fichier avant de lancer sort, qui lit alors un fichier vide : les données sont perdues.

## Cas pratique
*Situation.* Un fichier **acces.log** contient une adresse IP par ligne. On veut les trois adresses les plus fréquentes avec leur nombre d’apparitions.

*Analyse.* La chaîne est : **sort acces.log | uniq -c | sort -rn | head -3**. Le premier **sort** regroupe les lignes identiques côte à côte, indispensable car **uniq** ne supprime que les doublons adjacents. **uniq -c** préfixe chaque ligne distincte de son nombre d’occurrences. **sort -rn** trie ce nombre en ordre numérique décroissant. **head -3** ne garde que les trois premières lignes. Pour conserver le résultat sans rien perdre à l’écran : **... > top3.txt**, ou **>>** pour ajouter à un fichier existant.

*Conclusion.* Quatre commandes élémentaires, aucune ne sachant faire seule le classement, répondent à la question en une ligne : c’est la force de la composition par tubes. On vérifie ensuite le code de retour (0) avant d’enchaîner avec **&&** une action qui dépend du résultat.`,
          },
          questions: [
            ['Que signifie le droit chmod 754 sur un fichier ?', ['rwxr-xr--', 'rwxrwxr--', 'rw-r-xr--', 'r-xr-xr--'], 0, '7 = rwx pour le propriétaire, 5 = r-x pour le groupe, 4 = r-- pour les autres.'],
            ['Quelle valeur octale correspond à rw-r--r-- ?', ['744', '644', '664', '640'], 1, 'rw- = 6, r-- = 4, r-- = 4 : 644.'],
            ['Quelle différence entre > et >> dans une redirection ?', ['Aucune', '> écrase le fichier, >> ajoute à la fin', '> ajoute, >> écrase', '> lit, >> écrit'], 1, 'Le simple chevron remplace le contenu, le double chevron le complète.'],
            ['Que fait cat acces.log | grep ERREUR | wc -l ?', ['Elle supprime les lignes ERREUR', 'Elle compte les lignes contenant ERREUR', 'Elle trie le fichier', 'Elle copie le fichier'], 1, 'cat envoie le fichier, grep filtre les lignes, wc -l compte celles qui restent.'],
            ['Quel code de retour indique le succès d’une commande ?', ['0', '1', '−1', '255'], 0, 'Toute autre valeur signale un échec ou une erreur particulière.'],
            ['Quand cmd2 est-elle exécutée dans cmd1 && cmd2 ?', ['Toujours', 'Seulement si cmd1 a échoué', 'Seulement si cmd1 a réussi', 'Jamais'], 2, 'L’opérateur && enchaîne sous condition de succès.'],
            ['Quel chemin est absolu ?', ['doc/notes.txt', '../notes.txt', '/home/lucas/notes.txt', './notes.txt'], 2, 'Un chemin absolu commence par la racine /.'],
            ['Depuis /home/lucas, où mène cd ../.. ?', ['/home', '/', '/home/lucas', '~'], 1, 'Un premier .. mène à /home, le second à la racine.'],
            ['Que fait grep -v ERREUR fichier ?', ['Affiche les lignes qui ne contiennent pas ERREUR', 'Affiche uniquement ERREUR', 'Supprime ERREUR du fichier', 'Compte les lignes ERREUR'], 0, 'L’option -v inverse la sélection.'],
            ['Pourquoi faut-il un sort avant uniq -c ?', ['uniq ne supprime que les lignes identiques adjacentes', 'uniq ne lit que des fichiers triés par date', 'sort accélère uniq sans changer le résultat', 'uniq refuse les fichiers non triés'], 0, 'Sans tri, des doublons séparés restent distincts dans le comptage.'],
            ['Quel descripteur désigne la sortie d’erreur dans 2> erreurs.txt ?', ['0', '1', '2', '3'], 2, 'Les descripteurs standard sont 0 (entrée), 1 (sortie) et 2 (erreur).'],
            ['kill PID, sans option, envoie par défaut un signal SIGKILL non interceptable.', ['Vrai', 'Faux'], 1, 'Le signal par défaut est SIGTERM, qui peut être intercepté ; SIGKILL s’obtient avec kill -9.'],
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
