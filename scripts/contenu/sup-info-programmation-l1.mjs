// PROGRAMMATION — L1 INFO (licence d’informatique, 1re année).
// Matière `info-programmation`, classe « L1 info ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne, et sans
// astérisque dans le gras (il casserait le rendu du gras).

const brut = {
  slug: 'info-programmation',
  nom: 'Programmation',

  titreMigration: 'PROGRAMMATION L1 INFO — BASES DE PYTHON, FONCTIONS ET PORTÉE, CHAÎNES LISTES DICTIONNAIRES, FICHIERS ET EXCEPTIONS (4 chapitres)',

  motif: `Contenu de la matière info-programmation de la licence d’informatique,
première année (classe « L1 info »).

Quatre chapitres : les bases de Python ; les fonctions et la portée des variables ;
les chaînes, listes et dictionnaires ; les fichiers et les exceptions. Chaque chapitre :
une leçon rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les bases de Python',
          axe: 'Programmation — 1re année',
          lecon: {
            titre: 'Premiers programmes : types, entrées-sorties et opérateurs',
            cours: `**Python** est un langage **interprété** : l’interpréteur lit le programme instruction par instruction et l’exécute. Il est à **typage dynamique** : une variable n’a pas de type fixé, c’est la **valeur** qu’elle désigne qui en possède un, et la même variable peut désigner successivement un entier puis une chaîne.

## Les types de base
| Type | Exemples | Remarque |
| int | 7, -3 | entiers de taille illimitée |
| float | 2.5, 1e-3 | flottants, précision limitée |
| str | "salut" | chaîne, entre guillemets simples ou doubles |
| bool | True, False | résultat d’une comparaison |
| NoneType | None | absence de valeur |

La fonction **type(x)** donne le type d’une valeur. Les conversions sont explicites : **int("12")** vaut 12, **float("2.5")** vaut 2.5, **str(12)** vaut "12", et **int(3.9)** vaut 3 (troncature, pas arrondi). Convertir un texte non numérique, comme **int("abc")**, déclenche une ValueError.

## Les opérateurs
- Arithmétiques : addition, soustraction, multiplication, **/** (division, toujours flottante), **//** (division entière), **%** (reste), et la puissance, notée avec le double signe étoile : 2 puissance 3 vaut 8. Par exemple **10 // 3** vaut 3 et **10 % 3** vaut 1.
- Comparaison : **==**, **!=**, **<**, **<=**, **>**, **>=**.
- Logiques : **and**, **or**, **not**.
- Sur les chaînes, l’opérateur plus **concatène** : **"12" + "3"** vaut "123", et non 15.

## Entrées et sorties
**print(...)** affiche à l’écran et renvoie **None** : écrire **x = print(3)** laisse x valoir None. **input(...)** lit une ligne au clavier et renvoie **toujours une chaîne**, même si l’utilisateur tape un nombre ; il faut donc convertir : **n = int(input("Âge : "))**.

Les **f-strings** insèrent des valeurs dans un texte : **f"x vaut {x + 1}"** avec x égal à 4 donne "x vaut 5". Les accolades contiennent une expression Python.

## Syntaxe et style
- L’**indentation** (quatre espaces) délimite les blocs ; une indentation incohérente provoque une IndentationError.
- Un **commentaire** commence par le caractère dièse (#) et va jusqu’à la fin de la ligne.
- Une **affectation multiple** est permise : **a, b = 3, 5**, et l’échange de deux variables s’écrit **a, b = b, a**, sans variable temporaire.
- Une valeur est dite « fausse » dans un test si c’est 0, la chaîne vide, une liste vide ou None : **bool("")** vaut False.

> Un programme Python est un script lu de haut en bas ; les noms doivent être définis avant d’être utilisés.

!> L’erreur classique : additionner la sortie de input sans la convertir. **input()** renvoie "5", et "5" + "5" donne "55" ; avec un entier on obtiendrait une TypeError.

## Cas pratique
*Situation.* Un programme demande un prix hors taxe et affiche le prix avec une TVA de 20 %.

*Analyse.* On écrit **ht = float(input("Prix HT : "))** : la conversion est indispensable, car input renvoie du texte. Le prix TTC se calcule en multipliant ht par 1,2 ; on l’affiche avec **print(f"TTC : {ttc}")**. Pour une saisie de 50, ttc vaut 60.0, un flottant, car la multiplication d’un flottant par un flottant reste un flottant.

*Conclusion.* Le programme affiche « TTC : 60.0 ». Sans la conversion par float, le programme planterait avec une TypeError : on ne peut pas multiplier le texte "50" par un nombre à virgule. Retenir : **lire, convertir, calculer, afficher**.`,
          },
          questions: [
            ['Quel est le type de la valeur renvoyée par input("Nombre : ") quand l’utilisateur tape 5 ?', ['int', 'float', 'str', 'bool'], 2, 'input renvoie toujours une chaîne de caractères ; il faut convertir avec int ou float.'],
            ['Que vaut int("12") + 3 ?', ['"123"', '15', '123', 'Une erreur'], 1, 'int("12") vaut l’entier 12, et 12 + 3 = 15.'],
            ['Que vaut "12" + "3" en Python ?', ['15', 'La chaîne "123"', 'Une erreur', '"15"'], 1, 'Le signe plus concatène deux chaînes : on obtient "123".'],
            ['Que vaut 2 ** 3 ?', ['6', '5', '8', '9'], 2, 'L’opérateur ** est la puissance : 2 puissance 3 = 8.'],
            ['Que vaut 10 // 3 + 10 % 3 ?', ['4', '3', '5', '3.33'], 0, '10 // 3 = 3 et 10 % 3 = 1, donc 4.'],
            ['Avec x = 4, que produit f"x vaut {x + 1}" ?', ['x vaut 4', 'x vaut {x + 1}', 'x vaut 5', 'Une erreur'], 2, 'Les accolades d’une f-string contiennent une expression évaluée : 4 + 1 = 5.'],
            ['Quelle erreur déclenche un bloc mal indenté ?', ['SyntaxWarning', 'IndentationError', 'NameError', 'ValueError'], 1, 'Python se sert de l’indentation pour délimiter les blocs.'],
            ['Que vaut bool("") ?', ['True', 'None', 'False', 'Une erreur'], 2, 'La chaîne vide est considérée comme fausse dans un test.'],
            ['Après a, b = 3, 5 puis a, b = b, a, que valent a et b ?', ['a = 3 et b = 5', 'a = 5 et b = 3', 'a = 5 et b = 5', 'a = 3 et b = 3'], 1, 'L’affectation multiple échange les deux valeurs sans variable temporaire.'],
            ['Après x = print(3), que vaut x ?', ['3', 'None', '0', 'Une erreur'], 1, 'print affiche mais renvoie None.'],
            ['Que vaut int(3.9) ?', ['4', '3', '3.9', 'Une erreur'], 1, 'int tronque la partie décimale : il n’arrondit pas.'],
            ['En Python, le type d’une variable est fixé une fois pour toutes à sa première affectation.', ['Vrai', 'Faux'], 1, 'Le typage est dynamique : le type est celui de la valeur désignée, et une variable peut en changer.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les fonctions et la portée des variables',
          axe: 'Programmation — 1re année',
          lecon: {
            titre: 'Découper un programme en fonctions',
            cours: `Une **fonction** est un bloc de code nommé, réutilisable, qui reçoit des **paramètres** et peut **renvoyer** une valeur. Elle évite de répéter du code, permet de tester un morceau isolément et donne un nom à une idée. En Python : **def carre(x):** suivi d’un bloc indenté qui se termine par **return**.

## Paramètres et arguments
Les **paramètres** sont les noms déclarés dans la définition ; les **arguments** sont les valeurs passées à l’appel. Python accepte :
- les **arguments positionnels** : **h(10, 2)** ;
- les **arguments nommés** : **h(b=1, a=10)**, dans l’ordre voulu ;
- les **valeurs par défaut** : avec **def h(a, b=2):**, l’appel **h(10)** utilise b égal à 2.

## return et print
Une fonction **renvoie** une valeur avec **return**, qui **termine immédiatement** la fonction : aucune instruction après un return exécuté n’est lue. Sans return, ou avec un return nu, la fonction renvoie **None**. Il ne faut pas confondre :
- **print(x)** affiche une valeur à l’écran, sans que le reste du programme puisse la réutiliser ;
- **return x** renvoie la valeur à l’appelant, qui peut la stocker, la comparer, la passer à une autre fonction.

Une fonction peut renvoyer plusieurs valeurs : **return 1, 2** renvoie en réalité un **tuple** (1, 2), que l’on peut défaire par **a, b = f()**.

## La portée des variables
La **portée** est la zone du programme où un nom est visible.
- Une variable créée **dans** une fonction (ou son paramètre) est **locale** : elle disparaît à la fin de l’appel, et l’utiliser ailleurs provoque une **NameError**.
- Une variable définie au niveau du fichier est **globale** : elle est lisible partout.
- Affecter un nom dans une fonction crée une **nouvelle variable locale**, même si un nom identique existe en dehors. Avec x = 10 en dehors, puis une fonction qui fait x = 5, le x global vaut toujours 10 après l’appel.
- Le mot-clé **global** permet de modifier une variable globale depuis une fonction ; on l’évite, car il rend le code difficile à raisonner.

## Valeur ou référence ?
Python passe des **références** vers des objets. Pour un objet **immuable** (entier, chaîne, tuple), réaffecter le paramètre ne change pas la variable de l’appelant : avec **def g(n): n = n + 1** et a égal à 5, a vaut toujours 5 après g(a). Pour un objet **mutable** (liste, dictionnaire), une méthode comme **append** modifie l’objet partagé : après **ajoute(t)** avec t égal à [] et **l.append(1)** dans la fonction, t vaut [1]. On parle d’**effet de bord**.

## Bien écrire une fonction
- Un nom clair, un seul rôle.
- Une **docstring** (texte entre triples guillemets) en première ligne du corps décrit ce qu’elle fait.
- Préférer renvoyer un résultat plutôt que d’afficher ou de modifier des variables globales.

> Une fonction se comprend comme une boîte : ce qui entre (les paramètres), ce qui sort (la valeur renvoyée), et rien d’autre qui ne soit documenté.

!> L’erreur classique : écrire print au lieu de return dans une fonction de calcul. Le calcul s’affiche, mais **y = f(3)** laisse y valoir None, et la suite du programme plante.

## Cas pratique
*Situation.* Écrire une fonction **est_premier(n)** qui teste si n est premier, et la suivre sur 15 et 13.

*Analyse.* On parcourt les diviseurs possibles avec **for d in range(2, n):** ; dès que **n % d == 0**, le nombre est divisible, donc on **return False** : la fonction s’arrête là. Si la boucle va au bout, on renvoie **n >= 2**. Pour 15 : d = 2 donne un reste de 1, puis d = 3 donne un reste nul : retour False. Pour 13 : aucun d de 2 à 12 ne divise, et le retour est True.

*Conclusion.* est_premier(15) renvoie False dès d = 3, est_premier(13) renvoie True. Les variables n et d sont locales : elles n’existent plus après l’appel. Le coût est en O(n) ; en s’arrêtant à la racine carrée de n, on le réduit nettement.`,
          },
          questions: [
            ['Soit def f(x): return x + 1. Que vaut f(f(3)) ?', ['4', '5', '3', '6'], 1, 'f(3) = 4, puis f(4) = 5.'],
            ['Soit def g(x): print(x). Après y = g(4), que vaut y ?', ['4', '0', 'None', 'Une erreur'], 2, 'Une fonction sans return renvoie None ; print affiche mais ne renvoie rien.'],
            ['Soit def h(a, b=2): return a - b. Que vaut h(10) ?', ['8', '12', '10', 'Une erreur'], 0, 'b prend sa valeur par défaut 2 : 10 − 2 = 8.'],
            ['Avec la même fonction h, que vaut h(b=1, a=10) ?', ['−9', '9', '11', 'Une erreur'], 1, 'Les arguments nommés se placent dans l’ordre voulu : 10 − 1 = 9.'],
            ['Avec x = 10 puis def f(): x = 5 ; f() ; print(x), que s’affiche-t-il ?', ['5', '10', 'None', 'Une erreur'], 1, 'L’affectation dans f crée une variable locale ; le x global reste à 10.'],
            ['Après def f(): y = 3 puis f(), que provoque print(y) ?', ['Il affiche 3', 'Il affiche None', 'Une NameError', 'Une TypeError'], 2, 'y est locale à f et n’existe plus une fois l’appel terminé.'],
            ['Avec def ajoute(l): l.append(1) et t = [] puis ajoute(t), que vaut t ?', ['[]', '[1]', 'None', 'Une erreur'], 1, 'Une liste est mutable : la fonction modifie l’objet partagé avec l’appelant.'],
            ['Avec def g(n): n = n + 1 et a = 5, que vaut a après g(a) ?', ['6', '5', 'None', 'Une erreur'], 1, 'Un entier est immuable : réaffecter n ne touche pas a.'],
            ['Que renvoie une fonction contenant return 1, 2 ?', ['Deux valeurs séparées', 'Un tuple (1, 2)', 'Seulement 1', 'Une liste vide'], 1, 'Plusieurs valeurs renvoyées forment un tuple.'],
            ['Quel est l’intérêt principal de return par rapport à print dans une fonction de calcul ?', ['La valeur peut être réutilisée par le reste du programme', 'Le calcul est plus rapide', 'La fonction n’a plus besoin de paramètres', 'Aucun, ils sont équivalents'], 0, 'print ne fait qu’afficher ; return transmet la valeur à l’appelant.'],
            ['Un return exécuté termine immédiatement la fonction.', ['Vrai', 'Faux'], 0, 'Les instructions qui suivent, dans la fonction, ne sont pas exécutées.'],
            ['Avec est_premier(n) qui renvoie False dès que n % d == 0 pour d allant de 2 à n − 1, pour quel d la fonction s’arrête-t-elle avec n = 15 ?', ['2', '5', '15', '3'], 3, '15 % 2 = 1, puis 15 % 3 = 0 : le retour a lieu à d = 3.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les chaînes, listes et dictionnaires',
          axe: 'Programmation — 1re année',
          lecon: {
            titre: 'Trois structures pour organiser des données',
            cours: `Python fournit des structures intégrées très puissantes. Trois sont à maîtriser dès la première année : la **chaîne** (texte), la **liste** (suite ordonnée modifiable) et le **dictionnaire** (association clé-valeur).

## Les chaînes
Une **chaîne** est une suite **immuable** de caractères, indexée à partir de 0. Pour s = "bonjour" : **s[0]** vaut "b", **s[-1]** vaut "r", et la tranche **s[1:4]** vaut "onj" (début inclus, fin exclue). On ne peut pas modifier un caractère : **s[0] = "x"** provoque une TypeError ; il faut construire une nouvelle chaîne.
| Méthode | Effet | Exemple |
| len(s) | nombre de caractères | len("abc") vaut 3 |
| s.upper(), s.lower() | change la casse | "Bonjour".lower() vaut "bonjour" |
| s.split(sep) | découpe en liste | "a,b,c".split(",") donne ["a", "b", "c"] |
| sep.join(liste) | assemble | "-".join(["a", "b"]) vaut "a-b" |
| s.count(x) | compte les occurrences | "bonjour".count("o") vaut 2 |
| s.replace(a, b) | remplace | "chat".replace("a", "i") vaut "chit" |

L’opérateur **in** teste l’appartenance : **"jou" in "bonjour"** vaut True. Les méthodes renvoient une **nouvelle** chaîne et ne modifient jamais l’originale.

## Les listes
Une **liste** est ordonnée et **mutable**. **l.append(x)** ajoute à la fin, **l.pop()** retire et renvoie le dernier élément (avec [5, 6, 7], il renvoie 7), **l.insert(i, x)** insère en position i, **l.sort()** trie en place, **sorted(l)** renvoie une copie triée. Les tranches fonctionnent comme pour les chaînes.

Attention à l’**alias** : **m = l** ne copie pas la liste, il crée un second nom pour le même objet. Avec l = [3, 1, 2] et m = l, **m.append(9)** modifie aussi l, qui vaut [3, 1, 2, 9]. Pour copier, on écrit **l.copy()** ou **l[:]**.

Une **liste en compréhension** construit une liste en une expression : on peut écrire le carré de chaque x pour x variant de 0 à 3, et obtenir [0, 1, 4, 9]. On peut y ajouter une condition de filtrage.

## Les dictionnaires
Un **dictionnaire** associe des **clés** à des **valeurs** : **d = {"a": 1, "b": 2}**. On lit **d["a"]**, on écrit **d["c"] = 3**. Les clés sont **uniques** et doivent être **immuables** (chaînes, nombres, tuples) : une liste ne peut pas être une clé. Accéder à une clé absente déclenche une **KeyError** ; **d.get("c", 0)** renvoie 0 à la place. L’opérateur **in** teste les **clés**, pas les valeurs : avec d ci-dessus, **1 in d** vaut False. **d.items()** parcourt les couples clé-valeur, **d.keys()** et **d.values()** donnent les clés et les valeurs. Le temps d’accès est en moyenne constant.

## Choisir sa structure
- Une suite ordonnée à modifier : une **liste**.
- Un ensemble de données fixes : un **tuple**.
- Une recherche par nom ou par identifiant : un **dictionnaire**.

> Les dictionnaires transforment une recherche en parcours (temps proportionnel à n) en un accès direct (temps constant en moyenne).

!> L’erreur classique : croire que **m = l** copie une liste. Les deux noms désignent le même objet, et une modification par l’un est visible par l’autre.

## Cas pratique
*Situation.* Compter les occurrences de chaque mot dans la phrase « le chat et le chien ».

*Analyse.* On découpe avec **phrase.split()**, qui donne cinq mots. On crée un dictionnaire vide **compte = {}**, puis pour chaque mot m on fait **compte[m] = compte.get(m, 0) + 1**. L’appel à get évite la KeyError au premier passage d’un mot : il renvoie 0 s’il est absent.

*Conclusion.* Le résultat est {"le": 2, "chat": 1, "et": 1, "chien": 1}. Le mot « le » apparaît deux fois, d’où une valeur 2. Le parcours coûte O(n) pour n mots, grâce à l’accès en temps constant du dictionnaire.`,
          },
          questions: [
            ['Que vaut "bonjour"[1:4] ?', ['"bon"', '"onj"', '"onjo"', '"onjou"'], 1, 'La tranche va de l’indice 1 inclus à 4 exclu : les caractères o, n, j.'],
            ['Que vaut "bonjour"[-1] ?', ['"b"', '"r"', 'Une erreur', '"u"'], 1, 'L’indice -1 désigne le dernier caractère.'],
            ['Que vaut len("a,b,c".split(",")) ?', ['5', '3', '2', '1'], 1, 'split renvoie ["a", "b", "c"], une liste de 3 éléments.'],
            ['Que provoque s = "abc" puis s[0] = "x" ?', ['s vaut "xbc"', 'Une TypeError', 'Une KeyError', 's vaut "x"'], 1, 'Les chaînes sont immuables : on ne modifie pas un caractère en place.'],
            ['Que renvoie l.pop() avec l = [5, 6, 7] ?', ['5', '[5, 6]', '7', '6'], 2, 'pop retire et renvoie le dernier élément.'],
            ['Que donne [x * x for x in range(4)] ?', ['[1, 4, 9, 16]', '[0, 1, 4, 9]', '[0, 2, 4, 6]', '[0, 1, 2, 3]'], 1, 'Les carrés de 0, 1, 2, 3 sont 0, 1, 4, 9.'],
            ['Avec d = {"a": 1, "b": 2}, que vaut 1 in d ?', ['True', 'False', 'Une erreur', '"a"'], 1, 'L’opérateur in teste les clés, et 1 est une valeur, pas une clé.'],
            ['Avec le même d, que renvoie d.get("c", 0) ?', ['Une KeyError', 'None', '0', '2'], 2, 'get renvoie la valeur par défaut quand la clé est absente.'],
            ['Que vaut "-".join(["a", "b"]) ?', ['"a-b"', '"ab"', '["a", "-", "b"]', '"-ab"'], 0, 'join insère le séparateur entre les éléments.'],
            ['Avec l = [3, 1, 2] puis m = l puis m.append(9), que vaut l ?', ['[3, 1, 2]', '[3, 1, 2, 9]', '[9]', 'Une erreur'], 1, 'm et l désignent la même liste : il s’agit d’un alias, non d’une copie.'],
            ['Que vaut "Bonjour".lower().count("o") ?', ['1', '2', '3', '0'], 1, 'En minuscules, "bonjour" contient deux fois la lettre o.'],
            ['Une liste peut servir de clé dans un dictionnaire.', ['Vrai', 'Faux'], 1, 'Une clé doit être immuable (hachable) : une liste, mutable, est refusée.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les fichiers et les exceptions',
          axe: 'Programmation — 1re année',
          lecon: {
            titre: 'Lire, écrire, et gérer les erreurs sans planter',
            cours: `Un programme manipule des données qui doivent survivre à son exécution : on les range dans des **fichiers**. Et comme tout peut mal se passer (fichier absent, saisie invalide), on apprend à traiter les erreurs par des **exceptions**.

## Ouvrir un fichier
La fonction **open(chemin, mode, encoding="utf-8")** renvoie un objet fichier. Les modes principaux :
| Mode | Effet |
| "r" | lecture (défaut) ; le fichier doit exister |
| "w" | écriture ; le fichier est créé, ou son contenu **écrasé** |
| "a" | ajout à la fin ; le contenu existant est conservé |

L’encodage **utf-8** évite les accents mal lus. Le bon réflexe est l’instruction **with open(...) as f:** : elle **ferme le fichier automatiquement** à la sortie du bloc, même en cas d’erreur. Sans elle, il faut penser à **f.close()**.

## Lire et écrire
- **f.read()** renvoie tout le contenu en **une chaîne**.
- **f.readline()** renvoie une ligne ; **f.readlines()** renvoie la liste des lignes.
- **for ligne in f:** parcourt le fichier ligne par ligne, sans tout charger en mémoire : à privilégier pour un gros fichier.
- **f.write(texte)** écrit une chaîne (pas un nombre : on convertit avec str) et ne rajoute **pas** de saut de ligne tout seul.

Chaque ligne lue **conserve son caractère de fin de ligne** : on le retire avec **ligne.strip()**.

## Les exceptions
Quand une erreur survient à l’exécution, Python **lève une exception**, qui interrompt le programme si personne ne la traite. Exceptions courantes :
| Exception | Cause |
| ValueError | valeur de bon type mais inadaptée : int("abc") |
| ZeroDivisionError | division par zéro : 1 / 0 |
| FileNotFoundError | fichier inexistant : open("inexistant.txt") |
| IndexError | indice hors limites d’une liste |
| KeyError | clé absente d’un dictionnaire |
| TypeError | opération sur un mauvais type : "a" + 1 |

On les traite avec **try**, **except**, **else** et **finally**. Le bloc try contient le code risqué ; chaque except traite un type d’exception ; else s’exécute si aucune exception n’a eu lieu ; finally s’exécute **toujours**, erreur ou non (utile pour libérer une ressource). Avec un try qui affiche A, puis fait 1/0, puis afficherait B ; un except ZeroDivisionError qui affiche C ; un finally qui affiche D, la sortie est A, C, D : B n’est jamais atteint, car l’exception interrompt le bloc try.

On peut **lever** soi-même une exception avec **raise ValueError("message")**, pour signaler une valeur inacceptable.

> Une exception non rattrapée remonte la pile d’appels jusqu’à ce que quelqu’un la traite, sinon le programme s’arrête avec un message d’erreur (la trace).

!> L’erreur classique : écrire un except sans type, ou avec Exception, qui avale toutes les erreurs, y compris les fautes de programmation. On rattrape le **type précis** que l’on sait traiter.

## Cas pratique
*Situation.* Le fichier notes.txt contient les lignes « Alice;14 », « Bob;x » et « Chloé;16 ». Calculer la moyenne des notes valides.

*Analyse.* On ouvre avec **with open("notes.txt", encoding="utf-8") as f:** et on parcourt les lignes. Pour chacune, **ligne.strip().split(";")** donne le nom et la note sous forme de texte. La conversion **int(texte)** est placée dans un **try** : pour « x », elle lève une ValueError, rattrapée par un **except ValueError** qui ignore la ligne. On cumule les notes valides dans une liste.

*Conclusion.* Les notes retenues sont 14 et 16 : la moyenne est (14 + 16) / 2 = **15.0**. Le programme ne plante pas à cause de la ligne de Bob, et le with ferme le fichier dans tous les cas. Le except vise un type précis : une erreur inattendue, elle, reste visible.`,
          },
          questions: [
            ['Quel mode d’open écrase le contenu existant du fichier ?', ['"r"', '"a"', '"w"', '"x" (création exclusive)'], 2, 'Le mode "w" crée le fichier ou vide celui qui existe.'],
            ['Quel mode d’open ajoute du texte à la fin sans perdre l’existant ?', ['"a"', '"w"', '"r"', '"e"'], 0, 'Le mode "a" (append) écrit à la suite du contenu.'],
            ['Quelle exception lève int("abc") ?', ['TypeError', 'ValueError', 'KeyError', 'IndexError'], 1, 'La valeur est de type str, donc acceptable pour int, mais son contenu est inadapté : ValueError.'],
            ['Quelle exception lève 1 / 0 ?', ['ValueError', 'ArithmeticWarning', 'ZeroDivisionError', 'OverflowError'], 2, 'La division par zéro lève ZeroDivisionError.'],
            ['Quelle exception lève open("inexistant.txt") en lecture ?', ['FileNotFoundError', 'KeyError', 'ValueError', 'EOFError'], 0, 'Le fichier n’existe pas : FileNotFoundError.'],
            ['Quel avantage apporte with open(...) as f: ?', ['Il accélère la lecture', 'Le fichier est fermé automatiquement à la sortie du bloc', 'Il permet de lire un fichier inexistant', 'Il convertit le contenu en nombres'], 1, 'Le with garantit la fermeture du fichier, même si une exception survient.'],
            ['Quel bloc s’exécute toujours, qu’il y ait une erreur ou non ?', ['except', 'else', 'try', 'finally'], 3, 'finally s’exécute dans tous les cas.'],
            ['Un try affiche A puis fait 1/0 puis affiche B ; son except ZeroDivisionError affiche C ; son finally affiche D. Que s’affiche-t-il ?', ['A B C D', 'A C D', 'A D', 'A C'], 1, 'L’exception interrompt le try avant B, l’except affiche C, puis finally affiche D.'],
            ['Que renvoie f.read() ?', ['Une liste de lignes', 'Une seule chaîne contenant tout le fichier', 'Le nombre de caractères', 'Une ligne seulement'], 1, 'read renvoie le contenu complet sous forme d’une chaîne.'],
            ['Pourquoi appelle-t-on souvent strip() sur une ligne lue ?', ['Pour la mettre en majuscules', 'Pour retirer le caractère de fin de ligne et les espaces aux extrémités', 'Pour la convertir en entier', 'Pour la couper en mots'], 1, 'Chaque ligne lue garde son caractère de fin de ligne, que strip supprime.'],
            ['Que fait l’instruction raise ValueError("âge négatif") ?', ['Elle ignore l’erreur', 'Elle lève volontairement une exception ValueError', 'Elle affiche un message sans arrêter', 'Elle ferme le fichier'], 1, 'raise déclenche explicitement une exception.'],
            ['Un bloc except sans type, qui avale toutes les erreurs, est recommandé.', ['Vrai', 'Faux'], 1, 'Il masque les vraies fautes de programmation : on rattrape le type précis attendu.'],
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
