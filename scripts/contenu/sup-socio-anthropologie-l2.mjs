// ANTHROPOLOGIE — L2 SOCIO (licence de sociologie, 2e année).
// Matière `socio-anthropologie`, classe « L2 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-anthropologie',
  nom: 'Anthropologie',

  titreMigration: 'ANTHROPOLOGIE L2 SOCIO — PARENTÉ, RITE ET SACRÉ, LÉVI-STRAUSS (3 chapitres)',

  motif: `Contenu de la matière socio-anthropologie de la licence de sociologie,
deuxième année (classe « L2 socio »).

Trois chapitres : la parenté ; le rite et le sacré ; Lévi-Strauss et le structuralisme.
Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La parenté',
          axe: 'Anthropologie — 2e année',
          lecon: {
            titre: 'Filiation, alliance, résidence et critique de la parenté naturelle',
            cours: `La **parenté** est l’ensemble des relations sociales fondées sur la filiation et l’alliance, qui organisent la reproduction, la transmission des noms, des biens et des statuts. Elle est un objet fondateur de l’anthropologie : dans beaucoup de sociétés sans État, elle sert de cadre à la vie politique, économique et religieuse.

## Les premiers modèles
**Lewis H. Morgan** (1818-1881) publie *Systems of Consanguinity and Affinity of the Human Family* (1871) : il compare les **terminologies de parenté** (les mots par lesquels on désigne ses parents) et en tire une évolution des sociétés, thèse aujourd’hui abandonnée, mais l’outil comparatif demeure. On distingue notamment les terminologies de type *eskimo* (nôtre : on distingue père et oncle), *hawaïen*, *iroquois*, *crow* et *omaha*.

## La filiation
La **filiation** est le principe qui rattache un individu à ses ascendants.
| Type | Définition |
|---|---|
| Patrilinéaire | On appartient au groupe de son père, par les hommes |
| Matrilinéaire | On appartient au groupe de sa mère, par les femmes |
| Bilatérale ou indifférenciée | On se rattache aux deux côtés (cas de nos sociétés) |

Dans les systèmes unilinéaires se forment des **lignages** et des **clans**. **Edward Evans-Pritchard**, dans *Les Nuer* (1940), décrit un système de **lignages segmentaires** chez ce peuple pasteur du Soudan : l’identité politique emboîte des segments (un lignage s’oppose à un autre, mais s’allie contre un tiers plus lointain). La **résidence** après le mariage peut être virilocale (chez le mari ou sa famille), uxorilocale (chez l’épouse), néolocale (nouveau foyer). Ne pas confondre filiation, qui est une règle de rattachement, et résidence, qui est une règle d’habitation.

## L’alliance : Lévi-Strauss
**Claude Lévi-Strauss**, dans *Les Structures élémentaires de la parenté* (1949), déplace l’attention de la filiation vers l’**alliance**. Il pose que la **prohibition de l’inceste** est le passage de la nature à la culture : elle oblige à chercher des conjoints hors du groupe, donc à **échanger**. Le mariage devient un échange de femmes entre groupes d’hommes (formule ensuite critiquée). Il distingue :
- l’**échange restreint** : deux groupes s’échangent mutuellement leurs femmes ;
- l’**échange généralisé** : A donne à B, B à C, C à A, circuit plus long reposant sur la confiance.

Les **cousins croisés** (enfants du frère de la mère ou de la sœur du père) sont des conjoints préférentiels dans certains systèmes ; les **cousins parallèles** (enfants du frère du père ou de la sœur de la mère) en sont exclus, car assimilés à des frères et sœurs. Les **structures élémentaires** prescrivent un type de conjoint ; les **structures complexes** (la nôtre) excluent certains parents et laissent le reste au hasard ou aux affinités.

Dans *Anthropologie structurale* (1958), il propose l’**atome de parenté** : la plus petite unité (frère, sœur, mari, enfant) dont l’équilibre des relations (positives ou négatives) fonde les systèmes.

## Héritier et la valence différentielle des sexes
**Françoise Héritier** (1933-2017) introduit les **systèmes semi-complexes** (qui prohibent certains parents sans prescrire de conjoint précis, comme chez les Samo du Burkina Faso) et la **valence différentielle des sexes** : dans la pensée de la parenté, le masculin est systématiquement valorisé par rapport au féminin. Elle l’expose notamment dans *Masculin/Féminin* (1996).

## La critique et le renouveau
**David Schneider**, dans *A Critique of the Study of Kinship* (1984), conteste que la parenté repose partout sur le biologique : ce que les Occidentaux appellent le « sang » est une construction culturelle. **Pierre Bourdieu** critique le modèle structuraliste d’une règle appliquée mécaniquement : les mariages relèvent de **stratégies**. Plus récemment, **Kath Weston** (*Families We Choose*, 1991) décrit la **parenté choisie** dans les communautés homosexuelles américaines. L’étude de la parenté s’est élargie à l’homoparentalité, à l’adoption et à la procréation assistée.

!> L’erreur classique : confondre cousins croisés et cousins parallèles. Les croisés sont reliés par des personnes de sexes différents (frère et sœur), les parallèles par des personnes de même sexe.

## Cas pratique
*Exemple fictif.* Dans une société patrilinéaire, Awa épouse Koffi. Leur fille Mina appartient au lignage de Koffi. Le frère de Koffi a un fils, Yao.

*Question.* Mina et Yao sont-ils cousins parallèles ou croisés, et peuvent-ils se marier ?

*Réponse.* Yao est le fils du frère du père de Mina, donc cousin parallèle patrilatéral. Dans un système patrilinéaire, ils appartiennent au même lignage : le mariage est interdit par l’exogamie de lignage. En revanche, le fils du frère d’Awa (la mère) serait un cousin croisé, d’un autre lignage, conjoint possible.`,
          },
          questions: [
            ['Quel auteur publie Les Structures élémentaires de la parenté en 1949 ?', ['Claude Lévi-Strauss', 'Lewis H. Morgan', 'Edward Evans-Pritchard', 'Marcel Mauss'], 0, 'Lévi-Strauss y fonde l’analyse de la parenté sur l’alliance.'],
            ['Quelle est, pour Lévi-Strauss, la fonction de la prohibition de l’inceste ?', ['Obliger à échanger avec d’autres groupes, passage de la nature à la culture', 'Protéger la santé biologique des enfants', 'Favoriser le mariage entre cousins', 'Interdire le mariage'], 0, 'Elle crée le besoin d’alliances, donc d’échange.'],
            ['Qu’est-ce qu’une filiation patrilinéaire ?', ['On appartient au groupe de son père, par les hommes', 'On appartient au groupe de sa mère', 'On appartient aux deux groupes', 'On n’appartient à aucun groupe'], 0, 'La patrilinéarité transmet l’appartenance par les hommes.'],
            ['Quel ouvrage d’Evans-Pritchard décrit les lignages segmentaires ?', ['Les Nuer', 'Les Argonautes du Pacifique occidental', 'Le Totémisme aujourd’hui', 'Tristes Tropiques'], 0, 'Il paraît en 1940 et porte sur ce peuple pasteur du Soudan.'],
            ['Qui sont les cousins croisés ?', ['Les enfants du frère de la mère ou de la sœur du père', 'Les enfants du frère du père', 'Les enfants de la sœur de la mère', 'Les enfants d’un oncle quelconque'], 0, 'Les croisés sont reliés par des parents de sexes différents.'],
            ['Quelle différence y a-t-il entre échange restreint et généralisé ?', ['Restreint : deux groupes s’échangent ; généralisé : un circuit orienté entre au moins trois groupes', 'Restreint : sans mariage ; généralisé : avec mariage', 'Restreint : entre villages ; généralisé : dans la famille', 'Il n’y en a aucune'], 0, 'L’échange généralisé suit un circuit A à B, B à C, C à A.'],
            ['Que désigne la valence différentielle des sexes chez Héritier ?', ['La valorisation systématique du masculin par rapport au féminin', 'La différence de salaire entre sexes', 'Le nombre de naissances par sexe', 'La loi du mariage préférentiel'], 0, 'Héritier y voit un fondement de la pensée de la parenté.'],
            ['Quel auteur conteste, en 1984, que la parenté repose partout sur le biologique ?', ['David Schneider', 'Lewis Morgan', 'Radcliffe-Brown', 'Bronisław Malinowski'], 0, 'A Critique of the Study of Kinship montre la nature culturelle de la notion de « sang ».'],
            ['Dans une société où le couple s’installe chez les parents du mari, la résidence est…', ['Virilocale', 'Uxorilocale', 'Néolocale', 'Bilocale obligatoire'], 0, 'Elle est virilocale quand l’épouse rejoint la famille du mari.'],
            ['La prohibition de l’inceste est identique, dans ses limites, dans toutes les sociétés.', ['Vrai', 'Faux'], 1, 'Elle est universelle dans son principe, mais ses limites (quels parents) varient selon les sociétés.'],
            ['Kath Weston décrit dans Families We Choose (1991)…', ['La parenté choisie dans les communautés homosexuelles', 'Le mariage préférentiel entre cousins', 'Les lignages des Nuer', 'La filiation matrilinéaire'], 0, 'Elle montre que la parenté peut se fonder sur le choix et non sur la naissance.'],
            ['Dans une société patrilinéaire, un homme épouse la fille du frère de sa mère. Elle est pour lui…', ['Une cousine croisée', 'Une cousine parallèle', 'Une sœur', 'Une tante'], 0, 'Le frère de la mère est un parent de sexe différent : l’enfant est un cousin croisé.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le rite et le sacré',
          axe: 'Anthropologie — 2e année',
          lecon: {
            titre: 'Sacré et profane, rites de passage, liminalité et efficacité symbolique',
            cours: `Le **rite** est une action codifiée, répétée, à portée symbolique, qui relève d’un cadre religieux ou profane. Le **sacré** désigne ce qui est mis à part, investi de respect ou de crainte. Les deux notions sont au cœur de l’anthropologie religieuse.

## Durkheim : le sacré comme lien social
Dans *Les Formes élémentaires de la vie religieuse* (1912), **Émile Durkheim** étudie le **totémisme** australien (notamment les Arunta). Il définit la religion comme un système solidaire de croyances et de pratiques relatives à des choses **sacrées**, c’est-à-dire séparées et interdites, qui unissent en une même communauté morale (une « Église ») tous ceux qui y adhèrent. L’opposition **sacré/profane** est fondamentale. Pour lui, ce que les croyants vénèrent à travers le totem, c’est la **société** elle-même. Les rites, par l’**effervescence collective**, renforcent le sentiment d’appartenance : le rite est une technique de production de la solidarité.

## Mauss, Hubert, Hertz
**Marcel Mauss** et **Henri Hubert** publient l’*Essai sur la nature et la fonction du sacrifice* (1899) : le sacrifice établit une communication entre le monde sacré et le monde profane par l’intermédiaire d’une victime. **Robert Hertz** étudie les **représentations collectives de la mort** (1907), notamment les doubles funérailles.

## Van Gennep et les rites de passage
**Arnold Van Gennep** (1873-1957) publie *Les Rites de passage* (1909). Il constate que les cérémonies qui accompagnent les changements de statut (naissance, initiation, mariage, deuil) ont une structure commune en trois phases :
| Phase | Nom | Contenu |
|---|---|---|
| 1 | Séparation | On quitte l’ancien statut |
| 2 | Marge (liminaire) | Période intermédiaire, hors du social |
| 3 | Agrégation | On rejoint le nouveau statut |

## Turner : liminalité et communitas
**Victor Turner** (1920-1983), dans *The Ritual Process* (1969), reprend la phase de marge sous le nom de **liminalité**. Les initiés y sont « ni ici ni là », dépouillés de leurs statuts, et partagent une relation égalitaire, la **communitas**, opposée à la structure hiérarchique de la société ordinaire.

## Magie, religion, symbole
**Bronisław Malinowski** (*Magie, science et religion*, publié en 1948 à partir de textes antérieurs) montre, à partir des Trobriandais, que la magie intervient là où l’incertitude demeure (la pêche en haute mer, plus dangereuse que dans le lagon). **Evans-Pritchard** (*Sorcellerie, oracles et magie chez les Azandé*, 1937) analyse la sorcellerie comme un système logique d’explication de l’infortune. **Clifford Geertz** définit la religion comme un **système de symboles** qui donne sens à l’expérience, et décrit le **combat de coqs balinais** (1972) comme un texte social. **Mary Douglas** (*De la souillure*, 1966) voit dans l’impureté ce qui est « hors de sa place » dans un système de classement.

## Les rites hors religion
Les rites existent dans le monde contemporain : cérémonies civiles, remises de diplômes, rites sportifs. **Pierre Bourdieu** parle de **rites d’institution** (1982) : ils ne se contentent pas de marquer un passage, ils **consacrent** une différence en la rendant légitime (ce qui sépare celui qui est reçu et celui qui est recalé).

!> L’erreur classique : voir dans le rite un simple folklore sans effet. Pour Durkheim ou Turner, il produit de la solidarité et du statut, il est une action sociale.

## Cas pratique
*Exemple fictif.* Une école organise la remise des diplômes : les étudiants quittent leur salle habituelle, passent une semaine de préparation en tenue uniforme et sans distinctions de rang, puis reçoivent leur diplôme en cérémonie devant leurs familles.

*Analyse.* Séparation (quitter la salle et l’habitude), marge (semaine d’uniforme, égalité temporaire, communitas), agrégation (réception du diplôme et nouveau statut de diplômé). Le rite d’institution (Bourdieu) consacre la différence entre diplômés et non-diplômés.

*Conclusion.* Un rite contemporain se lit avec la grille de Van Gennep, sans aucun contenu religieux.`,
          },
          questions: [
            ['Quel ouvrage de 1912 étudie le totémisme australien ?', ['Les Formes élémentaires de la vie religieuse', 'Le Suicide', 'Les Rites de passage', 'De la division du travail social'], 0, 'Durkheim y analyse la religion comme produit de la vie collective.'],
            ['Quelles sont les trois phases d’un rite de passage selon Van Gennep ?', ['Séparation, marge, agrégation', 'Préparation, sacrifice, repas', 'Rupture, conflit, réconciliation', 'Entrée, silence, sortie'], 0, 'Il publie cette structure en 1909.'],
            ['Que désigne la communitas chez Victor Turner ?', ['Une relation égalitaire vécue par les initiés pendant la liminalité', 'Une assemblée politique', 'Un impôt communal', 'La hiérarchie rituelle'], 0, 'Elle s’oppose à la structure sociale hiérarchisée ordinaire.'],
            ['Pour Durkheim, ce que vénèrent les croyants à travers le totem est…', ['La société elle-même', 'Un ancêtre unique', 'La nature seule', 'Le roi'], 0, 'Le sacré est la projection de la communauté morale.'],
            ['Quels auteurs publient l’Essai sur la nature et la fonction du sacrifice (1899) ?', ['Marcel Mauss et Henri Hubert', 'Émile Durkheim et Robert Hertz', 'Lucien Lévy-Bruhl et Bronisław Malinowski', 'Arnold Van Gennep et Victor Turner'], 0, 'Ils analysent le sacrifice comme communication entre sacré et profane.'],
            ['Quelle thèse Malinowski défend-il à propos de la magie chez les Trobriandais ?', ['Elle intervient là où l’incertitude demeure', 'Elle est un reste de pensée primitive', 'Elle remplace toute technique', 'Elle est réservée aux chefs'], 0, 'La pêche en haute mer, plus risquée, s’accompagne de magie ; celle du lagon, moins.'],
            ['Que désigne le rite d’institution chez Bourdieu ?', ['Un rite qui consacre une différence en la rendant légitime', 'Un rite purement religieux', 'Un rituel de chasse', 'Une cérémonie d’adieu'], 0, 'Il sépare ceux qui sont consacrés de ceux qui ne le sont pas.'],
            ['Quel auteur a étudié la sorcellerie chez les Azandé (1937) ?', ['Evans-Pritchard', 'Geertz', 'Douglas', 'Hertz'], 0, 'Il y voit un système logique d’explication de l’infortune.'],
            ['Pour Mary Douglas (De la souillure, 1966), l’impureté est…', ['Ce qui est hors de sa place dans un système de classement', 'Un défaut d’hygiène', 'Une punition divine', 'Un trait du caractère'], 0, 'La souillure naît du désordre dans les catégories.'],
            ['Pour Durkheim, l’opposition sacré/profane est secondaire dans la définition de la religion.', ['Vrai', 'Faux'], 1, 'Elle est au contraire centrale : le sacré est ce qui est mis à part et interdit.'],
            ['Dans une cérémonie de remise de diplômes, la semaine d’uniforme et d’égalité entre étudiants correspond à…', ['La phase de marge (liminalité)', 'La séparation', 'L’agrégation', 'Un sacrifice'], 0, 'La période intermédiaire met entre parenthèses les statuts, avec une communitas.'],
            ['Dans un mariage, la sortie de la maison paternelle de la mariée correspond, selon Van Gennep, à…', ['La phase de séparation', 'La phase de marge', 'La phase d’agrégation', 'Un rite de deuil'], 0, 'La séparation marque le départ de l’ancien statut.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Lévi-Strauss et le structuralisme',
          axe: 'Anthropologie — 2e année',
          lecon: {
            titre: 'Structures, mythes, pensée sauvage et critiques',
            cours: `**Claude Lévi-Strauss** (1908-2009), titulaire de la chaire d’anthropologie sociale au Collège de France à partir de 1959, est le fondateur de l’**anthropologie structurale**. Il cherche, derrière la diversité des coutumes, des **structures** de l’esprit humain, c’est-à-dire des relations stables entre éléments qui se transforment les unes dans les autres.

## L’héritage de la linguistique
Le modèle vient de la linguistique structurale : **Ferdinand de Saussure** (le sens naît des différences dans un système) et **Roman Jakobson**, que Lévi-Strauss rencontre à New York en 1942. La **phonologie** montre que les sons n’ont de valeur que par leurs oppositions. Lévi-Strauss transpose la méthode à la parenté, aux mythes, aux classifications. On retrouve ici le point de départ de l’analyse des *Structures élémentaires de la parenté* (1949) et de l’atome de parenté. *Race et histoire* (1952) défend, à la demande de l’UNESCO, l’égale valeur des cultures contre l’idée d’une hiérarchie des civilisations. *Tristes Tropiques* (1955) mêle récit de terrain (Brésil), réflexion et récit de voyage.

## La pensée sauvage
Dans *La Pensée sauvage* (1962), « sauvage » ne désigne pas des peuples archaïques mais un mode de pensée **non domestiqué**, présent en tous. Il oppose la **science du concret** (classer à partir des qualités sensibles : cru/cuit, sec/humide) à la science moderne, et le **bricolage** (utiliser les restes à disposition, réorganisés en nouveaux assemblages) à l’ingénierie. Les systèmes de classification totémiques (*Le Totémisme aujourd’hui*, 1962) ne sont pas des croyances naïves, mais des **codes** pour penser les différences entre groupes humains à partir des différences entre espèces naturelles.

## L’analyse des mythes
Les quatre volumes des **Mythologiques** (*Le Cru et le cuit*, 1964 ; *Du miel aux cendres*, 1966 ; *L’Origine des manières de table*, 1968 ; *L’Homme nu*, 1971) rassemblent des centaines de mythes amérindiens. Lévi-Strauss y analyse :
- les **mythèmes**, unités de sens minimales, qu’on lit en colonnes comme une partition ;
- les **oppositions binaires** (nature/culture, cru/cuit, haut/bas) que le mythe cherche à médiatiser ;
- les **transformations** d’un mythe en un autre, par inversion ou symétrie (la formule canonique du mythe).

Dans « La structure des mythes » (1955), il applique sa méthode au mythe d’Œdipe. Le **triangle culinaire** (cru, cuit, pourri) est un exemple de système d’oppositions : le cuit est une transformation culturelle du cru, le pourri une transformation naturelle.

| Notion | Définition |
|---|---|
| Structure | Système de relations dont les éléments se transforment |
| Mythème | Unité minimale de signification d’un mythe |
| Bricolage | Réutilisation d’éléments disponibles en nouveaux assemblages |
| Opposition binaire | Paire de termes dont le sens naît du contraste |

## Critiques
- **Jacques Derrida** discute, dans *De la grammatologie* (1967), le traitement lévi-straussien de l’écriture et de l’opposition nature/culture.
- **Pierre Bourdieu** reproche au structuralisme d’ignorer les **pratiques** et les **stratégies** des acteurs, réduits à appliquer des règles.
- **Marshall Sahlins** critique l’oubli de l’histoire et des événements.
- On lui reproche aussi une sélection de mythes orientée vers la thèse, et une déshistoricisation des sociétés étudiées.

!> L’erreur classique : croire que le structuralisme nie la diversité des cultures. Il cherche au contraire les règles de transformation qui rendent compte de cette diversité.

## Cas pratique
*Exemple fictif d’analyse.* Trois mythes inventés racontent comment un groupe obtient le feu : dans le premier, il est volé au ciel ; dans le deuxième, il vient de la terre ; dans le troisième, il est offert par un animal.

*Analyse structurale.* On cherche ce que les mythes ont en commun : ils mettent tous en relation une opposition (nature/culture), et le feu sert de médiateur. Les variantes sont des transformations du même schéma : on ne cherche pas l’original, on étudie les relations entre versions.

*Conclusion.* L’analyse porte sur les relations et non sur le contenu isolé.`,
          },
          questions: [
            ['Quel ouvrage de 1962 oppose science du concret et bricolage ?', ['La Pensée sauvage', 'Tristes Tropiques', 'Race et histoire', 'Le Cru et le cuit'], 0, 'Lévi-Strauss y définit le bricolage et la science du concret.'],
            ['Quel linguiste Lévi-Strauss rencontre-t-il à New York en 1942 ?', ['Roman Jakobson', 'Noam Chomsky', 'Émile Benveniste', 'Louis Hjelmslev'], 0, 'Jakobson le fait entrer dans la linguistique structurale.'],
            ['Quel volume ouvre les Mythologiques en 1964 ?', ['Le Cru et le cuit', 'L’Homme nu', 'Du miel aux cendres', 'L’Origine des manières de table'], 0, 'Le Cru et le cuit est le premier des quatre volumes.'],
            ['Qu’est-ce qu’un mythème ?', ['Une unité minimale de signification d’un mythe', 'Un dieu mineur', 'Un récit oral', 'Un rite funéraire'], 0, 'Les mythèmes se lisent en colonnes pour dégager la structure.'],
            ['Que veut dire « sauvage » dans La Pensée sauvage ?', ['Non domestiquée, présente en tout esprit humain', 'Propre aux peuples primitifs', 'Violente', 'Irrationnelle'], 0, 'Lévi-Strauss désigne un mode de pensée universel.'],
            ['Quelle institution commande Race et histoire en 1952 ?', ['L’UNESCO', 'L’ONU', 'Le CNRS', 'Le Collège de France'], 0, 'Le texte défend l’égale valeur des cultures.'],
            ['Quelle critique adresse Bourdieu au structuralisme ?', ['Il néglige les pratiques et stratégies des acteurs', 'Il refuse la linguistique', 'Il nie l’universel', 'Il est trop historique'], 0, 'Les acteurs ne sont pas de simples exécutants de règles.'],
            ['Dans le triangle culinaire, le cuit est…', ['Une transformation culturelle du cru', 'Une transformation naturelle du cru', 'L’opposé du pourri', 'Un aliment sacré'], 0, 'Le pourri est la transformation naturelle ; le cuit, la transformation culturelle.'],
            ['Quel auteur critique le structuralisme pour son oubli de l’histoire et de l’événement ?', ['Marshall Sahlins', 'Marcel Mauss', 'Roman Jakobson', 'Ferdinand de Saussure'], 0, 'Sahlins défend une anthropologie des événements.'],
            ['Pour Lévi-Strauss, une culture serait supérieure à une autre selon son degré de technique.', ['Vrai', 'Faux'], 1, 'Race et histoire défend l’égale valeur des cultures et critique l’idée de hiérarchie.'],
            ['Trois versions d’un mythe diffèrent par leurs détails mais opposent toutes ciel et terre. Quelle méthode s’applique ?', ['L’analyse structurale par transformations', 'La recherche du texte original', 'La statistique descriptive', 'L’observation participante'], 0, 'On étudie les relations entre versions plutôt qu’une version première.'],
            ['Un artisan réutilise des matériaux de récupération pour construire un objet nouveau. Quel concept lévi-straussien est évoqué ?', ['Le bricolage', 'L’habitus', 'La communitas', 'La juridiction'], 0, 'Le bricoleur travaille avec les restes disponibles, réorganisés.'],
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
