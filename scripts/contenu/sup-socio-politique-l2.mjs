// SOCIOLOGIE POLITIQUE — L2 SOCIO (licence de sociologie, 2e année).
// Matière `socio-politique`, classe « L2 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-politique',
  nom: 'Sociologie politique',

  titreMigration: 'SOCIOLOGIE POLITIQUE L2 SOCIO — PARTIS, MOUVEMENTS SOCIAUX, SOCIALISATION POLITIQUE (3 chapitres)',

  motif: `Contenu de la matière socio-politique de la licence de sociologie,
deuxième année (classe « L2 socio »).

Trois chapitres : les partis politiques ; les mouvements sociaux ; la socialisation politique.
Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les partis politiques',
          axe: 'Sociologie politique — 2e année',
          lecon: {
            titre: 'Typologies, oligarchie, clivages et modes de scrutin',
            cours: `Un **parti politique** est une organisation durable qui cherche à exercer le pouvoir ou à y participer, en présentant des candidats aux élections. **Max Weber** y voit une forme de « sociation » qui assure à ses chefs le pouvoir au sein d’un groupement et procure à ses militants des chances idéelles ou matérielles. La sociologie des partis étudie leur organisation, leur base sociale, leur financement et leurs transformations.

## Les premières typologies
**Moisei Ostrogorski** (*La Démocratie et l’organisation des partis politiques*, 1902) puis **Maurice Duverger** (*Les Partis politiques*, 1951) distinguent :
| Type | Caractéristiques |
|---|---|
| Parti de cadres (ou de notables) | Peu de membres, notables, financement privé, activité surtout électorale |
| Parti de masse | Nombreux adhérents, cotisations, structure permanente (sections), encadrement idéologique |

Duverger énonce aussi des « lois » sur les systèmes de partis : le **scrutin majoritaire à un tour** tend au **bipartisme**, le scrutin proportionnel au multipartisme, le scrutin majoritaire à deux tours à un multipartisme avec alliances. Ce sont des tendances, non des lois strictes.

## Michels et la loi d’airain de l’oligarchie
**Robert Michels**, dans *Les Partis politiques* (1911), étudie la social-démocratie allemande et énonce la **loi d’airain de l’oligarchie** : toute organisation, même démocratique, tend à être dominée par une minorité de dirigeants. Raisons : complexité de l’organisation, expertise des dirigeants, passivité des adhérents, attachement des chefs à leur position.

## Les transformations du parti
- **Otto Kirchheimer** (1966) décrit le **parti attrape-tout** (*catch-all party*) : les partis de masse atténuent leur idéologie pour toucher l’ensemble de l’électorat.
- **Richard Katz** et **Peter Mair** (1995) proposent le **parti-cartel** : les partis, de plus en plus dépendants de financements publics, s’intègrent à l’État et limitent la concurrence entre eux.
- **Angelo Panebianco**, dans *Modèles de partis* (1988), analyse l’organisation par l’origine (genèse du parti) et la coalition dominante des dirigeants.

## Les clivages
**Seymour Lipset** et **Stein Rokkan** (1967) expliquent la structuration des systèmes de partis européens par quatre **clivages** historiques : centre/périphérie, Église/État, rural/urbain (agriculture/industrie), possédants/travailleurs. Les partis ont cristallisé ces clivages, dont l’empreinte reste forte ; les systèmes partisans actuels sont en partie « gelés » à partir de ces lignes de fracture, mais de nouveaux clivages (environnement, identité) interrogent cette thèse.

## Les modes de scrutin : un exemple de calcul
Le **mode de scrutin** traduit les voix en sièges. Dans la **représentation proportionnelle à la plus forte moyenne** (méthode d’Hondt), on divise le nombre de voix de chaque liste par 1, 2, 3, etc., puis on attribue les sièges aux plus grands quotients.

!> L’erreur classique : croire que Duverger a formulé des lois mécaniques. Il décrit des tendances, dépendantes du contexte (par exemple, la géographie des votes).

## Cas pratique
*Exemple fictif.* Dans une élection à 5 sièges à la plus forte moyenne, la liste A obtient 45 000 voix, B 35 000, C 20 000.

*Calcul.* Quotients : A : 45 000 ; 22 500 ; 15 000. B : 35 000 ; 17 500. C : 20 000 ; 10 000. Les cinq plus grands quotients sont 45 000 (A), 35 000 (B), 22 500 (A), 20 000 (C), 17 500 (B). Résultat : A 2 sièges, B 2 sièges, C 1 siège.

*Lecture.* Chaque liste obtient un nombre de sièges proche de sa part des voix (A : 45 %, soit 2,25 sièges théoriques ; B : 35 %, 1,75 ; C : 20 %, 1). Un scrutin majoritaire aurait pu attribuer les 5 sièges à A.`,
          },
          questions: [
            ['Quel auteur énonce la loi d’airain de l’oligarchie ?', ['Robert Michels', 'Maurice Duverger', 'Max Weber', 'Seymour Lipset'], 0, 'Michels l’énonce dans Les Partis politiques (1911), à partir de l’étude de la social-démocratie allemande.'],
            ['Quelle distinction Duverger propose-t-il dans Les Partis politiques (1951) ?', ['Partis de cadres et partis de masse', 'Partis de droite et de gauche', 'Partis urbains et ruraux', 'Partis légaux et illégaux'], 0, 'Il oppose la logique de notables à celle des adhérents nombreux.'],
            ['Quelle tendance Duverger associe-t-il au scrutin majoritaire à un tour ?', ['Le bipartisme', 'Le multipartisme éclaté', 'Le parti unique', 'L’abstention de masse'], 0, 'C’est la « loi » de Duverger, tendance et non règle mécanique.'],
            ['Que désigne le parti attrape-tout de Kirchheimer ?', ['Un parti qui atténue son idéologie pour séduire tout l’électorat', 'Un parti qui rassemble toutes les classes sociales de force', 'Un parti sans programme', 'Un parti révolutionnaire'], 0, 'Kirchheimer l’analyse dans les années 1960.'],
            ['Qu’est-ce que le parti-cartel de Katz et Mair ?', ['Un parti dépendant de financements publics, intégré à l’État et limitant la concurrence', 'Un parti de commerçants', 'Un syndicat politique', 'Un parti clandestin'], 0, 'La thèse date de 1995.'],
            ['Quels sont les clivages de Lipset et Rokkan ?', ['Centre/périphérie, Église/État, rural/urbain, possédants/travailleurs', 'Jeunes/vieux, hommes/femmes, riches/pauvres, nord/sud', 'Droite/gauche, public/privé, local/national, laïc/religieux', 'Capital/travail, nature/culture, individu/groupe, ville/campagne'], 0, 'Ces quatre clivages structurent les systèmes partisans européens (1967).'],
            ['Quelle raison Michels invoque-t-il pour expliquer l’oligarchie ?', ['La complexité de l’organisation et l’expertise des dirigeants', 'Le goût du luxe des élus', 'La corruption des militants', 'Le vote obligatoire'], 0, 'L’organisation requiert des spécialistes, qui deviennent des chefs durables.'],
            ['Quel auteur propose l’analyse de l’organisation par la coalition dominante dans Modèles de partis (1988) ?', ['Angelo Panebianco', 'Otto Kirchheimer', 'Robert Michels', 'Pierre Bourdieu'], 0, 'Panebianco insiste sur la genèse et la coalition dirigeante.'],
            ['Dans l’exemple chiffré (A : 45 000, B : 35 000, C : 20 000 voix, 5 sièges, plus forte moyenne), combien de sièges revient à C ?', ['1', '2', '0', '3'], 0, 'Le quotient 20 000 de C fait partie des cinq plus grands quotients ; le suivant, 17 500 (B), le suit.'],
            ['La loi de Duverger est une loi mécanique valable en tout contexte.', ['Vrai', 'Faux'], 1, 'Elle décrit une tendance qui dépend du contexte, comme la géographie électorale.'],
            ['Une liste obtient 70 000 voix sur 100 000 dans un scrutin à 4 sièges à la plus forte moyenne ; l’autre 30 000. Quelle répartition ?', ['3 sièges et 1 siège', '4 sièges et 0 siège', '2 sièges et 2 sièges', '3 sièges et 2 sièges'], 0, 'Quotients de la première liste : 70 000 ; 35 000 ; 23 333. De la seconde : 30 000. Les quatre plus grands (70 000, 35 000, 30 000, 23 333) donnent 3 sièges contre 1.'],
            ['Un parti demande des cotisations, a des sections dans tout le pays et forme ses militants. Quel type est-ce, selon Duverger ?', ['Un parti de masse', 'Un parti de cadres', 'Un parti-cartel', 'Un groupe de pression'], 0, 'L’encadrement et la cotisation caractérisent le parti de masse.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les mouvements sociaux',
          axe: 'Sociologie politique — 2e année',
          lecon: {
            titre: 'Action collective, mobilisation des ressources, répertoires et cadrage',
            cours: `Un **mouvement social** est une action collective organisée, durable, qui conteste un ordre social ou politique et formule des revendications. La sociologie des mouvements sociaux cherche à comprendre pourquoi et comment des individus s’engagent collectivement.

## Les premières théories : foule et frustration
Au XIXe siècle, **Gustave Le Bon** (*Psychologie des foules*, 1895) explique l’action collective par la contagion émotionnelle. Les théories de la **frustration relative** (Ted Gurr, *Why Men Rebel*, 1970) lient la révolte à l’écart entre attentes et satisfactions. Ces explications psychologisantes sont ensuite critiquées : les participants sont souvent mieux insérés socialement que ne le dit l’image de la foule.

## Olson et le paradoxe de l’action collective
**Mancur Olson**, dans *La Logique de l’action collective* (1965), applique le raisonnement économique : si un bien est **collectif** (il profite à tous, y compris à ceux qui n’ont pas participé), l’individu rationnel a intérêt à ne pas payer de coût et à profiter de l’action des autres : c’est le **passager clandestin** (*free rider*). La mobilisation est donc difficile dans les grands groupes. Elle s’explique par des **incitations sélectives** (avantages réservés aux membres : assurance, services, estime) ou par la contrainte.

Exemple chiffré : le coût de participation à une grève est de 100 euros de salaire perdu ; le gain collectif attendu est de 500 euros par salarié si la grève réussit, mais la participation d’un seul salarié change très peu la probabilité de réussite (par exemple de 1 point de pourcentage, soit un gain espéré de 5 euros). Le calcul individuel est défavorable : 5 euros pour 100 euros de coût.

## La mobilisation des ressources
**John McCarthy** et **Mayer Zald** (1977) déplacent la question : le mécontentement existe presque toujours, ce qui varie, ce sont les **ressources** (argent, temps, réseaux, compétences, légitimité) et les **organisations de mouvement social** qui les mobilisent. Le mouvement est une entreprise.

## Tilly : répertoires et structure d’opportunités
**Charles Tilly** (1929-2008) étudie sur la longue durée le **répertoire d’action collective** : l’ensemble limité de formes d’action (grève, manifestation, pétition, barricade) disponibles à une époque ; il évolue avec les transformations de l’État et du capitalisme, passant de formes locales et patronnées (au XVIIIe siècle) à des formes nationales et autonomes (manifestation, grève). **Sidney Tarrow** (*Power in Movement*, 1994) introduit la **structure des opportunités politiques** : ouverture ou fermeture du système politique, alliances possibles, divisions des élites.

## Les nouveaux mouvements sociaux
**Alain Touraine** (*La Voix et le regard*, 1978) voit dans les mouvements des années 1960-1970 (étudiant, féministe, écologiste, régionaliste) de **nouveaux mouvements sociaux** qui contestent moins l’exploitation économique que la domination culturelle et la maîtrise de la société sur elle-même. **Alberto Melucci** insiste sur l’identité collective.

## Le cadrage
**David Snow** et **Robert Benford** (années 1980) analysent les **cadres** (*frames*) : interprétations qui désignent un problème, ses responsables, des solutions, et justifient l’action. Pour mobiliser, il faut « aligner » les cadres du mouvement sur ceux des participants potentiels.

| Approche | Idée centrale | Auteur |
|---|---|---|
| Frustration | Écart entre attentes et réalités | Gurr |
| Choix rationnel | Paradoxe du passager clandestin | Olson |
| Ressources | Organisation, réseaux, financements | McCarthy, Zald |
| Processus politique | Répertoires, opportunités | Tilly, Tarrow |
| Cadrage | Construction du sens | Snow, Benford |

!> L’erreur classique : opposer ces théories comme si une seule était vraie. Elles éclairent des dimensions différentes de la même réalité (motifs, ressources, contexte, sens).

## Cas pratique
*Exemple fictif.* Un syndicat de locataires de 2 000 membres obtient la baisse de charges communes. Il propose à ses adhérents un service juridique gratuit réservé aux membres, et ses adhésions augmentent.

*Analyse.* Le gain (baisse des charges) est collectif : il profite aussi aux non-adhérents, d’où le risque de passager clandestin (Olson). Le service juridique est une incitation sélective, qui rend l’adhésion rationnelle.

*Conclusion.* L’engagement s’explique par l’articulation entre biens collectifs et avantages sélectifs.`,
          },
          questions: [
            ['Quel ouvrage de 1965 expose le paradoxe du passager clandestin ?', ['La Logique de l’action collective', 'Why Men Rebel', 'Power in Movement', 'Psychologie des foules'], 0, 'Mancur Olson y applique l’analyse économique à l’action collective.'],
            ['Qu’est-ce qu’une incitation sélective chez Olson ?', ['Un avantage réservé à ceux qui participent', 'Un bien accessible à tous', 'Une sanction pénale', 'Un vote à bulletin secret'], 0, 'Elle rend la participation rationnelle malgré le bien collectif.'],
            ['Quels auteurs proposent la théorie de la mobilisation des ressources (1977) ?', ['McCarthy et Zald', 'Snow et Benford', 'Tilly et Tarrow', 'Touraine et Melucci'], 0, 'Ils insistent sur ressources et organisations de mouvement social.'],
            ['Que désigne le répertoire d’action collective chez Tilly ?', ['L’ensemble limité des formes d’action disponibles à une époque', 'Une liste de syndicats', 'Un recueil de chansons militantes', 'Le programme d’un parti'], 0, 'Grève, manifestation, pétition en font partie.'],
            ['Quel auteur introduit la structure des opportunités politiques dans Power in Movement (1994) ?', ['Sidney Tarrow', 'Mancur Olson', 'Gustave Le Bon', 'Alain Touraine'], 0, 'Elle désigne l’ouverture ou la fermeture du système politique.'],
            ['Quel auteur parle de nouveaux mouvements sociaux dans La Voix et le regard (1978) ?', ['Alain Touraine', 'Charles Tilly', 'Ted Gurr', 'Mancur Olson'], 0, 'Touraine analyse les mouvements culturels des années 1960-1970.'],
            ['Que désigne le cadrage (framing) chez Snow et Benford ?', ['L’interprétation d’un problème, de ses causes et solutions qui justifie l’action', 'Le cadre légal d’une manifestation', 'L’encadrement policier', 'La mise en scène médiatique'], 0, 'Il faut aligner les cadres du mouvement sur ceux des individus.'],
            ['Dans l’exemple chiffré d’Olson (coût 100 euros, gain espéré 5 euros), le calcul individuel est…', ['Défavorable à la participation', 'Favorable à la participation', 'Neutre', 'Impossible à faire'], 0, 'Le gain espéré est très inférieur au coût individuel.'],
            ['Quel auteur explique l’action collective par la frustration relative ?', ['Ted Gurr', 'Mayer Zald', 'Sidney Tarrow', 'David Snow'], 0, 'Why Men Rebel (1970) lie la révolte à l’écart entre attentes et satisfactions.'],
            ['Pour la théorie de la mobilisation des ressources, le mécontentement est rare et donc explicatif.', ['Vrai', 'Faux'], 1, 'Le mécontentement est presque toujours présent : ce qui varie, ce sont les ressources.'],
            ['Un salarié ne fait pas grève en espérant bénéficier des gains obtenus par les autres. Quel concept l’éclaire ?', ['Le passager clandestin', 'Le répertoire d’action', 'L’habitus', 'L’anomie'], 0, 'C’est le comportement que prédit Olson pour un bien collectif.'],
            ['Un mouvement ouvre une caisse de solidarité réservée à ses adhérents pour attirer de nouveaux membres. C’est…', ['Une incitation sélective', 'Un cadrage', 'Un répertoire d’action', 'Une frustration relative'], 0, 'Un avantage réservé aux membres rend l’adhésion plus attractive.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La socialisation politique',
          axe: 'Sociologie politique — 2e année',
          lecon: {
            titre: 'Transmission, identification partisane, compétence politique et générations',
            cours: `La **socialisation politique** est le processus par lequel les individus acquièrent des orientations, des valeurs, des préférences et des comportements politiques. Elle commence dans l’enfance (famille, école), se poursuit à l’âge adulte (travail, couple, événements) et peut se modifier.

## Les premières recherches américaines
**Herbert Hyman** (*Political Socialization*, 1959) fait de la famille l’instance principale de transmission. **David Easton** et **Jack Dennis** (*Children in the Political System*, 1969) étudient la manière dont les enfants perçoivent le système politique (figures du président, des policiers…) et développent un attachement au régime (soutien diffus). **Angus Campbell**, Philip Converse, Warren Miller et Donald Stokes (*The American Voter*, 1960) développent la notion d’**identification partisane** : un attachement psychologique durable à un parti, transmis en bonne partie par les parents, qui filtre l’information.

## Les travaux français
**Annick Percheron** (*La Socialisation politique*, 1993) insiste sur le rôle de la famille, mais aussi sur la transmission imparfaite : l’enfant reçoit un « héritage » qu’il peut accepter, transformer ou refuser. Dans les enquêtes, la transmission est plus forte quand les parents sont politiquement cohérents et que la politique est discutée à la maison.

**Guy Michelat** et **Michel Simon** (*Classe, religion et comportement politique*, 1977) montrent le poids du **milieu social** et surtout de l’**appartenance religieuse** (catholiques pratiquants plus à droite, sans religion plus à gauche) ; ces facteurs jouent aussi à la deuxième génération.

**Anne Muxel** (*L’Expérience politique des jeunes*, 2001) observe une période de **moratoire** : les jeunes entre 18 et 25 ans expérimentent leur rapport à la politique, avec une plus grande intermittence dans le vote, avant une stabilisation avec l’entrée dans la vie adulte.

## La compétence politique
**Daniel Gaxie**, dans *Le Cens caché* (1978), montre que l’inégale répartition de la **compétence politique** (capacité à se repérer, à avoir une opinion) exclut en pratique une partie de la population : un sentiment d’incompétence conduit les moins diplômés à s’abstenir de répondre ou de voter, malgré le suffrage universel. Le « cens » est caché dans l’inégalité du capital culturel.

## Âge, période, génération
Distinguer trois effets :
| Effet | Définition | Exemple |
|---|---|---|
| Âge (cycle de vie) | Le comportement change avec l’âge | Vote plus régulier avec l’âge |
| Période | Un événement touche tous les âges | Une crise économique |
| Génération (cohorte) | Une cohorte marquée par un événement fondateur | Génération de mai 1968 |

**Karl Mannheim** (*Le Problème des générations*, 1928) définit la **génération** comme un ensemble d’individus qui partagent une position historique commune et sont marqués par les mêmes événements dans leur jeunesse.

## Limites
La socialisation n’est pas un simple héritage : des individus changent d’orientation (mobilité sociale, conversion, mariage mixte). On parle de **socialisations secondaires** et d’expériences qui peuvent déplacer les premières dispositions (concept proche de celui de Berger et Luckmann, 1966).

!> L’erreur classique : voir la socialisation politique comme une transmission automatique des opinions parentales. Elle est souvent partielle, et les enfants réélaborent leur héritage.

## Cas pratique
*Exemple fictif.* Dans une enquête, 70 % des enfants de parents tous deux de gauche se disent de gauche, contre 20 % des enfants de parents tous deux de droite.

*Analyse.* L’écart de 50 points (70 moins 20) montre une transmission nette, mais 30 % des enfants de parents de gauche ne se disent pas de gauche : la transmission n’est pas automatique. Il faudrait contrôler le milieu social, la religion et le diplôme (Michelat et Simon).

*Conclusion.* Les orientations politiques se transmettent en partie, sous l’influence de plusieurs facteurs.`,
          },
          questions: [
            ['Quel ouvrage de 1960 développe l’identification partisane ?', ['The American Voter', 'Political Socialization', 'Le Cens caché', 'Classe, religion et comportement politique'], 0, 'Campbell, Converse, Miller et Stokes y décrivent l’attachement durable à un parti.'],
            ['Quel auteur publie La Socialisation politique en 1993 ?', ['Annick Percheron', 'Anne Muxel', 'Daniel Gaxie', 'Guy Michelat'], 0, 'Percheron analyse la transmission et ses limites.'],
            ['Qu’est-ce que le cens caché chez Gaxie ?', ['L’inégalité de compétence politique liée au capital culturel', 'Un impôt électoral', 'Un seuil de revenus pour voter', 'Un fichier d’électeurs'], 0, 'Le suffrage universel coexiste avec une exclusion de fait.'],
            ['Quel auteur a décrit un moratoire politique des jeunes ?', ['Anne Muxel', 'Karl Mannheim', 'Herbert Hyman', 'Jack Dennis'], 0, 'Dans L’Expérience politique des jeunes (2001), elle décrit une période d’expérimentation.'],
            ['Quel facteur Michelat et Simon mettent-ils en avant, outre la classe sociale ?', ['L’appartenance religieuse', 'La couleur de peau', 'Le nombre de frères et sœurs', 'La taille de la commune'], 0, 'Classe, religion et comportement politique (1977) souligne le poids de la religion.'],
            ['Quel auteur propose la notion de génération dans Le Problème des générations (1928) ?', ['Karl Mannheim', 'Émile Durkheim', 'Pierre Bourdieu', 'Max Weber'], 0, 'Mannheim définit la génération par une position historique commune.'],
            ['Quel effet décrit un comportement qui change avec l’âge ?', ['L’effet d’âge (cycle de vie)', 'L’effet de période', 'L’effet de génération', 'L’effet Hawthorne'], 0, 'Par exemple, le vote devient plus régulier avec l’âge.'],
            ['Qu’est-ce que l’identification partisane ?', ['Un attachement psychologique durable à un parti', 'La carte d’adhérent', 'Le vote d’un jour', 'Un sondage'], 0, 'Elle est souvent transmise par les parents et filtre l’information.'],
            ['Quel ouvrage d’Easton et Dennis étudie la perception du système politique par les enfants ?', ['Children in the Political System', 'The American Voter', 'Le Cens caché', 'Political Socialization'], 0, 'Il paraît en 1969.'],
            ['La socialisation politique est un transfert automatique des opinions des parents.', ['Vrai', 'Faux'], 1, 'La transmission est partielle et les enfants réélaborent leur héritage.'],
            ['Dans une enquête, 70 % des enfants de parents de gauche et 20 % des enfants de parents de droite se disent de gauche. L’écart vaut…', ['50 points', '14 points', '90 points', '3,5 points'], 0, '70 moins 20 donne 50 points de pourcentage.'],
            ['Un événement économique majeur modifie les votes de toutes les tranches d’âge. Il s’agit d’un effet de…', ['Période', 'Génération', 'Âge', 'Cohorte unique'], 0, 'Un événement qui touche tous les âges au même moment est un effet de période.'],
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
