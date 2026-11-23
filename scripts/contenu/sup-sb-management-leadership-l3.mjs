// MANAGEMENT, SAVOIR-ÊTRE ET LEADERSHIP — L3 SPORTBIZ.
// Matière `sb-management-leadership`, classe « L3 sportbiz »
// (bachelor 3e année, Sport Business Program). Les trois chapitres suivent
// le programme : un titre modifié là-bas doit l’être ici (le titre est la clé
// du chapitre en base).
//
// La 1re année a vu la prise de parole et l’anglais pro de base : ici, on passe
// au management d’une équipe, à la rhétorique d’un concours d’éloquence et à
// l’anglais publicitaire. Clubs, agences et personnes des cas pratiques : FICTIFS.

const brut = {
  slug: 'sb-management-leadership',
  nom: 'Management, savoir-être et leadership',

  titreMigration: 'MANAGEMENT, SAVOIR-ÊTRE ET LEADERSHIP L3 SPORTBIZ (3 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, troisième année : la matière
sb-management-leadership (classe « L3 sportbiz »).

Cette migration installe les 3 chapitres du programme : efficacité managériale et
leadership, concours national d’éloquence, business & advertising english.
Chaque chapitre : une leçon, un cas pratique résolu et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Efficacité managériale et leadership',
          axe: 'Management, savoir-être et leadership — 3e année',
          lecon: {
            titre: 'Manager une équipe : adapter son style, motiver, réguler',
            cours: `Le premier poste dans le sport business met souvent un jeune diplômé à la tête d’une petite équipe : stagiaires d’une agence, vendeurs d’un magasin, bénévoles d’un événement. Le **management** consiste à **obtenir des résultats avec et par les autres** ; le **leadership** est la capacité à **entraîner les autres sans s’appuyer seulement sur son statut**. Un bon manager a besoin des deux : organiser le travail et donner envie de le faire.

## Le leadership situationnel
Il n’existe pas de style de management bon en toutes circonstances. Le modèle du **leadership situationnel** de **Hersey et Blanchard** propose d’adapter son style au **niveau d’autonomie** du collaborateur sur une tâche donnée, qui combine sa **compétence** et son **engagement**.

| Autonomie du collaborateur | Style adapté | Ce que fait le manager |
| Débutant motivé, peu compétent | Directif | Explique, fixe le cadre, contrôle de près |
| En apprentissage, moins confiant | Persuasif (coaching) | Explique et encourage, écoute les doutes |
| Compétent mais hésitant | Participatif | Associe aux décisions, soutient |
| Compétent et engagé | Délégatif | Confie l’objectif, laisse faire, suit de loin |

Le même collaborateur peut être autonome sur la billetterie et débutant sur la gestion d’un partenaire : le style s’adapte **à la tâche**, pas à la personne une fois pour toutes.

!> Déléguer à un débutant, c’est l’abandonner ; diriger de près un expert, c’est le démotiver. L’erreur vient presque toujours d’un style figé.

## L’intelligence émotionnelle
Popularisée par **Daniel Goleman**, l’**intelligence émotionnelle** regroupe cinq composantes : la **conscience de soi**, la **maîtrise de soi**, la **motivation**, l’**empathie** et les **compétences sociales**. Dans un environnement sous pression (soir de match, finale d’appel d’offres), le manager qui sait nommer et contenir ses émotions évite de transmettre son stress à l’équipe.

## Motiver : Maslow et Herzberg
La **pyramide de Maslow** classe les besoins en cinq niveaux : physiologiques, sécurité, appartenance, estime, accomplissement. Elle reste utile pour rappeler qu’on ne motive pas par l’accomplissement quelqu’un qui craint pour son emploi. Mais ses **limites** sont connues : la hiérarchie n’a pas été validée empiriquement, les besoins coexistent au lieu de se succéder et varient selon les cultures.

**Herzberg** distingue deux familles de facteurs. Les **facteurs d’hygiène** (salaire, conditions de travail, relations, politique de l’entreprise) **évitent l’insatisfaction** sans créer de motivation durable. Les **facteurs moteurs** (reconnaissance, responsabilité, intérêt du travail, progression) **créent la satisfaction**.

> Une prime corrige un sentiment d’injustice ; elle ne remplace ni la reconnaissance ni un travail qui a du sens.

## Réguler : conflits et feedback
Le modèle de **Thomas et Kilmann** décrit cinq attitudes face à un conflit, selon que l’on cherche à satisfaire ses intérêts (affirmation) ou ceux de l’autre (coopération) : **compétition**, **collaboration**, **compromis**, **évitement**, **accommodation**. La collaboration est la plus féconde quand l’enjeu est important et le temps disponible ; l’évitement peut se justifier pour un désaccord mineur.

Pour un **feedback** utile, la méthode **DESC** structure le message :

~ Décrire les faits → Exprimer l’effet produit → Suggérer une solution → Conséquences positives

Un feedback porte sur un **comportement observable**, jamais sur la personnalité, et se donne vite, en privé quand il est correctif.

## Cas pratique
Inès, 24 ans, vient d’être nommée responsable de l’équipe partenariats d’un club de basket fictif de Pro B. Elle encadre trois personnes : Hugo, chargé de partenariats depuis six ans, très efficace mais irrité de ne pas avoir eu le poste ; Léa, alternante arrivée il y a un mois ; Malik, compétent mais démotivé depuis qu’un gros partenaire a résilié.

**Analyse.** Trois niveaux d’autonomie, donc trois styles. Hugo est compétent : un style directif provoquerait un conflit ouvert. Léa a besoin de cadre. Malik a la compétence mais a perdu confiance : c’est l’engagement qui manque.

**Recommandation.**
- Hugo : style **délégatif**. Lui confier les dix plus gros comptes avec un objectif clair, l’associer à la stratégie de l’équipe ; un entretien individuel pour reconnaître son expertise (facteur moteur de Herzberg).
- Léa : style **directif** sur un portefeuille de petits partenaires, avec un point quotidien de quinze minutes les deux premières semaines.
- Malik : style **participatif**. Analyser avec lui la résiliation sans chercher de coupable, lui confier la prospection d’un secteur nouveau qu’il choisit.
- Rituel d’équipe : une réunion hebdomadaire de trente minutes, un feedback DESC dans la semaine qui suit chaque rendez-vous important.`,
          },
          questions: [
            ['Dans le modèle de Hersey et Blanchard, quel style convient à un collaborateur compétent et engagé ?', ['Directif', 'Persuasif', 'Participatif', 'Délégatif'], 3, 'Un collaborateur autonome sur la tâche reçoit un objectif et la liberté de l’atteindre : c’est le style délégatif.'],
            ['Sur quoi repose le choix du style dans le leadership situationnel ?', ['L’ancienneté du manager', 'Le niveau d’autonomie du collaborateur sur une tâche donnée', 'La taille de l’entreprise', 'Le salaire du collaborateur'], 1, 'Le style s’ajuste à la compétence et à l’engagement du collaborateur sur la tâche concernée.'],
            ['Selon Herzberg, le salaire est surtout…', ['Un facteur moteur', 'Un facteur d’hygiène', 'Un besoin d’accomplissement', 'Un mode de gestion des conflits'], 1, 'Le salaire évite l’insatisfaction quand il est jugé juste, mais ne crée pas à lui seul une motivation durable.'],
            ['Lequel est un facteur moteur selon Herzberg ?', ['Les conditions de travail', 'La politique de l’entreprise', 'La reconnaissance du travail accompli', 'La qualité de la cafétéria'], 2, 'La reconnaissance fait partie des facteurs qui créent la satisfaction, avec la responsabilité et l’intérêt du travail.'],
            ['La pyramide de Maslow a été solidement validée par les études empiriques.', ['Vrai', 'Faux'], 1, 'La hiérarchie stricte des besoins n’a pas été confirmée : les besoins coexistent et varient selon les cultures.'],
            ['Laquelle n’est PAS une composante de l’intelligence émotionnelle selon Goleman ?', ['L’empathie', 'La maîtrise de soi', 'Le quotient intellectuel', 'La conscience de soi'], 2, 'Goleman retient conscience de soi, maîtrise de soi, motivation, empathie et compétences sociales ; le QI est une autre notion.'],
            ['Dans le modèle de Thomas et Kilmann, quelle attitude combine forte affirmation et forte coopération ?', ['La compétition', 'L’évitement', 'La collaboration', 'L’accommodation'], 2, 'La collaboration cherche une solution qui satisfait pleinement les intérêts des deux parties.'],
            ['Que signifie le D de la méthode DESC ?', ['Décider', 'Décrire les faits', 'Déléguer', 'Démontrer'], 1, 'Le feedback DESC commence par une description factuelle et observable de la situation.'],
            ['Un feedback efficace porte de préférence sur…', ['La personnalité du collaborateur', 'Un comportement observable', 'Les rumeurs de l’équipe', 'Les erreurs de l’année passée'], 1, 'Un comportement observable peut changer ; un jugement sur la personnalité braque sans aider à progresser.'],
            ['Un stagiaire motivé mais débutant sur une tâche gagne à recevoir un style délégatif.', ['Vrai', 'Faux'], 1, 'Un débutant a besoin d’un cadre et d’explications : lui déléguer la tâche revient à l’abandonner.'],
            ['Face à un désaccord mineur et sans enjeu, quelle attitude peut se justifier ?', ['La compétition', 'L’évitement', 'La collaboration longue', 'L’escalade hiérarchique'], 1, 'Pour un sujet secondaire, éviter le conflit économise du temps et de l’énergie sans dommage.'],
            ['Quelle différence entre management et leadership ?', ['Aucune, ce sont des synonymes', 'Le management organise les résultats, le leadership entraîne sans s’appuyer seulement sur le statut', 'Le leadership est réservé aux dirigeants', 'Le management ne concerne que les sportifs'], 1, 'Le management relève de l’organisation et du pilotage ; le leadership de la capacité à entraîner les autres.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Concours national d’éloquence',
          axe: 'Management, savoir-être et leadership — 3e année',
          lecon: {
            titre: 'Rhétorique et discours argumenté : préparer un concours d’éloquence',
            cours: `Un **concours d’éloquence** met des candidats face à un jury et à un public : chacun défend en quelques minutes une position sur un sujet imposé, souvent formulé comme une question ouverte. Les règles (durée, tirage du camp, notes autorisées) varient d’un concours à l’autre et se lisent dans le règlement. Au-delà de la compétition, l’exercice prépare à des situations très concrètes du sport business : pitcher devant un sponsor, défendre un budget, prendre la parole devant une assemblée de supporters.

## Les trois preuves d’Aristote
La rhétorique antique distingue trois leviers de persuasion, que l’on retrouve dans tout bon discours.

| Preuve | Ce qu’elle mobilise | Exemple dans un discours |
| Ethos | La crédibilité de l’orateur | Expérience, posture, honnêteté reconnue |
| Pathos | Les émotions du public | Récit d’un supporter, image forte |
| Logos | La raison et les preuves | Chiffres, raisonnement, exemples vérifiables |

Un discours qui repose sur un seul levier fragilise l’orateur : le logos seul ennuie, le pathos seul paraît manipulateur, l’ethos seul sonne creux.

> Le jury juge autant la manière que le fond : un bon argument mal dit perd face à un argument moyen porté avec justesse.

## Les cinq étapes de la rhétorique
La tradition latine découpe la fabrication d’un discours en cinq opérations.

1. **Inventio** : trouver les arguments et les exemples.
2. **Dispositio** : les ordonner.
3. **Elocutio** : choisir les mots et les figures.
4. **Memoria** : mémoriser l’essentiel, sans apprendre par cœur mot à mot.
5. **Actio** : la voix, le regard, les gestes, les silences.

## Construire un discours argumenté
D’abord **analyser le sujet** : définir chaque mot clé, repérer l’implicite, le paradoxe, ce qui fait débat. Puis formuler une **thèse** claire en une phrase. Le plan se construit souvent ainsi :

~ Accroche → Annonce de la thèse → Arguments du plus faible au plus fort → Réfutation → Chute

La **réfutation** anticipe l’objection principale du camp adverse et y répond : c’est elle qui montre au jury que le candidat a compris le débat. La **chute** doit rester en mémoire : une formule, un retour à l’accroche, une question.

!> L’erreur classique est d’empiler des citations et des références : elles ne remplacent pas un raisonnement. Une citation par discours, bien choisie, suffit souvent.

## Les figures de style
Les figures donnent du rythme et rendent une idée mémorable.
- **Anaphore** : répéter un mot en tête de phrases successives (« Ce stade, c’est… Ce stade, c’est… »).
- **Antithèse** : opposer deux idées (« Ils ont les moyens, nous avons l’envie »).
- **Chiasme** : croiser deux termes en ordre inversé (« Il faut manger pour vivre et non vivre pour manger »).
- **Gradation** : monter en intensité.
- **Question rhétorique** : interroger sans attendre de réponse pour faire réfléchir.
- **Prétérition** : dire qu’on ne dira pas une chose… tout en la disant.

## Préparer l’épreuve
- **Chronométrer** chaque répétition : dépasser le temps est pénalisé ou interrompu dans la plupart des concours.
- Travailler sur **fiches de mots clés** plutôt que sur un texte rédigé.
- **Respirer et poser des silences** : un silence de deux secondes avant la chute la renforce.
- S’entraîner devant un public, se filmer, demander un feedback précis.
- Préparer les deux camps quand le côté défendu est tiré au sort.

## Cas pratique
Camille prépare un concours d’éloquence étudiant fictif. Sujet tiré : « Le sport doit-il rester gratuit à regarder ? » Elle défend le non et dispose de six minutes.

**Analyse.** Mots clés : « gratuit » (pour qui ? financé par qui ?), « regarder » (télévision, streaming, stade). Le paradoxe : rien n’est gratuit, quelqu’un paie toujours, annonceur ou contribuable.

**Recommandation de plan.**
1. Accroche (30 s) : une anecdote, un club amateur qui ferme faute de ressources.
2. Thèse (20 s) : « Payer pour regarder, c’est financer ce que l’on aime. »
3. Logos (1 min 30) : les droits audiovisuels financent les clubs professionnels et, par la redistribution, une partie du sport amateur.
4. Pathos (1 min 30) : le récit d’une jeune joueuse formée grâce à ces ressources.
5. Réfutation (1 min 30) : « On dira que le sport appartient à tous. C’est vrai, et c’est pour cela que les grands événements d’importance majeure restent protégés. »
6. Chute (40 s) : un chiasme qui retourne la question.

Total : 0,5 + 0,33 + 1,5 + 1,5 + 1,5 + 0,67 = **6 minutes**.`,
          },
          questions: [
            ['Quelle preuve rhétorique repose sur la crédibilité de l’orateur ?', ['Le logos', 'Le pathos', 'L’ethos', 'Le kairos'], 2, 'L’ethos désigne l’image de fiabilité et de compétence que l’orateur donne de lui-même.'],
            ['S’appuyer sur des chiffres et un raisonnement relève du…', ['Pathos', 'Logos', 'Ethos', 'Chiasme'], 1, 'Le logos est la preuve par la raison : données, logique, exemples vérifiables.'],
            ['Quelle étape de la rhétorique consiste à ordonner les arguments ?', ['Inventio', 'Dispositio', 'Elocutio', 'Actio'], 1, 'La dispositio est l’art de la composition, de la mise en ordre du discours.'],
            ['L’actio désigne…', ['La recherche des arguments', 'Le choix des mots', 'La voix, le regard et les gestes', 'La mémorisation'], 2, 'L’actio est la mise en œuvre physique du discours devant le public.'],
            ['« Il faut manger pour vivre et non vivre pour manger » est un exemple de…', ['Anaphore', 'Chiasme', 'Litote', 'Hyperbole'], 1, 'Les termes manger et vivre sont repris en ordre inversé : c’est un chiasme.'],
            ['Répéter le même mot en tête de plusieurs phrases successives est…', ['Une anaphore', 'Une antithèse', 'Une prétérition', 'Une gradation'], 0, 'L’anaphore crée un rythme martelé par la reprise en début de phrase.'],
            ['À quoi sert la réfutation dans un discours argumenté ?', ['À répéter la thèse', 'À anticiper l’objection adverse et y répondre', 'À remercier le jury', 'À citer un auteur célèbre'], 1, 'La réfutation montre que l’orateur a compris le débat et neutralise l’argument contraire.'],
            ['Dans quel ordre présente-t-on souvent les arguments ?', ['Du plus fort au plus faible', 'Du plus faible au plus fort', 'Au hasard', 'Par ordre alphabétique'], 1, 'Finir sur l’argument le plus fort laisse au jury la meilleure impression avant la chute.'],
            ['Apprendre son discours mot à mot est la meilleure préparation à un concours d’éloquence.', ['Vrai', 'Faux'], 1, 'Le par-cœur intégral rend rigide et fait perdre le fil au moindre trou ; on préfère des fiches de mots clés.'],
            ['« Je ne parlerai pas de ses échecs répétés » est un exemple de…', ['Prétérition', 'Chiasme', 'Anaphore', 'Métaphore'], 0, 'La prétérition consiste à annoncer qu’on ne dira pas une chose tout en la disant.'],
            ['Un discours fondé uniquement sur l’émotion risque surtout de paraître…', ['Trop technique', 'Manipulateur', 'Trop court', 'Trop chiffré'], 1, 'Le pathos seul, sans preuves ni crédibilité, est perçu comme une tentative de manipulation.'],
            ['Les règles de durée et de tirage du camp sont identiques dans tous les concours d’éloquence.', ['Vrai', 'Faux'], 1, 'Chaque concours a son règlement : durée, format et modalités varient et doivent être vérifiés.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Business & advertising english / Communication skills',
          axe: 'Management, savoir-être et leadership — 3e année',
          lecon: {
            titre: 'Advertising English : slogans, claims et copywriting',
            cours: `Les grandes campagnes des marques de sport sont souvent conçues en anglais, puis adaptées à chaque marché. En troisième année, il ne s’agit plus seulement de se présenter en anglais, mais de **lire, écrire et défendre un message publicitaire** dans cette langue : un brief d’agence, un claim, un post, une présentation à un partenaire étranger.

## The vocabulary of advertising
Quelques termes reviennent dans tout échange avec une agence ou une marque internationale.

| English term | Sens | Exemple d’usage |
| Brief | Cahier des charges de la campagne | The client sent the creative brief on Monday |
| Tagline / slogan | Signature durable de la marque | Nike’s tagline is Just Do It |
| Claim | Promesse précise d’un produit | Our new shoe is 10 % lighter |
| Tone of voice | Personnalité de la marque dans ses mots | Bold, playful, inclusive |
| Call to action (CTA) | Invitation à agir | Shop now, Sign up today |
| Target audience | Cible de la campagne | Young urban runners |
| Copy / copywriter | Texte publicitaire / son rédacteur | The copy needs to be shorter |

Distinguer **tagline** et **claim** est essentiel : la tagline porte l’esprit de la marque sur des années (*Just Do It* depuis 1988, *Impossible is Nothing* pour adidas à partir de 2004), le claim porte une promesse produit qui doit pouvoir être **prouvée**.

!> Un claim chiffré non démontrable (« the fastest shoe ever ») expose la marque à des accusations de publicité trompeuse. On ne promet que ce que l’on peut justifier.

## Copywriting : écrire pour vendre
Le copywriting en anglais privilégie des phrases **courtes**, des **verbes à l’impératif** et la **deuxième personne** (*you*). Deux structures servent de squelette :
- **AIDA** : *Attention, Interest, Desire, Action*.
- **PAS** : *Problem, Agitate, Solve*. On pose un problème du lecteur, on en souligne l’inconfort, on apporte la solution.

La règle d’or : parler de **benefits** plutôt que de **features**. *Features* = ce que le produit a (« carbon plate »). *Benefits* = ce que le client y gagne (« run faster with less effort »).

> Features tell, benefits sell : le client n’achète pas une caractéristique, il achète ce qu’elle change pour lui.

## Tone of voice
Le **tone of voice** se définit souvent par trois adjectifs et des règles d’écriture : par exemple *bold, inclusive, energetic*, avec tutoiement, phrases courtes, pas de jargon technique. Il doit rester **cohérent** sur tous les points de contact : publicité, réseaux sociaux, service client.

## Communication skills
Au-delà de l’écrit, quelques compétences orales font la différence dans un environnement international.
- **Active listening** : reformuler (« So what you’re saying is… ») avant de répondre.
- **Elevator pitch** : présenter un projet en trente secondes, problème, solution, preuve, demande.
- **Polite disagreement** : « I see your point, however… », « Have you considered… ? »
- **Clarifying questions** : « Could you elaborate on… ? », « What would success look like for you? »

Expressions utiles en réunion : *to touch base* (faire un point), *a deadline* (une échéance), *a deliverable* (un livrable), *to sign off on* (valider).

## Cas pratique
Une agence fictive doit écrire en anglais la campagne de lancement d’un ballon de football connecté pour une marque européenne. Le brief : *target audience* = joueurs amateurs de 16 à 25 ans ; le ballon mesure la vitesse de frappe et l’envoie sur une application.

**Analyse.** Feature : un capteur intégré. Benefit : progresser et se comparer à ses amis. Tone of voice proposé : *competitive, playful, social*.

**Recommandation (copy en structure PAS).**
- Problem : *You think your shot is powerful. Your friends disagree.*
- Agitate : *No proof, no bragging rights.*
- Solve : *Meet the smart ball that measures every strike. Track it. Share it. Beat it.*
- CTA : *Pre-order now.*
- Tagline de campagne : *Prove it.* Courte, impérative, au ton compétitif.
- Claim à vérifier avant diffusion : la précision de la mesure doit être documentée par des tests, sinon on reste sur un message qualitatif.`,
          },
          questions: [
            ['What is a tagline?', ['A price tag', 'A lasting signature that expresses the brand', 'A legal disclaimer', 'A product barcode'], 1, 'A tagline is the brand’s durable signature, such as Just Do It for Nike.'],
            ['Quelle différence entre un claim et une tagline ?', ['Aucune', 'Le claim est une promesse produit prouvable, la tagline une signature durable de marque', 'La tagline est toujours chiffrée', 'Le claim est réservé à la télévision'], 1, 'Le claim porte sur un produit et doit pouvoir être justifié ; la tagline exprime l’esprit de la marque.'],
            ['Which is a call to action?', ['Our brand was founded in 1949', 'Shop now', 'Made with recycled materials', 'Lightweight design'], 1, 'Shop now invites the reader to act immediately.'],
            ['Que signifie PAS en copywriting ?', ['Price, Audience, Sales', 'Problem, Agitate, Solve', 'Plan, Act, Share', 'Product, Advertising, Slogan'], 1, 'PAS pose un problème, en souligne l’inconfort puis apporte la solution.'],
            ['Which sentence describes a benefit rather than a feature?', ['The shoe has a carbon plate', 'The shirt is made of polyester', 'Run faster with less effort', 'The ball weighs 430 grams'], 2, 'A benefit expresses what the customer gains, not what the product contains.'],
            ['Le tone of voice d’une marque désigne…', ['Le volume sonore de ses publicités', 'La personnalité de la marque exprimée dans ses mots', 'La voix off de ses spots', 'Sa langue officielle'], 1, 'Le tone of voice fixe la manière dont la marque parle, de façon cohérente sur tous les canaux.'],
            ['Un claim chiffré peut être diffusé sans preuve s’il est accrocheur.', ['Vrai', 'Faux'], 1, 'Un claim non démontrable expose la marque à des accusations de publicité trompeuse.'],
            ['What does “to sign off on” mean in a meeting?', ['To leave the meeting', 'To approve or validate', 'To sign a contract with a player', 'To cancel a project'], 1, 'To sign off on a deliverable means to give final approval.'],
            ['Quelle phrase illustre l’écoute active ?', ['I disagree completely', 'So what you’re saying is…', 'Let me finish first', 'That’s not my job'], 1, 'Reformuler les propos de l’interlocuteur montre qu’on a compris avant de répondre.'],
            ['Which phrase is the most polite way to disagree?', ['You are wrong', 'That’s a bad idea', 'I see your point, however…', 'No way'], 2, 'I see your point, however acknowledges the other view before giving one’s own.'],
            ['Le copywriting publicitaire en anglais privilégie…', ['Les phrases longues et la voix passive', 'Les phrases courtes, l’impératif et le you', 'Le jargon technique', 'La troisième personne du pluriel'], 1, 'Des phrases courtes à l’impératif, adressées au lecteur, rendent le message direct et actionnable.'],
            ['Un elevator pitch doit présenter toute l’histoire de l’entreprise en détail.', ['Vrai', 'Faux'], 1, 'Le pitch d’ascenseur tient en une trentaine de secondes : problème, solution, preuve et demande.'],
          ],
        },
      ],
    },
  ],
}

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
