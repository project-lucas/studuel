// THÉORIE DES LANGAGES ET COMPILATION — L2 INFO (licence d’informatique, 2e année).
// Matière `info-langages-compilation`, classe « L2 info ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-langages-compilation',
  nom: 'Théorie des langages et compilation',

  titreMigration: 'THÉORIE DES LANGAGES L2 INFO — AUTOMATES FINIS, EXPRESSIONS RÉGULIÈRES, GRAMMAIRES ALGÉBRIQUES (3 chapitres)',

  motif: `Contenu de la matière info-langages-compilation de la licence d’informatique,
deuxième année (classe « L2 info »).

Trois chapitres : les automates finis ; les expressions régulières ; les grammaires algébriques.
Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les automates finis',
          axe: 'Théorie des langages et compilation — 2e année',
          lecon: {
            titre: 'Mots, langages, automates déterministes et non déterministes',
            cours: `La **théorie des langages** étudie les ensembles de mots et les machines qui les reconnaissent. Elle fonde l’analyse lexicale des compilateurs, les moteurs de recherche de motifs et la vérification de protocoles.

## Mots et langages
Un **alphabet** Σ est un ensemble fini de symboles. Un **mot** est une suite finie de symboles de Σ ; le **mot vide**, noté ε, n’a aucun symbole, et Σ∗ désigne l’ensemble de tous les mots sur Σ. Un **langage** est une partie de Σ∗. Comme ce sont des ensembles, on peut former leur **union**, leur **intersection**, leur **complémentaire**, leur **concaténation** L₁ L₂ (tous les mots uv avec u dans L₁ et v dans L₂) et leur **étoile** L∗ (les concaténations d’un nombre quelconque, éventuellement nul, de mots de L).

## L’automate fini déterministe
Un **automate fini déterministe** (AFD) est un quintuplet (Q, Σ, δ, q₀, F) : un ensemble fini d’**états** Q, l’alphabet Σ, une **fonction de transition** δ qui à un état et un symbole associe un état, un **état initial** q₀ et un ensemble d’**états finaux** F. Il lit un mot symbole par symbole en changeant d’état ; il **accepte** le mot si, après lecture complète, il se trouve dans un état final. Le langage reconnu est l’ensemble des mots acceptés. Un AFD est **complet** si δ est définie pour tout couple (état, symbole) ; avec n états et un alphabet à k symboles, il possède alors n × k transitions. Un automate incomplet se complète avec un **état puits** non final.

## L’automate non déterministe
Dans un **automate non déterministe** (AFN), depuis un état et pour un symbole il peut y avoir **zéro, une ou plusieurs** transitions ; on peut aussi autoriser des **transitions spontanées** (**ε-transitions**) qui ne lisent rien. Un mot est accepté s’il **existe au moins un chemin** menant à un état final. Le non-déterminisme ne donne **aucun pouvoir supplémentaire** : tout AFN est équivalent à un AFD, obtenu par la **construction des sous-ensembles** (les états de l’AFD sont des ensembles d’états de l’AFN). Le prix à payer est une explosion possible du nombre d’états : un AFN à n états donne un AFD d’**au plus 2 puissance n** états.

## Langages reconnaissables et propriétés
Les langages reconnus par un automate fini sont les **langages reconnaissables** (ou rationnels, ou réguliers). Ils sont **clos** par union, intersection, complémentaire, concaténation et étoile. Le complémentaire se construit simplement sur un **AFD complet** : on **échange états finaux et non finaux**. Pour l’intersection, on utilise l’automate produit, dont les états sont des couples. Il existe pour chaque langage reconnaissable un unique AFD complet **minimal** (algorithme de Moore). Le caractère reconnaissable de L se teste aussi par le **lemme de l’étoile** (lemme de pompage) : si L est reconnaissable, tout mot assez long de L se décompose en x y z, avec y non vide, de sorte que x yⁿ z reste dans L pour tout n. On l’utilise surtout pour **montrer qu’un langage n’est pas reconnaissable** : par exemple {aⁿ bⁿ : n ≥ 0} ne l’est pas, car un automate de k états ne peut pas « compter » jusqu’à n quand n dépasse k.

| Notion | À retenir |
| AFD | une seule transition par état et symbole ; calcul unique |
| AFN | plusieurs chemins possibles ; accepté s’il en existe un qui aboutit |
| AFN vers AFD | construction des sous-ensembles, au plus 2 puissance n états |
| Complémentaire | sur AFD complet, échanger finaux et non finaux |
| aⁿ bⁿ | non reconnaissable (il faudrait une mémoire non bornée) |

> Un automate fini a une mémoire bornée : son état résume tout ce qu’il a lu. Tout ce qui demande de compter sans limite lui échappe.

!> L’erreur classique : complémenter un automate non complet ou non déterministe en échangeant simplement les états finaux. Le résultat n’est correct que pour un AFD complet.

## Cas pratique
*Situation.* Reconnaître les mots sur {a, b} qui **se terminent par ab**.

*Analyse.* Un AFN simple : q0 boucle sur a et sur b ; q0 va en q1 sur a ; q1 va en q2 sur b ; q2 est final. Déterminisons. Depuis {q0} : sur a on obtient {q0, q1}, sur b on reste en {q0}. Depuis {q0, q1} : sur a on reste en {q0, q1}, sur b on obtient {q0, q2}. Depuis {q0, q2} : sur a on obtient {q0, q1}, sur b on retourne en {q0}. L’état final est {q0, q2}, le seul qui contienne q2. Test avec aab : {q0}, puis {q0, q1} (lecture de a), puis {q0, q1} (a), puis {q0, q2} (b) : état final, mot accepté. Avec aba : on termine en {q0, q1}, non final, mot refusé.

*Conclusion.* L’AFD obtenu compte seulement 3 états (sur les 8 sous-ensembles possibles) ; il est complet. Pour reconnaître les mots qui ne se terminent **pas** par ab, il suffit d’y échanger états finaux et non finaux.`,
          },
          questions: [
            ['Combien de transitions possède un AFD complet de 5 états sur l’alphabet {a, b, c} ?', ['8', '15', '5', '3'], 1, 'Chaque état a une transition par symbole : 5 × 3 = 15.'],
            ['Soit l’AFD à deux états p (initial et final) et q, avec p sur a vers p, p sur b vers q, q sur a vers q, q sur b vers p. Quel mot est accepté ?', ['b', 'ab', 'abb', 'bbb'], 2, 'L’état p est atteint quand le nombre de b lus est pair : abb en compte deux, alors que b, ab et bbb en comptent un ou trois.'],
            ['Pour le même automate, quel langage est reconnu ?', ['Les mots de longueur paire', 'Les mots contenant un nombre pair de b', 'Les mots finissant par b', 'Les mots contenant au moins un a'], 1, 'Chaque b change d’état et chaque a laisse l’état inchangé : on est en p exactement si le nombre de b est pair.'],
            ['Quel est le nombre maximal d’états de l’AFD obtenu en déterminisant un AFN à 4 états ?', ['4', '8', '16', '24'], 2, 'La construction des sous-ensembles donne au plus 2 puissance 4 = 16 états.'],
            ['Quel est le pouvoir d’expression des AFN par rapport aux AFD ?', ['Les AFN reconnaissent strictement plus de langages', 'Les AFN reconnaissent strictement moins de langages', 'Les deux reconnaissent exactement les mêmes langages', 'Les deux ne sont pas comparables'], 2, 'Tout AFN est équivalent à un AFD par la construction des sous-ensembles.'],
            ['Comment obtient-on un automate du complémentaire d’un langage reconnu par un AFD complet ?', ['En inversant le sens des transitions', 'En échangeant états finaux et non finaux', 'En supprimant l’état initial', 'En doublant le nombre d’états'], 1, 'Un mot est accepté par le nouvel automate exactement quand il ne l’était pas par l’ancien.'],
            ['Quel langage n’est pas reconnaissable par un automate fini ?', ['Les mots qui commencent par a', 'Les mots de la forme aⁿ bⁿ, avec n ≥ 0', 'Les mots de longueur paire', 'Les mots qui ne contiennent pas aa'], 1, 'Reconnaître aⁿ bⁿ exige de compter les a, ce qu’une mémoire bornée ne permet pas.'],
            ['Dans un AFN, à quelle condition un mot est-il accepté ?', ['Si tous les chemins mènent à un état final', 'S’il existe au moins un chemin menant à un état final', 'Si le chemin le plus court est final', 'Si le mot est vide'], 1, 'L’acceptation est existentielle : un seul chemin réussi suffit.'],
            ['À quoi sert un état puits dans un AFD ?', ['À accepter tous les mots', 'À rendre l’automate complet en absorbant les mots sans issue', 'À marquer l’état initial', 'À ralentir le calcul'], 1, 'Il reçoit les transitions manquantes et n’est jamais final.'],
            ['Soit L = {a, ab}. Combien de mots de longueur 3 contient L∗ ?', ['0', '1', '2', '3'], 3, 'Les mots de L∗ de longueur 3 sont aaa (a, a, a), aab (a puis ab) et aba (ab puis a) : trois mots.'],
            ['Quel mot est accepté par l’AFD du cas pratique (mots finissant par ab) ?', ['aba', 'bba', 'abab', 'baa'], 2, 'abab se termine par ab : l’automate se retrouve dans {q0, q2}, état final.'],
            ['L’ensemble des langages reconnaissables est clos par union, intersection et complémentaire.', ['Vrai', 'Faux'], 0, 'Ces trois opérations se réalisent par des constructions d’automates (somme, produit, échange des finaux).'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les expressions régulières',
          axe: 'Théorie des langages et compilation — 2e année',
          lecon: {
            titre: 'Décrire un langage rationnel par une formule',
            cours: `Une **expression régulière** (ou rationnelle) décrit un langage au moyen de trois opérations seulement. Elle est l’outil usuel pour rechercher et valider des chaînes : analyseurs lexicaux, grep, validation de formulaires, éditeurs de texte.

## Définition inductive
Sur un alphabet Σ, les expressions régulières et les langages qu’elles dénotent sont définis ainsi :
| Expression | Langage dénoté |
| ∅ | l’ensemble vide |
| ε | {ε}, réduit au mot vide |
| a (un symbole) | {a} |
| union de e et de f | L(e) ∪ L(f) |
| e f (concaténation) | L(e) L(f) |
| e∗ (étoile) | L(e)∗ : zéro, une ou plusieurs répétitions |

Les **priorités** sont : l’étoile d’abord, puis la concaténation, puis l’union. Ainsi **ab|c** désigne (ab) | c, c’est-à-dire les mots ab et c, et **ab∗** désigne a suivi d’un nombre quelconque de b. Des parenthèses lèvent toute ambiguïté : **(ab)∗** répète le bloc ab. Attention à l’étoile d’un langage contenant ε ou à ∅∗, qui vaut {ε}.

Exemples de langages sur {a, b} : **(a|b)∗** est l’ensemble de tous les mots ; **(a|b)∗ab** les mots qui finissent par ab ; **b∗ab∗ab∗** les mots qui contiennent exactement deux a ; **(aa)∗** les mots formés d’un nombre pair de a, sans b.

## Équivalences utiles
Deux expressions sont **équivalentes** si elles dénotent le même langage. Quelques identités :
- **(a|b)∗ = (a∗b∗)∗** : tous les mots, écrits de deux manières ;
- **a∗ = ε | a a∗** ;
- **(ab)∗a = a(ba)∗** ;
- e | e = e, et e ∅ = ∅ ;
- **(e∗)∗ = e∗**.

## Le théorème de Kleene
Le théorème de **Kleene** établit que **les langages dénotés par une expression régulière sont exactement les langages reconnus par un automate fini**. Deux constructions le démontrent et servent en pratique :
- de l’expression à l’automate : la **construction de Thompson** associe un petit AFN avec ε-transitions à chaque opérateur (union, concaténation, étoile) et les assemble ; l’automate obtenu a un nombre d’états **linéaire** en la taille de l’expression ;
- de l’automate à l’expression : l’**élimination d’états** (méthode de McNaughton et Yamada ou de Brzozowski) remplace progressivement les états par des transitions étiquetées par des expressions.

On a donc trois formalismes de même pouvoir : AFD, AFN et expressions régulières. Les langages dénotés sont aussi ceux des grammaires **régulières** (type 3).

## Expressions régulières « de la pratique »
Les bibliothèques usuelles (par exemple le module **re** de Python) ajoutent des notations qui n’étendent pas la théorie : **+** (une ou plusieurs occurrences, e+ vaut e e∗), **?** (zéro ou une), les classes de caractères comme **[a-z]**, le point (n’importe quel caractère) et les ancres de début et de fin de ligne. En revanche, les **références arrière** (retrouver un groupe déjà lu) permettent de reconnaître des langages qui **ne sont pas rationnels** ; ces « regex » dépassent alors le cadre du théorème de Kleene et peuvent être coûteuses à évaluer.

Pour valider un format simple, comme un code postal à cinq chiffres, une telle expression suffit : **re.fullmatch** exige que la chaîne entière corresponde. Mais on ne peut pas, par une expression régulière, vérifier qu’un texte a ses parenthèses correctement imbriquées, car ce langage demande de compter sans limite.

> Une expression régulière sait décrire des motifs répétitifs et des choix, mais pas compter : tout ce qui demande de comparer deux quantités arbitraires nécessite des grammaires.

!> L’erreur classique : écrire a|b∗ en pensant à (a|b)∗. La première dénote a ou une suite de b ; la seconde tous les mots sur {a, b}.

## Cas pratique
*Situation.* Écrire une expression pour les mots binaires qui ne contiennent pas deux 1 consécutifs, puis une pour les mots contenant exactement deux a.

*Analyse.* Pour les mots sans deux 1 consécutifs : chaque 1 doit être suivi d’un 0 ou de la fin du mot. On peut écrire **(0|10)∗(ε|1)** : une suite de blocs 0 ou 10, puis éventuellement un dernier 1. Test : 0101 se décompose en 0, 10, puis 1 ; 0110 n’est pas engendré, car le premier 1 est suivi d’un 1. Pour exactement deux a, on place les deux a et l’on autorise des b partout ailleurs : **b∗ab∗ab∗**. Le mot baba convient (deux a), le mot bab non (un seul), aaa non (trois).

*Conclusion.* Dans les deux cas, on raisonne par blocs répétables et par positions imposées. Par le théorème de Kleene, chacune de ces expressions admet un automate fini équivalent ; celui des mots sans 11 a seulement trois états (dernier symbole 0, dernier symbole 1, puits).`,
          },
          questions: [
            ['Quelle opération a la priorité la plus haute dans une expression régulière ?', ['L’union', 'La concaténation', 'L’étoile', 'Aucune, tout est égal'], 2, 'L’étoile s’applique au plus petit facteur à sa gauche, avant la concaténation puis l’union.'],
            ['Quels mots dénote l’expression ab|c ?', ['ab et c', 'abc seulement', 'a, b et c', 'ac et bc'], 0, 'La concaténation est prioritaire sur l’union : c’est (ab) | c.'],
            ['Quel mot appartient au langage de a∗b∗ ?', ['aabbb', 'bba', 'aba', 'baab'], 0, 'Le langage est formé d’une suite de a suivie d’une suite de b, sans retour au a.'],
            ['Quel langage dénote (aa)∗ ?', ['Les mots de a de longueur paire (y compris le mot vide)', 'Les mots de a de longueur impaire', 'Tous les mots sur {a, b}', 'Le seul mot aa'], 0, 'On répète le bloc aa zéro, une ou plusieurs fois : ε, aa, aaaa, …'],
            ['Quel mot n’appartient pas à (a|b)∗ab ?', ['ab', 'bab', 'aab', 'aba'], 3, 'aba se termine par a, pas par ab.'],
            ['Quel langage dénote ∅∗ ?', ['∅', '{ε}', 'Σ∗', '{∅}'], 1, 'L’étoile contient toujours le mot vide (zéro répétition) : ∅∗ = {ε}.'],
            ['Le mot ab appartient-il au langage de a|b∗ ?', ['Oui', 'Non : le langage contient a et les mots formés uniquement de b', 'Oui, car a|b∗ vaut (a|b)∗', 'Seulement s’il est précédé de ε'], 1, 'L’étoile ne porte que sur b : le langage est {a} ∪ {bⁿ}.'],
            ['Combien de mots de longueur au plus 2 le langage (a|b)∗ contient-il ?', ['4', '6', '7', '8'], 2, '1 mot vide, 2 mots de longueur 1 et 4 de longueur 2 : 1 + 2 + 4 = 7.'],
            ['Que dit le théorème de Kleene ?', ['Tout langage est reconnu par un automate fini', 'Les langages dénotés par des expressions régulières sont exactement les langages reconnus par des automates finis', 'Les AFN sont plus puissants que les AFD', 'Les grammaires algébriques sont reconnues par des automates finis'], 1, 'Expressions régulières, AFD et AFN ont le même pouvoir d’expression.'],
            ['Quelle construction transforme une expression régulière en automate ?', ['La construction de Thompson', 'L’algorithme de Dijkstra', 'Le tri fusion', 'Le théorème des restes chinois'], 0, 'Thompson associe à chaque opérateur un automate avec ε-transitions et les assemble.'],
            ['Quel langage ne peut pas être décrit par une expression régulière ?', ['Les mots qui finissent par ab', 'Les mots de la forme aⁿ bⁿ', 'Les mots contenant deux a', 'Les mots de longueur paire'], 1, 'Comparer le nombre de a et de b demande une mémoire non bornée.'],
            ['Que signifie le quantificateur + dans un motif comme a+ ?', ['Zéro ou une occurrence', 'Une ou plusieurs occurrences', 'Exactement deux occurrences', 'Aucune occurrence'], 1, 'e+ est une abréviation de e e∗ : au moins une occurrence.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les grammaires algébriques',
          axe: 'Théorie des langages et compilation — 2e année',
          lecon: {
            titre: 'Règles de production, dérivations, arbres et ambiguïté',
            cours: `Les automates finis ne savent pas compter sans limite : ils ne peuvent pas reconnaître les parenthèses bien imbriquées ni la syntaxe des langages de programmation. Les **grammaires algébriques** (ou hors contexte) y répondent, et c’est le formalisme de base de la syntaxe des langages informatiques.

## Définition
Une **grammaire** est un quadruplet G = (N, T, P, S) : un ensemble fini de **non-terminaux** N (les catégories syntaxiques), un ensemble fini de **terminaux** T (l’alphabet des mots produits), un ensemble de **règles de production** P et un **axiome** S, non-terminal de départ. Dans une grammaire **algébrique**, chaque règle a la forme **A → w** : le membre gauche est **un seul non-terminal** et le membre droit un mot quelconque de terminaux et de non-terminaux (éventuellement ε).

Une **dérivation** remplace pas à pas un non-terminal par le membre droit de l’une de ses règles ; on note ⇒ un pas et ⇒∗ un nombre quelconque de pas. Le **langage engendré** est l’ensemble des mots de **terminaux seuls** que l’on peut dériver de l’axiome. Une dérivation est **gauche** (respectivement **droite**) si l’on remplace toujours le non-terminal le plus à gauche (à droite).

## Exemples fondamentaux
- **S → aSb | ε** engendre {aⁿ bⁿ : n ≥ 0}, langage non reconnaissable par automate fini. Dérivation de aabb : S ⇒ aSb ⇒ aaSbb ⇒ aabb, soit 3 pas.
- **S → (S)S | ε** engendre les parenthésages bien formés. Dérivation de ()() : S ⇒ (S)S ⇒ ()S ⇒ ()(S)S ⇒ ()()S ⇒ ()().
- **S → aSa | bSb | a | b | ε** engendre les palindromes sur {a, b}. Dérivation de abba : S ⇒ aSa ⇒ abSba ⇒ abba.

## Arbres de dérivation et ambiguïté
Un **arbre de dérivation** a l’axiome pour racine, un non-terminal comme nœud interne dont les fils sont les symboles du membre droit de la règle appliquée, et les terminaux pour feuilles ; ses feuilles, lues de gauche à droite, forment le mot dérivé. À un arbre correspond une unique dérivation gauche.

Une grammaire est **ambiguë** si un mot de son langage admet **au moins deux arbres de dérivation** (de façon équivalente, deux dérivations gauches distinctes). Soit **E → E + E | E × E | n** : le mot n + n × n a deux arbres, l’un regroupant (n + n) × n, l’autre n + (n × n), ce qui donne deux sens différents. On lève l’ambiguïté en codant les **priorités** dans la grammaire :
**E → E + T | T**, **T → T × F | F**, **F → n | (E)**. La multiplication, plus profonde dans l’arbre, est effectuée avant l’addition ; la récursivité à gauche fixe l’associativité à gauche. Un langage est **intrinsèquement ambigu** s’il n’a que des grammaires ambiguës, mais c’est rare.

## Hiérarchie de Chomsky
| Type | Grammaires | Forme des règles | Reconnaissance |
| 3 | régulières | A → aB ou A → a (ou ε) | automates finis |
| 2 | algébriques | A → w | automates à pile |
| 1 | contextuelles | αAβ → αwβ | machines à mémoire linéairement bornée |
| 0 | générales | α → β | machines de Turing |

Chaque type contient le suivant : tout langage régulier est algébrique, mais {aⁿ bⁿ} est algébrique **sans être régulier**. Les langages algébriques sont **clos** par union, concaténation et étoile, mais **pas** par intersection ni par complémentaire : l’intersection de {aⁿ bⁿ cᵐ} et de {aᵐ bⁿ cⁿ} donne {aⁿ bⁿ cⁿ}, qui n’est pas algébrique.

Une grammaire en **forme normale de Chomsky** n’a que des règles A → BC (deux non-terminaux) ou A → a (un terminal), avec éventuellement S → ε ; toute grammaire algébrique s’y met, ce qui facilite des algorithmes comme celui de Cocke, Younger et Kasami.

> Une grammaire décrit une structure, pas seulement un ensemble de mots : l’arbre de dérivation donne le sens du mot, et c’est lui que les compilateurs exploitent.

!> L’erreur classique : écrire une grammaire ambiguë pour des expressions arithmétiques. La même expression reçoit alors deux évaluations possibles.

## Cas pratique
*Situation.* Définir une grammaire pour les expressions formées de nombres n, de l’addition, de la multiplication et de parenthèses, puis dériver n + n × n.

*Analyse.* On prend la grammaire stratifiée : **E → E + T | T**, **T → T × F | F**, **F → n | (E)**. Dérivation gauche de n + n × n : E ⇒ E + T ⇒ T + T ⇒ F + T ⇒ n + T ⇒ n + T × F ⇒ n + F × F ⇒ n + n × F ⇒ n + n × n. Un seul arbre existe : la multiplication, issue de T, est sous le nœud de l’addition, donc effectuée en premier, ce qui donne n + (n × n).

*Conclusion.* La grammaire est non ambiguë et traduit les priorités usuelles ; c’est ce schéma, étendu, qui sert de base à la syntaxe des langages de programmation et au travail des analyseurs syntaxiques.`,
          },
          questions: [
            ['Quelle est la forme des règles d’une grammaire algébrique ?', ['Un seul non-terminal au membre gauche', 'Deux terminaux au membre gauche', 'Un mot de terminaux au membre gauche', 'Aucune restriction'], 0, 'Les règles A → w sont dites hors contexte : on remplace A quel que soit ce qui l’entoure.'],
            ['Quel langage engendre S → aSb | ε ?', ['Les mots a suivis de b', 'Les mots aⁿ bⁿ avec n ≥ 0', 'Tous les mots sur {a, b}', 'Les palindromes sur {a, b}'], 1, 'Chaque application de la première règle ajoute un a à gauche et un b à droite.'],
            ['Combien de pas de dérivation faut-il pour obtenir aabb avec S → aSb | ε ?', ['2', '3', '4', '5'], 1, 'Deux fois S → aSb, puis S → ε : trois pas.'],
            ['Le mot abab est-il engendré par S → aSb | ε ?', ['Oui', 'Non : il n’est pas de la forme aⁿ bⁿ', 'Oui, avec n = 2', 'Oui, avec n = 1'], 1, 'Dans aⁿ bⁿ tous les a précèdent tous les b.'],
            ['Qu’est-ce qu’une grammaire ambiguë ?', ['Une grammaire sans axiome', 'Une grammaire dont un mot a au moins deux arbres de dérivation', 'Une grammaire qui n’engendre aucun mot', 'Une grammaire à une seule règle'], 1, 'L’ambiguïté se définit par l’existence de plusieurs arbres, donc de plusieurs sens possibles.'],
            ['Quelle règle correspond à la forme normale de Chomsky ?', ['A → aBc', 'A → BC', 'AB → CD', 'A → aaa'], 1, 'En forme normale de Chomsky, les règles sont A → BC (deux non-terminaux) ou A → a (un terminal).'],
            ['Le mot abba est-il engendré par S → aSa | bSb | a | b | ε ?', ['Oui : S ⇒ aSa ⇒ abSba ⇒ abba', 'Non, car il est de longueur paire', 'Non, car il contient deux b', 'Oui, mais seulement avec la règle S → a'], 0, 'La grammaire engendre les palindromes ; abba se lit de la même manière dans les deux sens.'],
            ['Avec S → (S)S | ε, quel mot est engendré ?', ['(()', ')(', '()()', '())('], 2, 'S ⇒ (S)S ⇒ ()S ⇒ ()(S)S ⇒ ()()S ⇒ ()() ; les autres ne sont pas bien parenthésés.'],
            ['Quel type de grammaire de la hiérarchie de Chomsky correspond aux langages reconnus par des automates finis ?', ['Type 0', 'Type 1', 'Type 2', 'Type 3'], 3, 'Les grammaires régulières, de type 3, engendrent exactement les langages rationnels.'],
            ['Le langage aⁿ bⁿ est-il algébrique et régulier ?', ['Algébrique mais pas régulier', 'Régulier mais pas algébrique', 'Ni l’un ni l’autre', 'Les deux'], 0, 'La grammaire S → aSb | ε l’engendre, mais aucun automate fini ne le reconnaît.'],
            ['Pourquoi stratifie-t-on la grammaire des expressions en E, T et F ?', ['Pour économiser de la mémoire', 'Pour coder les priorités (multiplication avant addition) et supprimer l’ambiguïté', 'Pour pouvoir utiliser des expressions régulières', 'Pour accepter plus de mots'], 1, 'La multiplication, plus profonde dans l’arbre, est évaluée avant l’addition ; chaque expression n’a qu’un arbre.'],
            ['La classe des langages algébriques est close par intersection.', ['Vrai', 'Faux'], 1, 'L’intersection de {aⁿ bⁿ cᵐ} et de {aᵐ bⁿ cⁿ} est {aⁿ bⁿ cⁿ}, qui n’est pas algébrique.'],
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
