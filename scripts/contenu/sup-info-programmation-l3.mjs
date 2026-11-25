// PROGRAMMATION — L3 INFO (licence d’informatique, 3e année).
// Matière `info-programmation`, classe « L3 info ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-programmation',
  nom: 'Programmation',

  titreMigration: 'PROGRAMMATION L3 INFO — PROGRAMMATION FONCTIONNELLE, PROGRAMMATION CONCURRENTE, PATRONS DE CONCEPTION (3 chapitres)',

  motif: `Contenu de la matière info-programmation de la licence d’informatique,
troisième année (classe « L3 info »).

Trois chapitres : la programmation fonctionnelle ; la programmation concurrente ; les patrons
de conception. Les exemples sont en Python. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La programmation fonctionnelle',
          axe: 'Programmation — 3e année',
          lecon: {
            titre: 'Fonctions pures, ordre supérieur et immuabilité',
            cours: `La **programmation fonctionnelle** est un paradigme où le calcul consiste à **évaluer et composer des fonctions**, plutôt qu’à modifier un état au fil d’instructions. Les langages comme Haskell ou OCaml sont conçus pour elle ; Python, JavaScript ou Java en proposent les outils principaux. Ce chapitre en retient les idées, avec des exemples en Python.

## Fonctions pures et transparence référentielle
Une fonction est **pure** si deux conditions sont réunies : pour les mêmes arguments, elle renvoie toujours la même valeur ; elle ne produit aucun **effet de bord** (modifier une variable globale, un argument, un fichier, afficher à l’écran). Une expression est **référentiellement transparente** si on peut la remplacer par sa valeur sans changer le comportement du programme. Les fonctions pures sont faciles à tester, à raisonner et à exécuter en parallèle, car elles ne partagent aucun état.

## Fonctions de première classe et ordre supérieur
Les fonctions sont des valeurs comme les autres : on peut les stocker dans une variable, les passer en argument, les renvoyer. Une fonction qui prend ou renvoie une fonction est dite d’**ordre supérieur**. Les trois outils emblématiques :
| Outil | Rôle | Exemple |
| map | applique une fonction à chaque élément | list(map(lambda x: x + 1, [1, 2, 3])) donne [2, 3, 4] |
| filter | garde les éléments vérifiant un prédicat | list(filter(lambda x: x > 2, [1, 2, 3, 4])) donne [3, 4] |
| functools.reduce | replie la séquence en une seule valeur | reduce(lambda a, b: a ∗ b, [1, 2, 3, 4]) donne 24 |

Une **expression lambda** est une fonction anonyme réduite à une expression. Le repli de **reduce** est un repli **à gauche** : reduce(lambda a, b: a - b, [10, 3, 2]) calcule (10 - 3) - 2 = 5. Les **compréhensions** (**[x ∗ x for x in l if x % 2 == 0]**) expriment la même idée de façon plus lisible et sont préférées en Python.

## Fermetures et application partielle
Une **fermeture** (closure) est une fonction qui **capture** les variables de la portée dans laquelle elle a été définie et les conserve après la fin de cette portée. Exemple : **def compteur(): n = 0 ; def inc(): nonlocal n ; n += 1 ; return n ; return inc**. Chaque appel de **compteur()** produit une fonction avec son propre n ; les appels successifs de cette fonction renvoient 1, 2, 3…

L’**application partielle** fixe certains arguments d’une fonction pour en obtenir une plus spécialisée : **functools.partial(pow, 2)** est la fonction qui, appliquée à x, calcule pow(2, x). Le **currying** transforme une fonction de plusieurs arguments en une chaîne de fonctions à un argument.

## Immuabilité et structures de données
Un style fonctionnel privilégie les valeurs **immuables** : au lieu de modifier une liste, on en construit une nouvelle. En Python, les tuples, les chaînes et les **frozenset** sont immuables, alors que les listes et les dictionnaires ne le sont pas : **t = (1, 2, 3)** puis **t[0] = 9** lève une **TypeError**. La fonction **sorted** renvoie une nouvelle liste triée, tandis que la méthode **sort** trie sur place et renvoie None. L’immuabilité supprime toute une classe de bogues (modification involontaire d’un objet partagé) et simplifie la concurrence.

## Récursion et évaluation paresseuse
Sans boucle ni variable modifiée, on répète par **récursion**. Les langages fonctionnels optimisent la **récursion terminale** (appel récursif en dernière position) pour ne pas empiler de cadres ; **Python ne le fait pas**, et sa limite de profondeur par défaut (1000) provoque une **RecursionError** : on préfère une boucle ou un repli. Les **générateurs** (mot-clé **yield**) et les expressions génératrices produisent leurs valeurs **paresseusement**, une à la fois, sans construire toute la liste : **sum(x ∗ x for x in range(4))** vaut 0 + 1 + 4 + 9 = 14.

## Un style à doser
> Le paradigme fonctionnel n’interdit pas l’état, il le rend explicite : on isole le calcul pur et l’on repousse les effets (entrées-sorties, base de données) aux frontières du programme.

!> L’erreur classique : croire qu’une fonction est pure parce qu’elle renvoie une valeur. Si elle modifie son argument ou lit une variable globale qui change, elle ne l’est pas.

## Cas pratique
*Situation.* À partir de la liste [1, 2, 3, 4, 5, 6], calculer la somme des carrés des nombres pairs, d’abord par composition de map, filter et reduce, puis par compréhension.

*Analyse.* On filtre avec **lambda x: x % 2 == 0** : il reste [2, 4, 6]. On applique **lambda x: x ∗ x** : on obtient [4, 16, 36]. On replie avec **lambda a, b: a + b** : 4 + 16 = 20, puis 20 + 36 = 56. La version compréhension s’écrit **sum(x ∗ x for x in l if x % 2 == 0)**.

*Conclusion.* Le résultat est **56**. Aucune variable n’a été modifiée et la liste d’origine est intacte : chaque étape est une fonction pure, testable séparément, et l’on pourrait répartir le travail sur plusieurs processus sans précaution.`,
          },
          questions: [
            ['Quelle propriété caractérise une fonction pure ?', ['Elle est récursive', 'Elle renvoie toujours la même valeur pour les mêmes arguments et n’a aucun effet de bord', 'Elle n’a pas d’argument', 'Elle utilise uniquement des variables globales'], 1, 'Pureté = déterminisme par rapport aux arguments et absence d’effet de bord.'],
            ['Que renvoie list(map(lambda x: x + 1, [1, 2, 3])) ?', ['[1, 2, 3]', '[2, 3, 4]', '6', '[2, 3]'], 1, 'map applique la fonction à chaque élément : 1 + 1, 2 + 1, 3 + 1.'],
            ['Quelle valeur donne la somme des carrés des nombres pairs de [1, 2, 3, 4, 5, 6] ?', ['91', '56', '20', '36'], 1, 'Les pairs sont 2, 4, 6 ; leurs carrés 4, 16, 36 ont pour somme 56.'],
            ['Que renvoie functools.reduce(lambda a, b: a ∗ b, [1, 2, 3, 4]) ?', ['10', '24', '0', '[1, 2, 6, 24]'], 1, 'Le repli calcule 1 × 2 × 3 × 4 = 24.'],
            ['Que renvoie functools.reduce(lambda a, b: a - b, [10, 3, 2]) ?', ['5', '9', '-5', '15'], 0, 'Le repli est à gauche : (10 - 3) - 2 = 5.'],
            ['Qu’est-ce qu’une fermeture (closure) ?', ['Une fonction qui capture les variables de sa portée englobante', 'Une fonction sans paramètre', 'Une classe finale', 'Une boucle infinie'], 0, 'Elle conserve l’accès aux variables de la fonction qui l’a créée, même une fois celle-ci terminée.'],
            ['Avec c = compteur() défini comme dans le cours, que renvoie le troisième appel de c() ?', ['1', '2', '3', '0'], 2, 'La variable capturée n est incrémentée à chaque appel : 1, 2, puis 3.'],
            ['Que vaut functools.partial(pow, 2)(5) ?', ['10', '25', '7', '32'], 3, 'L’application partielle fixe le premier argument : pow(2, 5) = 32.'],
            ['Pourquoi une récursion très profonde échoue-t-elle en Python ?', ['La récursion est interdite', 'Python n’optimise pas la récursion terminale et limite la profondeur (1000 par défaut)', 'Les entiers sont limités à 32 bits', 'La mémoire est toujours de 1 Ko'], 1, 'Chaque appel empile un cadre ; au-delà de la limite, une RecursionError est levée.'],
            ['Que provoque t = (1, 2, 3) suivi de t[0] = 9 ?', ['t devient (9, 2, 3)', 'Une TypeError : un tuple est immuable', 'Une KeyError', 'Rien, l’instruction est ignorée'], 1, 'Les tuples ne supportent pas l’affectation d’un élément.'],
            ['Que vaut sum(x ∗ x for x in range(4)) ?', ['6', '14', '9', '30'], 1, 'Les carrés de 0, 1, 2, 3 sont 0, 1, 4, 9, de somme 14.'],
            ['La fonction sorted(l) trie la liste l sur place et la modifie.', ['Vrai', 'Faux'], 1, 'sorted renvoie une nouvelle liste ; c’est la méthode l.sort() qui trie sur place.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La programmation concurrente',
          axe: 'Programmation — 3e année',
          lecon: {
            titre: 'Fils d’exécution, verrous, interblocage et passage à l’échelle',
            cours: `La **programmation concurrente** consiste à structurer un programme en plusieurs **tâches** qui progressent de façon entremêlée. Il faut distinguer deux notions voisines : la **concurrence** (plusieurs tâches en cours, sans que leurs instructions s’exécutent forcément au même instant, par exemple sur un seul cœur) et le **parallélisme** (plusieurs tâches exécutées réellement **simultanément** sur plusieurs cœurs). On parallélise pour aller plus vite sur des calculs ; on rend concurrent pour ne pas rester bloqué pendant des attentes (réseau, disque).

## Fils d’exécution et processus
Un **processus** possède son propre espace mémoire ; les **fils d’exécution** (threads) d’un même processus **partagent** la mémoire. Ce partage rend la communication facile mais source de bogues. En Python, le module **threading** fournit les fils et **multiprocessing** les processus.

En CPython, le **verrou global de l’interpréteur** (**GIL**) n’autorise qu’**un seul fil à exécuter du bytecode Python à la fois**. Conséquence : les fils ne font pas progresser plus vite un calcul pur sur plusieurs cœurs, mais ils restent utiles pour les **entrées-sorties**, car le GIL est relâché pendant les attentes. Pour des calculs lourds, on utilise **multiprocessing** (un interpréteur et un GIL par processus). Le module **asyncio** propose une autre approche : un seul fil, une **boucle d’événements** et des **coroutines** (**async def**, **await**) qui cèdent le contrôle de façon coopérative aux points d’attente ; il convient aux nombreuses connexions réseau.

## Conditions de course et exclusion mutuelle
Une **condition de course** (race condition) survient quand le résultat dépend de l’ordre d’entrelacement des fils sur une ressource partagée. L’instruction **compteur += 1** n’est pas **atomique** : elle lit la valeur, l’incrémente puis la réécrit ; si deux fils lisent la même valeur avant d’écrire, une incrémentation est perdue. Deux fils qui incrémentent chacun un million de fois un compteur partagé sans protection peuvent donc finir avec **moins de 2 000 000**.

La parade est l’**exclusion mutuelle** : une **section critique** ne doit être exécutée que par un fil à la fois. On utilise un **verrou** : **with verrou: compteur += 1** acquiert le verrou à l’entrée et le libère à la sortie, même en cas d’exception. Pour faire communiquer des fils, la structure **queue.Queue**, déjà protégée par des verrous, implémente le schéma **producteur-consommateur**.

## L’interblocage
Un **interblocage** (deadlock) est une situation où des fils s’attendent mutuellement pour toujours. Il exige la réunion de quatre conditions (de **Coffman**) :
- **exclusion mutuelle** : une ressource n’est détenue que par un fil ;
- **détention et attente** : un fil garde une ressource en en attendant une autre ;
- **absence de préemption** : on ne peut pas retirer une ressource à un fil ;
- **attente circulaire** : une chaîne de fils où chacun attend une ressource détenue par le suivant.

Exemple : le fil 1 prend le verrou A puis demande B, pendant que le fil 2 a pris B et demande A. Pour **prévenir** un interblocage, il suffit de supprimer l’une des conditions ; la méthode la plus courante impose un **ordre global d’acquisition** des verrous (toujours A avant B), ce qui interdit l’attente circulaire. La **famine** est un problème voisin : un fil n’obtient jamais la ressource parce que d’autres passent toujours avant lui.

## La loi d’Amdahl
Si une fraction **p** d’un programme est parallélisable et que l’on dispose de **n** processeurs, l’**accélération** maximale est **1 / ((1 − p) + p / n)**. La partie séquentielle limite le gain : même avec une infinité de processeurs, l’accélération ne dépasse pas **1 / (1 − p)**.

> La concurrence ne coûte pas cher à écrire mais cher à déboguer : un bogue de course ne se reproduit pas à la demande. Mieux vaut minimiser l’état partagé que multiplier les verrous.

!> L’erreur classique : croire que le GIL rend sûr tout code multifil. Il n’empêche pas qu’un fil soit interrompu entre la lecture et l’écriture d’une variable : compteur += 1 reste non atomique.

## Cas pratique
*Situation.* Un traitement est parallélisable à 80 % (p = 0,8). Quelle accélération attendre sur 4 processeurs ? Quelle est la limite théorique ?

*Analyse.* Avec n = 4 : 1 / ((1 − 0,8) + 0,8 / 4) = 1 / (0,2 + 0,2) = 1 / 0,4 = 2,5. La limite est 1 / (1 − 0,8) = 1 / 0,2 = 5.

*Conclusion.* Quatre processeurs apportent une accélération de **2,5** et non de 4, et aucun nombre de processeurs ne dépassera **5**. Avant d’ajouter des machines, il faut donc réduire la part séquentielle (accès disque, verrous, phase de fusion), qui devient le véritable goulot d’étranglement.`,
          },
          questions: [
            ['Quelle est la différence entre concurrence et parallélisme ?', ['Aucune, ce sont des synonymes', 'La concurrence structure des tâches entremêlées, le parallélisme les exécute réellement en même temps', 'Le parallélisme n’existe que sur un seul cœur', 'La concurrence exige plusieurs ordinateurs'], 1, 'On peut avoir de la concurrence sur un seul cœur ; le parallélisme demande plusieurs unités d’exécution.'],
            ['Qu’appelle-t-on une condition de course ?', ['Un algorithme de tri rapide', 'Un résultat qui dépend de l’ordre d’entrelacement des fils sur une ressource partagée', 'Une boucle infinie', 'Une erreur de syntaxe'], 1, 'Le comportement n’est plus déterministe : il varie d’une exécution à l’autre.'],
            ['Pourquoi compteur += 1 n’est-il pas sûr entre plusieurs fils ?', ['Il est atomique donc sûr', 'Il se décompose en lecture, calcul et écriture, qui peuvent s’entrelacer', 'Il plante toujours', 'Il utilise un entier trop grand'], 1, 'Deux fils peuvent lire la même valeur avant d’écrire : une incrémentation est perdue.'],
            ['À quoi sert l’instruction with verrou: autour d’une section critique ?', ['À accélérer le code', 'À garantir qu’un seul fil à la fois exécute le bloc, et à libérer le verrou même en cas d’exception', 'À créer un nouveau processus', 'À copier la mémoire'], 1, 'Le gestionnaire de contexte acquiert le verrou à l’entrée et le relâche toujours à la sortie.'],
            ['Laquelle n’est pas une condition de Coffman pour l’interblocage ?', ['Exclusion mutuelle', 'Détention et attente', 'Attente circulaire', 'Ordonnancement équitable'], 3, 'Les quatre conditions sont : exclusion mutuelle, détention et attente, absence de préemption, attente circulaire.'],
            ['Comment un ordre global d’acquisition des verrous empêche-t-il l’interblocage ?', ['Il supprime l’exclusion mutuelle', 'Il rend impossible l’attente circulaire', 'Il rend les verrous inutiles', 'Il active le GIL'], 1, 'Si tous les fils prennent A avant B, aucune chaîne circulaire d’attentes ne peut se former.'],
            ['Avec p = 0,8 de code parallélisable et 4 processeurs, quelle est l’accélération selon Amdahl ?', ['2,5', '4', '3,2', '0,4'], 0, '1 / (0,2 + 0,8 / 4) = 1 / 0,4 = 2,5.'],
            ['Quelle est l’accélération maximale, quel que soit le nombre de processeurs, pour p = 0,8 ?', ['4', '8', '5', 'Illimitée'], 2, 'La limite est 1 / (1 − p) = 1 / 0,2 = 5.'],
            ['Que garantit le GIL de CPython ?', ['Qu’un seul fil exécute du bytecode Python à la fois', 'Que tous les calculs sont parallèles', 'Que les opérations composées comme += sont atomiques', 'Qu’il n’y a jamais d’interblocage'], 0, 'Il sérialise l’exécution du bytecode, sans pour autant rendre atomiques les séquences d’instructions.'],
            ['Quel module convient à un calcul lourd à répartir sur plusieurs cœurs en Python ?', ['threading', 'multiprocessing', 'asyncio uniquement', 'sys'], 1, 'Chaque processus a son propre interpréteur et son propre GIL : les calculs s’exécutent réellement en parallèle.'],
            ['Que fait le mot-clé await dans une coroutine asyncio ?', ['Il crée un nouveau processus', 'Il suspend la coroutine et rend la main à la boucle d’événements jusqu’à ce que l’attente soit terminée', 'Il bloque tout le programme', 'Il verrouille la mémoire'], 1, 'La concurrence d’asyncio est coopérative : les tâches cèdent le contrôle aux points d’attente.'],
            ['Avec le GIL, compteur += 1 devient atomique et ne nécessite plus de verrou.', ['Vrai', 'Faux'], 1, 'Un fil peut être interrompu entre la lecture et l’écriture : le GIL ne protège pas une séquence d’instructions.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les patrons de conception',
          axe: 'Programmation — 3e année',
          lecon: {
            titre: 'Des solutions éprouvées à des problèmes de conception récurrents',
            cours: `Un **patron de conception** (design pattern) est une **solution générale, nommée et éprouvée** à un problème de conception qui revient souvent dans la programmation orientée objet. Ce n’est ni un morceau de code à copier ni une bibliothèque : c’est un schéma de classes et de collaborations à adapter. Le catalogue de référence, publié en 1994 par Gamma, Helm, Johnson et Vlissides (le « Gang of Four », GoF), décrit **23 patrons** répartis en trois familles. Connaître ces noms donne aussi un **vocabulaire commun** aux équipes.

## Les trois familles
| Famille | Objet | Exemples |
| Création | comment instancier les objets | Singleton, Fabrique, Monteur |
| Structure | comment assembler classes et objets | Adaptateur, Décorateur, Façade |
| Comportement | comment répartir les responsabilités | Observateur, Stratégie, Commande |

## Quelques patrons essentiels
**Singleton** : garantit qu’une classe n’a qu’**une seule instance** et fournit un point d’accès global (une configuration, un journal). Il est controversé car il introduit un état global qui complique les tests.

**Fabrique** (Factory Method) : délègue la **création** d’objets à une méthode, de sorte que le code appelant ne dépende pas de la classe concrète. Exemple : une fonction **creer_forme(nom)** renvoie un Cercle ou un Carré selon l’argument.

**Observateur** : définit une dépendance **un-à-plusieurs** : quand l’état d’un **sujet** change, tous ses **observateurs** inscrits sont **notifiés automatiquement**. C’est le principe des abonnements, des interfaces graphiques (événements) et des flux de données.

**Stratégie** : encapsule une famille d’algorithmes interchangeables derrière une même interface, et permet de choisir l’algorithme **à l’exécution**. Elle remplace de longues cascades de conditions. En Python, une simple fonction passée en argument joue souvent ce rôle.

**Décorateur** : **enveloppe** un objet pour lui ajouter dynamiquement des responsabilités, sans modifier sa classe ni recourir à l’héritage. En Python, la syntaxe **@decorateur** placée au-dessus d’une fonction équivaut à **f = decorateur(f)**.

**Adaptateur** : convertit l’interface d’une classe existante en l’interface attendue par le client, pour faire coopérer des classes incompatibles (par exemple une bibliothèque tierce).

## Les principes SOLID
Ces cinq principes guident la conception et justifient la plupart des patrons :
- **S, responsabilité unique** : une classe n’a qu’une raison de changer ;
- **O, ouvert/fermé** : ouvert à l’extension, fermé à la modification (on ajoute du code au lieu de modifier l’existant) ;
- **L, substitution de Liskov** : un objet d’une sous-classe doit pouvoir remplacer celui de sa classe mère sans casser le programme ;
- **I, ségrégation des interfaces** : plusieurs interfaces spécifiques valent mieux qu’une interface générale ;
- **D, inversion des dépendances** : les modules de haut niveau dépendent d’**abstractions**, pas de classes concrètes.

## Bon usage
> Un patron se choisit pour résoudre un problème précis, pas pour le plaisir d’en utiliser un : appliqué sans besoin, il ajoute des classes et de l’indirection inutiles.

!> L’erreur classique : voir un patron comme une recette universelle. Dans un langage où les fonctions sont des valeurs, comme Python, plusieurs patrons (Stratégie, Commande) se réduisent à passer une fonction en argument.

## Cas pratique
*Situation.* Une boutique calcule le total d’un panier avec des règles de remise variables : aucune remise, 10 %, ou 15 euros de moins. On veut ajouter de nouvelles règles sans modifier la classe du panier. Quel patron utiliser et quel total obtient-on pour 200 euros de produits ?

*Analyse.* Le problème est le choix d’un algorithme à l’exécution : c’est le patron **Stratégie**. Le panier reçoit en paramètre une fonction de remise ; aucune condition « si type de remise » n’apparaît dans la classe. Les stratégies : **lambda t: t** (aucune remise), **lambda t: t × 0,9** (10 %), **lambda t: t - 15**. Pour un total de 200, la deuxième stratégie donne 180 et la troisième 185.

*Conclusion.* Le patron Stratégie respecte le principe **ouvert/fermé** : ajouter une règle (par exemple 5 % au-delà de 100 euros) consiste à écrire une nouvelle fonction, sans toucher au panier. Avec 10 %, le total est de **180 euros**.`,
          },
          questions: [
            ['Quelles sont les trois familles de patrons du GoF ?', ['Création, structure, comportement', 'Entrée, calcul, sortie', 'Classe, objet, interface', 'Lecture, écriture, exécution'], 0, 'Le catalogue de 23 patrons classe chacun selon qu’il traite de la création, de la structure ou du comportement.'],
            ['Quel patron garantit qu’une classe n’a qu’une seule instance ?', ['Observateur', 'Singleton', 'Adaptateur', 'Décorateur'], 1, 'Le Singleton contrôle l’instanciation et expose un point d’accès global.'],
            ['Quel patron permet de choisir un algorithme à l’exécution parmi une famille interchangeable ?', ['Stratégie', 'Singleton', 'Façade', 'Monteur'], 0, 'Chaque algorithme est encapsulé derrière la même interface et passé à l’objet qui l’utilise.'],
            ['Dans le patron Observateur, que se passe-t-il quand l’état du sujet change ?', ['Rien', 'Tous les observateurs inscrits sont notifiés', 'Le sujet est supprimé', 'Un seul observateur est choisi au hasard'], 1, 'La relation est un-à-plusieurs : le sujet prévient automatiquement chaque observateur.'],
            ['Quel patron ajoute dynamiquement des responsabilités à un objet en l’enveloppant ?', ['Décorateur', 'Fabrique', 'Singleton', 'Observateur'], 0, 'Le décorateur a la même interface que l’objet enveloppé et ajoute un comportement avant ou après l’appel.'],
            ['Quel patron convertit l’interface d’une classe en celle qu’attend le client ?', ['Adaptateur', 'Stratégie', 'Singleton', 'Commande'], 0, 'L’adaptateur fait coopérer des classes aux interfaces incompatibles.'],
            ['Quel est l’intérêt d’une Fabrique ?', ['Dissocier le code appelant de la classe concrète créée', 'Garantir une instance unique', 'Notifier des abonnés', 'Trier des objets'], 0, 'L’appelant demande un objet sans connaître sa classe exacte.'],
            ['Que signifie la lettre O de SOLID ?', ['Objet unique', 'Ouvert à l’extension, fermé à la modification', 'Ordre obligatoire', 'Opération optimale'], 1, 'On étend le comportement en ajoutant du code plutôt qu’en modifiant le code existant.'],
            ['Que dit le principe de substitution de Liskov ?', ['Une sous-classe doit pouvoir remplacer sa classe mère sans casser le programme', 'Une classe doit être finale', 'Toute classe doit avoir un constructeur', 'Les interfaces doivent être grandes'], 0, 'Les objets d’une sous-classe doivent respecter le contrat de leur classe mère.'],
            ['Que préconise l’inversion des dépendances ?', ['Que les modules de haut niveau dépendent d’abstractions et non de classes concrètes', 'Que les classes concrètes dépendent des variables globales', 'D’inverser l’ordre des paramètres', 'De ne jamais utiliser d’interface'], 0, 'Dépendre d’abstractions permet de remplacer l’implémentation sans toucher au code client.'],
            ['Pour un panier de 200 euros avec la stratégie « remise de 10 % », quel est le total ?', ['190', '180', '185', '170'], 1, '200 × 0,9 = 180.'],
            ['Un patron de conception est une bibliothèque de code qu’il suffit d’importer.', ['Vrai', 'Faux'], 1, 'C’est un schéma de conception réutilisable, à adapter au contexte, et non du code prêt à l’emploi.'],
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
