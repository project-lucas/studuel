// COMMUNICATION ET OUTILS PROFESSIONNELS — L1 LEA (licence LEA anglais-espagnol, 1re année).
// Matière `lea-communication-interculturelle`, classe « L1 lea ». Les deux titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-communication-interculturelle',
  nom: 'Communication et outils professionnels',

  titreMigration: 'COMMUNICATION ET OUTILS PROFESSIONNELS L1 LEA — EXPRESSION ÉCRITE ET ORALE, BUREAUTIQUE ET TABLEUR (2 chapitres)',

  motif: `Contenu de la matière lea-communication-interculturelle de la licence LEA anglais-espagnol,
première année (classe « L1 lea »).

Deux chapitres : les techniques d’expression écrite et orale ; les outils bureautiques et le
tableur. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les techniques d’expression écrite et orale',
          axe: 'Communication et outils professionnels — 1re année',
          lecon: {
            titre: 'Écrire et parler pour être compris : clarté, structure, adaptation',
            cours: `Communiquer, c’est transmettre un **message** pour obtenir un effet : informer, convaincre, demander, décider. Dans le monde professionnel, une communication réussie est **claire**, **structurée** et **adaptée** à son destinataire.

## Le schéma de la communication
Le schéma classique de la communication comprend un **émetteur**, un **récepteur**, un **message**, un **canal** (courriel, téléphone, face à face), un **code** (la langue, le vocabulaire) et un **contexte**. Le récepteur renvoie un **retour** (*feedback*), qui permet de vérifier la compréhension. Le **bruit** désigne tout ce qui perturbe la transmission : fautes, jargon, mauvaise connexion, préjugés.

## Les règles de l’écrit professionnel
- **Penser au lecteur** : qui est-il, que sait-il, que veut-on qu’il fasse ?
- **Structurer** : introduction (objet), développement (idées classées en paragraphes), conclusion (action attendue).
- **Phrases courtes** (15 à 25 mots), vocabulaire précis, verbes d’action, pas de jargon inutile.
- **Connecteurs logiques** : d’abord, ensuite, en effet, cependant, par conséquent, enfin.
- **Relire** : orthographe, ponctuation, cohérence, ton.
La **lisibilité** passe aussi par la mise en page : titres, paragraphes aérés, listes.

## Les principaux écrits
| Écrit | Fonction | Caractéristiques |
| **Courriel** | Communication courante | Objet précis, formule d’appel, message court, formule de politesse, signature |
| **Lettre** | Communication formelle | Coordonnées, objet, corps, formule de politesse |
| **Note** | Informer en interne | Brève, destinataire, objet, information essentielle |
| **Compte rendu** | Rendre compte d’une réunion | Date, participants, ordre du jour, décisions, actions |
| **Rapport** | Analyser et proposer | Plan structuré, sources, recommandations |
| **CV et lettre de motivation** | Candidater | Clarté, adaptation au poste |

## Le courriel professionnel
- **Objet** : explicite et bref (« Demande de devis – commande 1245 »).
- **Appel** : *Madame, Monsieur,* ou *Bonjour Madame Martin,*.
- **Corps** : contexte, demande précise, délai souhaité.
- **Formule de politesse** : *Cordialement,* ou *Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.* pour une lettre formelle.
- **Pièces jointes** : annoncées dans le texte.

## L’expression orale
Une prise de parole efficace repose sur trois composantes : le **verbal** (le contenu, le vocabulaire), le **vocal** (voix, débit, pauses, intonation) et le **non-verbal** (regard, posture, gestes, sourire). Quelques techniques :
- **Préparer un plan** simple (annonce, trois idées au plus, conclusion) et **annoncer le plan** au début.
- **Regarder** l’auditoire plutôt que ses notes.
- **Parler lentement**, ménager des **silences**.
- **Illustrer** par un exemple ou un chiffre.
- **Écouter activement** : reformuler (« Si je vous comprends bien… »), poser des questions ouvertes, ne pas couper la parole.

## La reformulation
Reformuler consiste à redire avec ses propres mots ce que l’interlocuteur a exprimé, pour vérifier la compréhension et montrer l’écoute. C’est une technique de base de la négociation et de la gestion de conflit.

## Cas pratique
*Situation.* Vous devez demander à un fournisseur espagnol un devis pour 500 pièces avant le 15 du mois.

*Courriel proposé.*
« Objet : Demande de devis – 500 pièces réf. A12
Madame, Monsieur,
Nous souhaiterions recevoir un devis pour 500 pièces de référence A12, avec les conditions de livraison à Lyon. Nous aurions besoin de votre réponse avant le 15 de ce mois afin de finaliser notre commande.
Je reste à votre disposition pour tout renseignement complémentaire.
Cordialement,
Julie Moreau »

*Analyse.* L’objet est précis ; la demande, claire (quantité, référence, lieu, délai) ; le ton, poli sans être excessif ; la conclusion, ouverte. Les défauts à éviter : un objet vague (« Demande »), un message trop long, l’absence de délai, le tutoiement.

*Bilan.* Un bon écrit professionnel pose trois questions : à qui j’écris, pour obtenir quoi, avec quelle structure ?`,
          },
          questions: [
            ['Dans le schéma de la communication, que désigne le « bruit » ?', ['Le volume sonore uniquement', 'Tout ce qui perturbe la transmission du message', 'Le canal', 'Le feedback'], 1, 'Le bruit désigne tout obstacle à la bonne compréhension.'],
            ['À quoi sert le feedback ?', ['À vérifier la compréhension du message', 'À supprimer le canal', 'À écrire le message', 'À remplacer le code'], 0, 'Le retour du récepteur permet de contrôler la compréhension.'],
            ['Quelle est la qualité principale d’un écrit professionnel ?', ['La complexité du vocabulaire', 'La clarté', 'La longueur', 'L’humour'], 1, 'Un écrit professionnel doit être clair et efficace.'],
            ['Quel élément ne doit pas manquer dans l’objet d’un courriel ?', ['Une blague', 'Une indication précise du sujet', 'Le salaire', 'Une longue citation'], 1, 'Un objet explicite aide le lecteur à comprendre et à classer le message.'],
            ['Quelle formule de politesse convient à un courriel courant ?', ['Cordialement,', 'Bisous,', 'Salut,', 'Ciao,'], 0, 'Cordialement est neutre et professionnel.'],
            ['Un compte rendu de réunion comprend notamment…', ['les décisions et les actions à mener', 'une publicité', 'un poème', 'une facture'], 0, 'Il consigne les décisions et les responsabilités.'],
            ['Que signifie reformuler ?', ['Répéter exactement mot pour mot', 'Redire avec ses mots ce que l’interlocuteur a dit', 'Changer de sujet', 'Interrompre'], 1, 'La reformulation vérifie la compréhension et montre l’écoute.'],
            ['Quels sont les trois registres de la communication orale ?', ['Verbal, vocal, non verbal', 'Écrit, imprimé, numérique', 'Court, moyen, long', 'Public, privé, secret'], 0, 'Le contenu, la voix et le corps se complètent.'],
            ['Lors d’un exposé, il est conseillé de lire intégralement ses notes sans regarder l’auditoire.', ['Vrai', 'Faux'], 1, 'Il faut regarder l’auditoire et ne se référer aux notes que ponctuellement.'],
            ['Quel connecteur exprime une opposition ?', ['Par conséquent', 'En effet', 'Cependant', 'Ensuite'], 2, 'Cependant introduit une opposition ou une nuance.'],
            ['Quelle phrase de reformulation est correcte ?', ['« Vous avez tort. »', '« Si je vous comprends bien, vous souhaitez une livraison avant le 15. »', '« Peu importe. »', '« Je m’en fiche. »'], 1, 'Elle redit la demande pour vérifier la compréhension.'],
            ['Dans une lettre formelle à un destinataire inconnu, quel appel est adapté ?', ['Salut,', 'Madame, Monsieur,', 'Cher ami,', 'Mon cher,'], 1, 'Madame, Monsieur est la formule standard.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les outils bureautiques et le tableur',
          axe: 'Communication et outils professionnels — 1re année',
          lecon: {
            titre: 'Traitement de texte, tableur, présentation : maîtriser les fonctions utiles',
            cours: `La **bureautique** regroupe les logiciels de travail courant : **traitement de texte** (Word, Writer), **tableur** (Excel, Calc), **logiciel de présentation** (PowerPoint, Impress), messagerie et agenda. Dans les métiers du commerce et de la gestion, le **tableur** est l’outil le plus utile : il calcule, organise et analyse des données.

## Le traitement de texte
Les fonctions à maîtriser :
- les **styles** (Titre 1, Titre 2, Corps de texte) : ils assurent la cohérence de la mise en forme et permettent de générer une **table des matières** automatique ;
- la **pagination**, les **en-têtes et pieds de page**, les **sauts de section** ;
- les **tableaux**, les **listes à puces ou numérotées** ;
- le **publipostage**, qui fusionne un modèle de lettre avec une liste de destinataires ;
- le **suivi des modifications** et les commentaires pour le travail à plusieurs.
Règle : on ne met pas en forme à la main (espaces, tabulations), on utilise les styles.

## Le tableur : les bases
Un classeur contient des **feuilles** composées de **cellules** repérées par leurs **colonnes** (lettres) et leurs **lignes** (numéros) : B3 désigne la colonne B, ligne 3. Une **formule** commence par le signe **=**.
- Opérateurs : + − * / ^ ; priorité de la multiplication et de la division sur l’addition et la soustraction ; parenthèses.
- **Plage** : B2:B10 désigne les cellules de B2 à B10.

## Les références
| Type | Notation | Comportement à la recopie |
| **Relative** | B2 | S’adapte à la nouvelle cellule (B2 devient B3 quand on descend) |
| **Absolue** | ＄B＄2 | Reste fixe |
| **Mixte** | ＄B2 ou B＄2 | Fixe la colonne ou la ligne |

*Exemple.* En D2, on calcule le prix TTC avec le taux de TVA saisi en F1 : **=C2∗(1+＄F＄1)**. Recopiée vers le bas, la formule devient =C3∗(1+＄F＄1), etc. : la TVA reste fixe grâce aux signes dollar. (Au clavier, on tape le dollar et l’astérisque ordinaires ; on peut aussi appuyer sur la touche F4 pour basculer entre les types de références.)

## Les fonctions essentielles (versions françaises)
| Fonction | Rôle | Exemple |
| **SOMME** | Additionne | =SOMME(B2:B10) |
| **MOYENNE** | Calcule la moyenne | =MOYENNE(B2:B10) |
| **MIN, MAX** | Plus petite, plus grande valeur | =MAX(B2:B10) |
| **NB** | Compte les cellules numériques | =NB(B2:B10) |
| **SI** | Teste une condition | =SI(B2>=10;"Admis";"Refusé") |
| **SOMME.SI** | Somme sous condition | =SOMME.SI(A2:A20;"Paris";B2:B20) |
| **NB.SI** | Compte sous condition | =NB.SI(A2:A20;"Paris") |
| **RECHERCHEV** | Cherche une valeur dans la première colonne d’un tableau | =RECHERCHEV(A2;F2:G10;2;FAUX) |
| **ARRONDI** | Arrondit | =ARRONDI(B2;1) |

Dans la version française, le séparateur d’arguments est le **point-virgule**. Dans la version anglaise, ce sont les mêmes fonctions sous d’autres noms : SUM, AVERAGE, IF, VLOOKUP, SUMIF, COUNTIF.

## Tableaux croisés dynamiques, graphiques, mise en forme conditionnelle
- Le **tableau croisé dynamique** résume de grandes quantités de données en croisant des catégories (ventes par produit et par mois) sans écrire de formule.
- Les **graphiques** (histogramme, courbe, secteurs) servent à illustrer ; on choisit la courbe pour une évolution dans le temps, les secteurs pour une répartition.
- La **mise en forme conditionnelle** colore automatiquement les cellules selon leur valeur (par exemple en rouge les stocks inférieurs à 10).

## Les bonnes pratiques
Une ligne d’en-tête, **une information par cellule**, pas de lignes vides dans les données, formats adaptés (date, monétaire), sauvegardes régulières, vérification des formules.

## Cas pratique
*Situation.* Le tableau suivant liste des ventes : colonne A, produit ; colonne B, quantité ; colonne C, prix unitaire HT ; ligne 1, en-têtes ; lignes 2 à 7, données. La TVA de 20 % est saisie en F1.

*Questions et formules.*
1. Chiffre d’affaires HT par ligne, en D2 : **=B2∗C2**, recopié jusqu’en D7.
2. Chiffre d’affaires TTC en E2 : **=D2∗(1+＄F＄1)**.
3. Total HT : **=SOMME(D2:D7)**.
4. Nombre de lignes où la quantité dépasse 100 : **=NB.SI(B2:B7;">100")**.
5. Message « Réapprovisionner » si la quantité est inférieure à 20 : **=SI(B2<20;"Réapprovisionner";"OK")**.

*Contrôle.* Si B2 = 50 et C2 = 10, alors D2 = 500 ; avec 20 % de TVA, E2 = 500 × 1,2 = **600**.`,
          },
          questions: [
            ['Par quel signe commence une formule dans un tableur ?', ['#', '=', '$', '@'], 1, 'Toute formule débute par le signe égal.'],
            ['Que désigne la plage B2:B10 ?', ['Uniquement B2 et B10', 'Toutes les cellules de B2 à B10', 'La colonne B entière', 'La ligne 2 à 10'], 1, 'Les deux-points relient la première et la dernière cellule de la plage.'],
            ['Quelle référence reste fixe lors de la recopie ?', ['B2', '$B$2', 'B$2 uniquement pour les colonnes', 'B2:B3'], 1, 'Les signes dollar figent la colonne et la ligne.'],
            ['Quelle formule additionne les cellules de B2 à B10 ?', ['=B2+B10', '=SOMME(B2:B10)', '=SOMME.SI(B2)', '=NB(B2:B10)'], 1, 'SOMME additionne une plage.'],
            ['Quelle fonction teste une condition ?', ['SOMME', 'MOYENNE', 'SI', 'MAX'], 2, 'SI renvoie une valeur ou une autre selon le test.'],
            ['Quel est le séparateur d’arguments dans la version française d’Excel ?', ['La virgule', 'Le point-virgule', 'Le deux-points', 'Le tiret'], 1, 'On écrit =SI(test;vrai;faux).'],
            ['Quel est l’équivalent anglais de RECHERCHEV ?', ['VLOOKUP', 'SUMIF', 'COUNTIF', 'AVERAGE'], 0, 'RECHERCHEV correspond à VLOOKUP.'],
            ['Quelle formule compte le nombre de « Paris » dans A2:A20 ?', ['=SOMME(A2:A20;"Paris")', '=NB.SI(A2:A20;"Paris")', '=SI(A2:A20="Paris")', '=MAX(A2:A20)'], 1, 'NB.SI compte les cellules qui satisfont une condition.'],
            ['Pour garder fixe le taux de TVA en F1 en recopiant la formule, on écrit…', ['F1', '$F$1', '=F1', '(F1)'], 1, '$F$1 est une référence absolue.'],
            ['Un tableau croisé dynamique permet de résumer des données sans écrire de formules.', ['Vrai', 'Faux'], 0, 'Il agrège et croise les catégories automatiquement.'],
            ['Que fait la formule =SI(B2<20;"Réapprovisionner";"OK") si B2 vaut 15 ?', ['Affiche OK', 'Affiche Réapprovisionner', 'Affiche 15', 'Provoque une erreur'], 1, '15 est inférieur à 20, donc le test est vrai.'],
            ['Pour insérer une table des matières automatique dans un traitement de texte, on utilise…', ['Des espaces et des tabulations', 'Les styles de titres', 'Des images', 'Des commentaires'], 1, 'Les styles Titre 1, Titre 2 alimentent la table des matières.'],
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
