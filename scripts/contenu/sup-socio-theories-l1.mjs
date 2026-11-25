// THÉORIES SOCIOLOGIQUES — L1 SOCIO (licence de sociologie, 1re année).
// Matière `socio-theories`, classe « L1 socio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-theories',
  nom: 'Théories sociologiques',

  titreMigration: 'THÉORIES SOCIOLOGIQUES L1 SOCIO — NAISSANCE, DURKHEIM, WEBER, MARX (4 chapitres)',

  motif: `Contenu de la matière socio-theories de la licence de sociologie,
première année (classe « L1 socio »).

Quatre chapitres : la naissance de la sociologie ; Durkheim et le fait social ;
Weber et la sociologie compréhensive ; Marx et les classes sociales. Chaque chapitre :
une leçon rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La naissance de la sociologie',
          axe: 'Théories sociologiques — 1re année',
          lecon: {
            titre: 'Révolutions, question sociale et science de la société',
            cours: `La **sociologie** est la science qui étudie les faits sociaux : comment les individus vivent ensemble, comment les groupes, les institutions et les inégalités se forment et se transforment. Elle naît en Europe au XIXe siècle, dans un contexte où la société cesse d’aller de soi.

## Un contexte de ruptures
Trois bouleversements précèdent et préparent la discipline :
- la **Révolution française** (1789) et ses suites : l’ordre ancien (monarchie, ordres, Église) s’effondre, la question de ce qui tient une société ensemble devient urgente ;
- la **révolution industrielle** : usines, salariat, exode rural, naissance d’une classe ouvrière souvent très pauvre ;
- l’**urbanisation** : des villes qui grandissent vite, avec leurs problèmes de logement, d’hygiène et d’ordre public. On parle alors de **question sociale**.

À cela s’ajoute l’essor des sciences de la nature : on espère étudier la société avec la même rigueur que le monde physique.

## Les précurseurs
- **Saint-Simon** (1760-1825) pense une société organisée par l’industrie et les savants.
- **Auguste Comte** (1798-1857) forge le mot **sociologie** à la fin des années 1830 (dans son *Cours de philosophie positive*, publié de 1830 à 1842). Il défend le **positivisme** : seule l’observation des faits permet une connaissance valable. Sa **loi des trois états** affirme que l’esprit humain passe par l’état théologique, l’état métaphysique, puis l’état positif.
- **Adolphe Quetelet** (1796-1874), statisticien belge, étudie les régularités des phénomènes sociaux (crimes, mariages) et construit la figure de l’« homme moyen ».
- **Alexis de Tocqueville** (1805-1859), avec *De la démocratie en Amérique* (1835-1840), analyse le mouvement vers l’égalité des conditions.
- **Herbert Spencer** (1820-1903) compare la société à un organisme qui se différencie.

## La discipline s’institutionnalise
À la fin du siècle, la sociologie s’installe à l’université et se dote de revues. En France, **Émile Durkheim** donne à Bordeaux, à partir de 1887, un enseignement de science sociale et fonde **L’Année sociologique** en 1898. En Allemagne, **Max Weber**, **Georg Simmel** et **Ferdinand Tönnies** (*Communauté et société*, 1887) posent d’autres bases. Aux États-Unis, la sociologie s’établit à Chicago au début du XXe siècle.

## Les questions fondatrices
| Question | Exemple d’auteur |
| Qu’est-ce qui fait tenir une société ? | Durkheim (solidarité, intégration) |
| Comment comprendre l’action humaine ? | Weber (sens visé par l’acteur) |
| Pourquoi des classes et des conflits ? | Marx (rapports de production) |
| Comment passe-t-on de la communauté à la société moderne ? | Tönnies |

## Ce qui distingue la sociologie du sens commun
La sociologie rompt avec les **prénotions** : les évidences que l’on croit connaître. Elle demande de la méthode (observation, comparaison, statistique), une distance par rapport à ses propres opinions et des concepts précis.

> La sociologie naît d’un étonnement devant une société qui change vite et d’un pari : on peut l’étudier avec méthode.

!> L’erreur classique : confondre sociologie et opinion sur la société. Un constat sociologique s’appuie sur des données et des concepts, pas sur une impression.

## Cas pratique
*Situation.* Un étudiant doit situer trois ouvrages : *De la démocratie en Amérique* (1835-1840), le *Cours de philosophie positive* (1830-1842) et *De la division du travail social* (1893).

*Analyse.* Les deux premiers appartiennent à la période des précurseurs : Tocqueville, penseur politique, analyse l’égalité des conditions ; Comte propose une science de la société fondée sur le positivisme. Le troisième, de Durkheim, relève de la sociologie institutionnalisée, avec une méthode et un objet définis.

*Conclusion.* La chronologie montre le passage d’une réflexion sur la société à une discipline dotée de sa méthode, de ses revues et de ses chaires.`,
          },
          questions: [
            ['Quel penseur forge le mot « sociologie » à la fin des années 1830 ?', ['Auguste Comte', 'Émile Durkheim', 'Max Weber', 'Karl Marx'], 0, 'Comte invente le terme dans son Cours de philosophie positive.'],
            ['Que dit la loi des trois états de Comte ?', ['L’esprit humain passe des états théologique et métaphysique à l’état positif', 'La société se divise en trois classes', 'Le pouvoir se partage en trois branches', 'L’économie passe par trois crises'], 0, 'Comte décrit l’évolution de l’esprit humain vers la connaissance positive.'],
            ['Qui est l’auteur de De la démocratie en Amérique ?', ['Alexis de Tocqueville', 'Auguste Comte', 'Herbert Spencer', 'Ferdinand Tönnies'], 0, 'Tocqueville publie cet ouvrage entre 1835 et 1840.'],
            ['Que désigne l’expression « question sociale » au XIXe siècle ?', ['Les problèmes de pauvreté, de logement et de conditions de travail liés à l’industrialisation', 'Un questionnaire d’enquête', 'Un débat sur la monarchie', 'Une réforme de l’orthographe'], 0, 'Elle nomme les difficultés nées de l’industrialisation et de l’urbanisation.'],
            ['Quelle revue Durkheim fonde-t-il en 1898 ?', ['L’Année sociologique', 'Les Annales', 'La Revue philosophique', 'Le Mouvement social'], 0, 'L’Année sociologique rassemble l’école durkheimienne.'],
            ['Qui publie Communauté et société en 1887 ?', ['Georg Simmel', 'Ferdinand Tönnies', 'Max Weber', 'Adolphe Quetelet'], 1, 'Tönnies oppose la communauté (Gemeinschaft) à la société (Gesellschaft).'],
            ['Que cherche à construire Quetelet avec l’« homme moyen » ?', ['Une figure statistique résumant les régularités sociales', 'Un héros littéraire', 'Un modèle religieux', 'Un candidat politique'], 0, 'Il utilise la statistique pour étudier les régularités des phénomènes sociaux.'],
            ['Le positivisme de Comte affirme que la connaissance valable repose sur…', ['La révélation', 'L’observation des faits', 'La tradition', 'L’intuition individuelle'], 1, 'Le positivisme refuse les explications théologiques ou métaphysiques.'],
            ['Pourquoi la sociologie doit-elle rompre avec les prénotions ?', ['Parce qu’elles donnent des évidences non vérifiées', 'Parce qu’elles sont interdites par la loi', 'Parce qu’elles sont trop chères à étudier', 'Parce qu’elles sont toujours justes'], 0, 'Les prénotions sont des idées toutes faites qui masquent la réalité.'],
            ['La révolution industrielle contribue à la naissance de la sociologie en créant de nouveaux problèmes sociaux.', ['Vrai', 'Faux'], 0, 'Salariat, exode rural et urbanisation font de la société un objet de questionnement.'],
            ['Un étudiant lit que « la société est un organisme dont les parties se différencient ». Quel auteur est le plus probablement visé ?', ['Herbert Spencer', 'Max Weber', 'Karl Marx', 'Alexis de Tocqueville'], 0, 'Spencer développe l’analogie entre société et organisme.'],
            ['Dans quelle ville Durkheim donne-t-il à partir de 1887 un enseignement de science sociale ?', ['Bordeaux', 'Lyon', 'Strasbourg', 'Toulouse'], 0, 'Il enseigne à la faculté des lettres de Bordeaux.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Durkheim et le fait social',
          axe: 'Théories sociologiques — 1re année',
          lecon: {
            titre: 'Les faits sociaux sont des choses : méthode, solidarité et suicide',
            cours: `**Émile Durkheim** (1858-1917) est le fondateur de la sociologie universitaire française. Il veut faire de la sociologie une science autonome, avec un objet propre et une méthode rigoureuse.

## Le fait social
Dans *Les Règles de la méthode sociologique* (1895), Durkheim définit le **fait social** comme toute manière d’agir, de penser et de sentir, **extérieure à l’individu** et douée d’un **pouvoir de coercition** par lequel elle s’impose à lui. La langue que l’on parle, le droit, les règles de politesse, les usages monétaires en sont des exemples.

Trois caractères le définissent :
- l’**extériorité** : il existe avant l’individu et indépendamment de lui ;
- la **contrainte** : on subit une sanction (juridique ou sociale) si on s’y refuse ;
- la **généralité** : il est répandu dans un groupe.

## Traiter les faits sociaux comme des choses
Première règle de la méthode : **traiter les faits sociaux comme des choses**, c’est-à-dire les observer de l’extérieur, sans s’appuyer sur des prénotions. On explique un fait social par **un autre fait social**, non par la psychologie individuelle.

## La division du travail social (1893)
Durkheim se demande ce qui assure la cohésion sociale. Il distingue deux formes de solidarité :
| Solidarité | Société | Fondement | Droit dominant |
| Mécanique | Peu différenciée | Ressemblance des individus | Répressif (sanction pénale) |
| Organique | Division du travail poussée | Complémentarité des fonctions | Restitutif (réparation) |

Dans les sociétés modernes, la solidarité organique domine : chacun dépend des autres parce que les tâches sont spécialisées.

## Le suicide (1897)
Dans *Le Suicide*, Durkheim montre que le **taux de suicide** (nombre de suicides rapporté à une population) varie de façon régulière selon les groupes : c’est donc un phénomène social, pas seulement individuel. Il distingue quatre types selon le degré d’intégration et de régulation :
- **égoïste** : intégration trop faible (isolement) ;
- **altruiste** : intégration trop forte (le groupe écrase l’individu) ;
- **anomique** : régulation défaillante (dérèglement, crises économiques) ;
- **fataliste** : régulation excessive.

Il observe notamment que le taux est plus élevé chez les protestants que chez les catholiques, et plus élevé chez les célibataires que chez les personnes mariées : la religion et la famille protègent par l’intégration.

## La religion
Dans *Les Formes élémentaires de la vie religieuse* (1912), à partir du totémisme australien, il soutient que la religion exprime la société elle-même : le sacré est la société divinisée, et les rites renforcent la cohésion.

## Critiques
On reproche à Durkheim un certain holisme (la société prime sur l’individu) et une confiance parfois excessive dans les statistiques officielles, qui sont des constructions.

> Pour Durkheim, expliquer un phénomène social, c’est le rapporter à d’autres phénomènes sociaux.

!> L’erreur classique : réduire le suicide à une explication psychologique. Pour Durkheim, ce sont les variations du taux entre groupes qui appellent une explication sociale.

## Cas pratique
*Exemple fictif.* Dans une petite ville, après la fermeture brutale de la principale usine, le nombre de suicides augmente. Quel type de suicide Durkheim évoquerait-il ?

*Analyse.* La crise économique brutale dérègle les attentes et les repères : c’est un défaut de **régulation**. Le suicide est donc de type **anomique**. S’il s’agissait d’une personne très isolée sans lien familial ni amical, on parlerait de suicide **égoïste** (défaut d’intégration).

*Conclusion.* Durkheim propose une grille à deux entrées, intégration et régulation, pour passer de cas individuels à des causes sociales.`,
          },
          questions: [
            ['Dans quel ouvrage de 1895 Durkheim définit-il le fait social ?', ['Les Règles de la méthode sociologique', 'Le Suicide', 'De la division du travail social', 'Les Formes élémentaires de la vie religieuse'], 0, 'Les Règles de la méthode sociologique paraissent en 1895.'],
            ['Quel est le critère de la contrainte dans la définition du fait social ?', ['Il s’impose à l’individu de l’extérieur', 'Il est inventé par chaque individu', 'Il est toujours écrit dans la loi', 'Il n’existe que dans la psychologie'], 0, 'Le fait social s’impose à l’individu, qui s’expose à une sanction s’il y résiste.'],
            ['Que signifie « traiter les faits sociaux comme des choses » ?', ['Les observer de l’extérieur, sans prénotions', 'Les vendre', 'Nier leur existence', 'Les expliquer par les intentions de chacun'], 0, 'Il s’agit de les étudier comme des objets d’observation.'],
            ['Quelle solidarité caractérise les sociétés peu différenciées ?', ['Mécanique', 'Organique', 'Contractuelle', 'Anomique'], 0, 'Elle repose sur la ressemblance des individus.'],
            ['Dans la solidarité organique, la cohésion repose sur…', ['La complémentarité des fonctions', 'La ressemblance des croyances', 'La force militaire', 'L’isolement des individus'], 0, 'La division du travail rend chacun dépendant des autres.'],
            ['Quel type de droit domine dans la solidarité mécanique ?', ['Répressif', 'Restitutif', 'Commercial', 'Fiscal'], 0, 'Le droit pénal sanctionne ce qui offense la conscience collective.'],
            ['Quel type de suicide résulte d’une intégration trop faible ?', ['Égoïste', 'Altruiste', 'Anomique', 'Fataliste'], 0, 'L’isolement de l’individu caractérise le suicide égoïste.'],
            ['Quel type de suicide naît d’un dérèglement lors d’une crise économique brutale ?', ['Anomique', 'Altruiste', 'Fataliste', 'Égoïste'], 0, 'L’anomie est un défaut de régulation sociale.'],
            ['Quelle observation Durkheim tire-t-il de ses statistiques sur la religion ?', ['Le taux de suicide est plus élevé chez les protestants que chez les catholiques', 'Le taux de suicide est identique dans tous les groupes', 'Les catholiques se suicident plus que les protestants', 'La religion n’a aucun effet'], 0, 'Il l’explique par une intégration religieuse plus faible chez les protestants.'],
            ['Dans une société, le taux de suicide passe de 12 pour 100 000 à 18 pour 100 000. Selon la méthode durkheimienne, comment l’explique-t-on d’abord ?', ['Par des changements dans l’intégration ou la régulation sociales', 'Par la personnalité de chaque suicidé', 'Par la météo', 'Par le hasard pur'], 0, 'On explique un fait social par d’autres faits sociaux.'],
            ['Dans Les Formes élémentaires de la vie religieuse (1912), de quel exemple Durkheim part-il ?', ['Le totémisme australien', 'Le christianisme médiéval', 'Le bouddhisme tibétain', 'Le culte des ancêtres chinois'], 0, 'Il étudie le totémisme australien comme forme la plus simple de religion.'],
            ['Le fait social est, pour Durkheim, uniquement une réalité psychologique individuelle.', ['Vrai', 'Faux'], 1, 'Il est extérieur à l’individu et s’impose à lui.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Weber et la sociologie compréhensive',
          axe: 'Théories sociologiques — 1re année',
          lecon: {
            titre: 'Comprendre le sens de l’action : types d’action, idéal-type et domination',
            cours: `**Max Weber** (1864-1920), sociologue et économiste allemand, propose une sociologie dite **compréhensive** : elle cherche à comprendre le **sens** que les acteurs donnent à leurs actions, puis à expliquer leur déroulement et leurs effets. Son grand ouvrage, *Économie et société*, est publié après sa mort (1921-1922).

## La sociologie compréhensive
Weber définit la sociologie comme la science qui veut comprendre par interprétation l’**activité sociale**, c’est-à-dire une action qui, d’après son sens visé par l’agent, se rapporte au comportement d’autrui. Il part de l’individu et de ses motifs, ce qui l’oppose au holisme de Durkheim : on parle d’**individualisme méthodologique** (dans un sens large). Comprendre (*Verstehen*) ne suffit pas : il faut aussi expliquer causalement.

## Les quatre types d’action sociale
| Type | Principe | Exemple |
| Rationnelle en finalité | On choisit les moyens adaptés à un but | Un entrepreneur calcule ses coûts pour réaliser un profit |
| Rationnelle en valeur | On agit selon une conviction, sans considérer les conséquences | Un militant qui refuse de trahir ses principes |
| Affective | L’émotion guide l’action | Un geste de colère |
| Traditionnelle | L’habitude, la coutume | Une fête célébrée « comme toujours » |

Ces types sont des outils d’analyse : une action concrète en mêle souvent plusieurs.

## L’idéal-type
L’**idéal-type** est un outil conceptuel construit en accentuant certains traits d’un phénomène pour le rendre intelligible. Il n’existe pas tel quel dans la réalité et n’est pas un modèle moral (« idéal » ne veut pas dire souhaitable). On mesure l’écart entre la réalité et le type construit : la bureaucratie, le capitalisme, l’entrepreneur sont des idéaux-types.

## Les trois types de domination légitime
Weber distingue la **puissance** (la chance d’imposer sa volonté) de la **domination** (la chance de trouver obéissance) et étudie sa **légitimité** :
- **légale-rationnelle** : on obéit à des règles impersonnelles (l’administration, la loi) ; la **bureaucratie** en est la forme pure ;
- **traditionnelle** : on obéit par respect de la coutume (monarchie héréditaire) ;
- **charismatique** : on obéit à la qualité exceptionnelle d’un chef (prophète, leader).

## L’Éthique protestante et l’esprit du capitalisme
Dans cet ouvrage (1904-1905), Weber soutient qu’une affinité existe entre certaines valeurs protestantes (en particulier calvinistes) et l’esprit du capitalisme moderne. Le calvinisme, avec la **prédestination**, pousse les fidèles à chercher dans la réussite professionnelle un signe de leur élection et à pratiquer une **ascèse intramondaine** : travailler méthodiquement, épargner, réinvestir. Weber ne dit pas que le protestantisme « cause » seul le capitalisme : il parle d’une affinité élective.

## Le savant et le politique
Dans *Le Savant et le politique* (conférences de 1917 et 1919), il défend la **neutralité axiologique** : le chercheur ne doit pas imposer ses jugements de valeur dans l’analyse, même s’il choisit son sujet selon ses valeurs.

> Weber veut comprendre pourquoi les acteurs agissent comme ils le font, à partir du sens qu’ils donnent à leurs actes.

!> L’erreur classique : croire que « rationnel » signifie « raisonnable » ou « bon ». Une action rationnelle en finalité est seulement cohérente entre ses moyens et son but.

## Cas pratique
*Exemple fictif.* Une infirmière refuse de mentir à un patient sur son état de santé, même si cela lui vaut des remontrances de son chef de service.

*Analyse.* Elle agit selon une conviction (honnêteté, déontologie) sans calculer les conséquences : c’est une action **rationnelle en valeur**. Si elle avait menti pour éviter une sanction, ce serait une action rationnelle en finalité. Si elle avait répondu sous le coup de la colère, ce serait une action affective.

*Conclusion.* Identifier le type d’action revient à interroger le sens visé par l’acteur, ce qui est le cœur de la démarche wébérienne.`,
          },
          questions: [
            ['Quel sociologue est associé à la sociologie compréhensive ?', ['Max Weber', 'Émile Durkheim', 'Karl Marx', 'Auguste Comte'], 0, 'Weber cherche à comprendre le sens visé par les acteurs.'],
            ['Que signifie Verstehen ?', ['Comprendre', 'Mesurer', 'Contraindre', 'Compter'], 0, 'Verstehen désigne la compréhension du sens de l’action.'],
            ['Quel type d’action choisit des moyens adaptés à un but ?', ['Rationnelle en finalité', 'Affective', 'Traditionnelle', 'Rationnelle en valeur'], 0, 'L’acteur calcule ses moyens en fonction de la fin visée.'],
            ['Un militant refuse de renier ses convictions, quelles qu’en soient les conséquences. Quel type d’action ?', ['Rationnelle en valeur', 'Rationnelle en finalité', 'Traditionnelle', 'Affective'], 0, 'L’action est guidée par la valeur à laquelle il croit.'],
            ['Des habitants fêtent un événement « parce qu’on l’a toujours fait ». Quel type d’action ?', ['Traditionnelle', 'Affective', 'Rationnelle en finalité', 'Rationnelle en valeur'], 0, 'L’habitude et la coutume guident l’action.'],
            ['Qu’est-ce qu’un idéal-type ?', ['Un outil conceptuel qui accentue certains traits d’un phénomène', 'Un modèle moral à imiter', 'Un portrait statistique exact', 'Une loi universelle'], 0, 'Il n’est ni un idéal moral ni une copie de la réalité.'],
            ['Quelle domination repose sur des règles impersonnelles ?', ['Légale-rationnelle', 'Traditionnelle', 'Charismatique', 'Affective'], 0, 'On obéit à la loi et à la fonction, non à la personne.'],
            ['Une prophétesse est suivie en raison de ses qualités exceptionnelles perçues. Quel type de domination ?', ['Charismatique', 'Traditionnelle', 'Légale-rationnelle', 'Bureaucratique'], 0, 'L’obéissance repose sur le charisme du chef.'],
            ['Quelle œuvre de 1904-1905 relie calvinisme et esprit du capitalisme ?', ['L’Éthique protestante et l’esprit du capitalisme', 'Le Capital', 'Les Règles de la méthode sociologique', 'De la division du travail social'], 0, 'C’est l’ouvrage le plus célèbre de Weber.'],
            ['Que signifie la neutralité axiologique ?', ['Le chercheur évite d’introduire ses jugements de valeur dans l’analyse', 'Le chercheur n’a aucune opinion', 'Le chercheur choisit un sujet sans intérêt', 'Le chercheur refuse les statistiques'], 0, 'Elle distingue le jugement de valeur et le jugement de fait.'],
            ['Pour Weber, l’idéal-type de la bureaucratie existe tel quel dans toutes les administrations.', ['Vrai', 'Faux'], 1, 'C’est une construction qui sert de repère pour mesurer l’écart avec les cas réels.'],
            ['Quelle idée distingue la démarche de Weber de celle de Durkheim ?', ['Partir du sens que les acteurs donnent à leurs actions', 'Traiter les faits sociaux comme des choses', 'Expliquer le social par le social uniquement', 'Rechercher des lois universelles de l’histoire'], 0, 'Weber part du sens visé par l’acteur ; Durkheim des faits sociaux extérieurs.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Marx et les classes sociales',
          axe: 'Théories sociologiques — 1re année',
          lecon: {
            titre: 'Rapports de production, lutte des classes et aliénation',
            cours: `**Karl Marx** (1818-1883), philosophe, économiste et théoricien allemand, n’est pas sociologue au sens strict, mais son analyse des classes sociales et du capitalisme a profondément marqué la discipline. Il écrit avec **Friedrich Engels** le *Manifeste du parti communiste* (1848) et publie le livre I du *Capital* en 1867.

## Le matérialisme historique
Marx explique les sociétés par leurs conditions matérielles de production. Il distingue :
- l’**infrastructure** (ou base économique) : les **forces productives** (travailleurs, techniques, outils) et les **rapports de production** (qui possède les moyens de production et qui travaille pour eux) ;
- la **superstructure** : le droit, l’État, les idées, la religion, qui reflètent en partie cette base.

Cette formulation est donnée dans la *Préface à la Contribution à la critique de l’économie politique* (1859). Chaque **mode de production** (esclavagiste, féodal, capitaliste) est supposé entrer en contradiction avec lui-même et laisser place à un autre.

## Les classes sociales
Pour Marx, une classe est définie par sa position dans les rapports de production, c’est-à-dire par son rapport à la propriété des moyens de production. Dans le capitalisme, deux classes principales s’opposent :
| Classe | Position | Source de revenu |
| Bourgeoisie | Possède les moyens de production (usines, capital) | Profit |
| Prolétariat | Ne possède que sa force de travail | Salaire |

Le *Manifeste* ouvre sur la formule : « L’histoire de toute société jusqu’à nos jours n’a été que l’histoire de luttes de classes. »

## Exploitation et plus-value
Le capitaliste achète la **force de travail** et la fait travailler plus longtemps que nécessaire pour produire l’équivalent de son salaire. La différence, appropriée par le capitaliste, est la **plus-value** : c’est l’**exploitation**.

## L’aliénation
Dans les *Manuscrits de 1844*, Marx décrit l’**aliénation** du travailleur : il est dépossédé du produit de son travail, de l’activité elle-même et de ses relations aux autres. Le travail devient une activité extérieure, subie.

## Classe en soi, classe pour soi
Dans *Misère de la philosophie* (1847), Marx distingue une classe qui existe objectivement par sa situation économique (**classe en soi**) et une classe qui a pris conscience de ses intérêts communs et s’organise pour les défendre (**classe pour soi**). Le passage de l’une à l’autre est la formation d’une **conscience de classe**.

## Prolongements : Weber face à Marx
Weber reprend l’idée de classe mais l’élargit : la **classe** relève de la situation économique (chances sur le marché), le **groupe de statut** de l’honneur social, le **parti** du pouvoir. Il refuse donc de tout ramener à l’économie.

> Chez Marx, les classes se définissent par leur place dans la production, et leurs intérêts opposés sont le moteur de l’histoire.

!> L’erreur classique : définir les classes par le revenu seul. Pour Marx, ce qui compte est la propriété (ou non) des moyens de production, non le niveau de salaire.

## Cas pratique
*Exemple fictif.* Dans une usine, les ouvriers perçoivent un salaire mensuel de 1 800 euros pour une production qui rapporte à la direction une valeur bien supérieure. Ils décident de former un syndicat pour négocier.

*Analyse.* Les ouvriers ne possèdent pas les moyens de production : ils appartiennent au prolétariat. L’écart entre la valeur produite et le salaire illustre l’exploitation (plus-value). La création d’un syndicat marque le passage d’une classe « en soi » à une classe qui s’organise pour défendre ses intérêts, esquisse de classe « pour soi ».

*Conclusion.* Le cas montre comment la position dans les rapports de production nourrit un conflit d’intérêts et, à certaines conditions, une action collective.`,
          },
          questions: [
            ['Quel texte de 1848 Marx écrit-il avec Engels ?', ['Le Manifeste du parti communiste', 'Le Capital', 'Misère de la philosophie', 'Les Manuscrits de 1844'], 0, 'Le Manifeste est publié en 1848.'],
            ['Que regroupe l’infrastructure chez Marx ?', ['Les forces productives et les rapports de production', 'Le droit et la religion', 'Les idées politiques', 'Les œuvres d’art'], 0, 'C’est la base économique de la société.'],
            ['Que regroupe la superstructure ?', ['Le droit, l’État, les idées et la religion', 'Les usines et les machines', 'Le salaire', 'Les échanges commerciaux seulement'], 0, 'Elle repose sur la base économique et en reflète les rapports.'],
            ['Comment Marx définit-il une classe sociale ?', ['Par sa position dans les rapports de production', 'Par son niveau d’instruction', 'Par son prestige', 'Par son lieu de naissance'], 0, 'Le critère est le rapport à la propriété des moyens de production.'],
            ['Quelles sont les deux classes principales du capitalisme selon Marx ?', ['La bourgeoisie et le prolétariat', 'Les nobles et les paysans', 'Le clergé et le tiers état', 'Les cadres et les employés'], 0, 'Ces deux classes s’opposent dans le Manifeste.'],
            ['Que désigne la plus-value ?', ['La différence entre la valeur produite par le travail et le salaire, appropriée par le capitaliste', 'Une taxe sur les salaires', 'L’augmentation du prix d’un bien', 'Un impôt sur le capital'], 0, 'Elle est la source du profit et le cœur de l’exploitation.'],
            ['Dans quelle œuvre trouve-t-on la théorie de l’aliénation du travailleur ?', ['Les Manuscrits de 1844', 'La Préface de 1859', 'Économie et société', 'Le Suicide'], 0, 'Marx y décrit la dépossession du travailleur.'],
            ['Qu’est-ce qu’une « classe pour soi » ?', ['Une classe qui a pris conscience de ses intérêts communs', 'Une classe qui refuse le travail', 'Une classe sans revenus', 'Une classe dirigeante'], 0, 'Elle se définit par la conscience de classe et l’organisation collective.'],
            ['Quel auteur distingue classe, groupe de statut et parti ?', ['Max Weber', 'Karl Marx', 'Émile Durkheim', 'Auguste Comte'], 0, 'Weber ajoute à la dimension économique celle du prestige et du pouvoir.'],
            ['Dans la Préface de 1859, l’infrastructure détermine en partie la superstructure.', ['Vrai', 'Faux'], 0, 'Marx affirme que la base économique conditionne l’ensemble de la vie sociale et politique.'],
            ['Un cadre bien payé, propriétaire de son seul logement et vivant de son salaire, est pour Marx plutôt…', ['Du côté de ceux qui vendent leur force de travail', 'Un bourgeois propriétaire des moyens de production', 'Un membre de la noblesse', 'Un paysan'], 0, 'Le critère est la propriété des moyens de production, non le niveau de revenu.'],
            ['En quelle année paraît le livre I du Capital ?', ['1867', '1848', '1895', '1905'], 0, 'Marx publie le livre I en 1867.'],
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
