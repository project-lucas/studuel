// ANGLAIS : CIVILISATION ET MONDE DES AFFAIRES — L2 LEA (licence LEA anglais-espagnol, 2e année).
// Matière `lea-anglais-civilisation`, classe « L2 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-anglais-civilisation',
  nom: 'Anglais : civilisation et monde des affaires',

  titreMigration: 'ANGLAIS CIVILISATION ET MONDE DES AFFAIRES L2 LEA — ÉCONOMIE BRITANNIQUE, ÉCONOMIE ET SOCIÉTÉ AMÉRICAINES, COMMONWEALTH (3 chapitres)',

  motif: `Contenu de la matière lea-anglais-civilisation de la licence LEA anglais-espagnol,
deuxième année (classe « L2 lea »).

Trois chapitres : l’économie britannique depuis 1945 ; l’économie et la société américaines ; le
Commonwealth et le monde anglophone. Chaque chapitre : une leçon rédigée au niveau L2, terminée par
un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’économie britannique depuis 1945',
          axe: 'Anglais : civilisation et monde des affaires — 2e année',
          lecon: {
            titre: 'Du consensus d’après-guerre au Royaume-Uni de la finance',
            cours: `L’histoire économique du Royaume-Uni depuis 1945 se lit comme une succession de modèles : l’**État-providence** et l’économie mixte, la crise des années 1970, la révolution libérale de Margaret Thatcher, puis un pays tourné vers les services et la finance. Les termes anglais à connaître sont *welfare state*, *nationalisation*, *privatisation*, *deregulation*, *deindustrialisation*.

## 1945-1970 : le consensus d’après-guerre
Le gouvernement travailliste de **Clement Attlee** (1945-1951) construit l’État-providence selon les principes du rapport Beveridge (1942). Il nationalise la Banque d’Angleterre (1946), les mines de charbon (1947), les chemins de fer (1948) et crée le **National Health Service** (NHS, 1948), un système de santé financé par l’impôt et gratuit au moment de l’accès. Conservateurs et travaillistes acceptent cette économie mixte : c’est le **consensus** d’après-guerre.
Les années 1950-1960 sont marquées par le plein emploi mais aussi par une croissance plus faible que celle de la France ou de l’Allemagne, une faible productivité et des cycles de politique économique dits *stop-go* (relance, puis freinage pour défendre la livre). La livre est dévaluée en 1967. Le Royaume-Uni adhère à la Communauté économique européenne en 1973.

## Les années 1970 : la crise
Chocs pétroliers (1973, 1979), inflation forte, grèves, chômage : le pays est surnommé « l’homme malade de l’Europe ». En 1976, il emprunte au **Fonds monétaire international**. L’hiver 1978-1979, dit *Winter of Discontent*, voit des grèves massives dans les services publics. Le pétrole de la mer du Nord, exploité à partir du milieu des années 1970, apporte toutefois des recettes importantes.

## 1979-1990 : le thatchérisme
**Margaret Thatcher**, Première ministre de 1979 à 1990, mène une politique libérale :
| Axe | Mesures |
| Privatisations | British Telecom (1984), British Gas (1986), puis eau, électricité, British Airways |
| Politique monétaire | lutte contre l’inflation, contrôle de la masse monétaire |
| Syndicats | lois limitant le droit de grève, grève des mineurs de 1984-1985 qui se termine par l’échec du syndicat |
| Finance | **Big Bang** de 1986 : dérégulation de la Bourse de Londres |
| Logement | *Right to buy* : vente de logements sociaux à leurs occupants |
Bilan contrasté : l’inflation baisse, le **capitalisme populaire** progresse, mais la désindustrialisation s’accélère, le chômage grimpe et les inégalités régionales et sociales se creusent.

## Depuis 1997 : services, finance et crises
Le **New Labour** de Tony Blair (1997-2007) conserve l’essentiel de l’héritage libéral, donne en 1997 son indépendance à la Banque d’Angleterre pour fixer les taux d’intérêt et finance les services publics. La **City** de Londres devient une place financière mondiale. L’industrie ne représente plus qu’une faible part du PIB, alors que les services en font la grande majorité.
La crise de 2008 frappe durement le secteur bancaire (renflouement de plusieurs banques par l’État). Le gouvernement de David Cameron, formé en 2010 (coalition conservateurs-libéraux-démocrates), mène une politique d’**austérité** (*austerity*) pour réduire le déficit public. Le référendum de 2016 sur la sortie de l’Union européenne ouvre une nouvelle période, étudiée en L3.

## Cas pratique
*Consigne.* Rédiger en anglais, en cinq lignes, la réponse à la question : « Why is 1979 a turning point in British economic history? »

*Corrigé commenté.* « In 1979, Margaret Thatcher came to power after a decade of inflation, strikes and unemployment. Her government broke with the post-war consensus based on nationalisation and strong trade unions. It privatised major public companies such as British Telecom and British Gas, curbed union power and deregulated the City in the 1986 Big Bang. Inflation fell, but deindustrialisation and unemployment hit the North and the Midlands hard. » Le paragraphe suit le plan : contexte, rupture, mesures, bilan nuancé.

*Bilan.* Retenir la chronologie : consensus (1945-1979), thatchérisme (1979-1990), New Labour (1997-2007), crise et austérité (après 2008).`,
          },
          questions: [
            ['Quel gouvernement crée le National Health Service en 1948 ?', ['Le gouvernement conservateur de Churchill', 'Le gouvernement travailliste d’Attlee', 'Le gouvernement de Margaret Thatcher', 'Le gouvernement de Tony Blair'], 1, 'Le NHS naît sous Clement Attlee, dans la logique du rapport Beveridge.'],
            ['Que désigne le « consensus d’après-guerre » ?', ['L’accord des deux grands partis sur l’économie mixte et l’État-providence', 'Un traité avec la France', 'La privatisation des mines', 'La sortie du Commonwealth'], 0, 'Conservateurs et travaillistes acceptent l’économie mixte jusqu’en 1979.'],
            ['En quelle année le Royaume-Uni adhère-t-il à la CEE ?', ['1957', '1973', '1986', '1992'], 1, 'Le Royaume-Uni rejoint la Communauté économique européenne le 1er janvier 1973.'],
            ['Que signifie « stop-go » ?', ['Une alternance de relance et de freinage de l’économie', 'Un code de la route', 'Une grève générale', 'Un système de rationnement'], 0, 'Les gouvernements relançaient l’activité puis freinaient pour défendre la livre.'],
            ['Quel événement marque l’hiver 1978-1979 ?', ['Le Winter of Discontent', 'Le Big Bang', 'La grève des mineurs de 1984', 'Le référendum de 1975'], 0, 'Grèves massives dans les services publics, en fin de gouvernement travailliste.'],
            ['Que désigne le « Big Bang » de 1986 ?', ['La dérégulation de la Bourse de Londres', 'La nationalisation des banques', 'La création de l’euro', 'La découverte du pétrole'], 0, 'Le Big Bang ouvre la Bourse de Londres à la concurrence et aux marchés électroniques.'],
            ['Quelle entreprise est privatisée en 1984 ?', ['British Telecom', 'La Banque d’Angleterre', 'Le NHS', 'La BBC'], 0, 'British Telecom est privatisée en 1984, British Gas en 1986.'],
            ['Que veut dire « right to buy » ?', ['Le droit des locataires de logements sociaux d’acheter leur logement', 'Le droit d’acheter des actions à crédit', 'Le droit de grève', 'Le droit à la retraite'], 0, 'Politique thatchérienne qui développe l’accession à la propriété.'],
            ['Quel gouvernement donne son indépendance à la Banque d’Angleterre en 1997 ?', ['Le New Labour de Tony Blair', 'Margaret Thatcher', 'Clement Attlee', 'David Cameron'], 0, 'Dès son arrivée, le gouvernement Blair confie à la Banque la fixation des taux d’intérêt.'],
            ['Le Royaume-Uni a emprunté au FMI en 1976.', ['Vrai', 'Faux'], 0, 'Ce recours au FMI illustre la gravité de la crise des années 1970.'],
            ['Quelle politique le gouvernement Cameron formé en 2010 met-il en œuvre ?', ['L’austérité pour réduire le déficit', 'Des nationalisations massives', 'La création du NHS', 'Le rationnement'], 0, 'Après la crise de 2008, l’austérité vise à réduire le déficit public.'],
            ['Quelle ressource nouvelle soutient l’économie britannique dans les années 1970 ?', ['Le pétrole de la mer du Nord', 'Le gaz d’Algérie', 'Le charbon gallois', 'Le coton indien'], 0, 'L’exploitation pétrolière de la mer du Nord débute au milieu des années 1970.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’économie et la société américaines',
          axe: 'Anglais : civilisation et monde des affaires — 2e année',
          lecon: {
            titre: 'Un capitalisme de marché, un État fédéral, des inégalités',
            cours: `Les **États-Unis** sont la première économie du monde en valeur nominale. Leur modèle repose sur le marché, l’initiative privée et un rôle limité de l’État fédéral, mais celui-ci intervient fortement lors des crises. Les mots clés sont *free enterprise*, *consumer spending*, *federal government*, *safety net* (filet de sécurité), *inequality*.

## Les piliers de la puissance économique
- Un **marché intérieur** immense : la consommation des ménages représente environ deux tiers du PIB.
- Une capacité d’**innovation** : universités, capital-risque (*venture capital*), pôles technologiques comme la **Silicon Valley** (Californie), l’industrie numérique et les biotechnologies.
- Le **dollar**, monnaie de réserve mondiale, et des marchés financiers profonds (Wall Street, New York).
- Des ressources naturelles abondantes (agriculture, énergie dont le gaz et le pétrole de schiste).

## Les institutions économiques
La **Réserve fédérale** (*Federal Reserve*, ou « Fed »), créée en 1913, est la banque centrale. Elle a un **double mandat** : le plein emploi et la stabilité des prix. Elle agit principalement par son taux directeur. Le **Congrès** vote le budget et les impôts ; le **Trésor** émet la dette. Le président propose, mais ne décide pas seul.
Quelques repères historiques :
| Période | Repère |
| 1929-1939 | Grande Dépression, puis **New Deal** de Franklin Roosevelt (régulation bancaire, Social Security en 1935) |
| 1945-1973 | croissance forte et classe moyenne en expansion |
| 1980-1988 | « Reaganomics » : baisse des impôts, dérégulation, croissance de la dépense militaire |
| 2008-2010 | crise des subprimes, plans de sauvetage, loi **Dodd-Frank** (2010) de régulation financière |

## La société et la protection sociale
Les États-Unis n’ont pas de couverture santé universelle publique. Deux programmes fédéraux existent : **Medicare** (personnes âgées) et **Medicaid** (ménages modestes), tous deux créés en 1965. La loi de 2010, dite **Affordable Care Act** (« Obamacare »), a étendu la couverture. La **Social Security** assure les retraites. Le salaire minimum fédéral est de 7,25 dollars de l’heure depuis 2009, mais de nombreux États en fixent un plus élevé.
L’**inégalité** de revenus est plus forte que dans la plupart des pays européens. La société est aussi marquée par la **mobilité géographique** (déménagements vers le Sud et l’Ouest) et par le déclin de la **Rust Belt**, la région industrielle du nord-est où l’acier et l’automobile ont perdu des emplois.

## Les valeurs
L’**American Dream** (la possibilité de réussir par son travail), l’individualisme, la méfiance envers un État trop présent et la place de la philanthropie sont des traits de culture économique souvent cités, mais à nuancer.

## Cas pratique
*Consigne.* Expliquer en français l’opposition entre le modèle américain et le modèle français de protection sociale à partir de l’exemple de la santé.

*Corrigé commenté.* Aux États-Unis, l’assurance est surtout privée et souvent liée à l’emploi : l’État fédéral n’intervient que pour des publics ciblés (Medicare, Medicaid) et, depuis 2010, par des aides pour acheter une assurance. En France, l’Assurance maladie est universelle et financée par des cotisations et des impôts. Le premier modèle valorise la **responsabilité individuelle** et la concurrence, le second la **solidarité nationale**. On peut conclure par une nuance : les deux modèles évoluent et se rapprochent partiellement.

*Bilan.* Retenir la Fed et son double mandat, le New Deal, le tournant libéral de Reagan, la crise de 2008 et le modèle de protection sociale ciblé.`,
          },
          questions: [
            ['En quelle année la Réserve fédérale est-elle créée ?', ['1913', '1929', '1945', '1971'], 0, 'Le Federal Reserve Act est voté en 1913.'],
            ['Quel est le double mandat de la Fed ?', ['Plein emploi et stabilité des prix', 'Croissance et déficit zéro', 'Taux de change et balance commerciale', 'Impôts et retraites'], 0, 'Elle doit viser le plein emploi et la stabilité des prix.'],
            ['Quel programme de Franklin Roosevelt répond à la Grande Dépression ?', ['Le New Deal', 'Le plan Marshall', 'Reaganomics', 'Le Medicare'], 0, 'Le New Deal régule les banques et crée la Social Security en 1935.'],
            ['Que désigne Medicare ?', ['Une assurance santé fédérale pour les personnes âgées', 'Une assurance santé pour les militaires', 'Un syndicat', 'Un impôt'], 0, 'Medicare couvre les personnes âgées, Medicaid les ménages modestes.'],
            ['Que désigne la « Rust Belt » ?', ['La région industrielle du nord-est en déclin', 'La côte pacifique', 'Les plaines agricoles', 'Le Texas pétrolier'], 0, 'Le déclin de l’acier et de l’automobile y a détruit de nombreux emplois.'],
            ['La loi Dodd-Frank de 2010 vise à…', ['réguler le secteur financier après la crise', 'créer la Fed', 'baisser les impôts', 'taxer les importations'], 0, 'Elle renforce la régulation financière après la crise de 2008.'],
            ['Qu’est-ce que la Silicon Valley ?', ['Un pôle d’innovation technologique en Californie', 'Un fleuve', 'Une banque', 'Une loi fédérale'], 0, 'Pôle des entreprises du numérique et du capital-risque.'],
            ['Que signifie « Reaganomics » ?', ['La politique économique libérale de Ronald Reagan', 'Le plan de relance de Roosevelt', 'La loi de 1913', 'La politique de Barack Obama'], 0, 'Baisse d’impôts, dérégulation et dépenses militaires dans les années 1980.'],
            ['Le salaire minimum fédéral est de 7,25 dollars de l’heure depuis 2009.', ['Vrai', 'Faux'], 0, 'Certains États appliquent un minimum plus élevé.'],
            ['Qui vote le budget fédéral ?', ['Le Congrès', 'La Fed', 'Le Président seul', 'La Cour suprême'], 0, 'Le Congrès détient le pouvoir budgétaire.'],
            ['Que désigne l’« American Dream » ?', ['L’idée qu’on peut réussir par son travail', 'Une loi sociale', 'Un parti politique', 'Un indice boursier'], 0, 'C’est un idéal de mobilité sociale par l’effort et l’initiative.'],
            ['Quelle est la place de la consommation dans le PIB américain ?', ['Environ deux tiers', 'Environ dix pour cent', 'Environ un tiers', 'Elle est négligeable'], 0, 'La consommation des ménages représente environ deux tiers du PIB.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le Commonwealth et le monde anglophone',
          axe: 'Anglais : civilisation et monde des affaires — 2e année',
          lecon: {
            titre: 'De l’Empire britannique au Commonwealth et à l’anglais mondial',
            cours: `Le **Commonwealth of Nations** est une association volontaire d’États, pour la plupart d’anciens territoires de l’Empire britannique. Il illustre la manière dont le Royaume-Uni a transformé son empire en réseau d’influence. L’anglais, lui, est devenu la première langue de communication internationale.

## De l’Empire au Commonwealth
- L’**Empire britannique**, au XIXe siècle, couvre des territoires sur tous les continents (« l’empire sur lequel le soleil ne se couche jamais »).
- Le **Statut de Westminster** (1931) reconnaît aux dominions (Canada, Australie, Nouvelle-Zélande, Afrique du Sud…) une autonomie législative.
- La **décolonisation** s’accélère après 1945 : Inde et Pakistan (1947), Ghana (1957), Nigeria (1960), puis de nombreux États africains et caraïbes.
- En **1949**, la déclaration de Londres permet à l’Inde, devenue république, de rester membre en reconnaissant le roi comme **chef du Commonwealth**, sans lui prêter allégeance. Le mot « British » est abandonné : on parle désormais de *Commonwealth of Nations*.

## Organisation et rôle
| Élément | Contenu |
| Membres | 56 États depuis 2022, sur plusieurs continents, de très grande ou de très petite taille |
| Chef | le monarque britannique (rôle symbolique, non héréditaire en droit : désigné par les États membres) |
| Royaumes du Commonwealth | certains États (Canada, Australie, Nouvelle-Zélande) ont le même souverain que le Royaume-Uni |
| Secrétariat | à Londres, fondé en 1965 |
| Valeurs | démocratie, droits humains, État de droit, charte du Commonwealth (2013) |
| Événements | **Commonwealth Games** tous les quatre ans |
Le Commonwealth n’a pas de pouvoir contraignant ; il agit par la coopération, le dialogue et parfois la suspension d’un membre (Zimbabwe, Fidji dans le passé). Des États sans passé colonial britannique l’ont rejoint : le **Mozambique** (1995), le **Rwanda** (2009), le **Gabon** et le **Togo** (2022).

## Le poids économique du monde anglophone
- Le Commonwealth rassemble une part importante de la population mondiale (environ un quart), notamment grâce à l’**Inde**.
- Des liens économiques durables existent : système juridique de *common law*, institutions comparables, langue de travail, réseaux d’affaires.
- Le **Royaume-Uni** a perdu la préférence impériale en entrant dans la CEE en 1973.
- Le **Canada**, l’**Australie** et la **Nouvelle-Zélande** sont des économies avancées, riches en matières premières ; l’**Inde** et le **Nigeria** sont de grandes économies émergentes.
- Les services de renseignement des États-Unis, du Royaume-Uni, du Canada, d’Australie et de Nouvelle-Zélande coopèrent dans l’alliance dite **Five Eyes**, qui illustre la notion d’**Anglosphère**.

## L’anglais, langue mondiale
L’anglais est langue officielle ou de travail dans de nombreux pays, mais aussi langue des affaires, de la science, de l’aviation et d’Internet. On distingue les pays où il est **langue maternelle** (Royaume-Uni, États-Unis, Australie…), **seconde langue officielle** (Inde, Nigeria, Singapour…) et **langue étrangère** (France, Chine…). Les variétés (britannique, américain, indien, australien) diffèrent par l’accent, le vocabulaire (*lift* et *elevator*) et l’orthographe (*colour* et *color*).

## Cas pratique
*Consigne.* Une entreprise française veut s’implanter en Inde. Quels atouts le lien du Commonwealth peut-il apporter, et quelles limites ?

*Corrigé commenté.* Atouts : l’usage de l’anglais comme langue des affaires et de l’administration, un système juridique de *common law* proche de celui des autres pays anglophones, des élites formées à l’anglais. Limites : le Commonwealth n’impose aucun accord commercial ; la diversité linguistique et culturelle de l’Inde reste forte ; les règles locales (douane, droit du travail, concurrence) s’appliquent comme dans tout pays souverain. Conclusion : le Commonwealth facilite le contact, il ne remplace pas une analyse de marché.

*Bilan.* Le Commonwealth est une association de coopération sans contrainte juridique ; l’anglais en est le ciment, mais la diversité des membres est considérable.`,
          },
          questions: [
            ['En quelle année la déclaration de Londres permet-elle à l’Inde républicaine de rester membre ?', ['1931', '1949', '1965', '1973'], 1, 'La déclaration de Londres de 1949 crée le Commonwealth moderne.'],
            ['Que reconnaît le Statut de Westminster (1931) ?', ['L’autonomie législative des dominions', 'La fin de l’Empire', 'L’adhésion à la CEE', 'La création du NHS'], 0, 'Il consacre l’égalité de statut entre le Royaume-Uni et les dominions.'],
            ['Combien d’États membres compte le Commonwealth depuis 2022 ?', ['27', '56', '120', '193'], 1, 'Après l’adhésion du Gabon et du Togo en 2022, il compte 56 États.'],
            ['Quel est le rôle du chef du Commonwealth ?', ['Symbolique, sans pouvoir de contrainte', 'Il dirige l’armée commune', 'Il vote les lois des États membres', 'Il fixe la monnaie'], 0, 'Le monarque incarne l’association mais ne gouverne pas les États membres.'],
            ['Quel événement sportif a lieu tous les quatre ans dans le cadre du Commonwealth ?', ['Les Commonwealth Games', 'La Coupe de l’America', 'Le Tour de France', 'Wimbledon'], 0, 'Les Commonwealth Games réunissent les athlètes des États membres.'],
            ['Quel pays sans passé colonial britannique a rejoint le Commonwealth en 2009 ?', ['Le Rwanda', 'L’Inde', 'Le Canada', 'La Jamaïque'], 0, 'Le Rwanda l’a rejoint en 2009, le Mozambique en 1995.'],
            ['Que signifie « Anglosphère » ?', ['L’ensemble des pays de culture anglophone liés par la langue et les institutions', 'Une monnaie', 'Un traité de libre-échange', 'Un parti politique'], 0, 'Notion qui désigne le monde anglophone, notamment dans l’alliance Five Eyes.'],
            ['Quel système juridique est commun à de nombreux pays du Commonwealth ?', ['La common law', 'Le droit romain pur', 'La charia', 'Le droit napoléonien'], 0, 'La common law est issue du droit anglais et exportée avec l’Empire.'],
            ['Le Commonwealth peut imposer des sanctions économiques juridiquement contraignantes.', ['Vrai', 'Faux'], 1, 'Il agit par coopération et dialogue ; il peut suspendre un membre mais n’a pas de pouvoir de contrainte économique.'],
            ['Quel pays est le plus peuplé du Commonwealth ?', ['L’Inde', 'L’Australie', 'Le Canada', 'La Nouvelle-Zélande'], 0, 'L’Inde pèse à elle seule une grande part de la population du Commonwealth.'],
            ['Quelle variante d’orthographe est américaine ?', ['color', 'colour', 'colur', 'collour'], 0, 'Color est américain, colour est britannique.'],
            ['Dans quel statut l’anglais est-il « seconde langue officielle » ?', ['En Inde', 'Au Royaume-Uni', 'En Australie', 'Aux États-Unis'], 0, 'En Inde, l’anglais coexiste avec le hindi et d’autres langues officielles.'],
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
