// SOCIOLOGIE DU TRAVAIL ET DES ORGANISATIONS — L2 SOCIO (licence de sociologie, 2e année).
// Matière `socio-travail-organisations`, classe « L2 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-travail-organisations',
  nom: 'Sociologie du travail et des organisations',

  titreMigration: 'SOCIOLOGIE DU TRAVAIL ET DES ORGANISATIONS L2 SOCIO — TAYLORISME, CROZIER ET FRIEDBERG, PROFESSIONS (3 chapitres)',

  motif: `Contenu de la matière socio-travail-organisations de la licence de sociologie,
deuxième année (classe « L2 socio »).

Trois chapitres : du taylorisme au management moderne ; l’analyse stratégique de Crozier et
Friedberg ; la sociologie des professions. Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Du taylorisme au management moderne',
          axe: 'Sociologie du travail et des organisations — 2e année',
          lecon: {
            titre: 'Organisation scientifique du travail, relations humaines, toyotisme et management par projet',
            cours: `L’histoire des formes d’organisation du travail se lit comme une succession de réponses à deux questions : comment obtenir la productivité, et comment obtenir l’adhésion des salariés ? La sociologie du travail étudie ces réponses et leurs effets sur les travailleurs.

## Taylor et l’organisation scientifique du travail
**Frederick W. Taylor** (1856-1915), ingénieur américain, publie *The Principles of Scientific Management* (1911). Il veut remplacer les savoir-faire d’atelier, détenus par les ouvriers, par une méthode « scientifique ». Deux principes structurent le taylorisme :
- la **division horizontale** du travail : les tâches sont décomposées en gestes élémentaires et chronométrés (« one best way », la meilleure façon de faire) ;
- la **division verticale** : la **conception** revient au bureau des méthodes, l’**exécution** à l’ouvrier, dont on attend qu’il suive la prescription.

Taylor associe à ces principes un **salaire au rendement** pour pousser à la productivité, sous l’hypothèse d’un ouvrier motivé surtout par le gain.

## Fordisme et critique du travail parcellisé
**Henry Ford** applique l’idée à l’automobile : la **chaîne de montage mobile** à Highland Park (1913) impose la cadence par le convoyeur. En 1914, il annonce un salaire de cinq dollars par jour, qui limite le turnover et crée une demande ouvrière. Le **fordisme** associe production standardisée de masse, salaires élevés et consommation de masse.
**Georges Friedmann** (1902-1977) en fait la critique dans *Problèmes humains du machinisme industriel* (1946) puis *Le Travail en miettes* (1956) : parcellisation, monotonie, perte de sens.

## Fayol et la doctrine administrative
**Henri Fayol** (1841-1925), ingénieur et dirigeant, expose dans *Administration industrielle et générale* (1916) une théorie de la **direction** d’entreprise : administrer, c’est prévoir, organiser, commander, coordonner, contrôler. Là où Taylor part de l’atelier, Fayol part de la direction.

## L’école des relations humaines
**Elton Mayo** (1880-1949) et ses collègues conduisent les enquêtes de **Hawthorne** (usine Western Electric, à partir de 1924), rapportées par Roethlisberger et Dickson dans *Management and the Worker* (1939). Elles montrent que la productivité dépend aussi de facteurs relationnels : attention portée au groupe, normes informelles, sentiment d’appartenance. On parle d’**effet Hawthorne**, même si l’interprétation des données fait l’objet de débats. Le **groupe informel** devient un objet d’étude.

## Toyotisme et production allégée
Chez Toyota, **Taiichi Ohno** met au point après la guerre le **juste-à-temps** (produire ce qui est demandé, quand c’est demandé), le **kanban** (étiquette de réapprovisionnement), l’autonomation et la **polyvalence** des opérateurs, ainsi que le contrôle de la qualité à chaque poste.

| Taylorisme-fordisme | Toyotisme |
|---|---|
| Production de masse en stocks | Production à flux tendus |
| Ouvrier spécialisé sur un poste | Opérateur polyvalent |
| Contrôle qualité en fin de chaîne | Qualité à chaque poste |
| Hiérarchie qui prescrit | Implication, cercles de qualité |

## Le management par projet
**Luc Boltanski** et **Ève Chiapello**, dans *Le Nouvel Esprit du capitalisme* (1999), analysent les textes de management des années 1990 : à la hiérarchie succède la **cité par projets**, où l’on valorise l’autonomie, la mobilité, les réseaux, au prix d’une insécurité accrue. L’autonomie accordée n’efface pas le contrôle : elle déplace la contrainte vers l’objectif et l’évaluation.

!> L’erreur classique : opposer taylorisme et toyotisme comme « contrainte » contre « liberté ». Le toyotisme demande l’implication, mais il garde une prescription forte et un contrôle serré.

## Cas pratique
*Exemple fictif.* Un artisan assemble seul un appareil en 12 minutes sur 8 heures de travail. Une entreprise décompose l’assemblage en 6 postes, chacun de 1,5 minute grâce à la spécialisation.

*Calcul.* Artisan : 480 / 12 = 40 appareils par jour. Chaîne : cadence d’un appareil toutes les 1,5 minute, donc 480 / 1,5 = 320 appareils par jour pour 6 ouvriers, soit 320 / 6 ≈ 53,3 par ouvrier. Gain de productivité par ouvrier : 53,3 / 40 ≈ 1,33, soit environ +33 %.

*Lecture sociologique.* Le gain vient de la parcellisation et de la mécanisation du rythme ; son coût humain (monotonie, perte de maîtrise) est celui que décrit Friedmann.`,
          },
          questions: [
            ['Quel ouvrage de 1911 expose l’organisation scientifique du travail ?', ['The Principles of Scientific Management de Taylor', 'Administration industrielle et générale de Fayol', 'Le Travail en miettes de Friedmann', 'Management and the Worker de Roethlisberger et Dickson'], 0, 'Taylor y expose la décomposition des tâches, le chronométrage et le salaire au rendement.'],
            ['Quels sont les principes de la division verticale du travail chez Taylor ?', ['La conception au bureau des méthodes, l’exécution à l’ouvrier', 'Chaque ouvrier conçoit son propre poste', 'Les ouvriers élisent leurs contremaîtres', 'La suppression de toute prescription'], 0, 'La division verticale sépare ceux qui pensent le travail de ceux qui l’exécutent.'],
            ['Quelle innovation Ford introduit-il à Highland Park en 1913 ?', ['La chaîne de montage mobile', 'Le kanban', 'Les cercles de qualité', 'Le télétravail'], 0, 'Le convoyeur impose la cadence aux ouvriers.'],
            ['Quelles sont les cinq fonctions de l’administration selon Fayol ?', ['Prévoir, organiser, commander, coordonner, contrôler', 'Concevoir, chronométrer, exécuter, payer, licencier', 'Produire, stocker, vendre, livrer, facturer', 'Informer, former, évaluer, promouvoir, sanctionner'], 0, 'Fayol propose en 1916 cette doctrine de la direction d’entreprise.'],
            ['Quelle conclusion les enquêtes de Hawthorne ont-elles popularisée ?', ['La productivité dépend aussi des relations et des normes du groupe', 'Seul le salaire détermine la productivité', 'L’éclairage est le seul facteur de rendement', 'Le travail en groupe est toujours moins efficace'], 0, 'Mayo et ses collègues mettent en avant le groupe informel et l’attention portée aux ouvriers.'],
            ['Quel auteur critique le « travail en miettes » ?', ['Georges Friedmann', 'Taiichi Ohno', 'Henri Fayol', 'Elton Mayo'], 0, 'Friedmann publie Le Travail en miettes en 1956.'],
            ['Quel principe caractérise le toyotisme ?', ['Le juste-à-temps et la polyvalence', 'La production massive de stocks', 'La séparation stricte entre conception et exécution', 'Le salaire à la pièce unique'], 0, 'Ohno promeut les flux tendus, le kanban et la polyvalence des opérateurs.'],
            ['Quelle cité Boltanski et Chiapello décrivent-ils dans Le Nouvel Esprit du capitalisme (1999) ?', ['La cité par projets', 'La cité industrielle taylorienne', 'La cité domestique', 'La cité civique syndicale'], 0, 'Ils décrivent un monde de réseaux, de projets et de mobilité, à partir de textes de management.'],
            ['Un atelier a un temps de cycle de 3 minutes par pièce. Combien de pièces en 8 heures (480 minutes) ?', ['160', '144', '240', '96'], 0, '480 divisé par 3 donne 160 pièces.'],
            ['Taylor propose de laisser chaque ouvrier choisir librement sa méthode de travail.', ['Vrai', 'Faux'], 1, 'Il veut au contraire imposer la méthode jugée la meilleure par le bureau des méthodes.'],
            ['Une entreprise remplace le contrôle de la qualité en fin de chaîne par une responsabilité de chaque opérateur et des cercles de qualité. Quel modèle est évoqué ?', ['Le toyotisme', 'Le taylorisme strict', 'Le fordisme de 1913', 'La bureaucratie wébérienne'], 0, 'La qualité à chaque poste et l’implication sont des traits du toyotisme.'],
            ['Un ouvrier payé à la pièce, avec un chronométrage de chaque geste, relève surtout de…', ['L’organisation scientifique du travail', 'L’école des relations humaines', 'La cité par projets', 'L’autogestion'], 0, 'Le salaire au rendement et le chronométrage sont deux piliers du taylorisme.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’analyse stratégique de Crozier et Friedberg',
          axe: 'Sociologie du travail et des organisations — 2e année',
          lecon: {
            titre: 'Pouvoir, incertitude et jeux dans l’organisation',
            cours: `L’**analyse stratégique** est l’une des grandes approches françaises des organisations. Elle part d’un constat : dans une organisation, les acteurs ne sont ni de simples exécutants des règles, ni des individus omnipotents. Ils disposent de marges de liberté et en jouent. Deux auteurs la fondent : **Michel Crozier** (1922-2013) et **Erhard Friedberg** (né en 1942).

## Le phénomène bureaucratique
Dans *Le Phénomène bureaucratique* (1963), Crozier mène des enquêtes de terrain dans deux organisations françaises : une agence comptable parisienne et un monopole industriel (le Monopole industriel du tabac). Il y décrit des traits récurrents : impersonnalité des règles, centralisation des décisions loin des exécutants, isolement des strates hiérarchiques, développement de **pouvoirs parallèles**. Ces traits s’entretiennent mutuellement : c’est le **cercle vicieux bureaucratique**. Les règles ne protègent pas seulement l’organisation, elles protègent aussi chacun contre l’arbitraire des autres.

Dans le monopole industriel, la production est largement routinisée : le seul aléa qui échappe aux règles est la **panne de machine**. Les **ouvriers d’entretien**, qui seuls savent la réparer, disposent donc d’un pouvoir sur les ouvriers de production et sur la direction.

## La rationalité limitée
Crozier s’appuie sur **Herbert Simon** (1916-2001), selon lequel les acteurs n’optimisent pas : confrontés à une information incomplète et à des capacités de calcul bornées, ils choisissent une solution **satisfaisante**. Leur rationalité est **limitée**.

## L’Acteur et le système
Dans *L’Acteur et le système* (1977), Crozier et Friedberg systématisent l’approche. Notions clés :
- l’**acteur** poursuit des stratégies, souvent implicites, qui ont un sens compte tenu de sa situation ;
- le **pouvoir** est une **relation** d’échange déséquilibré et négocié, non une propriété : A a du pouvoir sur B quand il contrôle une ressource dont B a besoin ;
- la **zone d’incertitude** est un aspect du fonctionnement dont l’issue n’est pas prévisible et dont dépend le travail d’autres ; qui la contrôle détient du pouvoir ;
- le **système d’action concret** est l’ensemble des relations entre acteurs, régulées par des **jeux** aux règles partiellement formelles ;
- l’organisation n’est pas donnée : elle est un **construit** social.

Quatre **sources de pouvoir** sont distinguées :
| Source | Exemple |
|---|---|
| Compétence, expertise | Le technicien de maintenance |
| Maîtrise des relations avec l’environnement | Le commercial qui détient le réseau de clients |
| Maîtrise de la communication et de l’information | Le secrétaire de direction qui filtre les messages |
| Utilisation des règles organisationnelles | Le syndicaliste qui fait respecter à la lettre un règlement |

## Apports et limites
L’analyse stratégique redonne aux acteurs une capacité d’action et montre le caractère **construit** des organisations. On lui reproche toutefois de sous-estimer les rapports de domination structurels, la socialisation des acteurs et les dimensions culturelles (qui seront prises en compte par d’autres, comme Sainsaulieu avec *L’Identité au travail*, 1977).

!> L’erreur classique : voir le pouvoir comme un attribut possédé par une personne. Chez Crozier et Friedberg, il n’existe que dans une relation et dépend de ce que l’autre attend.

## Cas pratique
*Exemple fictif.* Dans un hôpital, le logiciel de planification des blocs opératoires tombe en panne chaque mois. Seul un technicien informatique sait le réparer, et il refuse de documenter ses procédures. Les chirurgiens, dont le travail dépend du logiciel, le ménagent et lui donnent des priorités de fait.

*Analyse.* La panne est une zone d’incertitude ; l’expertise du technicien est la source de pouvoir. Le refus de documenter est une stratégie rationnelle : documenter transférerait la compétence et ferait disparaître l’incertitude.

*Conclusion.* Le comportement apparemment « irrationnel » s’éclaire dans le jeu : il protège la position de l’acteur.`,
          },
          questions: [
            ['Quel ouvrage de Crozier paraît en 1963 ?', ['Le Phénomène bureaucratique', 'L’Acteur et le système', 'La Société bloquée', 'Les Identités au travail'], 0, 'Crozier y décrit le cercle vicieux bureaucratique à partir de deux enquêtes.'],
            ['Quels auteurs signent L’Acteur et le système (1977) ?', ['Michel Crozier et Erhard Friedberg', 'Pierre Bourdieu et Jean-Claude Passeron', 'Luc Boltanski et Ève Chiapello', 'Dominique Schnapper et Raymond Aron'], 0, 'Crozier et Friedberg y systématisent l’analyse stratégique.'],
            ['Qu’est-ce qu’une zone d’incertitude ?', ['Un aspect du fonctionnement dont l’issue est imprévisible et dont dépend le travail d’autres acteurs', 'Un local interdit au public', 'Une erreur de comptabilité', 'Un défaut de la hiérarchie'], 0, 'Qui contrôle une zone d’incertitude détient une source de pouvoir.'],
            ['Pour Crozier et Friedberg, le pouvoir est…', ['Une relation d’échange déséquilibré et négocié', 'Une propriété personnelle fixe', 'Un droit légal exclusivement', 'Le privilège de la direction'], 0, 'Le pouvoir n’existe que dans une relation où l’autre a besoin d’une ressource.'],
            ['Dans l’enquête sur le monopole industriel, quel groupe détient un pouvoir particulier ?', ['Les ouvriers d’entretien, maîtres de la panne', 'Les ouvriers de production', 'Les directeurs financiers', 'Les gardiens de l’usine'], 0, 'La panne est la principale incertitude non réglée, qu’ils sont seuls à maîtriser.'],
            ['Quel auteur a défini la rationalité limitée ?', ['Herbert Simon', 'Max Weber', 'Frederick Taylor', 'Elton Mayo'], 0, 'Simon montre que les acteurs cherchent une solution satisfaisante plutôt qu’optimale.'],
            ['Quelle est une des quatre sources de pouvoir distinguées ?', ['La maîtrise de la communication et de l’information', 'Le diplôme du dirigeant', 'L’âge du salarié', 'La taille du bureau'], 0, 'Elle s’ajoute à l’expertise, aux relations avec l’environnement et aux règles organisationnelles.'],
            ['Qu’est-ce que le cercle vicieux bureaucratique ?', ['Un enchaînement où règles impersonnelles, centralisation et isolement des strates s’entretiennent', 'Une boucle de rétroaction entre prix et salaires', 'Un type de grève tournante', 'Un tour de table'], 0, 'Les traits du phénomène bureaucratique se renforcent mutuellement.'],
            ['Un salarié cache volontairement une procédure pour rester indispensable. Quelle lecture propose l’analyse stratégique ?', ['Une stratégie rationnelle de protection d’une zone d’incertitude', 'Un trait de personnalité pathologique', 'Une erreur de management', 'Une transgression sans logique'], 0, 'Le comportement s’explique par la position de l’acteur dans le jeu.'],
            ['Pour Crozier et Friedberg, l’organisation est une structure naturelle donnée une fois pour toutes.', ['Vrai', 'Faux'], 1, 'Elle est un construit social, issu des jeux entre acteurs.'],
            ['Qu’est-ce que le système d’action concret ?', ['L’ensemble des relations entre acteurs régulées par des jeux', 'Un organigramme officiel', 'Un règlement intérieur', 'Une convention collective'], 0, 'Il désigne le fonctionnement réel de l’organisation, au-delà de la structure formelle.'],
            ['Quelle critique adresse-t-on souvent à l’analyse stratégique ?', ['Elle sous-estime les rapports de domination et la socialisation des acteurs', 'Elle refuse tout terrain d’enquête', 'Elle ignore le pouvoir', 'Elle nie l’existence des acteurs'], 0, 'On lui reproche aussi de peu traiter la culture, d’où les travaux de Sainsaulieu.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les professions',
          axe: 'Sociologie du travail et des organisations — 2e année',
          lecon: {
            titre: 'Fonctionnalisme, interactionnisme, juridiction et fermeture sociale',
            cours: `La **sociologie des professions** étudie les groupes professionnels : comment ils se constituent, se font reconnaître, contrôlent l’accès à leur activité et se distinguent des simples métiers. Le mot français « profession » est plus large que l’anglais *profession*, qui désigne surtout des activités savantes bénéficiant d’un statut (médecins, avocats…). Le premier sens est statistique (la catégorie socioprofessionnelle), le second sociologique.

## L’approche fonctionnaliste
**Alexander Carr-Saunders** et **Paul Wilson** publient *The Professions* (1933). **Talcott Parsons** (1939) voit dans les professions une institution qui sert l’intérêt collectif : savoir spécialisé, désintéressement, orientation vers le service. **Harold Wilensky** (1964) décrit un processus de professionnalisation en étapes : activité à plein temps, école spécialisée, association professionnelle, protection légale, code de déontologie. Cette approche cherche une liste de traits qui distingue la profession.

## L’interactionnisme : Hughes et Strauss
**Everett C. Hughes** (1897-1983), de l’école de Chicago, déplace la question avec *Men and their Work* (1958). Plutôt que « qu’est-ce qu’une profession ? », il demande comment des groupes obtiennent le droit d’exercer une activité. Deux notions :
- la **licence** : l’autorisation légale ou sociale d’exercer ;
- le **mandat** : l’obligation reconnue de prendre en charge une fonction, ce qui conduit à définir ce qui est « bien fait » ou non.

Hughes introduit aussi le « **sale boulot** » (*dirty work*) : les tâches jugées dégradantes ou moralement ambiguës, que les groupes dominants délèguent à d’autres (par exemple, des tâches de soin délaissées par les médecins et confiées au personnel infirmier ou aux aides-soignants). Cette délégation structure la hiérarchie interne des professions. **Anselm Strauss** étudie de son côté les **mondes sociaux** et les **négociations** au sein des organisations de soin.

## Pouvoir, dominance et fermeture
**Eliot Freidson** (1923-2005), dans *Profession of Medicine* (1970), souligne l’**autonomie** et la **dominance** de la médecine : elle contrôle son propre travail et celui des autres métiers de santé, grâce à l’appui de l’État. Les professions sont donc aussi des groupes de pouvoir. Dans la lignée de Max Weber, la notion de **fermeture sociale** (reprise par Frank Parkin) désigne la manière dont un groupe réserve l’accès à des ressources à ceux qui possèdent certains critères (diplômes, concours, ordre).

## Abbott : la juridiction
**Andrew Abbott**, dans *The System of Professions* (1988), propose de penser les professions comme un **système** de groupes en concurrence pour contrôler des **juridictions**, c’est-à-dire des domaines d’activité reliés à un savoir abstrait. Une profession gagne ou perd des juridictions face aux autres (le conseil en gestion, l’informatique, la psychologie…). Ce qui compte n’est pas le statut mais la **lutte** pour la compétence reconnue.

## Le cas français
En France, **Claude Dubar** et **Pierre Tripier**, dans *Sociologie des professions* (1998), font la synthèse. L’approche française insiste aussi sur la notion de **groupes professionnels** : on étudie des groupes qui se donnent une identité et revendiquent une expertise, même sans statut formel.

| Approche | Question centrale | Auteur emblématique |
|---|---|---|
| Fonctionnaliste | Quels traits fait la profession ? | Parsons, Wilensky |
| Interactionniste | Comment obtient-on licence et mandat ? | Hughes |
| Pouvoir / domination | Qui contrôle l’accès et l’autonomie ? | Freidson |
| Systémique | Comment se partagent les juridictions ? | Abbott |

!> L’erreur classique : croire qu’une profession se reconnaît à une liste de traits objectifs. Les approches récentes montrent que le statut est un enjeu de lutte, non un fait acquis.

## Cas pratique
*Exemple fictif.* Dans un service hospitalier, les médecins délèguent les toilettes et les changes aux aides-soignants, tout en gardant les actes techniques valorisés. Les infirmiers demandent à étendre leur droit de prescrire certains soins.

*Analyse.* La délégation des toilettes illustre le « sale boulot » (Hughes). La demande des infirmiers est une tentative d’étendre leur juridiction (Abbott) face à la dominance médicale (Freidson).

*Conclusion.* Une hiérarchie des tâches se lit comme une hiérarchie de statuts et se négocie en permanence.`,
          },
          questions: [
            ['Quel auteur propose les notions de licence et de mandat ?', ['Everett Hughes', 'Andrew Abbott', 'Eliot Freidson', 'Talcott Parsons'], 0, 'Hughes les développe dans Men and their Work (1958).'],
            ['Qu’est-ce que le « sale boulot » chez Hughes ?', ['Des tâches jugées dégradantes que des groupes dominants délèguent à d’autres', 'Un travail clandestin', 'Un emploi sans contrat', 'Une activité illégale'], 0, 'Cette délégation structure la hiérarchie interne des professions.'],
            ['Quel ouvrage d’Abbott paraît en 1988 ?', ['The System of Professions', 'Profession of Medicine', 'The Professions', 'Sociologie des professions'], 0, 'Abbott y pense les professions comme un système en concurrence pour des juridictions.'],
            ['Que désigne une juridiction dans l’approche d’Abbott ?', ['Un domaine d’activité relié à un savoir abstrait que les groupes se disputent', 'Un tribunal professionnel', 'Une zone géographique d’exercice', 'Un statut fiscal'], 0, 'Les professions luttent pour contrôler des juridictions.'],
            ['Quel auteur souligne la dominance de la médecine dans Profession of Medicine (1970) ?', ['Eliot Freidson', 'Everett Hughes', 'Harold Wilensky', 'Anselm Strauss'], 0, 'Freidson insiste sur l’autonomie et la dominance médicale, appuyées sur l’État.'],
            ['Quelle approche cherche une liste de traits propres aux professions ?', ['L’approche fonctionnaliste', 'L’approche interactionniste', 'L’approche systémique d’Abbott', 'La sociologie des organisations'], 0, 'Carr-Saunders, Parsons et Wilensky cherchent les traits qui distinguent une profession.'],
            ['Que signifie la fermeture sociale ?', ['Un groupe réserve l’accès à des ressources à ceux qui remplissent certains critères', 'Une usine qui ferme', 'La suppression d’un métier', 'La clôture d’un débat scientifique'], 0, 'La notion, d’origine wébérienne, éclaire le rôle des diplômes, concours et ordres.'],
            ['Qui sont les auteurs de Sociologie des professions (1998) ?', ['Claude Dubar et Pierre Tripier', 'Michel Crozier et Erhard Friedberg', 'Luc Boltanski et Laurent Thévenot', 'Pierre Bourdieu et Luc Boltanski'], 0, 'Ils proposent une synthèse des approches des professions.'],
            ['Quelle étape fait partie du processus de professionnalisation décrit par Wilensky ?', ['La création d’une association professionnelle', 'La suppression de tout diplôme', 'L’abandon du code de déontologie', 'Le retour au travail à domicile'], 0, 'Il distingue aussi l’activité à plein temps, l’école spécialisée, la protection légale et le code de déontologie.'],
            ['Dans l’interactionnisme de Hughes, la profession est d’abord un statut objectif donné.', ['Vrai', 'Faux'], 1, 'Hughes étudie comment un groupe obtient licence et mandat : le statut est le résultat d’un processus.'],
            ['Des infirmiers revendiquent le droit de réaliser certains actes jusque-là réservés aux médecins. Quel concept l’éclaire le mieux ?', ['Le conflit de juridictions', 'La solidarité mécanique', 'La rationalité axiologique', 'Le fordisme'], 0, 'Abbott décrit la lutte entre groupes pour étendre leur compétence reconnue.'],
            ['Une médecin délègue la toilette des patients au personnel aide-soignant et garde les actes techniques. Quel concept s’applique ?', ['Le sale boulot', 'La cité par projets', 'Le juste-à-temps', 'L’effet Hawthorne'], 0, 'Hughes montre que les tâches dévalorisées sont déléguées aux groupes moins dotés.'],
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
