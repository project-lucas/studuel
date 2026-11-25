// DROIT DES AFFAIRES INTERNATIONALES — L1 LEA (licence LEA anglais-espagnol, 1re année).
// Matière `lea-droit-affaires`, classe « L1 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-droit-affaires',
  nom: 'Droit des affaires internationales',

  titreMigration: 'DROIT DES AFFAIRES INTERNATIONALES L1 LEA — INTRODUCTION AU DROIT, PERSONNES ET BIENS, CONTRAT (3 chapitres)',

  motif: `Contenu de la matière lea-droit-affaires de la licence LEA anglais-espagnol,
première année (classe « L1 lea »).

Trois chapitres : l’introduction au droit ; les personnes et les biens ; le contrat. Chaque
chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’introduction au droit',
          axe: 'Droit des affaires internationales — 1re année',
          lecon: {
            titre: 'La règle de droit, ses sources et leur hiérarchie',
            cours: `Le **droit** est l’ensemble des **règles** qui organisent la vie en société et dont le respect est garanti par la contrainte de l’État. On distingue le **droit objectif** (l’ensemble des règles en vigueur) et les **droits subjectifs** (les prérogatives qu’une personne tire de ces règles : droit de propriété, droit à une créance).

## Les caractères de la règle de droit
Une règle de droit est **générale** (elle s’applique à tous), **abstraite** (elle vise des situations types et non un cas particulier), **obligatoire** et **sanctionnée** par l’autorité publique. Elle se distingue de la **morale** (dont la sanction est intérieure ou sociale) et des **usages** (habitudes sans force obligatoire en elles-mêmes).

## Droit public et droit privé
| Branche | Objet | Exemples |
| **Droit public** | Organisation de l’État et rapports des personnes publiques avec les particuliers | Droit constitutionnel, droit administratif, droit fiscal |
| **Droit privé** | Rapports entre particuliers | Droit civil, droit commercial, droit du travail, droit des sociétés |

Le **droit des affaires** appartient surtout au droit privé, tout en recourant au droit public (fiscalité, réglementation).

## Les sources du droit
- **La Constitution** de 1958 et son préambule : texte suprême de l’ordre juridique interne.
- **Les traités internationaux** et le **droit de l’Union européenne** : ils s’appliquent en France et l’emportent sur les lois (article 55 de la Constitution), sous condition de réciprocité pour les traités.
- **La loi** : règle écrite votée par le Parlement. On distingue les lois **organiques** (précisent la Constitution) et les lois **ordinaires**. Le Code civil de 1804, les codes de commerce, du travail, etc. regroupent les textes par matière.
- **Le règlement** : acte du pouvoir exécutif (décret, arrêté), qui applique la loi.
- **La jurisprudence** : ensemble des décisions des tribunaux. Elle interprète la loi et comble ses lacunes. Elle émane en particulier de la **Cour de cassation** (juridictions judiciaires) et du **Conseil d’État** (juridictions administratives).
- **La coutume** : usage répété et considéré comme obligatoire, d’une portée limitée en droit français, mais plus importante dans le commerce international.

## La hiérarchie des normes
Les règles ne se valent pas : une norme inférieure doit respecter une norme supérieure. On présente l’ordre, du plus élevé au plus bas : **bloc de constitutionnalité** (Constitution, Déclaration de 1789, préambule de 1946, Charte de l’environnement) ; **traités et droit de l’Union** ; **lois** ; **règlements** ; **décisions individuelles et contrats**. Cette hiérarchie, théorisée par le juriste Hans Kelsen, permet de contrôler la validité des règles : le **Conseil constitutionnel** vérifie la conformité des lois à la Constitution ; le juge peut écarter une loi contraire à un traité (contrôle de conventionnalité).

## Les juridictions
- **Ordre judiciaire** : tribunaux judiciaires, tribunaux de commerce (litiges entre commerçants), conseils de prud’hommes (litiges du travail), cours d’appel, **Cour de cassation**.
- **Ordre administratif** : tribunaux administratifs, cours administratives d’appel, **Conseil d’État**.
La Cour de cassation juge le **droit** et non les faits : elle vérifie la bonne application de la règle.

## Cas pratique
*Situation.* Un décret impose à toutes les entreprises un affichage que la loi n’avait pas prévu. Une société le conteste et affirme que le décret contredit une disposition d’un traité de l’Union.

*Analyse.* Le décret est un **règlement**, norme inférieure à la loi et au traité. S’il est contraire à la norme supérieure (traité ou loi), il est illégal. Le litige relève de la **juridiction administrative** (recours pour excès de pouvoir devant le tribunal administratif, puis le Conseil d’État). La société invoque l’article 55 de la Constitution : le traité prime sur la loi, a fortiori sur un décret.

*Conclusion.* La hiérarchie des normes sert d’outil pour résoudre un conflit : on identifie la nature de chaque texte, puis on applique le texte supérieur.`,
          },
          questions: [
            ['Quelles sont les caractéristiques d’une règle de droit ?', ['Générale, abstraite, obligatoire, sanctionnée', 'Particulière, concrète, facultative', 'Morale et personnelle', 'Sans sanction'], 0, 'La règle de droit est générale, abstraite, obligatoire et assortie de sanctions.'],
            ['Le droit commercial relève…', ['du droit public', 'du droit privé', 'du droit constitutionnel', 'du droit administratif'], 1, 'Il règle les rapports entre particuliers, notamment les commerçants.'],
            ['Quelle norme est au sommet de la hiérarchie dans l’ordre interne ?', ['La loi', 'Le décret', 'La Constitution', 'Le contrat'], 2, 'La Constitution prime sur toutes les autres normes internes.'],
            ['Que prévoit l’article 55 de la Constitution ?', ['Les traités ont une autorité supérieure à celle des lois', 'Les lois priment sur les traités', 'Les décrets priment sur la Constitution', 'Le Conseil d’État fait la loi'], 0, 'Un traité régulièrement ratifié est supérieur à la loi (sous condition de réciprocité).'],
            ['Un décret est…', ['une loi organique', 'un règlement pris par le pouvoir exécutif', 'une décision de justice', 'un traité'], 1, 'Le décret est un acte réglementaire.'],
            ['Qui vérifie la conformité d’une loi à la Constitution ?', ['La Cour de cassation', 'Le Conseil constitutionnel', 'Le tribunal de commerce', 'Le Conseil d’État'], 1, 'C’est le rôle du Conseil constitutionnel.'],
            ['Quel juge est compétent pour un litige entre deux commerçants ?', ['Le conseil de prud’hommes', 'Le tribunal de commerce', 'Le Conseil d’État', 'Le tribunal de police'], 1, 'Le tribunal de commerce juge les litiges entre commerçants.'],
            ['Quel juge traite d’un litige entre un salarié et son employeur ?', ['Le tribunal de commerce', 'Le conseil de prud’hommes', 'Le Conseil constitutionnel', 'La Cour des comptes'], 1, 'Les prud’hommes jugent les litiges individuels du travail.'],
            ['La Cour de cassation juge à nouveau les faits.', ['Vrai', 'Faux'], 1, 'Elle ne juge que l’application du droit.'],
            ['Que désigne un « droit subjectif » ?', ['L’ensemble des règles en vigueur', 'Une prérogative reconnue à une personne', 'Une opinion personnelle', 'Une coutume'], 1, 'Droit de propriété, droit de créance : prérogatives tirées des règles de droit.'],
            ['Quelle est la fonction de la jurisprudence ?', ['Voter les lois', 'Interpréter la loi et combler ses lacunes', 'Rédiger la Constitution', 'Négocier les traités'], 1, 'Les juges, en tranchant des litiges, précisent la portée de la règle.'],
            ['Dans la hiérarchie des normes, un contrat est…', ['supérieur à la loi', 'inférieur à la loi', 'supérieur à la Constitution', 'égal à un traité'], 1, 'Les parties ne peuvent déroger aux règles impératives de la loi.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les personnes et les biens',
          axe: 'Droit des affaires internationales — 1re année',
          lecon: {
            titre: 'Personnalité juridique, capacité et propriété : sujets et objets du droit',
            cours: `Le droit civil distingue les **sujets de droit**, c’est-à-dire les personnes qui peuvent avoir des droits et des obligations, et les **objets de droit**, les biens sur lesquels portent ces droits.

## La personnalité juridique
La **personnalité juridique** est l’aptitude à être titulaire de droits et à être tenu d’obligations. Deux catégories de personnes l’ont.

### Les personnes physiques
Tout être humain en a la qualité. La personnalité commence à la **naissance**, à condition que l’enfant soit né **vivant et viable**, et s’achève à la **mort**. Les attributs de la personne sont notamment :
- le **nom** et les prénoms ;
- le **domicile** (lieu de résidence principale) ;
- l’**état civil** (naissance, mariage, décès, enregistrés par l’officier d’état civil) ;
- le **patrimoine**, ensemble de ses droits et obligations évaluables en argent.

### Les personnes morales
Ce sont des groupements dotés de la personnalité juridique : **sociétés**, **associations**, syndicats, collectivités publiques. Une société acquiert la personnalité morale à son **immatriculation au registre du commerce et des sociétés (RCS)**. Elle a un nom (la dénomination), un siège, un patrimoine distinct de celui de ses associés.

## La capacité
La **capacité de jouissance** est l’aptitude à être titulaire de droits ; la **capacité d’exercice** est l’aptitude à les exercer soi-même. La personne majeure de **18 ans** a en principe pleine capacité.
| Situation | Régime de protection |
| Mineur (moins de 18 ans) | Représentation par les parents (administration légale) ou un tuteur |
| Majeur dont les facultés sont altérées | **Sauvegarde de justice** (temporaire), **curatelle** (assistance), **tutelle** (représentation) |

## Les biens
Un **bien** est une chose appropriable et ayant une valeur. Les principales classifications :
- **Meubles et immeubles** : les **immeubles** (terrains, bâtiments) ne peuvent être déplacés ; les **meubles** peuvent l’être. Il existe aussi des immeubles par destination (matériel agricole attaché à une exploitation).
- **Biens corporels et incorporels** : une voiture est corporelle ; un brevet, un fonds de commerce, une créance sont incorporels.
- **Biens fongibles** (remplaçables par des biens de même espèce : de l’argent, du blé) et **non fongibles**.
- **Biens consomptibles** (détruits par un premier usage : des denrées) et **non consomptibles**.

## La propriété
L’article **544** du Code civil définit la propriété comme le droit de jouir et disposer des choses de la manière la plus absolue, pourvu qu’on n’en fasse pas un usage prohibé par la loi. Ses prérogatives traditionnelles :
- **usus** : se servir de la chose ;
- **fructus** : en percevoir les fruits (loyers, récoltes) ;
- **abusus** : en disposer (la vendre, la détruire, la donner).
Le propriétaire peut donner l’**usufruit** (usus et fructus) à une personne et conserver la **nue-propriété**.

## Droits réels et droits personnels
Un **droit réel** porte directement sur une chose (propriété, usufruit, servitude, hypothèque). Un **droit personnel** (ou de créance) est un lien entre un créancier et un débiteur, qui oblige à donner, faire ou ne pas faire.

## Propriété intellectuelle
Les créations de l’esprit relèvent de la propriété littéraire et artistique (**droit d’auteur**) et de la propriété industrielle (**brevets**, **marques**, **dessins et modèles**), très importantes pour les entreprises exportatrices.

## Cas pratique
*Situation.* Une SARL est constituée entre deux associés le 5 mars, signe un contrat de fourniture le 10 mars, et n’est immatriculée au RCS que le 15 mars.

*Analyse.* La société n’a la **personnalité morale** qu’à compter de l’immatriculation. Le contrat du 10 mars a été passé pour son compte avant cette date : il s’agit d’un engagement pris pour une société en formation, qui sera repris après l’immatriculation, selon les règles applicables (les associés ou les représentants sont tenus des actes passés pour la société en formation).

*Conclusion.* La date de la personnalité morale commande la responsabilité et la validité de l’engagement. Le patrimoine de la société est distinct de celui des associés, ce qui explique la responsabilité limitée aux apports.`,
          },
          questions: [
            ['Quand commence la personnalité juridique d’une personne physique ?', ['À la conception', 'À la naissance, si l’enfant est né vivant et viable', 'À 18 ans', 'À l’inscription au RCS'], 1, 'La personnalité s’acquiert à la naissance dans ces conditions.'],
            ['Quand une société acquiert-elle la personnalité morale ?', ['À la signature des statuts', 'À son immatriculation au RCS', 'À son premier bénéfice', 'À l’embauche du premier salarié'], 1, 'L’immatriculation lui donne la personnalité juridique.'],
            ['Qu’est-ce que la capacité d’exercice ?', ['L’aptitude à être titulaire de droits', 'L’aptitude à exercer soi-même ses droits', 'La force physique', 'Le patrimoine'], 1, 'La capacité de jouissance concerne la titularité ; celle d’exercice, l’exercice personnel.'],
            ['À quel âge la majorité est-elle atteinte en France ?', ['16 ans', '18 ans', '21 ans', '25 ans'], 1, 'La majorité est fixée à 18 ans.'],
            ['Quelle mesure de protection assiste un majeur sans le représenter ?', ['La tutelle', 'La curatelle', 'L’émancipation', 'Le mandat d’huissier'], 1, 'La curatelle est un régime d’assistance, la tutelle de représentation.'],
            ['Un terrain est…', ['un meuble', 'un immeuble', 'un bien fongible', 'un bien consomptible'], 1, 'Un terrain est un immeuble par nature.'],
            ['Un brevet est un bien…', ['corporel', 'incorporel', 'fongible', 'immeuble par nature'], 1, 'Un brevet est un droit, donc un bien incorporel.'],
            ['Quel droit permet de disposer de la chose (la vendre, la détruire) ?', ['L’usus', 'Le fructus', 'L’abusus', 'La servitude'], 2, 'L’abusus est le pouvoir de disposer de la chose.'],
            ['L’usufruitier dispose de l’abusus.', ['Vrai', 'Faux'], 1, 'Il dispose de l’usus et du fructus ; l’abusus appartient au nu-propriétaire.'],
            ['L’article 544 du Code civil définit…', ['le contrat', 'la propriété', 'la personnalité morale', 'la majorité'], 1, 'Il définit le droit de propriété.'],
            ['Un droit de créance est un droit…', ['réel', 'personnel', 'de propriété', 'd’usufruit'], 1, 'Il unit un créancier et un débiteur.'],
            ['Pourquoi le patrimoine d’une société est-il distinct de celui de ses associés ?', ['Parce que la société est une personne morale', 'Parce qu’il n’y a pas de patrimoine', 'Parce que la société est un meuble', 'Parce que les associés sont mineurs'], 0, 'La personne morale a son propre patrimoine.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le contrat',
          axe: 'Droit des affaires internationales — 1re année',
          lecon: {
            titre: 'Formation, validité, effets et inexécution du contrat',
            cours: `Le **contrat** est la source la plus fréquente d’obligations en droit des affaires. Depuis la réforme issue de l’**ordonnance du 10 février 2016** (ratifiée en 2018), le Code civil le définit à l’**article 1101** : *un accord de volontés entre deux ou plusieurs personnes destiné à créer, modifier, transmettre ou éteindre des obligations*.

## Les grandes catégories
- **Synallagmatique** (bilatéral) : chaque partie s’oblige envers l’autre (vente) ; **unilatéral** : une seule partie s’oblige (promesse de donner).
- **À titre onéreux** (chacun reçoit une contrepartie) ou **à titre gratuit** (donation).
- **Consensuel** (valable par le seul accord) ou **solennel** (exige une forme particulière, comme l’acte notarié).
Le principe est la **liberté contractuelle** : on contracte avec qui l’on veut, sur ce que l’on veut, sous réserve de l’ordre public.

## La formation du contrat
Le contrat se forme par la rencontre d’une **offre** (proposition ferme et précise de contracter) et d’une **acceptation** (consentement pur et simple à cette offre). Les négociations précontractuelles doivent respecter la **bonne foi** (article 1104).

## Les conditions de validité (art. 1128)
| Condition | Contenu |
| **Consentement** | Libre et éclairé, exempt de vice |
| **Capacité** | Aptitude à contracter (le mineur non émancipé et le majeur protégé sont limités) |
| **Contenu licite et certain** | L’objet de l’obligation doit être déterminé ou déterminable, non contraire à l’ordre public |

## Les vices du consentement
- **L’erreur** : fausse représentation de la réalité portant sur les qualités essentielles de la prestation ; elle n’est cause de nullité que si elle est déterminante.
- **Le dol** : manœuvres frauduleuses ou dissimulation d’une information déterminante d’une partie, pour amener l’autre à contracter.
- **La violence** : contrainte physique ou morale qui altère la liberté du consentement.
Un consentement vicié entraîne la **nullité relative**, que seule la partie protégée peut invoquer.

## Les effets du contrat
- **Force obligatoire** (article 1103) : les contrats légalement formés **tiennent lieu de loi** à ceux qui les ont faits. Ils ne peuvent être modifiés que par consentement mutuel ou pour des causes autorisées par la loi.
- **Effet relatif** : le contrat n’oblige que les parties, pas les tiers.
- **Bonne foi** : le contrat doit être négocié, formé et exécuté de bonne foi.

## L’inexécution du contrat
Lorsqu’une partie n’exécute pas son obligation, l’autre dispose de plusieurs moyens :
- l’**exception d’inexécution** : suspendre sa propre prestation ;
- l’**exécution forcée en nature** ;
- la **réduction du prix** ;
- la **résolution** : anéantissement du contrat pour inexécution suffisamment grave ;
- les **dommages et intérêts**, pour réparer le préjudice subi.

## Le contrat international
Quand un contrat présente un élément d’extranéité (parties de pays différents), il faut déterminer la **loi applicable** et la **juridiction compétente**. Les parties choisissent souvent la loi de leur contrat et une clause d’arbitrage.

## Cas pratique
*Situation.* Marc achète à un garagiste une voiture d’occasion annoncée « sans accident ». Il découvre ensuite qu’elle a subi un choc grave, que le vendeur connaissait et avait caché.

*Analyse.* Le consentement de Marc est vicié par un **dol** : le vendeur a dissimulé une information déterminante qu’il connaissait. Sans cela, Marc n’aurait pas acheté ou aurait payé moins cher.

*Solutions.* Marc peut demander la **nullité relative** du contrat (restitution de la voiture et du prix) et, en outre, des **dommages et intérêts**. S’il préfère garder le véhicule, il peut demander la réduction du prix. Le délai pour agir en nullité est de cinq ans à compter de la découverte du dol.

*Conclusion.* Le dol est un vice du consentement qui permet d’obtenir l’annulation du contrat et la réparation du préjudice.`,
          },
          questions: [
            ['Quel article du Code civil définit le contrat ?', ['L’article 544', 'L’article 1101', 'L’article 55', 'L’article 2000'], 1, 'L’article 1101 le définit comme un accord de volontés destiné à créer, modifier, transmettre ou éteindre des obligations.'],
            ['Quelle ordonnance a réformé le droit des contrats ?', ['L’ordonnance du 10 février 2016', 'L’ordonnance de 1804', 'L’ordonnance du 4 octobre 1958', 'L’ordonnance de Villers-Cotterêts'], 0, 'Elle est entrée en vigueur le 1er octobre 2016.'],
            ['Un contrat de vente est…', ['unilatéral', 'synallagmatique', 'gratuit', 'solennel'], 1, 'Chaque partie s’engage : le vendeur à livrer, l’acheteur à payer.'],
            ['Que faut-il pour qu’un contrat se forme ?', ['Une offre et une acceptation', 'Un huissier', 'Un notaire dans tous les cas', 'Un écrit signé par un avocat'], 0, 'La rencontre des volontés suffit pour les contrats consensuels.'],
            ['Quelles sont les trois conditions de validité de l’article 1128 ?', ['Consentement, capacité, contenu licite et certain', 'Écrit, témoin, notaire', 'Prix, livraison, garantie', 'Offre, publicité, enregistrement'], 0, 'Consentement, capacité, contenu licite et certain.'],
            ['Que désigne le dol ?', ['Une erreur involontaire', 'Des manœuvres ou une dissimulation destinées à tromper', 'Une contrainte physique', 'Une clause de prix'], 1, 'Le dol consiste à tromper l’autre partie pour l’amener à contracter.'],
            ['La violence est un vice du consentement.', ['Vrai', 'Faux'], 0, 'Erreur, dol et violence sont les trois vices du consentement.'],
            ['Quelle sanction frappe un contrat dont le consentement est vicié ?', ['La nullité', 'La prescription', 'La résolution automatique', 'La caducité par le seul écoulement du temps'], 0, 'La nullité relative peut être demandée par la partie protégée.'],
            ['Que prévoit l’article 1103 ?', ['Les contrats tiennent lieu de loi à ceux qui les ont faits', 'Les contrats sont toujours nuls', 'Les contrats engagent les tiers', 'Les contrats se prescrivent en un jour'], 0, 'C’est le principe de la force obligatoire du contrat.'],
            ['Que signifie l’effet relatif du contrat ?', ['Il oblige tout le monde', 'Il oblige seulement les parties', 'Il est facultatif', 'Il s’éteint chaque année'], 1, 'Le contrat ne crée pas d’obligation à la charge des tiers.'],
            ['Un acheteur dont le vendeur ne livre pas peut…', ['demander l’exécution forcée, la résolution ou des dommages et intérêts', 'exiger l’annulation du contrat par le notaire', 'ne rien faire', 'modifier seul le prix'], 0, 'Plusieurs sanctions de l’inexécution sont ouvertes au créancier.'],
            ['Quelle clause est fréquente dans un contrat international ?', ['Une clause de choix de la loi applicable et d’arbitrage', 'Une clause de silence', 'Une clause de nationalité obligatoire', 'Une clause d’expulsion'], 0, 'Elle permet d’anticiper les litiges liés à l’extranéité.'],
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
