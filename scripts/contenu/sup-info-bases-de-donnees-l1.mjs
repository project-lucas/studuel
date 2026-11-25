// BASES DE DONNÉES — L1 INFO (licence d’informatique, 1re année).
// Matière `info-bases-de-donnees`, classe « L1 info ». Les deux titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le SQL est cité en ligne, en gras, jamais en début de ligne ni
// terminé par un point-virgule (cf. la note de nsi-tle.mjs sur la migration 254).

const brut = {
  slug: 'info-bases-de-donnees',
  nom: 'Bases de données',

  titreMigration: 'BASES DE DONNÉES L1 INFO — MODÈLE RELATIONNEL, REQUÊTES SQL SIMPLES (2 chapitres)',

  motif: `Contenu de la matière info-bases-de-donnees de la licence d’informatique,
première année (classe « L1 info »).

Deux chapitres : le modèle relationnel ; les requêtes SQL simples. Chaque chapitre :
une leçon rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le modèle relationnel',
          axe: 'Bases de données — 1re année',
          lecon: {
            titre: 'Organiser les données en tables liées par des clés',
            cours: `Une **base de données** est un ensemble structuré de données, géré par un **système de gestion de bases de données (SGBD)** comme PostgreSQL, MySQL ou SQLite. Plutôt que de répartir l’information dans des fichiers dispersés, le SGBD garantit son **partage**, sa **cohérence**, sa **sécurité** et l’**indépendance** entre les programmes et le stockage physique. Le **modèle relationnel**, proposé par **Edgar F. Codd en 1970**, est le plus répandu : il représente les données sous forme de tables.

## Le vocabulaire
| Terme du modèle | Terme courant | Exemple |
| Relation | table | ELEVE |
| Attribut | colonne | nom |
| Tuple (ou n-uplet) | ligne, enregistrement | (1, "Ana", 3) |
| Domaine | ensemble des valeurs permises d’une colonne | entiers, textes |
| Schéma | nom de la relation et liste de ses attributs | ELEVE(id, nom, id_classe) |

Le **degré** d’une relation est son nombre d’attributs ; sa **cardinalité** est son nombre de tuples. Une table de 4 colonnes et 10 lignes a donc un degré de 4 et une cardinalité de 10. Dans le modèle, une relation est un **ensemble** de tuples : l’ordre des lignes est sans importance, et deux tuples ne peuvent pas être identiques.

## Les clés
- Une **clé candidate** est un attribut (ou un groupe d’attributs) qui identifie chaque tuple de façon unique et minimale. Si une table EMPLOYE(num, nom, email) a un email unique pour chacun, num et email sont tous deux des clés candidates.
- La **clé primaire** est la clé candidate retenue pour identifier les lignes. Elle est **unique** et **jamais NULL**. Une tentative d’insérer une seconde ligne avec la même clé primaire est refusée par le SGBD.
- Une **clé étrangère** est un attribut qui référence la clé primaire d’une **autre** table (ou de la même). Elle matérialise le lien entre les tables : dans ELEVE(id, nom, id_classe), l’attribut id_classe référence la clé primaire de CLASSE(id, nom).

## Les contraintes d’intégrité
Le SGBD vérifie automatiquement des règles pour empêcher l’incohérence :
- **intégrité de domaine** : chaque valeur respecte son type (un nombre dans une colonne numérique) ;
- **intégrité d’entité** : une clé primaire est unique et non nulle ;
- **intégrité référentielle** : une valeur de clé étrangère doit exister dans la table référencée (ou valoir NULL si la colonne l’autorise). Insérer un élève avec id_classe égal à 99 alors qu’aucune classe n’a cet identifiant est donc **refusé** ;
- contraintes déclarées : **NOT NULL**, **UNIQUE**, **CHECK** (une condition, par exemple une note comprise entre 0 et 20).

Pour une suppression, on précise le comportement : **ON DELETE RESTRICT** refuse de supprimer une classe encore référencée ; **ON DELETE CASCADE** supprime en cascade les élèves qui en dépendent.

## La valeur NULL
**NULL** signifie « inconnu » ou « sans valeur » : ce n’est ni 0 ni la chaîne vide. Une comparaison avec NULL n’est ni vraie ni fausse, d’où l’opérateur spécial IS NULL, étudié au chapitre suivant.

## Pourquoi plusieurs tables ?
Ranger le nom de la classe dans **chaque** ligne d’élève crée de la **redondance** : si la classe change de nom, il faut modifier des dizaines de lignes, et l’oubli d’une seule crée une **incohérence**. En séparant ELEVE et CLASSE et en les reliant par une clé étrangère, chaque information n’est écrite qu’**une fois**.

> Une bonne base de données ne répète pas l’information : elle la stocke à un seul endroit et y renvoie par des clés.

!> L’erreur classique : choisir comme clé primaire un attribut qui peut se répéter, comme le nom. Deux élèves peuvent se nommer Martin : on utilise un identifiant artificiel, unique et stable.

## Cas pratique
*Situation.* Un lycée veut gérer ses élèves et ses classes. Les classes ont un identifiant et un nom : CLASSE(id, nom) contient (1, "2de A") et (2, "2de B"). Les élèves : ELEVE(id, nom, id_classe).

*Analyse.* La clé primaire de ELEVE est id ; id_classe en est la clé étrangère, vers CLASSE. L’insertion de l’élève (10, "Lou", 2) est acceptée : la classe 2 existe. L’insertion de (11, "Max", 5) est refusée : aucune classe n’a l’identifiant 5. L’insertion d’un second élève avec l’identifiant 10 est refusée, car la clé primaire doit être unique.

*Conclusion.* Avec ON DELETE RESTRICT, supprimer la classe 2 est refusé tant qu’un élève y est inscrit ; avec ON DELETE CASCADE, la suppression emporterait aussi Lou. Le choix du comportement est donc une décision de conception, non un détail technique.`,
          },
          questions: [
            ['Comment appelle-t-on une ligne d’une relation dans le modèle relationnel ?', ['Un attribut', 'Un tuple', 'Un domaine', 'Un schéma'], 1, 'Une ligne est un tuple (ou n-uplet), une colonne est un attribut.'],
            ['Une relation a 4 colonnes et 10 lignes. Quels sont son degré et sa cardinalité ?', ['Degré 10, cardinalité 4', 'Degré 4, cardinalité 10', 'Degré 14, cardinalité 4', 'Degré 4, cardinalité 4'], 1, 'Le degré compte les attributs, la cardinalité compte les tuples.'],
            ['À quoi sert la clé primaire d’une table ?', ['À trier les lignes', 'À identifier chaque ligne de façon unique', 'À chiffrer les données', 'À relier la table à Internet'], 1, 'Elle distingue sans ambiguïté chaque tuple.'],
            ['Une clé primaire peut-elle valoir NULL ?', ['Oui, dans une ligne sur deux', 'Oui, si la table est vide', 'Non, jamais', 'Oui, pour les colonnes de texte'], 2, 'L’intégrité d’entité impose une clé primaire unique et non nulle.'],
            ['Qu’est-ce qu’une clé étrangère ?', ['Une clé écrite en langue étrangère', 'Un attribut qui référence la clé primaire d’une autre table', 'Une clé primaire composée', 'Un mot de passe de la base'], 1, 'Elle matérialise le lien entre deux tables.'],
            ['Avec ELEVE(id, nom, id_classe) et CLASSE(id, nom) contenant les classes 1 et 2, que se passe-t-il à l’insertion d’un élève avec id_classe = 99 ?', ['Elle réussit', 'Elle est refusée par l’intégrité référentielle', 'La classe 99 est créée automatiquement', 'La valeur est remplacée par 0'], 1, 'La valeur d’une clé étrangère doit exister dans la table référencée.'],
            ['Dans EMPLOYE(num, nom, email) où chaque email est unique, email est…', ['Une clé candidate', 'Obligatoirement la clé primaire', 'Une clé étrangère', 'Un domaine'], 0, 'Il identifie chaque ligne de façon unique : c’est une clé candidate, parmi lesquelles on choisit la clé primaire.'],
            ['Que signifie la valeur NULL ?', ['Zéro', 'La chaîne vide', 'Une valeur inconnue ou absente', 'Une erreur de saisie'], 2, 'NULL représente l’absence de valeur, qui n’est ni 0 ni le texte vide.'],
            ['Qui a proposé le modèle relationnel en 1970 ?', ['Edgar F. Codd', 'John von Neumann', 'Alan Turing', 'Donald Knuth'], 0, 'Edgar F. Codd, chercheur chez IBM, en est l’auteur.'],
            ['Quel est l’inconvénient de recopier le nom de la classe dans chaque ligne d’élève ?', ['La base devient illisible', 'La redondance, source d’incohérences', 'La clé primaire disparaît', 'La table devient trop petite'], 1, 'Une même information répétée peut être modifiée à un endroit et oubliée ailleurs.'],
            ['ON DELETE CASCADE sur la clé étrangère id_classe signifie que…', ['La suppression est interdite', 'La suppression d’une classe supprime les élèves qui y sont inscrits', 'Les élèves sont déplacés vers la classe 1', 'Les élèves gardent un id_classe invalide'], 1, 'La suppression se propage aux lignes dépendantes.'],
            ['Une clé primaire doit rester unique : insérer deux lignes de même clé primaire est refusé.', ['Vrai', 'Faux'], 0, 'C’est le sens de l’intégrité d’entité.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les requêtes SQL simples',
          axe: 'Bases de données — 1re année',
          lecon: {
            titre: 'Interroger et modifier une table avec SQL',
            cours: `**SQL** (Structured Query Language) est le langage standard des bases relationnelles. Il est **déclaratif** : on décrit **ce que l’on veut**, pas comment le calculer ; le SGBD choisit la méthode. Les exemples utilisent la table NOTES(nom, classe, note), contenant : (Ana, A, 12), (Ben, A, 8), (Chloé, B, 15), (Dan, B, NULL), (Eli, B, 11).

## La requête de base
**SELECT colonnes FROM table WHERE condition ORDER BY colonne LIMIT n** :
- **SELECT** choisit les colonnes (la projection) ; **SELECT** étoile pour toutes ;
- **FROM** indique la table ;
- **WHERE** filtre les lignes (la sélection) ;
- **ORDER BY** trie : ASC (croissant, par défaut) ou DESC ;
- **LIMIT** borne le nombre de lignes ;
- **DISTINCT** supprime les doublons : **SELECT DISTINCT classe** sur NOTES renvoie 2 lignes (A et B), non 5.

## Les conditions
- Comparaisons : =, <>, <, <=, >, >=. Combinaisons : AND, OR, NOT.
- **BETWEEN a AND b** : bornes **incluses**. **WHERE note BETWEEN 8 AND 12** retient Ana, Ben et Eli, soit 3 lignes.
- **IN (…)** : appartenance à une liste.
- **LIKE** : motif de texte, avec le signe pourcentage pour « n’importe quelle suite » : **WHERE nom LIKE "A%"** retient les noms qui commencent par A (Ana).
- **IS NULL** et **IS NOT NULL** : pour NULL. Écrire **note = NULL** ne renvoie **jamais** aucune ligne, car une comparaison avec NULL n’est ni vraie ni fausse ; pour retrouver Dan, on écrit **WHERE note IS NULL**. De même, **WHERE note > 10** retient Ana, Chloé et Eli, mais pas Dan.

## Les fonctions d’agrégation
Elles résument plusieurs lignes en une valeur : **COUNT**, **SUM**, **AVG**, **MIN**, **MAX**.
- **COUNT(étoile)** compte les lignes : 5.
- **COUNT(note)** compte les valeurs **non NULL** : 4.
- **AVG(note)** ignore NULL : (12 + 8 + 15 + 11) / 4 = 11,5.
- **MAX(note)** vaut 15 et **MIN(note)** vaut 8.

## Regrouper
**GROUP BY** forme un groupe par valeur d’une colonne, et l’agrégat s’applique à chaque groupe. **SELECT classe, AVG(note) FROM NOTES GROUP BY classe** renvoie une ligne par classe. Pour filtrer les **groupes**, on utilise **HAVING** ; **WHERE** filtre les **lignes avant** le regroupement et ne peut pas porter sur un agrégat.

L’ordre logique d’évaluation est : FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. Ce n’est pas l’ordre d’écriture, où SELECT vient en premier.

## Modifier les données
- **INSERT INTO NOTES VALUES (…)** ajoute une ligne.
- **UPDATE NOTES SET note = 10 WHERE nom = "Dan"** modifie des lignes.
- **DELETE FROM NOTES WHERE …** supprime des lignes.
Sans clause WHERE, **UPDATE** et **DELETE** concernent **toutes** les lignes de la table : c’est la cause de catastrophes classiques.

> Une requête SQL se lit comme une phrase : donne-moi ces colonnes, de cette table, pour les lignes qui vérifient ceci, regroupées ainsi, triées de cette façon.

!> L’erreur classique : écrire WHERE AVG(note) > 10. Un agrégat n’existe qu’après le regroupement : le filtre sur un agrégat se place dans HAVING.

## Cas pratique
*Situation.* Afficher les classes dont la moyenne des notes dépasse strictement 10, avec leur effectif noté.

*Analyse.* On regroupe par classe : **SELECT classe, AVG(note), COUNT(note) FROM NOTES GROUP BY classe HAVING AVG(note) > 10**. La classe A contient 12 et 8 : moyenne 10, effectif 2. La classe B contient 15, NULL et 11 : NULL est ignoré, la moyenne est (15 + 11) / 2 = 13 et COUNT(note) vaut 2, alors que COUNT(étoile) vaudrait 3.

*Conclusion.* Seule la classe B est renvoyée : la moyenne de A vaut exactement 10, elle n’est pas strictement supérieure à 10. Pour la classe B, remplacer NULL par 0 aurait donné un résultat différent (26 / 3, environ 8,7) : savoir comment NULL est traité change le résultat.`,
          },
          questions: [
            ['Sur NOTES (Ana 12, Ben 8, Chloé 15, Dan NULL, Eli 11), que renvoie SELECT COUNT(*) ?', ['4', '5', '46', '1'], 1, 'COUNT(*) compte les lignes, y compris celle où la note est NULL.'],
            ['Sur la même table, que renvoie SELECT COUNT(note) ?', ['5', '4', '3', '0'], 1, 'COUNT(colonne) ignore les valeurs NULL : il reste 4 notes.'],
            ['Sur la même table, que renvoie SELECT AVG(note) ?', ['9,2', '11,5', '11', '46'], 1, 'AVG ignore NULL : (12 + 8 + 15 + 11) / 4 = 11,5.'],
            ['Combien de lignes renvoie SELECT nom FROM NOTES WHERE note > 10 ?', ['2', '3', '4', '5'], 1, 'Ana (12), Chloé (15) et Eli (11) ; Dan, dont la note est NULL, n’est pas retenu.'],
            ['Quelle condition retrouve les lignes sans note, comme Dan ?', ['WHERE note = NULL', 'WHERE note = 0', 'WHERE note IS NULL', 'WHERE note LIKE NULL'], 2, 'Une comparaison avec NULL se fait par IS NULL ; = NULL ne renvoie jamais de ligne.'],
            ['Que renvoie SELECT MAX(note) sur cette table ?', ['12', '15', '46', '8'], 1, 'La plus grande des notes non NULL est celle de Chloé : 15.'],
            ["Quels noms retient WHERE nom LIKE 'A%' ?", ['Ceux qui finissent par A', 'Ceux qui contiennent A', 'Ceux qui commencent par A', 'Seulement le nom A'], 2, 'Le signe pour cent remplace n’importe quelle suite de caractères après le A.'],
            ['Quelle clause filtre les groupes après un GROUP BY ?', ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], 1, 'WHERE filtre les lignes avant regroupement ; HAVING filtre les groupes.'],
            ['Combien de lignes renvoie SELECT DISTINCT classe sur NOTES (classes A, A, B, B, B) ?', ['5', '3', '2', '1'], 2, 'DISTINCT supprime les doublons : il reste A et B.'],
            ['Que fait UPDATE NOTES SET note = 0 sans clause WHERE ?', ['Rien', 'Il modifie toutes les lignes de la table', 'Il modifie la première ligne', 'Il provoque une erreur'], 1, 'Sans WHERE, la modification porte sur toutes les lignes.'],
            ['Quel est l’ordre logique d’évaluation d’une requête ?', ['SELECT, FROM, WHERE', 'FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY', 'WHERE, FROM, SELECT', 'ORDER BY, SELECT, FROM'], 1, 'Le SGBD lit d’abord la table, filtre, regroupe, puis projette et trie.'],
            ['Combien de lignes retient WHERE note BETWEEN 8 AND 12 sur NOTES ?', ['2', '3', '4', '1'], 1, 'Les bornes sont incluses : Ben (8), Eli (11) et Ana (12).'],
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
