// ARCHITECTURE ET SYSTÈMES D’EXPLOITATION — L3 INFO (licence d’informatique, 3e année).
// Matière `info-architecture-systemes`, classe « L3 info ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-architecture-systemes',
  nom: 'Architecture et systèmes d’exploitation',

  titreMigration: 'ARCHITECTURE ET SYSTÈMES L3 INFO — MÉMOIRE VIRTUELLE, SYSTÈMES DE FICHIERS, SYNCHRONISATION : VERROUS ET SÉMAPHORES (3 chapitres)',

  motif: `Contenu de la matière info-architecture-systemes de la licence d’informatique,
troisième année (classe « L3 info »).

Trois chapitres : la mémoire virtuelle ; les systèmes de fichiers ; la synchronisation (verrous
et sémaphores). Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La mémoire virtuelle',
          axe: 'Architecture et systèmes — 3e année',
          lecon: {
            titre: 'Pagination, traduction d’adresses et remplacement de pages',
            cours: `La **mémoire virtuelle** donne à chaque processus l’illusion de disposer d’un **espace d’adressage** privé, linéaire et vaste, indépendant de la mémoire physique réellement installée. Elle isole les processus les uns des autres, simplifie la compilation (chaque programme croit commencer à la même adresse) et permet d’exécuter des programmes dont la taille dépasse la mémoire vive. Elle repose sur la collaboration du matériel, la **MMU** (unité de gestion mémoire), et du système d’exploitation.

## La pagination
L’espace virtuel est découpé en **pages** de taille fixe (4 Kio, soit 4096 octets, dans la plupart des systèmes) ; la mémoire physique est découpée en **cadres** de même taille. Une **table des pages**, propre à chaque processus, associe chaque page à un cadre. Une adresse virtuelle se décompose en deux champs :
- le **numéro de page**, bits de poids fort, qui indexe la table ;
- le **déplacement** (offset), bits de poids faible, conservé tel quel dans le cadre.

Avec des pages de 2 puissance k octets, le déplacement occupe k bits. L’**entrée** de la table des pages contient le numéro de cadre et des bits de contrôle : **présence** (valid), **droits** (lecture, écriture, exécution), **modifiée** (dirty), **référencée**. Un accès interdit déclenche une faute de protection (le fameux « segmentation fault »).

Une table à un seul niveau est trop grosse : pour 32 bits et des pages de 4 Kio, il y a 2 puissance 20 pages, soit environ un million d’entrées par processus. On utilise donc des **tables à plusieurs niveaux** (deux, quatre ou cinq niveaux sur les processeurs 64 bits), dont seules les parties utiles sont allouées.

## Le TLB
Chaque accès mémoire exigerait un ou plusieurs accès supplémentaires à la table des pages. La MMU contient donc un petit cache matériel de traductions récentes, le **TLB** (Translation Lookaside Buffer). En cas de succès (TLB hit), la traduction est immédiate ; en cas d’échec (TLB miss), la table est parcourue puis le TLB est mis à jour. Un changement de processus exige de vider le TLB ou d’étiqueter ses entrées.

## Le défaut de page
Quand une page référencée n’est pas présente en mémoire (bit de présence à 0), la MMU lève une exception, le **défaut de page** (page fault). Le système : 1) vérifie que l’accès est légitime ; 2) cherche un cadre libre, ou en **libère un** en évacuant une page victime (écrite sur disque seulement si elle est modifiée) ; 3) charge la page demandée depuis le disque (fichier ou zone d’échange, le **swap**) ; 4) met à jour la table des pages ; 5) relance l’instruction fautive. Un accès disque étant des dizaines de milliers de fois plus lent qu’un accès à la RAM, il faut que les défauts restent rares.

## Les algorithmes de remplacement
| Algorithme | Principe | Remarque |
| Optimal (Belady) | évincer la page dont la prochaine utilisation est la plus lointaine | irréalisable, sert de référence |
| FIFO | évincer la plus ancienne page chargée | simple ; sujet à l’**anomalie de Belady** |
| LRU | évincer la page non utilisée depuis le plus longtemps | bon, mais coûteux ; approximé par l’algorithme de l’horloge |

L’**anomalie de Belady** désigne le fait que, avec FIFO, **augmenter le nombre de cadres peut augmenter le nombre de défauts de page**. LRU et l’algorithme optimal n’y sont pas sujets.

Si un processus n’a pas assez de cadres pour son **ensemble de travail** (les pages qu’il utilise activement), il provoque des défauts en chaîne et le système passe son temps à paginer : c’est l’**écroulement** (thrashing).

## Une technique utile : la copie sur écriture
Lors d’un **fork**, le système ne copie pas la mémoire du parent : parent et enfant partagent les mêmes cadres, marqués en lecture seule. À la première écriture, un défaut de protection déclenche la copie de la seule page concernée (**copy-on-write**).

> La mémoire virtuelle déplace le problème : on échange de la capacité contre une traduction à chaque accès, rendue acceptable par le TLB et la localité des programmes.

!> L’erreur classique : confondre une adresse virtuelle et une adresse physique. Deux processus utilisent les mêmes adresses virtuelles sans jamais interférer, car leurs tables des pages les envoient vers des cadres différents.

## Cas pratique
*Situation.* Pages de 4 Kio, adresses virtuelles de 32 bits. L’adresse virtuelle 0x00003A5C est accédée et la page 3 est associée au cadre 7. Quelle est l’adresse physique, et combien d’entrées compte la table des pages ?

*Analyse.* 4 Kio = 2 puissance 12 : le déplacement occupe 12 bits, soit les trois derniers chiffres hexadécimaux (A5C), et le numéro de page les 20 bits restants. Les chiffres de poids fort 00003 donnent la page 3, le déplacement vaut 0xA5C. La page 3 étant dans le cadre 7, l’adresse physique est 7 × 4096 + 0xA5C = 0x7000 + 0xA5C = 0x7A5C. Le nombre de pages virtuelles est 2 puissance 20 = 1 048 576.

*Conclusion.* L’adresse physique est **0x7A5C** et une table plate compterait **1 048 576 entrées**, soit 4 Mio avec 4 octets par entrée : c’est pourquoi on a recours à des tables à plusieurs niveaux.`,
          },
          questions: [
            ['Avec des pages de 4 Kio, combien de bits occupe le déplacement dans l’adresse virtuelle ?', ['10', '12', '16', '20'], 1, '4 Kio = 4096 = 2 puissance 12 octets : 12 bits désignent un octet dans la page.'],
            ['Avec des adresses de 32 bits et des pages de 4 Kio, combien de pages virtuelles un processus peut-il adresser ?', ['4096', '65 536', '1 048 576', '4 294 967 296'], 2, '32 − 12 = 20 bits de numéro de page, soit 2 puissance 20 pages.'],
            ['Pour l’adresse virtuelle 0x00003A5C (pages de 4 Kio), quel est le numéro de page ?', ['3', '0xA5C', '5', '0x3A'], 0, 'Les 12 derniers bits (A5C) sont le déplacement ; le reste, 0x00003, est le numéro de page.'],
            ['Si la page 3 est dans le cadre 7, quelle est l’adresse physique correspondant à 0x00003A5C ?', ['0x3A5C', '0x7A5C', '0x00A5C', '0x73A5C'], 1, 'On remplace le numéro de page par celui du cadre et l’on garde le déplacement : 0x7 puis A5C.'],
            ['À quoi sert le TLB ?', ['À stocker les fichiers', 'À mettre en cache les traductions d’adresses récentes', 'À chiffrer la mémoire', 'À augmenter la taille des pages'], 1, 'Il évite de parcourir la table des pages à chaque accès mémoire.'],
            ['Que se passe-t-il lors d’un défaut de page ?', ['Le processus est toujours tué', 'Le système charge la page manquante en mémoire puis relance l’instruction', 'L’ordinateur redémarre', 'La page est ignorée'], 1, 'Si l’accès est légitime, le système amène la page dans un cadre et reprend l’exécution.'],
            ['Avec FIFO et 3 cadres, combien de défauts de page pour la suite de références 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 ?', ['7', '8', '9', '12'], 2, 'Les accès 1, 2, 3, 4, 1, 2, 5, puis 3, 4 provoquent des défauts, tandis que 1, 2 puis 5 final sont déjà présents : 9 défauts.'],
            ['Avec FIFO et 4 cadres, la même suite donne 10 défauts. Comment nomme-t-on ce phénomène ?', ['Le thrashing', 'L’anomalie de Belady', 'La copie sur écriture', 'La fragmentation'], 1, 'Plus de cadres (4 au lieu de 3) provoque ici plus de défauts (10 au lieu de 9).'],
            ['Avec LRU et 3 cadres, combien de défauts pour la suite 1, 2, 3, 1, 4, 2 ?', ['4', '5', '6', '3'], 1, 'Défauts sur 1, 2, 3, 4 (qui évince 2) puis 2 (qui évince 3) : 5 défauts, et un seul succès pour le second 1.'],
            ['Que désigne l’écroulement (thrashing) ?', ['Une panne de disque', 'Un système qui passe l’essentiel de son temps à paginer faute de cadres pour les ensembles de travail', 'Un débordement de pile', 'Une mémoire saturée de fichiers'], 1, 'Les défauts de page se succèdent et très peu de travail utile est accompli.'],
            ['Que permet la copie sur écriture lors d’un fork ?', ['Partager les pages entre parent et enfant jusqu’à la première écriture', 'Copier toute la mémoire immédiatement', 'Supprimer le TLB', 'Interdire toute écriture'], 0, 'Seules les pages effectivement modifiées sont dupliquées, ce qui rend le fork peu coûteux.'],
            ['La mémoire virtuelle permet d’exécuter un programme dont la taille dépasse la mémoire vive.', ['Vrai', 'Faux'], 0, 'Seules les pages utilisées sont en RAM ; les autres résident sur le disque et sont chargées à la demande.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les systèmes de fichiers',
          axe: 'Architecture et systèmes — 3e année',
          lecon: {
            titre: 'Organiser, nommer et protéger les données sur disque',
            cours: `Un **système de fichiers** organise les données persistantes d’un support de stockage : il découpe le support en **blocs**, répartit les blocs entre les fichiers, mémorise les noms, les droits et les dates. Ext4 sous Linux, NTFS sous Windows, APFS sous macOS en sont des exemples. Un **système de fichiers virtuel** (VFS) offre aux programmes une interface unique (**open**, **read**, **write**, **close**) quel que soit le système sous-jacent ; un système de fichiers est rattaché à l’arborescence par une opération de **montage**.

## Fichiers, répertoires et inodes
Sous Unix, un **fichier** est décrit par un **inode** (nœud d’index) identifié par un numéro. L’inode contient les **métadonnées** : type, propriétaire, groupe, droits, taille, dates (accès, modification, changement), **nombre de liens**, et les **pointeurs vers les blocs de données**. Il ne contient **pas le nom** du fichier. Un **répertoire** est lui-même un fichier dont le contenu est une liste d’associations **nom → numéro d’inode**. Résoudre le chemin /home/lucas/notes.txt revient à lire successivement le répertoire racine, puis home, puis lucas, jusqu’à l’inode cherché.

## Liens physiques et symboliques
- Un **lien physique** (commande **ln**) est une nouvelle entrée de répertoire pointant vers le **même inode**. Le compteur de liens augmente. Le fichier n’est réellement effacé que lorsque ce compteur tombe à 0 (et qu’aucun processus ne l’ouvre) : **rm** retire seulement un nom. Un lien physique ne peut pas franchir les limites d’un système de fichiers.
- Un **lien symbolique** (**ln -s**) est un petit fichier contenant un **chemin**. Il peut viser un répertoire ou un autre système de fichiers ; si la cible disparaît, il devient un **lien pendant** (cassé).

## Allocation des blocs
| Méthode | Principe | Avantage | Inconvénient |
| Contiguë | blocs consécutifs | accès rapide, simple | fragmentation externe, taille à prévoir |
| Chaînée (FAT) | chaque bloc désigne le suivant | pas de fragmentation externe | accès direct lent |
| Indexée (inode) | table de pointeurs vers les blocs | accès direct, croissance facile | espace pour l’index |

L’inode classique d’Unix combine **12 pointeurs directs** et des pointeurs d’**indirection simple, double et triple** : un pointeur désigne un bloc qui contient lui-même des pointeurs. Avec des blocs de 4 Kio et des pointeurs de 4 octets, un bloc contient 4096 / 4 = **1024 pointeurs**. Les pointeurs directs couvrent 12 × 4 Kio = **48 Kio**, l’indirection simple 1024 × 4 Kio = **4 Mio**, la double 1024 × 1024 × 4 Kio = **4 Gio**. Cette hiérarchie rend l’accès rapide pour les petits fichiers (les plus nombreux) sans interdire les très gros.

La **fragmentation interne** vient de ce qu’un fichier occupe un nombre entier de blocs : un fichier de 5000 octets, avec des blocs de 4096 octets, en occupe 2, soit 8192 octets, et gaspille 3192 octets.

## Droits Unix
Chaque fichier a des droits de lecture (r, valeur 4), d’écriture (w, 2) et d’exécution (x, 1) pour le propriétaire, le groupe et les autres. La commande **chmod 754** attribue **rwx** au propriétaire (7 = 4 + 2 + 1), **r-x** au groupe (5 = 4 + 1) et **r--** aux autres (4).

## Cohérence et journalisation
Une panne au milieu d’une écriture peut laisser le système de fichiers incohérent (un bloc alloué mais sans inode, par exemple). Les systèmes modernes tiennent un **journal** : avant de modifier les structures, ils y consignent les opérations prévues. Après une panne, on rejoue ou on annule les opérations du journal, ce qui rend la remise en état beaucoup plus rapide qu’une vérification complète du disque (fsck).

> Le nom, l’inode et les blocs forment trois niveaux distincts : le répertoire relie un nom à un inode, l’inode relie un fichier à ses blocs.

!> L’erreur classique : croire que rm détruit les données. La commande retire un nom ; les blocs ne sont libérés que lorsque le dernier lien disparaît.

## Cas pratique
*Situation.* Un fichier de 10 Mio est stocké sur un système à inodes (blocs de 4 Kio, pointeurs de 4 octets, 12 pointeurs directs, une indirection simple, une indirection double). Combien de blocs de données, et combien de blocs d’index (hors inode) faut-il ?

*Analyse.* Blocs de données : 10 Mio / 4 Kio = 10 240 / 4 = 2560. Les 12 pointeurs directs en désignent 12. L’indirection simple, via un bloc de 1024 pointeurs, en désigne 1024 : il en reste 2560 − 12 − 1024 = 1524. Ils passent par l’indirection double : un bloc de premier niveau contient 1024 pointeurs vers des blocs de second niveau, qui désignent chacun jusqu’à 1024 blocs de données. Il faut donc 1524 / 1024, soit 2 blocs de second niveau (arrondi à l’entier supérieur).

*Conclusion.* Il faut **2560 blocs de données** et **4 blocs d’index** : 1 bloc d’indirection simple, 1 bloc d’indirection double de premier niveau et 2 de second niveau. L’index représente moins de 0,2 % de l’espace occupé.`,
          },
          questions: [
            ['Où le nom d’un fichier est-il stocké sous Unix ?', ['Dans l’inode', 'Dans le répertoire qui le contient', 'Dans le premier bloc de données', 'Dans le superbloc'], 1, 'Un répertoire associe des noms à des numéros d’inode ; l’inode ne contient pas le nom.'],
            ['Un fichier f a un seul lien. Après ln f g, quel est le compteur de liens de l’inode ?', ['0', '1', '2', '3'], 2, 'Il y a désormais deux noms, f et g, pour le même inode.'],
            ['Après ln f g puis rm f, que devient le contenu du fichier ?', ['Il est détruit', 'Il reste accessible par g', 'Il est déplacé dans la corbeille', 'Il devient un lien symbolique'], 1, 'Les blocs ne sont libérés que lorsque le compteur de liens tombe à 0 ; il vaut encore 1.'],
            ['Que devient un lien symbolique dont la cible a été supprimée ?', ['Il suit la cible dans la corbeille', 'Il devient un lien pendant (cassé)', 'Il est supprimé automatiquement', 'Il devient un lien physique'], 1, 'Il contient seulement un chemin : si la cible disparaît, il ne désigne plus rien.'],
            ['Que donne chmod 754 ?', ['rwxr-xr--', 'rwxrwxr-x', 'r-xr-xr--', 'rwxr--r--'], 0, '7 = rwx pour le propriétaire, 5 = r-x pour le groupe, 4 = r-- pour les autres.'],
            ['Avec des blocs de 4 Kio et des pointeurs de 4 octets, combien de pointeurs un bloc contient-il ?', ['512', '1024', '4096', '2048'], 1, '4096 octets divisés par 4 octets donnent 1024 pointeurs.'],
            ['Dans le cas pratique (fichier de 10 Mio), combien de blocs d’index faut-il, hors inode ?', ['2', '3', '4', '5'], 2, 'Un bloc d’indirection simple, un bloc d’indirection double de premier niveau et deux blocs de second niveau.'],
            ['Quelle taille de fichier les 12 pointeurs directs permettent-ils d’adresser avec des blocs de 4 Kio ?', ['4 Kio', '48 Kio', '4 Mio', '12 Mio'], 1, '12 × 4 Kio = 48 Kio.'],
            ['Combien de blocs de données occupe un fichier de 10 Mio avec des blocs de 4 Kio ?', ['1280', '2560', '5120', '10 240'], 1, '10 Mio = 10 240 Kio et 10 240 / 4 = 2560 blocs.'],
            ['Un fichier de 5000 octets est stocké dans des blocs de 4096 octets. Combien d’octets sont perdus par fragmentation interne ?', ['904', '3192', '4096', '0'], 1, 'Il occupe 2 blocs, soit 8192 octets : 8192 − 5000 = 3192.'],
            ['Quel est l’intérêt d’un système de fichiers journalisé ?', ['Rendre les accès plus rapides', 'Retrouver rapidement un état cohérent après une panne', 'Compresser les données', 'Augmenter la taille des blocs'], 1, 'Le journal permet de rejouer ou d’annuler les opérations interrompues, sans vérification complète du disque.'],
            ['Un lien physique peut relier deux fichiers situés sur des systèmes de fichiers différents.', ['Vrai', 'Faux'], 1, 'Un lien physique désigne un numéro d’inode, qui n’a de sens qu’au sein d’un même système de fichiers.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La synchronisation : verrous et sémaphores',
          axe: 'Architecture et systèmes — 3e année',
          lecon: {
            titre: 'Coordonner des processus qui partagent des ressources',
            cours: `Quand plusieurs processus ou fils d’exécution accèdent à des données partagées, l’ordre précis de leurs instructions influe sur le résultat : c’est le problème de la **synchronisation**. Une portion de code qui accède à une ressource partagée et qui ne doit pas être exécutée par plusieurs fils à la fois est une **section critique**.

## Les exigences d’une solution
Une solution correcte au problème de la section critique doit assurer :
- l’**exclusion mutuelle** : au plus un fil dans la section critique ;
- la **progression** : si aucun fil n’est dans la section et que certains veulent y entrer, la décision d’admission ne peut pas être retardée indéfiniment ;
- l’**attente bornée** : un fil qui demande l’accès l’obtient après un nombre borné de passages d’autres fils (pas de famine).

## Le matériel au service des verrous
Désactiver les interruptions ne fonctionne que sur un processeur. Sur les machines multiprocesseurs, on s’appuie sur des **instructions atomiques** : **test-and-set** (lire une valeur et la mettre à 1 en une seule opération indivisible) ou **compare-and-swap** (remplacer une valeur par une nouvelle seulement si elle vaut la valeur attendue). Un **verrou tournant** (spinlock) boucle activement jusqu’à obtenir le verrou : il gaspille du processeur mais évite un changement de contexte, ce qui convient aux sections **très courtes**. Un **mutex** classique **endort** le fil qui attend et le réveille à la libération.

## Les sémaphores
Un **sémaphore**, introduit par Dijkstra, est un entier positif ou nul manipulé uniquement par deux opérations atomiques :
- **P** (ou wait, acquire) : si la valeur est strictement positive, on la **décrémente** ; sinon le fil est **bloqué** jusqu’à ce qu’une valeur soit disponible ;
- **V** (ou signal, release) : on **incrémente** la valeur et l’on réveille éventuellement un fil bloqué.

Un sémaphore initialisé à **N** compte N exemplaires d’une ressource. Initialisé à **1**, c’est un **sémaphore binaire**, utilisable comme verrou d’exclusion mutuelle. À la différence d’un mutex, dont seul le propriétaire peut faire la libération, un sémaphore peut être signalé par un **autre** fil que celui qui l’a acquis : il sert donc aussi à **signaler un événement** d’un fil à un autre.

## Le producteur-consommateur
Un producteur dépose des éléments dans un tampon de capacité N et un consommateur les retire. Trois sémaphores suffisent :
- **vide**, initialisé à N : nombre de cases libres ;
- **plein**, initialisé à 0 : nombre de cases occupées ;
- **mutex**, initialisé à 1 : protège l’accès au tampon.

Le producteur fait P(vide), P(mutex), dépose, V(mutex), V(plein). Le consommateur fait P(plein), P(mutex), retire, V(mutex), V(vide). **L’ordre des opérations compte** : si le producteur faisait P(mutex) avant P(vide) et que le tampon était plein, il attendrait des cases libres en gardant le mutex, que le consommateur ne pourrait pas prendre pour en libérer : c’est un **interblocage**.

## Autres problèmes classiques et dangers
- Les **lecteurs-rédacteurs** : plusieurs lecteurs simultanés, mais un rédacteur seul ; les politiques de priorité peuvent causer la famine des uns ou des autres.
- Les **philosophes** : cinq philosophes, cinq fourchettes ; si tous prennent leur fourchette gauche en même temps, personne ne peut manger, d’où un interblocage.
- L’**inversion de priorité** : une tâche de haute priorité attend un verrou détenu par une tâche de basse priorité, elle-même préemptée par une tâche de priorité moyenne ; le problème de la sonde Mars Pathfinder en 1997 en est un cas célèbre, que résout l’**héritage de priorité**.
- Les **moniteurs** et **variables de condition** structurent la synchronisation au niveau du langage (le mot-clé **synchronized** de Java, par exemple).

> Un sémaphore est un compteur de ressources qui sait endormir et réveiller : bien manié, il exprime exclusion mutuelle et coordination avec les deux mêmes opérations.

!> L’erreur classique : écrire P et V dans le mauvais ordre, ou oublier un V sur un chemin d’erreur. Dans les deux cas, le programme se bloque, parfois seulement sous forte charge.

## Cas pratique
*Situation.* Un tampon a une capacité de 2 (vide = 2, plein = 0, mutex = 1). Un producteur dépose trois éléments d’affilée alors qu’aucun consommateur n’est actif. Que se passe-t-il, puis qu’advient-il quand un consommateur retire un élément ?

*Analyse.* Premier dépôt : P(vide) donne vide = 1 ; après le dépôt, plein = 1. Deuxième dépôt : vide = 0 et plein = 2. Au troisième dépôt, P(vide) trouve la valeur 0 : le producteur est **bloqué**, sans avoir pris le mutex. Le consommateur fait P(plein) (plein passe à 1), retire un élément sous mutex, puis V(vide) : vide passe à 1 et le producteur est réveillé.

*Conclusion.* Le producteur attend que le consommateur libère une case, puis dépose son troisième élément. Le choix de faire P(vide) **avant** P(mutex) a évité l’interblocage : le producteur bloqué ne détient aucune ressource dont le consommateur a besoin.`,
          },
          questions: [
            ['Quelles sont les trois exigences d’une solution au problème de la section critique ?', ['Exclusion mutuelle, progression, attente bornée', 'Vitesse, mémoire, fiabilité', 'Lecture, écriture, exécution', 'Création, destruction, copie'], 0, 'Ce sont les trois propriétés classiquement exigées d’un protocole d’accès à une section critique.'],
            ['Un sémaphore initialisé à 3 subit deux opérations P puis une opération V. Quelle est sa valeur ?', ['1', '2', '3', '0'], 1, '3 − 1 − 1 + 1 = 2.'],
            ['Quelle valeur initiale donne-t-on à un sémaphore pour réaliser l’exclusion mutuelle ?', ['0', '1', '2', 'La taille du tampon'], 1, 'Un sémaphore binaire à 1 laisse entrer un seul fil à la fois dans la section critique.'],
            ['Dans le cas pratique (capacité 2), que devient le producteur à son troisième dépôt sans consommateur ?', ['Il écrase le premier élément', 'Il est bloqué sur P(vide) car vide vaut 0', 'Il termine avec une erreur', 'Il prend le mutex et attend'], 1, 'Les deux cases sont occupées : P(vide) bloque jusqu’à ce qu’un consommateur fasse V(vide).'],
            ['Quelle opération matérielle sert à construire des verrous sur multiprocesseur ?', ['Test-and-set ou compare-and-swap', 'Le défaut de page', 'Le TLB', 'Le calcul du hachage'], 0, 'Ces instructions atomiques lisent et modifient une valeur sans qu’un autre processeur puisse s’intercaler.'],
            ['Quand un verrou tournant (spinlock) est-il approprié ?', ['Pour des sections critiques très longues', 'Pour des sections critiques très courtes sur multiprocesseur', 'Quand le fil doit dormir longtemps', 'Jamais'], 1, 'L’attente active évite un changement de contexte coûteux si le verrou est libéré très vite.'],
            ['Pour un tampon de capacité 5, quelle est la valeur initiale du sémaphore vide ?', ['0', '1', '5', '10'], 2, 'Il compte les cases libres, donc N = 5 au départ.'],
            ['Quelle est la valeur initiale du sémaphore plein dans le schéma producteur-consommateur ?', ['0', '1', 'N', 'N − 1'], 0, 'Au départ, aucune case n’est occupée.'],
            ['Que risque-t-il si le producteur fait P(mutex) avant P(vide) ?', ['Un interblocage si le tampon est plein', 'Rien du tout', 'Une division par zéro', 'Un tampon plus grand'], 0, 'Il attendrait une case libre en gardant le mutex dont le consommateur a besoin pour en libérer une.'],
            ['Qu’est-ce que l’inversion de priorité ?', ['Une tâche de haute priorité attend un verrou détenu par une tâche de basse priorité préemptée par une tâche de priorité moyenne', 'Un échange de deux processus', 'Une erreur de tri', 'L’inversion de l’ordre des verrous'], 0, 'La tâche de priorité moyenne retarde indirectement la tâche de haute priorité ; l’héritage de priorité y remédie.'],
            ['Dans le problème des cinq philosophes, quand l’interblocage survient-il ?', ['Quand tous prennent leur fourchette gauche en même temps', 'Quand un philosophe mange seul', 'Quand il y a six fourchettes', 'Jamais'], 0, 'Chacun détient une fourchette et attend celle de son voisin : attente circulaire.'],
            ['Un sémaphore peut être signalé (V) par un fil différent de celui qui a fait P.', ['Vrai', 'Faux'], 0, 'Contrairement à un mutex, il n’a pas de propriétaire : c’est ce qui permet de s’en servir pour signaler un événement.'],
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
