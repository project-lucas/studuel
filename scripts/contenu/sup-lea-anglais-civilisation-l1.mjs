// ANGLAIS : CIVILISATION ET MONDE DES AFFAIRES — L1 LEA (licence LEA anglais-espagnol, 1re année).
// Matière `lea-anglais-civilisation`, classe « L1 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-anglais-civilisation',
  nom: 'Anglais : civilisation et monde des affaires',

  titreMigration: 'ANGLAIS CIVILISATION L1 LEA — INSTITUTIONS BRITANNIQUES, INSTITUTIONS AMÉRICAINES, HISTOIRE BRITANNIQUE (3 chapitres)',

  motif: `Contenu de la matière lea-anglais-civilisation de la licence LEA anglais-espagnol,
première année (classe « L1 lea »).

Trois chapitres : les institutions du Royaume-Uni ; les institutions des États-Unis ; les grandes
dates de l’histoire britannique. Chaque chapitre : une leçon rédigée au niveau L1, terminée par
un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les institutions du Royaume-Uni',
          axe: 'Anglais : civilisation et monde des affaires — 1re année',
          lecon: {
            titre: 'Une monarchie parlementaire sans constitution écrite unique',
            cours: `Le **Royaume-Uni** (*the United Kingdom of Great Britain and Northern Ireland*) est une **monarchie constitutionnelle** et une **démocratie parlementaire**. Son originalité est de ne pas avoir de **constitution écrite codifiée** dans un seul texte : elle repose sur des lois (*statutes*), des conventions, la jurisprudence (*common law*) et des textes historiques comme la Magna Carta (1215) ou le Bill of Rights (1689). On parle de constitution **non codifiée**.

## Le principe fondateur : la souveraineté du Parlement
**Parliamentary sovereignty** : le Parlement peut faire ou défaire n’importe quelle loi, et aucun tribunal ne peut annuler une loi qu’il a votée. C’est une différence majeure avec la France ou les États-Unis, où existent un Conseil constitutionnel ou une Cour suprême qui contrôlent la constitutionnalité des lois.

## Le monarque
Le souverain (depuis septembre 2022, **Charles III**) est le **chef de l’État**. Son rôle est **symbolique et cérémoniel** : il nomme le Premier ministre (le chef du parti qui peut s’appuyer sur une majorité à la Chambre des communes), ouvre la session parlementaire, donne l’assentiment royal aux lois (*Royal Assent*). La formule consacrée est : *The monarch reigns but does not rule* (le monarque règne mais ne gouverne pas).

## Le Parlement
Il est **bicaméral** et siège à Westminster.
| Chambre | Composition | Rôle |
| **House of Commons** (Chambre des communes) | 650 députés (*MPs*) élus au suffrage universel direct | Vote les lois, contrôle le gouvernement, détient le dernier mot |
| **House of Lords** (Chambre des lords) | Pairs nommés à vie, évêques anglicans, un petit nombre de pairs héréditaires | Examine et amende les textes, peut retarder mais non bloquer |

Les députés sont élus au **scrutin uninominal majoritaire à un tour** (*first past the post*) dans des circonscriptions (*constituencies*). Le candidat arrivé en tête gagne, même sans majorité absolue, ce qui favorise les grands partis (conservateurs, travaillistes) au détriment des petits. Un **hung parliament** désigne une assemblée sans majorité claire.

## L’exécutif
Le **Premier ministre** (*Prime Minister*) dirige le gouvernement. Il choisit les ministres du **Cabinet**. Le gouvernement est collectivement responsable devant la Chambre des communes. L’opposition forme un **Shadow Cabinet**, prêt à gouverner si elle l’emporte. Les **whips** sont chargés de la discipline des élus au sein de chaque parti.

## Les nations et la dévolution
Depuis 1998, le Royaume-Uni a transféré certains pouvoirs à des institutions régionales (*devolution*) : le **Parlement écossais**, le **Senedd** gallois et l’**Assemblée d’Irlande du Nord**. Le Parlement de Westminster reste cependant souverain.

## La justice
La **Cour suprême du Royaume-Uni** (*Supreme Court*), créée en 2009, a remplacé la fonction judiciaire de la Chambre des lords. Elle n’annule pas les lois du Parlement.

## Le vocabulaire législatif
*A bill* est un projet ou une proposition de loi ; une fois voté et sanctionné, il devient *an act*. *To pass a bill* signifie adopter un texte ; *to table a bill* le déposer ; *a general election* une élection législative.

## Cas pratique
*Question.* Pourquoi peut-on dire que le Premier ministre britannique n’est pas élu directement par les citoyens ?

*Analyse.* Les électeurs votent pour un député dans leur circonscription. Le parti qui obtient la majorité des sièges à la Chambre des communes voit son chef nommé Premier ministre par le monarque. Le chef du gouvernement tire donc sa légitimité de la majorité parlementaire, non d’un vote personnel. Si son parti le remplace à sa tête, un nouveau Premier ministre peut arriver sans nouvelle élection générale, comme cela s’est produit à plusieurs reprises.

*Conclusion.* Le régime britannique est parlementaire : l’exécutif émane du législatif. Le monarque conserve un rôle d’arbitre symbolique, sans pouvoir réel de décision.`,
          },
          questions: [
            ['Quel est le régime politique du Royaume-Uni ?', ['Une république présidentielle', 'Une monarchie constitutionnelle et parlementaire', 'Une monarchie absolue', 'Une fédération de républiques'], 1, 'Le monarque est chef de l’État, mais le pouvoir appartient au Parlement et au gouvernement.'],
            ['La Constitution britannique est…', ['Un texte unique de 1215', 'Non codifiée, issue de lois, conventions et jurisprudence', 'Rédigée en 1787', 'Identique à la Constitution américaine'], 1, 'Elle ne tient pas en un seul document.'],
            ['Que signifie « parliamentary sovereignty » ?', ['Le monarque vote les lois', 'Le Parlement peut faire ou défaire n’importe quelle loi sans contrôle de constitutionnalité', 'Les juges annulent les lois', 'Les régions décident seules'], 1, 'Aucun tribunal ne peut annuler une loi votée par le Parlement.'],
            ['Combien la Chambre des communes compte-t-elle de députés ?', ['100', '435', '650', '577'], 2, 'La Chambre des communes compte 650 membres (MPs).'],
            ['Comment les députés sont-ils élus ?', ['À la proportionnelle intégrale', 'Au scrutin uninominal majoritaire à un tour (first past the post)', 'Par tirage au sort', 'Au scrutin à deux tours'], 1, 'Le candidat qui arrive en tête dans la circonscription l’emporte.'],
            ['Qui le monarque nomme-t-il Premier ministre ?', ['Un juge de la Cour suprême', 'Le chef du parti en mesure de s’appuyer sur une majorité aux Communes', 'Le président de la Chambre des lords', 'Le chef de l’opposition quel que soit le résultat'], 1, 'Le Premier ministre doit disposer de la confiance de la Chambre des communes.'],
            ['Quel est le rôle principal de la Chambre des lords ?', ['Élire le Premier ministre', 'Examiner et amender les textes, retarder sans bloquer', 'Diriger l’armée', 'Juger les crimes'], 1, 'Elle ne peut que retarder les lois, la Chambre des communes ayant le dernier mot.'],
            ['Que signifie « a hung parliament » ?', ['Un Parlement dissous', 'Un Parlement sans majorité claire', 'Un Parlement unicaméral', 'Un Parlement royal'], 1, 'Aucun parti n’a la majorité absolue des sièges.'],
            ['La Cour suprême britannique peut annuler les lois votées par le Parlement.', ['Vrai', 'Faux'], 1, 'En raison de la souveraineté du Parlement, elle n’annule pas les lois.'],
            ['Que désigne « the Shadow Cabinet » ?', ['Le cabinet secret du roi', 'Les ministres potentiels de l’opposition', 'Le conseil des Lords', 'Un comité de la Cour suprême'], 1, 'L’opposition désigne des « ministres de l’ombre » prêts à gouverner.'],
            ['Que devient un « bill » une fois voté et sanctionné ?', ['An act', 'A veto', 'A cabinet', 'A constituency'], 0, 'Un bill voté et revêtu du Royal Assent devient un act.'],
            ['Que signifie « devolution » en 1998 ?', ['La suppression du Parlement', 'Le transfert de pouvoirs à l’Écosse, au pays de Galles et à l’Irlande du Nord', 'La sortie de l’Union européenne', 'L’abolition de la monarchie'], 1, 'Des pouvoirs sont transférés à des institutions régionales, mais Westminster reste souverain.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les institutions des États-Unis',
          axe: 'Anglais : civilisation et monde des affaires — 1re année',
          lecon: {
            titre: 'Séparation des pouvoirs et fédéralisme : le modèle américain',
            cours: `Les **États-Unis** sont une **république fédérale** et un régime **présidentiel**. Leur **Constitution**, rédigée à Philadelphie en **1787**, ratifiée en 1788 et entrée en vigueur en **1789**, est l’une des plus anciennes constitutions écrites encore en vigueur. Elle repose sur trois principes : la **séparation des pouvoirs**, les **contre-pouvoirs** (*checks and balances*) et le **fédéralisme**.

## Les trois pouvoirs
| Pouvoir | Institution | Principales compétences |
| Législatif | **Congress** (Sénat + Chambre des représentants) | Vote les lois et le budget, déclare la guerre |
| Exécutif | **President** | Fait appliquer les lois, commande les armées, conduit la diplomatie |
| Judiciaire | **Supreme Court** et juridictions fédérales | Interprète la Constitution, juge les litiges |

## Le Congrès
Il est **bicaméral**.
- **Sénat** (*Senate*) : **100 sénateurs**, deux par État quelle que soit sa population, élus pour **six ans** et renouvelés par tiers tous les deux ans.
- **Chambre des représentants** (*House of Representatives*) : **435 membres**, répartis entre les États selon leur population, élus pour **deux ans**.
Les deux chambres doivent voter un texte dans les mêmes termes avant qu’il ne soit soumis au Président. Le Congrès détient le **pouvoir budgétaire** : le Président ne peut pas dépenser sans autorisation.

## Le Président
Il est élu pour **quatre ans**, rééligible **une seule fois** (22e amendement, 1951). Il est élu au suffrage indirect : les citoyens désignent des **grands électeurs** (*electors*) qui forment le **collège électoral** (*Electoral College*). Celui-ci compte **538 grands électeurs** ; il en faut **270** pour être élu. Un candidat peut donc l’emporter avec moins de voix au total que son adversaire. Le Président a un droit de **veto** sur les lois, que le Congrès peut surmonter à la **majorité des deux tiers** dans chaque chambre. Il n’est pas responsable devant le Congrès, mais peut être destitué par **impeachment** : la Chambre met en accusation, le Sénat juge.

## La Cour suprême
Elle compte **neuf juges**, nommés à vie par le Président avec l’accord du Sénat. Depuis l’arrêt **Marbury v. Madison** (1803), elle exerce le **contrôle de constitutionnalité** (*judicial review*) et peut déclarer une loi contraire à la Constitution.

## Le fédéralisme
Il existe **cinquante États** dotés de leur propre constitution, de leurs lois et de leurs institutions. Les compétences non attribuées au gouvernement fédéral sont réservées aux États (10e amendement). Les États conduisent ainsi la plus grande partie de l’éducation, de la police et du droit civil.

## Le Bill of Rights
Ce sont les **dix premiers amendements** (1791), qui garantissent notamment la liberté d’expression et de religion (1er amendement) et le droit de porter des armes (2e amendement). Modifier la Constitution suppose une majorité des deux tiers du Congrès et la ratification par **trois quarts des États** (38 sur 50), ce qui est rare : il y a 27 amendements.

## Cas pratique
*Question.* Comment un projet de loi devient-il une loi aux États-Unis ?

*Analyse.* Un texte est proposé dans l’une des deux chambres, discuté en commission puis voté. Il doit être adopté dans les mêmes termes par l’autre chambre. Le Président peut le signer (il devient *law*) ou y opposer son **veto**. Le Congrès peut passer outre par un vote à la majorité des deux tiers dans chaque chambre. Si la loi est contestée, la Cour suprême peut l’examiner.

*Conclusion.* Aucun pouvoir ne décide seul. C’est l’esprit des *checks and balances*, qui rend le processus lent mais protège contre la concentration des pouvoirs.`,
          },
          questions: [
            ['En quelle année la Constitution américaine est-elle rédigée à Philadelphie ?', ['1776', '1787', '1865', '1920'], 1, 'La convention de Philadelphie rédige la Constitution en 1787.'],
            ['Combien de sénateurs compte le Sénat américain ?', ['50', '100', '435', '538'], 1, 'Deux sénateurs par État, soit 100.'],
            ['Combien de représentants compte la Chambre des représentants ?', ['100', '270', '435', '538'], 2, 'La Chambre compte 435 membres, répartis selon la population.'],
            ['Quelle est la durée du mandat d’un représentant ?', ['Deux ans', 'Quatre ans', 'Six ans', 'À vie'], 0, 'Les représentants sont élus pour deux ans.'],
            ['Combien de grands électeurs faut-il pour être élu Président ?', ['218', '270', '435', '538'], 1, 'Il y a 538 grands électeurs, la majorité absolue est de 270.'],
            ['Combien de mandats un Président peut-il exercer au maximum ?', ['Un', 'Deux', 'Trois', 'Sans limite'], 1, 'Le 22e amendement, de 1951, limite à deux mandats.'],
            ['Comment le Congrès peut-il surmonter un veto présidentiel ?', ['À la majorité simple', 'À la majorité des deux tiers dans chaque chambre', 'Par un référendum', 'Par un vote de la Cour suprême'], 1, 'Les deux chambres doivent voter à la majorité des deux tiers.'],
            ['Quel arrêt de 1803 établit le contrôle de constitutionnalité ?', ['Brown v. Board of Education', 'Marbury v. Madison', 'Roe v. Wade', 'Plessy v. Ferguson'], 1, 'Marbury v. Madison fonde le judicial review.'],
            ['Les juges de la Cour suprême sont nommés pour une durée limitée.', ['Vrai', 'Faux'], 1, 'Ils sont nommés à vie, ce qui garantit leur indépendance.'],
            ['Que désigne l’« impeachment » ?', ['L’élection du Président', 'La procédure de mise en accusation pouvant mener à la destitution', 'Un droit de veto', 'Une amnistie'], 1, 'La Chambre accuse, le Sénat juge.'],
            ['Que garantit le 1er amendement ?', ['Le droit de porter des armes', 'La liberté d’expression et de religion', 'Le droit de vote des femmes', 'L’abolition de l’esclavage'], 1, 'Il protège notamment la liberté d’expression, de la presse et de religion.'],
            ['Pourquoi le fédéralisme américain laisse-t-il une place importante aux États ?', ['Parce que la Constitution réserve aux États les compétences non attribuées au niveau fédéral', 'Parce que les États choisissent le Président seuls', 'Parce que le Congrès n’existe pas', 'Parce que la Cour suprême est abolie'], 0, 'Le 10e amendement réserve aux États les pouvoirs non délégués à l’État fédéral.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les grandes dates de l’histoire britannique',
          axe: 'Anglais : civilisation et monde des affaires — 1re année',
          lecon: {
            titre: 'De 1066 à 2016 : des repères pour comprendre le Royaume-Uni',
            cours: `Pour comprendre le Royaume-Uni d’aujourd’hui, il faut connaître quelques **dates-repères** et surtout ce qu’elles ont changé. Une date n’est utile que reliée à un **processus** : la lente limitation du pouvoir du roi, la construction d’un royaume uni, l’essor d’un empire puis son déclin, la relation avec l’Europe.

## Du Moyen Âge à la monarchie limitée
- **1066** : **Guillaume le Conquérant**, duc de Normandie, bat le roi Harold à **Hastings** et devient roi d’Angleterre. La noblesse parle français pendant des siècles, ce qui explique une grande partie du vocabulaire anglais d’origine romane.
- **1215** : les barons imposent au roi Jean sans Terre la **Magna Carta**. Le roi est soumis à la loi et ne peut lever des impôts arbitraires. C’est un texte fondateur de la limitation du pouvoir royal.
- **1534** : l’**Acte de suprématie** d’**Henri VIII** fait du roi le chef de l’Église d’Angleterre, qui rompt avec Rome. C’est la naissance de l’anglicanisme.
- **1588** : l’**Invincible Armada** espagnole est repoussée, signe de la montée de la puissance maritime sous Élisabeth Ire.

## Les révolutions du XVIIe siècle
- **1642-1651** : **guerre civile** entre le roi Charles Ier et le Parlement. Le roi est exécuté en **1649** et Oliver Cromwell gouverne la République (*Commonwealth*).
- **1688-1689** : la **Glorieuse Révolution** chasse Jacques II. Guillaume d’Orange et Marie sont couronnés, et le **Bill of Rights de 1689** consacre la supériorité du Parlement sur le roi : on ne peut lever d’impôt ni garder une armée en temps de paix sans son accord.

## Un royaume qui s’unit
| Date | Événement | Conséquence |
| 1536-1543 | Actes d’Union avec le pays de Galles | Le pays de Galles est rattaché à l’Angleterre |
| **1707** | **Act of Union** entre l’Angleterre et l’Écosse | Naissance du royaume de **Grande-Bretagne** |
| **1801** | Union avec l’Irlande | Royaume-Uni de Grande-Bretagne et d’Irlande |
| **1921-1922** | Indépendance de l’Irlande du Sud | L’Irlande du Nord reste dans le Royaume-Uni |

## Industrialisation et empire
La **révolution industrielle**, commencée vers la fin du XVIIIe siècle (machine à vapeur, textile, charbon), fait du Royaume-Uni le premier pays industriel. Après la victoire de **Waterloo** en **1815**, il domine les mers. Sous le règne de la reine **Victoria** (1837-1901), l’Empire britannique est à son apogée et couvre une grande part du globe.

## Le XXe siècle
Les deux guerres mondiales épuisent le pays. Après **1945**, la décolonisation commence (indépendance de l’Inde en **1947**), l’État-providence (*Welfare State*) se met en place et le service national de santé, le **NHS**, est créé en **1948**. Le Royaume-Uni rejoint la **Communauté économique européenne en 1973**. Le **Good Friday Agreement** de **1998** met fin à l’essentiel de la violence en Irlande du Nord et ouvre la voie à la dévolution.

## Le Brexit
Le **23 juin 2016**, un référendum décide à 51,9 % de quitter l’Union européenne. Le Royaume-Uni la quitte officiellement le **31 janvier 2020**.

## Cas pratique
*Sujet.* « Comment le pouvoir du roi est-il limité en Angleterre du XIIIe au XVIIe siècle ? »

*Plan.* (1) La limitation par la loi : la Magna Carta (1215) pose le principe d’un roi soumis au droit. (2) Le conflit entre le roi et le Parlement : guerre civile (1642-1651) et exécution de Charles Ier. (3) La victoire du Parlement : Glorieuse Révolution (1688) et Bill of Rights (1689).

*Conclusion.* Le processus est lent et fait de compromis plus que de ruptures nettes. Il explique que la monarchie britannique soit aujourd’hui constitutionnelle et que le Parlement soit souverain.`,
          },
          questions: [
            ['Quel événement de 1066 marque l’histoire de l’Angleterre ?', ['La signature de la Magna Carta', 'La victoire de Guillaume le Conquérant à Hastings', 'L’Acte d’Union avec l’Écosse', 'La défaite de l’Armada'], 1, 'Guillaume de Normandie bat Harold à Hastings et devient roi.'],
            ['Que signifie la Magna Carta de 1215 ?', ['Le roi est soumis à la loi', 'L’Angleterre devient une république', 'L’Écosse est rattachée', 'La fin de l’Église catholique'], 0, 'Les barons imposent des limites au pouvoir du roi Jean sans Terre.'],
            ['Quel roi fait rompre l’Angleterre avec Rome en 1534 ?', ['Henri VIII', 'Charles Ier', 'Guillaume d’Orange', 'Édouard Ier'], 0, 'L’Acte de suprématie fait du roi le chef de l’Église d’Angleterre.'],
            ['Que se passe-t-il en 1649 ?', ['Charles Ier est exécuté', 'Jacques II est chassé', 'L’Armada est vaincue', 'Victoria devient reine'], 0, 'Le roi est exécuté à l’issue de la guerre civile.'],
            ['Que consacre le Bill of Rights de 1689 ?', ['La supériorité du Parlement sur le roi', 'L’abolition de l’Église anglicane', 'L’indépendance de l’Irlande', 'Le droit de vote des femmes'], 0, 'Le roi ne peut plus lever d’impôt sans l’accord du Parlement.'],
            ['Quel texte de 1707 crée le royaume de Grande-Bretagne ?', ['L’Act of Union entre l’Angleterre et l’Écosse', 'L’Acte de suprématie', 'La Magna Carta', 'Le Good Friday Agreement'], 0, 'L’Écosse et l’Angleterre s’unissent en un seul royaume.'],
            ['Quel monarque règne de 1837 à 1901, à l’apogée de l’Empire ?', ['Élisabeth Ire', 'Victoria', 'Georges III', 'Charles II'], 1, 'L’époque victorienne correspond à l’apogée de l’Empire britannique.'],
            ['En quelle année l’Inde accède-t-elle à l’indépendance ?', ['1919', '1947', '1956', '1973'], 1, 'L’indépendance de l’Inde en 1947 ouvre la décolonisation de l’Empire.'],
            ['Le NHS est créé en 1948.', ['Vrai', 'Faux'], 0, 'Le service national de santé fait partie de l’État-providence de l’après-guerre.'],
            ['En quelle année le Royaume-Uni rejoint-il la Communauté économique européenne ?', ['1957', '1973', '1992', '2004'], 1, 'L’adhésion intervient en 1973.'],
            ['Quel accord de 1998 met fin à l’essentiel des violences en Irlande du Nord ?', ['Le Good Friday Agreement', 'Le traité de Maastricht', 'Le Bill of Rights', 'L’Act of Union'], 0, 'L’accord du Vendredi saint ouvre la voie à des institutions partagées.'],
            ['Quand le Royaume-Uni quitte-t-il officiellement l’Union européenne ?', ['23 juin 2016', '31 janvier 2020', '1er janvier 1973', '29 mars 2017'], 1, 'Le référendum a lieu en 2016, la sortie officielle le 31 janvier 2020.'],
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
