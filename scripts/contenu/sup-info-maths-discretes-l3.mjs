// MATHÉMATIQUES POUR L’INFORMATIQUE — L3 INFO (licence d’informatique, 3e année).
// Matière `info-maths-discretes`, classe « L3 info ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, jamais en début de ligne.

const brut = {
  slug: 'info-maths-discretes',
  nom: 'Mathématiques pour l’informatique',

  titreMigration: 'MATHÉMATIQUES POUR L’INFORMATIQUE L3 INFO — LOGIQUE DU PREMIER ORDRE, RSA, CODES CORRECTEURS (3 chapitres)',

  motif: `Contenu de la matière info-maths-discretes de la licence d’informatique,
troisième année (classe « L3 info »).

Trois chapitres : la logique du premier ordre ; la cryptographie RSA ; les codes correcteurs.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La logique du premier ordre',
          axe: 'Mathématiques pour l’informatique — 3e année',
          lecon: {
            titre: 'Quantifier sur des objets : syntaxe, sémantique et limites',
            cours: `La logique propositionnelle ne sait parler que de propositions entières, vraies ou fausses. Elle ne peut pas exprimer « tout entier a un successeur » ni « il existe un sommet adjacent à tous les autres ». La **logique du premier ordre** (ou calcul des prédicats) ajoute des **objets**, des **prédicats** qui portent sur eux et des **quantificateurs**. Elle est le langage des bases de données relationnelles, de la spécification de programmes et des assistants de preuve.

## Syntaxe
Une **signature** fixe des symboles de constantes, de fonctions (avec leur arité) et de prédicats (avec leur arité). On construit :
- des **termes** : variables, constantes, ou f(t1, …, tk) où f est un symbole de fonction ;
- des **formules atomiques** : P(t1, …, tk), ou l’égalité t1 = t2 ;
- des **formules**, avec les connecteurs ¬, ∧, ∨, → et les quantificateurs **∀** (« pour tout ») et **∃** (« il existe »).

Dans ∀x φ, le quantificateur **lie** x. Une occurrence de variable est **liée** si elle est dans la portée d’un quantificateur sur cette variable, **libre** sinon. Une formule sans variable libre est une **formule close** (ou énoncé) : elle est vraie ou fausse sans autre précision.

## Sémantique
Une **structure** M se donne un **domaine** non vide D, une interprétation de chaque constante (un élément de D), de chaque fonction (une application sur D) et de chaque prédicat (une relation sur D). Une **valuation** associe un élément de D à chaque variable libre. On définit alors la satisfaction : ∀x φ est vraie si φ est vraie **pour tous** les éléments de D, ∃x φ est vraie si elle l’est pour **au moins un**.
- Un **modèle** d’un énoncé est une structure dans laquelle il est vrai.
- Un énoncé est **valide** s’il est vrai dans toute structure, **satisfaisable** s’il a au moins un modèle.
- Contrairement à la logique propositionnelle, on ne peut pas tester la validité avec une table de vérité : il y a une infinité de structures possibles.

## Équivalences et règles de calcul
| Formule | Équivalente à |
| ¬∀x P(x) | ∃x ¬P(x) |
| ¬∃x P(x) | ∀x ¬P(x) |
| ∀x (P(x) ∧ Q(x)) | ∀x P(x) ∧ ∀x Q(x) |
| ∃x (P(x) ∨ Q(x)) | ∃x P(x) ∨ ∃x Q(x) |

Attention : ∀ ne se distribue pas sur ∨, ni ∃ sur ∧. Surtout, **l’ordre des quantificateurs différents compte** : ∀x ∃y R(x, y) (chaque x a son y) est plus faible que ∃y ∀x R(x, y) (un même y convient pour tous les x). La seconde implique la première, jamais l’inverse.

## Formes normales et déduction
Toute formule est équivalente à une formule **prénexe** (tous les quantificateurs en tête, suivis d’une partie sans quantificateur). La **skolémisation** élimine les ∃ en introduisant des fonctions : ∀x ∃y R(x, y) devient ∀x R(x, f(x)), formule équisatisfaisable (satisfaisable exactement quand l’originale l’est). C’est le point de départ de la **résolution** du premier ordre, utilisée par les démonstrateurs automatiques comme Prolog.

## Grands résultats
- **Complétude de Gödel (1930)** : une formule est valide si et seulement si elle est démontrable dans un système de déduction usuel.
- **Compacité** : un ensemble d’énoncés a un modèle si chacune de ses parties finies en a un.
- **Indécidabilité (Church et Turing, 1936)** : il n’existe pas d’algorithme qui décide si un énoncé du premier ordre est valide. La validité est seulement **semi-décidable** : on peut énumérer les démonstrations et s’arrêter si l’on trouve celle de l’énoncé.

> Le premier ordre est le bon compromis : assez expressif pour formaliser les mathématiques, assez rigide pour posséder un système de preuve complet.

!> L’erreur classique : intervertir ∀ et ∃ dans une formalisation. « Tous les chats sont noirs » s’écrit ∀x (Chat(x) → Noir(x)), jamais ∀x (Chat(x) ∧ Noir(x)) qui affirme que tout objet est un chat noir.

## Cas pratique
*Situation.* Soit l’énoncé A : ∀x ∃y (y < x) et l’énoncé B : ∃y ∀x (y ≤ x). Les évaluer dans (ℕ, <, ≤) puis dans (ℤ, <, ≤).

*Analyse.* Dans ℕ, A est faux : pour x = 0, aucun entier naturel y ne vérifie y < 0. B est vrai : y = 0 est inférieur ou égal à tout entier naturel. Dans ℤ, A est vrai : pour tout x, y = x − 1 convient. B est faux : quel que soit y, l’entier y − 1 est strictement plus petit, donc y ≤ y − 1 est fausse.

*Conclusion.* A est vrai dans ℤ et faux dans ℕ, B est vrai dans ℕ et faux dans ℤ : aucun des deux énoncés n’est valide, et ils ne sont pas équivalents. Le principe général reste que ∃y ∀x implique ∀x ∃y, mais pas l’inverse.`,
          },
          questions: [
            ['Quelle formule est équivalente à ¬∀x P(x) ?', ['∀x ¬P(x)', '∃x ¬P(x)', '¬∃x P(x)', '∃x P(x)'], 1, 'Nier « tous vérifient P », c’est affirmer qu’il en existe au moins un qui ne la vérifie pas.'],
            ['Dans la formule ∀x (P(x, y) ∧ ∃z Q(z)), quelles variables sont libres ?', ['x seulement', 'y seulement', 'x et y', 'x, y et z'], 1, 'x est liée par ∀ et z par ∃ ; seule y n’est dans la portée d’aucun quantificateur.'],
            ['Dans (ℕ, <), l’énoncé ∀x ∃y (x < y) est…', ['Faux', 'Vrai, avec y = x + 1', 'Vrai, avec y = x − 1', 'Sans signification'], 1, 'Tout entier naturel a un successeur strictement plus grand, par exemple x + 1.'],
            ['Dans quelle structure l’énoncé ∀x ∃y (y < x) est-il vrai ?', ['(ℕ, <)', '(ℤ, <)', '({0, 1, 2}, <)', '({0}, <)'], 1, 'Dans ℤ, y = x − 1 convient toujours ; dans les trois autres, le plus petit élément n’a pas de prédécesseur strict.'],
            ['Quelle formule est valide (vraie dans toute structure) ?', ['∃x P(x) → ∀x P(x)', '∀x ∃y R(x, y) → ∃y ∀x R(x, y)', '∀x P(x) → ∃x P(x)', '∃x P(x) ∧ ∃x ¬P(x)'], 2, 'Le domaine d’une structure n’est jamais vide : si P est vraie pour tous, elle l’est pour au moins un élément.'],
            ['Que dit le théorème de complétude de Gödel (1930) ?', ['Toute formule est démontrable ou réfutable', 'Toute formule valide est démontrable', 'La validité est décidable', 'Toute formule satisfaisable est valide'], 1, 'Il fait coïncider validité sémantique et démontrabilité ; il n’affirme rien sur les formules ni valides ni réfutables.'],
            ['Que sait-on de la validité des énoncés du premier ordre ?', ['Elle est décidable par table de vérité', 'Elle est semi-décidable mais indécidable', 'Elle est décidable en temps polynomial', 'Elle n’est même pas semi-décidable'], 1, 'On peut énumérer les démonstrations (semi-décision), mais Church et Turing ont montré qu’aucun algorithme ne tranche toujours.'],
            ['Quel est l’effet de la skolémisation sur ∀x ∃y R(x, y) ?', ['∀x R(x, f(x)) avec un nouveau symbole de fonction f', '∃y R(c, y) avec une constante c', '∀x ∀y R(x, y)', '∃x R(x, x)'], 0, 'On remplace l’existentiel par une fonction des variables universelles qui le précèdent ; la formule obtenue est équisatisfaisable.'],
            ['Quelle formule est équivalente à ¬∃x ∀y R(x, y) ?', ['∃x ∃y ¬R(x, y)', '∀x ∃y ¬R(x, y)', '∀x ∀y ¬R(x, y)', '∃y ∀x ¬R(x, y)'], 1, 'On fait passer la négation à travers chaque quantificateur en l’inversant : ¬∃ devient ∀, puis ¬∀ devient ∃.'],
            ['Quelle formule traduit « Aucun chat n’est un chien » ?', ['∀x (Chat(x) → ¬Chien(x))', '∀x (Chat(x) ∧ ¬Chien(x))', '∃x (Chat(x) → ¬Chien(x))', '¬∀x (Chat(x) → Chien(x))'], 0, 'Tout objet qui est un chat n’est pas un chien ; la conjonction affirmerait que tout objet est un chat.'],
            ['Dans le cas pratique, l’énoncé ∃y ∀x (y ≤ x) est vrai dans…', ['(ℤ, ≤) seulement', '(ℕ, ≤) seulement', 'ni (ℕ, ≤) ni (ℤ, ≤)', '(ℕ, ≤) et (ℤ, ≤)'], 1, 'Dans ℕ, y = 0 est un minimum ; ℤ n’a pas de plus petit élément.'],
            ['∀x ∃y R(x, y) est équivalent à ∃y ∀x R(x, y).', ['Vrai', 'Faux'], 1, 'Seule l’implication dans le sens ∃∀ vers ∀∃ est valide ; la réciproque est fausse, comme le montre la relation < dans ℤ.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La cryptographie : RSA',
          axe: 'Mathématiques pour l’informatique — 3e année',
          lecon: {
            titre: 'Chiffrer avec une clé publique grâce à l’arithmétique modulaire',
            cours: `En **cryptographie symétrique** (AES par exemple), la même clé chiffre et déchiffre : il faut donc la partager en secret. La **cryptographie asymétrique** résout ce problème avec deux clés : une clé **publique**, que tout le monde connaît, pour chiffrer ou vérifier une signature, et une clé **privée**, gardée secrète, pour déchiffrer ou signer. **RSA**, publié en 1977 par Rivest, Shamir et Adleman, repose sur une asymétrie de difficulté : multiplier deux grands nombres premiers est facile, retrouver les facteurs de leur produit est réputé très difficile.

## Les outils mathématiques
- La **fonction d’Euler** φ(n) compte les entiers de 1 à n premiers avec n. Pour p premier, φ(p) = p − 1 ; pour deux premiers distincts p et q, **φ(pq) = (p − 1)(q − 1)**.
- Le **théorème d’Euler** : si a est premier avec n, alors a^φ(n) ≡ 1 (mod n). Le petit théorème de Fermat en est le cas n premier.
- L’**algorithme d’Euclide étendu** calcule l’inverse modulaire : si e est premier avec m, il fournit d tel que e × d ≡ 1 (mod m).
- L’**exponentiation rapide** (par carrés successifs) calcule a^e mod n en O(log e) multiplications, en réduisant modulo n à chaque étape, sans jamais écrire le nombre a^e entier.

## Génération des clés
1. Choisir deux grands nombres premiers distincts p et q.
2. Calculer le **module** n = p × q et φ(n) = (p − 1)(q − 1).
3. Choisir un **exposant public** e premier avec φ(n) (on utilise souvent 65 537).
4. Calculer l’**exposant privé** d, inverse de e modulo φ(n).

La clé publique est (n, e) ; la clé privée est d (avec p, q et φ(n), à garder secrets).

## Chiffrement, déchiffrement, correction
Un message est un entier m tel que 0 ≤ m < n. On chiffre par **c = m^e mod n** et l’on déchiffre par **m = c^d mod n**.

*Pourquoi ça marche.* Comme e × d ≡ 1 (mod φ(n)), on écrit e × d = 1 + k × φ(n). Alors c^d ≡ m^(1 + kφ(n)) = m × (m^φ(n))^k. Si m est premier avec n, le théorème d’Euler donne (m^φ(n))^k ≡ 1, donc c^d ≡ m. Si m n’est pas premier avec n, on conclut modulo p et modulo q séparément puis avec le théorème des restes chinois : le résultat reste vrai pour tout m dans [0, n[.

## Signature
Pour signer, on applique la clé **privée** à l’empreinte h du message : s = h^d mod n. Tout le monde vérifie avec la clé publique : s^e mod n doit redonner h.

## Sécurité et bonnes pratiques
- Casser RSA par la clé publique suppose de factoriser n pour retrouver φ(n) puis d. On utilise aujourd’hui des modules d’au moins 2 048 bits.
- Le **RSA « scolaire »** ci-dessus est **déterministe** : un même message donne toujours le même chiffré, et il est malléable. En pratique, on ajoute un **remplissage aléatoire** (OAEP pour le chiffrement, PSS pour la signature).
- RSA est lent : on l’utilise surtout pour échanger une clé symétrique, ensuite employée pour chiffrer les données.
- Un ordinateur quantique assez puissant exécuterait l’**algorithme de Shor** (1994), qui factorise en temps polynomial : c’est la raison de la cryptographie post-quantique.

> La sécurité de RSA n’est pas prouvée : elle repose sur l’absence d’algorithme de factorisation efficace connu sur machine classique.

!> L’erreur classique : choisir un exposant e non premier avec φ(n). Il n’a alors pas d’inverse modulo φ(n), et le déchiffrement est impossible.

## Cas pratique
*Situation.* Avec les petits nombres p = 3 et q = 11 (d’école, bien sûr inutilisables en réalité), générer des clés RSA, chiffrer le message m = 4, puis le déchiffrer.

*Analyse.* n = 3 × 11 = 33 et φ(n) = 2 × 10 = 20. On choisit e = 3, premier avec 20. On cherche d tel que 3d ≡ 1 (mod 20) : 3 × 7 = 21 ≡ 1, donc d = 7. Chiffrement : c = 4³ mod 33 = 64 mod 33 = 31. Déchiffrement : 31 ≡ −2 (mod 33), donc 31⁷ ≡ (−2)⁷ = −128 ; or −128 + 4 × 33 = 4.

*Conclusion.* On retrouve m = 4 : la clé publique est (33, 3), la clé privée est 7, et le message chiffré est 31.`,
          },
          questions: [
            ['Que vaut φ(35), sachant que 35 = 5 × 7 ?', ['34', '24', '12', '35'], 1, 'φ(pq) = (p − 1)(q − 1) = 4 × 6 = 24.'],
            ['Pour φ(n) = 20, lequel de ces entiers est un exposant public e valide ?', ['4', '5', '7', '10'], 2, 'Il faut e premier avec 20 ; 4, 5 et 10 ont un diviseur commun avec 20, alors que 7 est premier avec 20.'],
            ['Avec φ(n) = 20 et e = 7, quel est l’exposant privé d ?', ['3', '7', '13', '17'], 0, '7 × 3 = 21 ≡ 1 (mod 20), donc d = 3.'],
            ['Avec p = 5, q = 7 et e = 5, quel est l’exposant privé d ?', ['5', '7', '19', '24'], 0, 'φ(35) = 24 et 5 × 5 = 25 ≡ 1 (mod 24) : d = 5.'],
            ['Avec la clé publique (n, e) = (33, 3), que devient le message m = 2 ?', ['6', '8', '9', '5'], 1, '2³ = 8, et 8 est déjà inférieur à 33.'],
            ['Avec la clé publique (33, 3), que devient le message m = 5 ?', ['15', '26', '8', '2'], 1, '5³ = 125 et 125 − 3 × 33 = 26.'],
            ['Quelle partie de la clé doit rester secrète ?', ['Le module n', 'L’exposant e', 'L’exposant d', 'Aucune des trois'], 2, 'Connaître d permet de déchiffrer ; n et e sont publics.'],
            ['Sur quelle difficulté repose la sécurité de RSA ?', ['Le calcul de logarithmes discrets', 'La factorisation de n en nombres premiers', 'Le calcul de la somme de deux grands nombres', 'Le tri de grands tableaux'], 1, 'Retrouver p et q à partir de n donne φ(n) puis d.'],
            ['À quoi sert l’exponentiation rapide en RSA ?', ['À choisir les nombres premiers', 'À calculer m puissance e modulo n en O(log e) multiplications', 'À factoriser n', 'À chiffrer sans clé'], 1, 'Par carrés successifs et réductions modulo n, on évite de manipuler un nombre de plusieurs millions de chiffres.'],
            ['Dans RSA, comment signe-t-on un message ?', ['Avec la clé publique du destinataire', 'Avec la clé privée du signataire, vérifiée avec sa clé publique', 'Avec une clé symétrique partagée', 'En chiffrant deux fois avec la clé publique'], 1, 'Seul le détenteur de d peut produire une signature que tout le monde peut vérifier avec e.'],
            ['Que vaut 3⁴ modulo 10 ?', ['1', '3', '9', '4'], 0, 'φ(10) = 4 et 3 est premier avec 10 : par le théorème d’Euler, 3⁴ = 81 ≡ 1 (mod 10).'],
            ['RSA « scolaire », sans remplissage, est sûr tel quel pour chiffrer des messages.', ['Vrai', 'Faux'], 1, 'Il est déterministe et malléable ; en pratique on utilise un remplissage aléatoire tel que OAEP.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les codes correcteurs',
          axe: 'Mathématiques pour l’informatique — 3e année',
          lecon: {
            titre: 'Ajouter de la redondance pour détecter et corriger les erreurs',
            cours: `Sur un canal bruité (réseau, disque, support optique, liaison spatiale), des bits sont altérés. Un **code correcteur** ajoute de la **redondance** aux données avant leur transmission pour que le récepteur détecte, voire corrige, les erreurs. C’est le principe des codes Reed-Solomon (disques compacts, QR codes), des codes de Hamming (mémoires ECC) et de nombreux codes modernes.

## Vocabulaire
Un **code** C de longueur n est un ensemble de mots de n symboles (ici des bits). Ses éléments sont les **mots de code** ; un mot reçu qui n’en est pas un révèle une erreur. La **distance de Hamming** d(x, y) est le nombre de positions où x et y diffèrent. La **distance minimale** d du code est le minimum de d(x, y) pour deux mots de code distincts.

| Distance minimale d | Erreurs détectées | Erreurs corrigées |
| 2 | 1 | 0 |
| 3 | 2 | 1 |
| 5 | 4 | 2 |
| d quelconque | d − 1 | ⌊(d − 1) / 2⌋ |

La correction se fait par **décodage au plus proche voisin** : on remplace le mot reçu par le mot de code le plus proche. Cela fonctionne tant que le nombre d’erreurs est inférieur ou égal à ⌊(d − 1) / 2⌋, car les boules de rayon ce nombre autour des mots de code sont disjointes.

## Premiers exemples
- **Code de répétition** : on répète chaque bit trois fois (000 et 111). Longueur 3, un seul bit d’information, d = 3 : il corrige 1 erreur, mais le rendement est médiocre (1 bit utile pour 3 envoyés).
- **Bit de parité** : on ajoute à 7 bits un 8e bit qui rend pair le nombre de 1. Ici d = 2 : toute erreur simple est détectée, mais ne peut pas être localisée donc corrigée.

## Codes linéaires
Un **code linéaire** [n, k, d] est un sous-espace vectoriel de dimension k de F2^n (les mots de n bits, avec l’addition modulo 2). Il contient 2^k mots, et la somme de deux mots de code est un mot de code. Il est décrit par :
- une **matrice génératrice** G de taille k × n : le mot de code associé au message m est m × G ;
- une **matrice de contrôle** H de taille (n − k) × n, telle qu’un mot y est dans le code si et seulement si H × yᵀ = 0. Le vecteur **s = H × yᵀ** est le **syndrome**.

Le syndrome d’un mot reçu y = c + e (c mot de code, e erreur) ne dépend que de e : s = H × eᵀ. Pour une erreur simple en position i, il est égal à la i-ième colonne de H. La **borne de Singleton** donne d ≤ n − k + 1 ; les codes qui l’atteignent (comme Reed-Solomon) sont dits MDS.

## Le code de Hamming [7, 4, 3]
Inventé par Richard Hamming en 1950, il code 4 bits de données sur 7 bits et corrige toute erreur simple. Sa matrice de contrôle a pour colonnes **les écritures en binaire des entiers de 1 à 7** : le syndrome, lu comme un nombre en binaire, donne directement **la position de l’erreur**. Les bits de contrôle occupent les positions 1, 2 et 4, les bits de données les positions 3, 5, 6 et 7. Chaque bit de contrôle vaut le ou exclusif des bits de données qu’il surveille : p1 surveille les positions 1, 3, 5, 7 ; p2 les positions 2, 3, 6, 7 ; p4 les positions 4, 5, 6, 7.

> La distance minimale mesure à elle seule la robustesse d’un code : plus elle est grande, plus il tolère d’erreurs, au prix d’un rendement plus faible.

!> L’erreur classique : croire qu’un code qui détecte t erreurs en corrige aussi t. Il en corrige environ deux fois moins.

## Cas pratique
*Situation.* On reçoit le mot 0110111 (positions 1 à 7) émis avec le code de Hamming [7, 4, 3]. Au plus une erreur est survenue. Le corriger et lire les 4 bits de données.

*Analyse.* On calcule trois sommes modulo 2. s1 (positions 1, 3, 5, 7) = 0 + 1 + 1 + 1 = 1. s2 (positions 2, 3, 6, 7) = 1 + 1 + 1 + 1 = 0. s4 (positions 4, 5, 6, 7) = 0 + 1 + 1 + 1 = 1. Le syndrome, lu s4 s2 s1, vaut 101 en binaire, soit 5.

*Conclusion.* L’erreur est à la position 5 : on inverse ce bit et l’on obtient le mot de code 0110011. Les données, aux positions 3, 5, 6 et 7, sont 1, 0, 1, 1. Le rendement du code est 4 / 7, environ 57 %.`,
          },
          questions: [
            ['Quelle est la distance de Hamming entre 10110 et 11100 ?', ['1', '2', '3', '4'], 1, 'Les deux mots diffèrent aux positions 2 et 4 seulement.'],
            ['Combien d’erreurs le code de répétition 000 et 111 corrige-t-il ?', ['0', '1', '2', '3'], 1, 'La distance minimale est 3, donc il corrige ⌊(3 − 1) / 2⌋ = 1 erreur.'],
            ['Combien d’erreurs un code de distance minimale 5 corrige-t-il ?', ['1', '2', '4', '5'], 1, '⌊(5 − 1) / 2⌋ = 2.'],
            ['Combien d’erreurs un code de distance minimale 4 détecte-t-il au moins ?', ['1', '2', '3', '4'], 2, 'Il détecte jusqu’à d − 1 = 3 erreurs.'],
            ['Un bit de parité ajouté à un mot permet de…', ['Corriger toute erreur simple', 'Détecter toute erreur simple sans la localiser', 'Détecter toute erreur double', 'Corriger deux erreurs'], 1, 'Sa distance minimale vaut 2 : une erreur change la parité, mais n’indique pas quel bit est faux.'],
            ['Combien de mots contient un code linéaire de dimension k = 4 ?', ['4', '8', '16', '64'], 2, 'Il y a 2 puissance k mots, soit 16.'],
            ['Quelle est la distance minimale du code de Hamming [7, 4] ?', ['2', '3', '4', '7'], 1, 'C’est un code [7, 4, 3] : il corrige exactement une erreur.'],
            ['Dans le code de Hamming [7, 4], un syndrome égal à 011 indique une erreur à quelle position ?', ['1', '2', '3', '6'], 2, 'Le syndrome 011, lu en binaire, vaut 3.'],
            ['Un code [7, 4] peut-il avoir une distance minimale égale à 5 ?', ['Oui, c’est même le cas général', 'Non, la borne de Singleton impose d ≤ 4', 'Oui, mais seulement sur F2', 'Non, car n doit être égal à 2k'], 1, 'La borne de Singleton donne d ≤ n − k + 1 = 7 − 4 + 1 = 4.'],
            ['Quelle propriété définit un code linéaire binaire ?', ['Tous ses mots ont le même poids', 'La somme de deux mots de code est un mot de code', 'Sa longueur est une puissance de 2', 'Il ne contient pas le mot nul'], 1, 'C’est un sous-espace vectoriel de F2 puissance n, donc stable par addition et contenant le mot nul.'],
            ['Dans le cas pratique, quel mot de code est obtenu après correction de 0110111 ?', ['0110011', '0110110', '1110111', '0100111'], 0, 'Le syndrome 5 désigne la position 5, que l’on inverse.'],
            ['Un code de distance minimale 2 peut corriger une erreur.', ['Vrai', 'Faux'], 1, 'Il peut en détecter une, mais deux mots de code voisins laissent un mot reçu à égale distance de deux mots de code : la correction est ambiguë.'],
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
