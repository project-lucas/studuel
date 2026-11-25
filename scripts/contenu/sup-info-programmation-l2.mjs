// PROGRAMMATION — L2 INFO (licence d’informatique, 2e année).
// Matière `info-programmation`, classe « L2 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.
// Dans le code C cité, l’étoile du pointeur est écrite ∗ (le caractère * est réservé au gras).

const brut = {
  slug: 'info-programmation',
  nom: 'Programmation',

  titreMigration: 'PROGRAMMATION L2 INFO — OBJETS, HÉRITAGE ET POLYMORPHISME, LANGAGE C, TESTS UNITAIRES (4 chapitres)',

  motif: `Contenu de la matière info-programmation de la licence d’informatique,
deuxième année (classe « L2 info »).

Quatre chapitres : la programmation orientée objet (classes et objets) ; l’héritage et le
polymorphisme ; le langage C (pointeurs et mémoire) ; les tests unitaires. Chaque chapitre :
une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La programmation orientée objet : classes et objets',
          axe: 'Programmation — 2e année',
          lecon: {
            titre: 'Regrouper données et comportements dans des objets',
            cours: `La **programmation orientée objet** (POO) organise un programme autour d’**objets** qui regroupent des **données** (les attributs) et des **comportements** (les méthodes). Une **classe** est le plan de fabrication ; un **objet**, ou **instance**, est un exemplaire construit à partir de ce plan. Chaque instance possède ses propres valeurs d’attributs.

## Définir une classe en Python
Le mot-clé **class** introduit la classe. La méthode spéciale **__init__** est le **constructeur** : elle s’exécute à la création de l’instance et y range les attributs. Le premier paramètre de toute méthode d’instance, par convention **self**, désigne l’objet sur lequel la méthode est appelée ; Python le fournit automatiquement : **c.depot(50)** équivaut à **CompteBancaire.depot(c, 50)**.

Quelques méthodes spéciales (« méthodes magiques ») :
| Méthode | Déclenchée par | Rôle |
| __init__ | CompteBancaire(100) | initialiser l’instance |
| __str__ | print(c), str(c) | texte lisible par l’utilisateur |
| __repr__ | représentation en console | texte non ambigu, pour le développeur |
| __eq__ | a == b | comparaison de contenu |
| __len__ | len(c) | taille de l’objet |

Sans **__eq__**, deux objets distincts de même contenu ne sont **pas** égaux : la comparaison porte alors sur l’identité.

## Attributs d’instance et attributs de classe
Un attribut créé par **self.solde = ...** appartient à **l’instance**. Un attribut défini directement dans le corps de la classe est un **attribut de classe**, partagé par toutes les instances : il sert par exemple de compteur ou de constante.

Une **méthode de classe** (décorateur **@classmethod**) reçoit la classe (**cls**) et sert souvent de constructeur alternatif. Une **méthode statique** (**@staticmethod**) ne reçoit ni l’instance ni la classe : c’est une fonction rangée dans la classe par commodité.

## L’encapsulation
L’**encapsulation** cache le fonctionnement interne et expose une interface. Python n’a pas de mot-clé « privé » : une **convention** réserve les noms commençant par un tiret bas (**_solde**) à l’usage interne. Le décorateur **@property** présente une méthode comme un attribut, en lecture et éventuellement en écriture contrôlée : on peut valider une valeur sans changer la syntaxe des appelants.

## Références et mutabilité
Une variable contient une **référence** vers l’objet. Après **b = a**, les deux noms désignent le **même** objet : modifier l’un modifie l’autre. Autre piège classique : une valeur par défaut mutable dans une signature (**def __init__(self, items=[])**) est créée **une seule fois** et partagée par toutes les instances ; on écrit plutôt **items=None** et l’on crée la liste dans le corps.

> Une bonne classe garantit ses **invariants** : le constructeur les établit, chaque méthode les conserve. Un solde ne devient jamais négatif si les seules voies de modification le vérifient.

!> L’erreur classique : oublier **self** devant un attribut. Écrire **solde = 0** dans le constructeur crée une variable locale qui disparaît à la fin de l’appel, et non un attribut de l’objet.

## Cas pratique
*Situation.* On définit une classe **CompteBancaire** avec un attribut de classe **nb_comptes** initialisé à 0, un constructeur **__init__(self, solde)** qui enregistre le solde et ajoute 1 à **CompteBancaire.nb_comptes**, une méthode **depot(self, m)** qui ajoute m au solde, et une méthode **retrait(self, m)** qui lève **ValueError** si m dépasse le solde, sinon le diminue de m. On exécute : **a = CompteBancaire(100)**, **b = CompteBancaire(40)**, **a.depot(50)**, **c = a**, **c.retrait(30)**.

*Analyse.* Deux instances ont été créées : **nb_comptes** vaut 2. Après le dépôt, a.solde vaut 150. L’instruction **c = a** ne copie pas l’objet : c et a désignent la même instance. Le retrait de 30 donne un solde de 120, lisible par **a.solde** comme par **c.solde**. Le solde de b est resté à 40 : les attributs d’instance sont indépendants. Un appel **b.retrait(100)** lèverait **ValueError**, car 100 dépasse 40.

*Conclusion.* a.solde = c.solde = 120, b.solde = 40, nb_comptes = 2. La classe protège son invariant (pas de solde négatif) dans une seule méthode, et l’alias c rappelle qu’en Python les affectations copient des références, non des objets.`,
          },
          questions: [
            ['À quoi sert le paramètre self dans une méthode d’instance Python ?', ['Il désigne l’instance sur laquelle la méthode est appelée', 'Il désigne la classe', 'Il remplace le constructeur', 'Il rend la méthode privée'], 0, 'Python passe automatiquement l’objet en premier argument : c.depot(50) équivaut à CompteBancaire.depot(c, 50).'],
            ['Quand la méthode __init__ s’exécute-t-elle ?', ['À chaque appel de méthode', 'À la création d’une instance', 'À la suppression de l’objet', 'À l’import du module'], 1, 'C’est le constructeur : elle initialise l’instance fraîchement créée.'],
            ['On exécute a = Point(1, 2), b = a, b.x = 9. Que vaut a.x ?', ['1', '2', '9', 'Une erreur'], 2, 'b = a copie la référence : a et b désignent le même objet, donc a.x vaut aussi 9.'],
            ['Que renvoie a == b pour deux instances distinctes de même contenu, si la classe ne définit pas __eq__ ?', ['True', 'False', 'Une TypeError', 'None'], 1, 'Par défaut, == compare l’identité des objets, pas leur contenu.'],
            ['Combien d’instances ont été créées si nb_comptes (attribut de classe incrémenté dans __init__) vaut 3 ?', ['3', '0', '1', 'On ne peut pas le savoir'], 0, 'Chaque appel de __init__ ajoute 1 au compteur partagé : trois instances ont été créées.'],
            ['Quel décorateur transforme une méthode en attribut accessible sans parenthèses ?', ['@staticmethod', '@classmethod', '@property', '@self'], 2, '@property permet un accès par c.solde tout en exécutant du code, par exemple de validation.'],
            ['Quel est le problème de def __init__(self, items=[]) ?', ['La liste par défaut est créée une seule fois et partagée entre les instances', 'La syntaxe est invalide', 'La liste est toujours vide', 'Il manque self'], 0, 'La valeur par défaut est évaluée à la définition de la fonction : toutes les instances modifient la même liste.'],
            ['Quel est le rôle de la méthode spéciale __str__ ?', ['Comparer deux objets', 'Fournir le texte affiché par print', 'Supprimer l’objet', 'Créer un attribut de classe'], 1, 'print(objet) et str(objet) appellent __str__ pour obtenir une description lisible.'],
            ['Dans le constructeur, on écrit solde = 0 au lieu de self.solde = 0. Que se passe-t-il ?', ['L’instance reçoit un attribut solde', 'Une variable locale est créée et disparaît à la fin du constructeur', 'Une erreur de syntaxe est signalée', 'L’attribut devient un attribut de classe'], 1, 'Sans self, l’affectation ne crée qu’une variable locale : l’objet n’a pas d’attribut solde.'],
            ['Une méthode de classe (@classmethod) reçoit en premier paramètre…', ['L’instance', 'La classe (cls)', 'Rien', 'Le module'], 1, 'Elle travaille sur la classe elle-même, souvent comme constructeur alternatif.'],
            ['En Python, un attribut dont le nom commence par un tiret bas est strictement inaccessible depuis l’extérieur.', ['Vrai', 'Faux'], 1, 'C’est seulement une convention indiquant un usage interne : le langage n’interdit pas l’accès.'],
            ['Pourquoi vérifier le solde dans la méthode retrait plutôt que dans le code appelant ?', ['Pour que la classe garantisse son invariant en un seul endroit', 'Pour accélérer le programme', 'Parce que Python l’impose', 'Pour éviter d’écrire __init__'], 0, 'L’encapsulation concentre les règles de validité dans la classe, qui reste cohérente quel que soit l’appelant.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’héritage et le polymorphisme',
          axe: 'Programmation — 2e année',
          lecon: {
            titre: 'Spécialiser une classe et traiter des objets variés de façon uniforme',
            cours: `L’**héritage** permet de définir une classe **fille** (ou sous-classe) à partir d’une classe **mère** (ou superclasse) : la fille reçoit les attributs et méthodes de la mère et peut en ajouter ou les modifier. En Python, on écrit **class Carre(Rectangle):**. Il traduit une relation « **est un** » : un carré est un rectangle.

## Hériter, redéfinir, appeler la mère
Une méthode de la fille de même nom qu’une méthode de la mère la **redéfinit** (« override » en anglais). Pour réutiliser le comportement de la mère, la fille appelle **super()**. Le cas le plus courant est le constructeur : **super().__init__(...)** initialise la partie héritée. Si la fille définit son propre **__init__** sans appeler celui de la mère, les attributs de la mère ne sont **pas créés** : l’accès provoque une **AttributeError**.

## Le polymorphisme
Le **polymorphisme** désigne le fait qu’un même appel de méthode produise un comportement adapté au type réel de l’objet. Dans une liste de formes, **f.aire()** s’exécute différemment pour un rectangle et pour un triangle, sans test de type dans le code appelant. Python pratique aussi le **typage canard** (« duck typing ») : un objet convient dès qu’il possède la méthode attendue, indépendamment de sa classe. Le polymorphisme permet d’ajouter une nouvelle classe sans modifier le code qui utilise les formes.

## Les fonctions de contrôle de type
- **isinstance(x, C)** est vrai si x est une instance de C **ou d’une sous-classe** de C : **isinstance(Carre(5), Rectangle)** renvoie True.
- **issubclass(A, B)** teste la parenté entre classes.
- **type(x) == C** n’accepte que la classe exacte.

## Classes abstraites
Une **classe abstraite** ne doit pas être instanciée : elle impose un contrat que ses filles remplissent. Avec le module **abc**, on dérive de **ABC** et l’on marque les méthodes à fournir avec **@abstractmethod**. Instancier la classe, ou une fille qui n’a pas défini toutes les méthodes abstraites, lève une **TypeError**.

## Héritage multiple et ordre de résolution
Python autorise **class D(B, C):**. Lorsqu’une méthode existe dans plusieurs ancêtres, l’**ordre de résolution des méthodes** (MRO) fixe la recherche, de gauche à droite en respectant la hiérarchie. Si B et C héritent de A, **D.__mro__** est D, B, C, A, object. Un appel de **super()** suit cet ordre, ce qui permet à chaque classe d’être initialisée une seule fois.

## Composition ou héritage ?
L’héritage n’est justifié que pour une vraie relation « est un » respectant le **principe de substitution de Liskov** : partout où l’on attend la mère, la fille doit pouvoir être utilisée sans surprise. Pour une relation « **a un** » (une voiture a un moteur), on préfère la **composition** : la voiture possède un attribut qui référence un objet Moteur. La composition est plus souple, car on remplace une pièce sans bouleverser une hiérarchie.

> Hériter, c’est réutiliser et spécialiser ; composer, c’est assembler. Le critère décisif est la phrase « est un » contre « a un ».

!> L’erreur classique : faire hériter une classe d’une autre uniquement pour récupérer une méthode pratique. Une Pile qui hérite de list expose aussi des opérations (insertion au milieu) qui trahissent le contrat d’une pile.

## Cas pratique
*Situation.* On définit une classe **Forme** avec une méthode **aire(self)** qui renvoie 0. La classe **Rectangle(Forme)** a pour attributs largeur et hauteur et redéfinit **aire** en renvoyant leur produit. La classe **Carre(Rectangle)** a un constructeur **__init__(self, c)** qui appelle **super().__init__(c, c)**. La classe **Triangle(Forme)** a une base b et une hauteur h et renvoie b multiplié par h, divisé par 2. Que vaut la somme des aires de **[Rectangle(3, 4), Carre(5), Triangle(6, 4)]** ?

*Analyse.* Le rectangle a pour aire 3 × 4 = 12. Le carré utilise l’**aire héritée** de Rectangle avec largeur et hauteur égales à 5 : 25. Le triangle redéfinit **aire** : 6 × 4 / 2 = 12. La boucle qui additionne les **f.aire()** ne teste jamais le type : chaque objet choisit sa méthode.

*Conclusion.* La somme vaut 12 + 25 + 12 = **49**. Ajouter une classe Cercle ne demanderait aucune modification de la boucle : c’est l’avantage du polymorphisme. Notons que Carre réutilise Rectangle par héritage, alors que Rectangle et Triangle ne partagent que le contrat défini par Forme.`,
          },
          questions: [
            ['Dans class Carre(Rectangle), quelle relation exprime l’héritage ?', ['« a un »', '« est un »', '« utilise un »', '« contient plusieurs »'], 1, 'L’héritage modélise la spécialisation : un carré est un rectangle.'],
            ['À quoi sert super().__init__(c, c) dans le constructeur d’une classe fille ?', ['À créer une nouvelle classe', 'À initialiser la partie héritée de la classe mère', 'À supprimer l’objet', 'À rendre la classe abstraite'], 1, 'On délègue à la mère l’initialisation des attributs qu’elle gère.'],
            ['Que se passe-t-il si le __init__ de la fille n’appelle pas celui de la mère et que l’on lit un attribut défini par la mère ?', ['L’attribut vaut None', 'Une AttributeError est levée', 'Python appelle automatiquement __init__ de la mère', 'L’attribut vaut 0'], 1, 'Les attributs de la mère ne sont créés que par son constructeur : sans appel, ils n’existent pas.'],
            ['Que renvoie isinstance(Carre(5), Rectangle), Carre étant fille de Rectangle ?', ['True', 'False', 'Une erreur', 'None'], 0, 'isinstance accepte les instances des sous-classes.'],
            ['Que renvoie type(Carre(5)) == Rectangle ?', ['True', 'False', 'Une erreur', 'None'], 1, 'type donne la classe exacte, ici Carre, qui n’est pas égale à Rectangle.'],
            ['Quel est le polymorphisme dans une boucle for f in formes: total = total + f.aire() ?', ['Le même appel s’exécute selon le type réel de chaque objet', 'Les formes sont triées', 'Tous les objets ont la même aire', 'Les attributs sont copiés'], 0, 'Chaque objet fournit sa propre version de aire, sans test de type dans la boucle.'],
            ['Que lève l’instanciation d’une classe dérivée de ABC possédant une méthode @abstractmethod non redéfinie ?', ['ValueError', 'TypeError', 'AttributeError', 'Rien, l’objet est créé'], 1, 'Python refuse de créer une instance tant que toutes les méthodes abstraites ne sont pas implémentées.'],
            ['Avec class A, class B(A), class C(A) et class D(B, C), quel est l’ordre de résolution de D ?', ['D, A, B, C, object', 'D, B, A, C, object', 'D, B, C, A, object', 'D, C, B, A, object'], 2, 'Le MRO suit les parents de gauche à droite en plaçant la classe commune A après tous ses descendants.'],
            ['Une voiture possède un moteur. Quelle conception est la plus adaptée ?', ['La composition : la voiture a un attribut moteur', 'Voiture hérite de Moteur', 'Moteur hérite de Voiture', 'Une classe abstraite sans attribut'], 0, 'La relation est « a un » : on compose plutôt qu’on n’hérite.'],
            ['Que désigne le typage canard ?', ['Un objet convient s’il possède les méthodes attendues, quelle que soit sa classe', 'Un typage obligatoire des variables', 'Une conversion automatique en chaîne', 'Un héritage multiple interdit'], 0, 'Python ne vérifie pas la classe mais la présence des méthodes utilisées.'],
            ['Redéfinir une méthode dans la classe fille signifie…', ['La supprimer de la mère', 'Fournir dans la fille une version de même nom qui remplace celle de la mère pour ses instances', 'Créer un attribut de classe', 'Empêcher l’héritage'], 1, 'La recherche de méthode part de la classe réelle de l’objet : la version de la fille l’emporte.'],
            ['Avec Forme.aire renvoyant 0, quel est le résultat de la somme des aires de Rectangle(2, 5) et Triangle(4, 3), en supposant la redéfinition de aire dans chaque classe ?', ['16', '6', '10', '4'], 0, 'Le rectangle vaut 2 × 5 = 10 et le triangle 4 × 3 / 2 = 6, soit 16.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le langage C : pointeurs et mémoire',
          axe: 'Programmation — 2e année',
          lecon: {
            titre: 'Adresses, pointeurs et gestion manuelle de la mémoire',
            cours: `Le **C** est un langage **compilé** et **typé statiquement** proche de la machine. Il rend explicite ce que Python cache : la mémoire. Le compilateur (par exemple **gcc**) traduit le programme en code machine ; la fonction **main** est le point d’entrée. Chaque type occupe un nombre d’octets que donne **sizeof** : sur la plupart des plateformes actuelles, un **char** occupe 1 octet, un **int** 4 octets, un **double** 8 octets et un pointeur 8 octets (sur un système 64 bits).

## Adresses et pointeurs
Chaque variable est rangée en mémoire à une **adresse**. L’opérateur **&** donne l’adresse d’une variable. Un **pointeur** est une variable qui contient une adresse. On le déclare avec une étoile : **int ∗p = &x;** (dans ce cours, l’étoile est écrite ∗). Le **déréférencement** **∗p** désigne la valeur située à l’adresse contenue dans p : après **int x = 5; int ∗p = &x;**, l’instruction **∗p = 9;** modifie x, qui vaut alors 9. Le pointeur spécial **NULL** (adresse 0) signifie « ne pointe sur rien » ; déréférencer NULL provoque un plantage.

## Le passage par valeur
En C, les arguments sont **toujours copiés** : **void f(int a) { a = 10; }** appelée par **f(x)** ne change pas x. Pour qu’une fonction modifie la variable de l’appelant, on lui passe son **adresse** : **void echanger(int ∗a, int ∗b)** échange les contenus de deux variables, et l’on appelle **echanger(&u, &v)**.

## Tableaux et arithmétique des pointeurs
Un tableau **int t[5]** occupe 5 cases contiguës. Le nom **t** se comporte comme l’adresse de la première case. L’**arithmétique des pointeurs** tient compte de la taille du type : **p + 1** désigne l’adresse suivante **d’un élément**, soit sizeof(int) octets plus loin pour un pointeur sur int. L’écriture **t[i]** équivaut à **∗(t + i)**. Le C ne **vérifie pas les bornes** : lire ou écrire **t[5]** dans un tableau de 5 éléments est un **comportement indéfini** (plantage, corruption silencieuse, faille de sécurité).

Une **chaîne** est un tableau de **char** terminé par le caractère de **code 0**. La chaîne "abc" occupe donc **4 octets**, et sa longueur (celle que compte **strlen**) est 3.

## Les zones de la mémoire
- La **pile** contient les variables locales et les paramètres ; chaque appel y ajoute un cadre, libéré automatiquement au retour.
- Le **tas** contient la mémoire allouée **à la demande** : **malloc(n)** réserve n octets et renvoie leur adresse (ou NULL si l’allocation échoue) ; **free(p)** la libère. Pour 10 entiers : **malloc(10 × sizeof(int))** (la multiplication est écrite × dans ce cours).
- Le segment de **données** contient les variables globales et statiques, qui vivent pendant tout le programme.

## Les erreurs classiques de mémoire
| Erreur | Description |
| Fuite mémoire | un bloc alloué par malloc n’est jamais libéré |
| Pointeur pendant | utilisation d’un pointeur après free, ou vers une variable locale disparue |
| Double libération | free appelé deux fois sur la même adresse |
| Dépassement de tampon | écriture au-delà de la taille d’un tableau |

Après **free(p)**, on écrit **p = NULL** pour éviter un pointeur pendant. Chaque malloc doit correspondre à exactement un free.

> En C, la mémoire est une responsabilité du programmeur : celui qui alloue libère, et celui qui indexe vérifie les bornes. Des outils comme **valgrind** détectent fuites et accès invalides.

!> L’erreur classique : renvoyer l’adresse d’une variable locale. Au retour de la fonction, son cadre sur la pile est libéré : le pointeur est pendant.

## Cas pratique
*Situation.* Soit **int t[5] = {10, 20, 30, 40, 50};** rangé à l’adresse 1000 (un int occupe 4 octets), puis **int ∗p = t;**.

*Analyse.* p contient 1000 et **∗p** vaut 10. L’expression **p + 2** vaut 1000 + 2 × 4 = 1008 : c’est l’adresse de t[2], et **∗(p + 2)** vaut 30. Après **p++**, p vaut 1004 et **∗p** vaut 20. Écrire **∗(p + 2) = 99** (p pointant alors sur t[1]) modifie t[3] et donne le tableau 10, 20, 30, 99, 50.

*Conclusion.* L’arithmétique des pointeurs avance par éléments, non par octets, et c’est elle qui rend t[i] et ∗(t + i) équivalents. Le programme respecte les bornes ; **∗(p + 5)** à partir de t aurait lu la case située après le tableau, comportement indéfini.`,
          },
          questions: [
            ['Après int x = 5; int ∗p = &x; ∗p = 9;, que vaut x ?', ['5', '9', 'L’adresse de x', 'Une erreur'], 1, 'p contient l’adresse de x : écrire dans ∗p modifie x.'],
            ['Que fait l’opérateur & appliqué à une variable ?', ['Il donne la valeur de la variable', 'Il donne l’adresse de la variable', 'Il libère la variable', 'Il copie la variable'], 1, '&x est l’adresse mémoire de x, que l’on range dans un pointeur.'],
            ['Après void f(int a) { a = 10; } et l’appel f(x) avec x valant 3, que vaut x ?', ['10', '3', '13', 'Une erreur'], 1, 'Les arguments sont passés par valeur : f modifie une copie.'],
            ['Si t est un tableau d’entiers de 4 octets à l’adresse 2000 et p = t, quelle est la valeur de p + 3 ?', ['2003', '2012', '2008', '2016'], 1, 'L’arithmétique des pointeurs avance par éléments : 2000 + 3 × 4 = 2012.'],
            ['Combien d’octets occupe la chaîne "abc" (terminateur compris) ?', ['3', '4', '5', '6'], 1, 'Trois caractères plus le caractère nul final : 4 octets.'],
            ['Que renvoie malloc en cas d’échec de l’allocation ?', ['0 octet alloué sans erreur', 'NULL', 'L’adresse de la pile', 'Il arrête le programme'], 1, 'On doit tester le résultat de malloc avant de l’utiliser.'],
            ['Que se passe-t-il si l’on appelle malloc sans jamais appeler free sur le bloc obtenu ?', ['Une fuite mémoire', 'Une erreur de compilation', 'Un double free', 'Rien, le bloc est libéré automatiquement'], 0, 'Le bloc reste réservé jusqu’à la fin du programme, sans plus de moyen de le libérer s’il est perdu.'],
            ['Où sont stockées les variables locales d’une fonction ?', ['Sur le tas', 'Sur la pile', 'Dans un fichier', 'Dans le segment de code'], 1, 'Chaque appel crée un cadre sur la pile, libéré au retour de la fonction.'],
            ['Que provoque la lecture de t[5] dans un tableau int t[5] ?', ['Une exception levée automatiquement', 'Un comportement indéfini', 'La valeur 0 garantie', 'Un agrandissement du tableau'], 1, 'Le C ne vérifie pas les bornes : le résultat n’est pas défini par le langage.'],
            ['t[i] est équivalent à…', ['∗(t + i)', '&(t + i)', 't + i', '∗t + i'], 0, 'L’indexation est définie par l’arithmétique des pointeurs suivie d’un déréférencement.'],
            ['Après free(p), le pointeur p reste valide et utilisable.', ['Vrai', 'Faux'], 1, 'Il contient encore l’ancienne adresse mais la zone est libérée : le déréférencer est une erreur (pointeur pendant).'],
            ['Pourquoi renvoyer l’adresse d’une variable locale est-il une erreur ?', ['Parce que la variable disparaît au retour de la fonction, laissant un pointeur pendant', 'Parce que le C interdit de renvoyer des pointeurs', 'Parce que l’adresse change à chaque exécution', 'Parce que la variable devient constante'], 0, 'Le cadre de la pile est libéré : l’adresse renvoyée ne désigne plus rien de valide.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les tests unitaires',
          axe: 'Programmation — 2e année',
          lecon: {
            titre: 'Vérifier automatiquement le comportement de chaque unité de code',
            cours: `Un **test unitaire** est un petit programme qui vérifie automatiquement le comportement d’une **unité** de code (une fonction, une méthode, une classe), de façon **isolée** du reste du système. Il exécute l’unité sur des entrées choisies et compare le résultat à une valeur **attendue**. Écrire des tests protège contre les **régressions** : en modifiant le code, on relance les tests et l’on détecte immédiatement ce qui a cessé de fonctionner.

## Structure d’un test : arranger, agir, vérifier
Un test se lit en trois temps (« Arrange, Act, Assert ») : **préparer** les données, **appeler** l’unité testée, puis **vérifier** le résultat par une **assertion**. Un test réussit si aucune assertion n’échoue ; il échoue sinon, et le rapport indique la valeur obtenue et la valeur attendue.

## Les outils en Python
- **unittest** (bibliothèque standard) : les tests sont des méthodes commençant par **test_** d’une classe dérivée de **unittest.TestCase**. On vérifie avec **assertEqual(a, b)**, **assertTrue(x)**, **assertRaises(ValueError)**, etc. Les méthodes **setUp** et **tearDown** préparent et nettoient avant et après chaque test.
- **pytest** (bibliothèque externe très répandue) : les tests sont de simples fonctions **test_...** avec l’instruction **assert**. Les **fixtures** fournissent des ressources partagées et **pytest.mark.parametrize** exécute un même test pour plusieurs jeux de données. Pour tester une exception : **pytest.raises(ValueError)**.

## Que tester ?
Un bon jeu de tests couvre :
- les **cas nominaux** (le fonctionnement habituel) ;
- les **cas limites** : valeur nulle, liste vide, borne minimale ou maximale, un seul élément ;
- les **cas d’erreur** : entrée invalide qui doit lever une exception ;
- les **bogues déjà rencontrés**, pour qu’ils ne reviennent pas.

La **partition en classes d’équivalence** regroupe les entrées qui doivent donner un comportement semblable et teste un représentant par classe, plus les valeurs aux frontières, là où se glissent les erreurs d’un cran (**<** au lieu de **<=**).

## Qualités d’un bon test
Un test doit être **rapide**, **indépendant** des autres (l’ordre d’exécution ne compte pas), **répétable** (même résultat à chaque exécution), **auto-vérifiant** (il conclut seul) et **lisible**. Il ne dépend ni d’Internet, ni de l’heure, ni du hasard sans contrôle.

## Isoler l’unité : les doubles de test
Quand l’unité dépend d’un service lent ou imprévisible (base de données, API distante), on le remplace par un **double** : un **faux objet** ou **mock** (**unittest.mock**) qui renvoie des valeurs prévues et enregistre les appels reçus. Le test devient déterministe et rapide.

## Couverture et méthode
La **couverture de code** (outil **coverage**) mesure la part des lignes ou des branches exécutées par les tests. Elle repère le code jamais testé, mais **100 % de couverture ne prouve pas l’absence de bogue** : une ligne exécutée n’est pas forcément vérifiée. Le **développement piloté par les tests** (TDD) suit le cycle **rouge** (écrire un test qui échoue), **vert** (écrire le code minimal qui le fait passer), **refactorisation** (nettoyer en gardant le vert). On distingue enfin les tests **unitaires**, nombreux et rapides, les tests d’**intégration**, qui vérifient la coopération de plusieurs modules, et les tests **de bout en bout**, plus rares et plus lents (pyramide des tests).

> Un test qui n’a jamais échoué n’a jamais prouvé qu’il détecte quelque chose : on vérifie qu’il devient rouge quand le code est cassé.

!> L’erreur classique : écrire des tests qui dépendent les uns des autres ou d’un état partagé. Un test réussit seul puis échoue dans la suite, ou l’inverse, et plus personne ne fait confiance au rapport.

## Cas pratique
*Situation.* On teste la fonction **bissextile(a)**, qui renvoie True si l’année a est bissextile : divisible par 4, sauf les années séculaires, qui doivent l’être par 400. Une première version écrit simplement **a % 4 == 0**.

*Analyse.* On choisit un test par classe d’équivalence : 2024 (divisible par 4, non séculaire) attend True ; 2023 (non divisible par 4) attend False ; 1900 (séculaire non divisible par 400) attend False ; 2000 (séculaire divisible par 400) attend True. Avec la première version, 2024, 2023 et 2000 réussissent, mais 1900 **échoue** : la fonction renvoie True. Le test, de type parametrize, désigne précisément le cas oublié. On corrige par **a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)** : les quatre tests passent, et 2100 (False) confirme la règle.

*Conclusion.* Les quatre cas ont été choisis aux **frontières** de la règle plutôt qu’au hasard : un seul test sur 2024 aurait laissé passer la mauvaise version, malgré une couverture de 100 % des lignes. La qualité d’une suite de tests tient à la pertinence des cas, pas seulement à leur nombre.`,
          },
          questions: [
            ['Qu’est-ce qu’un test unitaire ?', ['Un test de toute l’application dans un navigateur', 'Une vérification automatique d’une petite unité de code, de façon isolée', 'Une relecture du code par un collègue', 'Un test de performance sous forte charge'], 1, 'Il appelle une fonction ou une méthode et compare le résultat à une valeur attendue.'],
            ['Dans unittest, quel préfixe doit porter le nom d’une méthode de test ?', ['check_', 'test_', 'run_', 'assert_'], 1, 'Le chargeur de tests ne découvre que les méthodes dont le nom commence par test.'],
            ['Quelle assertion vérifie en pytest que f(2) vaut 4 ?', ['assert f(2) == 4', 'assertTrue(f(2), 4)', 'check f(2) = 4', 'return f(2) == 4'], 0, 'pytest réécrit l’instruction assert et affiche les valeurs en cas d’échec.'],
            ['Quelles entrées sont particulièrement utiles à tester pour une fonction qui calcule le maximum d’une liste ?', ['Seulement une grande liste aléatoire', 'La liste vide, un seul élément, des doublons, des valeurs négatives', 'Uniquement des listes triées', 'Aucune, le maximum est évident'], 1, 'Les cas limites révèlent la plupart des erreurs : la liste vide demande un comportement défini.'],
            ['Pourquoi un test doit-il être indépendant des autres ?', ['Pour que l’ordre d’exécution ne change pas le résultat', 'Pour être plus long', 'Pour partager une base de données commune', 'Pour éviter les assertions'], 0, 'Des tests couplés donnent des résultats instables et des diagnostics trompeurs.'],
            ['À quoi sert un mock ?', ['À remplacer une dépendance par un faux objet contrôlé', 'À compiler plus vite', 'À mesurer la couverture', 'À chiffrer les données'], 0, 'Il rend le test déterministe et rapide en évitant un service réel (réseau, base de données).'],
            ['Que signifie le cycle rouge, vert, refactorisation du TDD ?', ['Écrire un test qui échoue, faire passer le test avec le code minimal, puis nettoyer', 'Écrire le code, puis les tests, puis la documentation', 'Compiler, exécuter, déployer', 'Tester en rouge puis arrêter au premier échec'], 0, 'Le test précède le code : on obtient un code toujours couvert par un test.'],
            ['Un programme atteint 100 % de couverture de lignes. Que peut-on en conclure ?', ['Qu’il ne contient aucun bogue', 'Que chaque ligne a été exécutée par les tests, sans garantie que les résultats soient bien vérifiés', 'Que tous les cas limites sont testés', 'Que les tests sont rapides'], 1, 'La couverture mesure l’exécution, pas la pertinence des assertions.'],
            ['Dans le cas pratique, quelle année met en échec la version a % 4 == 0 de bissextile ?', ['2024', '2023', '1900', '2000'], 2, '1900 est divisible par 4 mais, séculaire non divisible par 400, n’est pas bissextile : la version simple renvoie à tort True.'],
            ['Quelle valeur de bissextile attend-on pour 2100 ?', ['True', 'False', 'None', 'Une exception'], 1, '2100 est un multiple de 100 sans être multiple de 400 : l’année n’est pas bissextile.'],
            ['Un test de régression sert à vérifier qu’une modification n’a pas cassé un comportement déjà correct.', ['Vrai', 'Faux'], 0, 'Relancer la suite après chaque changement détecte les régressions.'],
            ['Dans la pyramide des tests, quels tests doivent être les plus nombreux ?', ['Les tests de bout en bout', 'Les tests unitaires', 'Les tests manuels', 'Les tests de charge'], 1, 'Ils sont rapides, précis et peu coûteux ; les tests lents et larges sont plus rares.'],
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
