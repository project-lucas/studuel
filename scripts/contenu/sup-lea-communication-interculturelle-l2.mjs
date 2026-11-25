// COMMUNICATION ET OUTILS PROFESSIONNELS — L2 LEA (licence LEA anglais-espagnol, 2e année).
// Matière `lea-communication-interculturelle`, classe « L2 lea ». Les trois titres de chapitres sont la clé
// en base : un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-communication-interculturelle',
  nom: 'Communication et outils professionnels',

  titreMigration: 'COMMUNICATION ET OUTILS PROFESSIONNELS L2 LEA — COMMUNICATION D’ENTREPRISE, COMMUNICATION INTERCULTURELLE, PROJET PROFESSIONNEL ET CV (3 chapitres)',

  motif: `Contenu de la matière lea-communication-interculturelle de la licence LEA anglais-espagnol,
deuxième année (classe « L2 lea »).

Trois chapitres : la communication d’entreprise ; la communication interculturelle ; le projet
professionnel et le CV en langue étrangère. Chaque chapitre : une leçon rédigée au niveau L2, terminée
par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La communication d’entreprise',
          axe: 'Communication et outils professionnels — 2e année',
          lecon: {
            titre: 'Communication interne, externe et de crise : méthode et outils',
            cours: `La **communication d’entreprise** est l’ensemble des échanges d’informations, de messages et de signes que l’organisation produit pour ses publics. Elle construit l’**image**, soutient la **stratégie** et contribue à la **cohésion** interne.

## Le modèle de la communication
Le schéma de base comporte un **émetteur**, un **message**, un **canal**, un **récepteur** et un **code** commun. Roman Jakobson y ajoute le **contexte** ; on y ajoute le **bruit** (tout ce qui perturbe la réception) et le **feedback** (retour du récepteur). Une communication réussie suppose que le message soit compris comme prévu.

## Les types de communication
| Type | Cibles | Objectifs | Outils |
| **Interne** | salariés | informer, motiver, fédérer, faire partager la culture | intranet, lettre interne, réunions, séminaires |
| **Externe** | clients, partenaires, grand public | faire connaître, convaincre | site web, publicité, relations presse, réseaux sociaux |
| **Institutionnelle** (corporate) | tous publics | valoriser l’image de l’entreprise | rapport annuel, mécénat, communication sur les valeurs |
| **Commerciale** | clients | vendre | publicité, promotions, marketing direct |
| **Financière** | actionnaires, investisseurs | informer sur les résultats | rapport financier, assemblée générale |
| **De crise** | tous, médias | limiter les dégâts, garder la confiance | communiqué, cellule de crise |
On parle de **parties prenantes** (*stakeholders*) pour désigner tous ceux qui sont concernés par l’entreprise : salariés, clients, fournisseurs, actionnaires, riverains, pouvoirs publics.

## Le plan de communication
Il se construit en étapes :
1. **Diagnostic** : image actuelle, forces et faiblesses.
2. **Objectifs**, formulés si possible de façon **SMART** (spécifiques, mesurables, atteignables, réalistes, définis dans le temps).
3. **Cibles** et messages adaptés.
4. **Canaux** et outils.
5. **Budget** et calendrier.
6. **Évaluation** : indicateurs (notoriété, audience, engagement).

## Le communiqué de presse
Court (une page environ), il comprend un **titre** accrocheur, un **chapeau** résumant l’essentiel, un **corps** répondant aux questions « qui, quoi, quand, où, pourquoi, comment », une présentation de l’entreprise (parfois appelée « à propos ») et un **contact presse**. Le style est factuel et sans exagération.

## La communication de crise
Une crise (accident, rappel de produit, scandale, cyberattaque) menace la réputation. Les principes :
- **réactivité** : parler rapidement, avant que d’autres ne le fassent ;
- **transparence** : reconnaître les faits, ne pas mentir ;
- **cohérence** : un **porte-parole unique** et des messages concordants ;
- **empathie** envers les victimes ou les clients concernés ;
- **actions concrètes** annoncées et suivies.
Il faut une **cellule de crise** préparée à l’avance, ainsi qu’une surveillance des réseaux sociaux.

## Responsabilité sociale et authenticité
La **responsabilité sociétale des entreprises (RSE)** nourrit la communication. Le **greenwashing** consiste à se prétendre écologique sans preuve : il détruit la confiance et peut être sanctionné.

## Cas pratique
*Consigne.* Une entreprise alimentaire découvre un défaut de fabrication dans un lot de produits. Rédiger les grandes lignes d’une communication de crise.

*Corrigé commenté.* 1) **Cellule de crise** réunie immédiatement, un porte-parole désigné. 2) **Communiqué rapide** : nature du problème, lots concernés, risques éventuels, consigne donnée aux consommateurs (ne pas consommer, se faire rembourser). 3) **Canaux** : site, réseaux sociaux, distributeurs, presse, numéro d’appel. 4) **Message** : excuses, transparence, mesures correctives. 5) **Suivi** : informer régulièrement, puis tirer les leçons. La réactivité et l’honnêteté sont plus importantes que l’image parfaite.

*Bilan.* Distinguer communication interne et externe, structurer un plan de communication et connaître les règles de la communication de crise.`,
          },
          questions: [
            ['Que désigne le « bruit » dans le schéma de la communication ?', ['Tout ce qui perturbe la transmission ou la réception du message', 'Le volume sonore uniquement', 'Le contenu du message', 'Le code partagé'], 0, 'Le bruit est une perturbation physique, psychologique ou technique.'],
            ['Quelle communication s’adresse aux salariés ?', ['Interne', 'Financière', 'Commerciale', 'De crise externe'], 0, 'La communication interne vise l’information et l’adhésion des salariés.'],
            ['Que désigne le terme « parties prenantes » ?', ['Tous ceux qui sont concernés par l’activité de l’entreprise', 'Seulement les actionnaires', 'Seulement les clients', 'Les concurrents'], 0, 'Salariés, clients, fournisseurs, actionnaires, riverains, pouvoirs publics.'],
            ['Que signifie l’objectif SMART ?', ['Spécifique, mesurable, atteignable, réaliste, défini dans le temps', 'Simple, médiatique, agressif, rapide, total', 'Stratégique, moral, actuel, rentable, technique', 'Solide, motivant, adapté, rationnel, tenace'], 0, 'C’est une méthode pour formuler des objectifs vérifiables.'],
            ['Quelle est la première étape d’un plan de communication ?', ['Le diagnostic', 'Le budget', 'Le calendrier', 'L’évaluation'], 0, 'On analyse d’abord la situation et l’image actuelle.'],
            ['Dans un communiqué de presse, le chapeau est…', ['un résumé de l’essentiel en tête de texte', 'la signature', 'une photographie', 'le contact presse'], 0, 'Le chapeau donne l’information principale en quelques lignes.'],
            ['Quel principe est central en communication de crise ?', ['La réactivité et la transparence', 'Le silence', 'Le déni', 'La multiplication des porte-parole'], 0, 'Parler vite et honnêtement préserve la confiance.'],
            ['Pourquoi désigner un porte-parole unique ?', ['Pour garantir la cohérence des messages', 'Pour réduire les coûts', 'Pour éviter la presse', 'Pour retarder la communication'], 0, 'Plusieurs voix risquent de se contredire.'],
            ['Le greenwashing consiste à…', ['se prétendre écologique sans preuves suffisantes', 'planter des arbres', 'recycler ses déchets', 'publier un rapport financier'], 0, 'C’est un affichage environnemental trompeur.'],
            ['La communication financière s’adresse surtout…', ['aux actionnaires et investisseurs', 'aux salariés en formation', 'aux enfants', 'aux concurrents'], 0, 'Elle présente résultats et perspectives.'],
            ['Quel outil relève de la communication interne ?', ['L’intranet', 'Une affiche publicitaire', 'Une pub télévisée', 'Un prospectus'], 0, 'L’intranet est un réseau d’information interne à l’entreprise.'],
            ['Le feedback est…', ['le retour du récepteur vers l’émetteur', 'le canal', 'le code', 'le bruit'], 0, 'Le feedback permet d’ajuster la communication.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La communication interculturelle',
          axe: 'Communication et outils professionnels — 2e année',
          lecon: {
            titre: 'Comprendre les écarts culturels pour mieux travailler ensemble',
            cours: `La **communication interculturelle** étudie les échanges entre personnes de cultures différentes. En LEA, elle est essentielle : on négocie, traduit, vend et travaille avec des interlocuteurs anglophones et hispanophones dont les codes diffèrent. La **culture** est un ensemble de valeurs, de normes et de comportements partagés par un groupe.

## Les modèles de référence
**Edward T. Hall** (anthropologue) distingue :
- les cultures à **contexte fort** (*high context*), où l’essentiel est implicite et dépend de la relation, du ton et des silences (Japon, nombreux pays d’Amérique latine et du monde arabe) ;
- les cultures à **contexte faible** (*low context*), où l’on exprime tout explicitement dans les mots (États-Unis, Allemagne, Scandinavie).
Il distingue aussi le temps **monochronique** (une chose à la fois, ponctualité, planning strict) et **polychronique** (plusieurs activités en parallèle, flexibilité des horaires, priorité à la relation), ainsi que l’espace personnel (**proxémie**).

**Geert Hofstede** (1980 et suivants) propose des dimensions de comparaison :
| Dimension | Question |
| **Distance hiérarchique** | accepte-t-on que le pouvoir soit inégalement réparti ? |
| **Individualisme / collectivisme** | privilégie-t-on l’individu ou le groupe ? |
| **Masculinité / féminité** | valorise-t-on la compétition ou la qualité de vie et la coopération ? |
| **Contrôle de l’incertitude** | tolère-t-on l’ambiguïté ou préfère-t-on règles et sécurité ? |
| **Orientation à long terme** | valorise-t-on la persévérance et l’épargne ou la tradition et le court terme ? |
| **Indulgence / retenue** | accepte-t-on le plaisir et la liberté ou les contraint-on ? |
**Fons Trompenaars** et **Erin Meyer** (la « carte des cultures ») ajoutent des axes : communication, évaluation, persuasion, leadership, prise de décision, confiance, désaccord, rapport au temps.
Ces modèles décrivent des **tendances moyennes** : ils ne prédisent pas un individu.

## Exemples de différences en affaires
- **Feedback** : direct et franc dans certaines cultures, indirect et nuancé dans d’autres. Un « We'll think about it » peut signifier un refus poli.
- **Prise de décision** : consensus, hiérarchie ou décision individuelle.
- **Ponctualité** : rigide dans les cultures monochroniques, plus souple ailleurs.
- **Relation avant contrat** : dans beaucoup de pays d’Amérique latine, on construit d’abord la confiance personnelle ; dans les pays anglo-saxons, on passe plus vite à l’aspect contractuel.
- **Formules de politesse**, **titres**, **tutoiement / vouvoiement** (*tú / usted*).
- **Gestes, contact visuel, distance physique, cadeaux** : un geste neutre ici peut offenser ailleurs.

## Les pièges
- L’**ethnocentrisme** : juger les autres selon ses propres normes.
- Le **stéréotype** : généraliser à tous les membres d’un groupe.
- Les **malentendus linguistiques** : faux amis et traductions littérales.
- L’**humour** et les expressions idiomatiques, rarement traduisibles.

## Les compétences interculturelles
**Décentration** (prendre du recul sur ses propres références), **curiosité**, **empathie**, **écoute active**, **flexibilité**, reformulation, et **préparation** (se renseigner sur le pays avant une réunion).

## Cas pratique
*Consigne.* Une équipe française rencontre un client espagnol puis un client américain. Le premier a longuement parlé de la famille et du déjeuner avant d’aborder le contrat ; le second a immédiatement posé des questions précises sur les délais et les prix. Interpréter.

*Corrigé commenté.* Avec l’Espagnol, la relation personnelle précède l’affaire : le temps passé n’est pas du retard mais un **investissement de confiance**. Il serait maladroit de presser. Avec l’Américain, la communication est plus **explicite**, orientée vers le résultat et le temps : il faut répondre de façon précise, concise et chiffrée. Ces observations sont des **tendances** : il faut les vérifier en observant la personne réelle, sans stéréotyper.

*Bilan.* Retenir contexte fort et faible, monochronique et polychronique, les dimensions de Hofstede, et la règle d’or : observer, ne pas supposer.`,
          },
          questions: [
            ['Dans une culture à contexte fort…', ['l’essentiel est implicite et dépend de la relation', 'tout est dit explicitement', 'les contrats sont toujours écrits', 'la hiérarchie n’existe pas'], 0, 'Le sens passe par le contexte, le ton, les silences.'],
            ['Quel auteur a proposé la distinction contexte fort et faible ?', ['Edward T. Hall', 'Geert Hofstede', 'Henri Fayol', 'Max Weber'], 0, 'Hall est un anthropologue de la communication.'],
            ['Que décrit le temps polychronique ?', ['Plusieurs activités menées en parallèle avec des horaires flexibles', 'Une seule activité à la fois avec un planning strict', 'L’absence de temps', 'La ponctualité obligatoire'], 0, 'Le temps polychronique privilégie la relation sur le calendrier.'],
            ['Quelle dimension de Hofstede porte sur l’acceptation des inégalités de pouvoir ?', ['La distance hiérarchique', 'Le contrôle de l’incertitude', 'L’indulgence', 'L’individualisme'], 0, 'C’est le degré d’acceptation d’un pouvoir inégalement réparti.'],
            ['Quelle dimension oppose le groupe à l’individu ?', ['Individualisme / collectivisme', 'Masculinité / féminité', 'Court terme / long terme', 'Hygiène / motivation'], 0, 'Elle mesure la priorité donnée à l’individu ou au groupe.'],
            ['Que désigne l’ethnocentrisme ?', ['Juger les autres cultures selon les normes de la sienne', 'L’étude des ethnies', 'Une langue commune', 'Un accord commercial'], 0, 'C’est un biais qui freine la compréhension interculturelle.'],
            ['Les modèles de Hofstede décrivent…', ['des tendances moyennes, non des individus', 'le comportement exact de chaque personne', 'des lois absolues', 'uniquement des langues'], 0, 'Ils ne dispensent pas d’observer la personne réelle.'],
            ['Que veut souvent dire « We\'ll think about it » en contexte indirect ?', ['Un refus poli possible', 'Une acceptation certaine', 'Une insulte', 'Une demande de paiement'], 0, 'Dans les cultures indirectes, le refus est souvent atténué.'],
            ['Quelle compétence consiste à prendre du recul sur ses propres références ?', ['La décentration', 'L’imitation', 'Le calque', 'La concurrence'], 0, 'Se décentrer permet de comprendre l’autre point de vue.'],
            ['Dans beaucoup de pays d’Amérique latine, en affaires…', ['la relation de confiance précède souvent le contrat', 'le contrat précède toujours la relation', 'la relation est interdite', 'on ne négocie jamais'], 0, 'Les liens personnels sont un préalable fréquent à la négociation.'],
            ['Quel est le risque d’un stéréotype ?', ['Généraliser à tous les membres d’un groupe', 'Mieux préparer une réunion', 'Gagner du temps', 'Enrichir son vocabulaire'], 0, 'Un stéréotype fige l’individu dans une image.'],
            ['En Espagne et en Amérique latine, « tú » et « usted » illustrent…', ['des niveaux de formalité', 'des temps verbaux', 'des monnaies', 'des tarifs'], 0, 'Tú est familier, usted formel.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le projet professionnel et le CV en langue étrangère',
          axe: 'Communication et outils professionnels — 2e année',
          lecon: {
            titre: 'Construire son projet, rédiger CV et lettre en anglais et en espagnol',
            cours: `Le **projet professionnel** est l’objectif de carrière qu’on se donne et le chemin pour l’atteindre. En LEA, il se prépare tôt : stages, mobilité, choix de master, candidatures dans des entreprises françaises ou étrangères. Les outils clés sont le **CV**, la **lettre de motivation** et l’**entretien**, dans la langue du recruteur.

## Construire son projet
1. **Se connaître** : centres d’intérêt, valeurs, compétences (*hard skills* techniques et *soft skills* comportementales), réalisations.
2. **Explorer** les métiers et secteurs : commerce international, traduction, communication, logistique, import-export, ressources humaines, tourisme, enseignement.
3. **Définir** un objectif réaliste à court terme (stage, alternance, master) et à moyen terme.
4. **Passer à l’action** : réseau (anciens, enseignants, **LinkedIn**), stages, salons, mobilité internationale.
5. **Réévaluer** régulièrement.

## Le CV en anglais
En anglais, on distingue le **CV** (britannique et international, un peu plus détaillé) du **résumé** (américain, une page). Conventions :
- **Ordre antichronologique** : le plus récent d’abord.
- **Pas de photo, âge, situation familiale** : en Amérique du Nord et au Royaume-Uni, on évite ces mentions pour limiter les discriminations.
- Rubriques : *Personal details* (coordonnées), *Profile* ou *Summary*, *Work experience*, *Education*, *Skills*, *Languages*, *Interests*.
- **Verbes d’action au passé** pour une expérience terminée : *managed, developed, organised, negotiated, translated, increased*.
- **Résultats chiffrés** : *Increased online sales by 15 %*, *Managed a team of 4*, *Translated 80 pages of technical documents*.
- Orthographe cohérente : britannique (*organised*) ou américaine (*organized*).
- Longueur : une page (deux au maximum, avec plus d’expérience).

## Le vocabulaire utile
| Français | Anglais |
| stage | *internship* (États-Unis), *work placement* (Royaume-Uni) |
| alternance | *work-study programme*, *apprenticeship* |
| licence | *bachelor's degree* |
| master | *master's degree* |
| compétences informatiques | *IT skills* |
| langues : niveau courant | *fluent* |
| expérience | *experience* (indénombrable : *some experience*) |
Les niveaux de langue suivent le **Cadre européen commun de référence (CECRL)** : A1, A2, B1, B2, C1, C2. L’anglais *experience* est indénombrable.

## Le CV en espagnol
On l’appelle **currículum vitae** (CV). Rubriques : *Datos personales, Perfil profesional, Experiencia profesional, Formación académica, Idiomas, Informática, Otros datos de interés*. L’usage de la photo, du lieu de naissance et d’autres informations personnelles varie selon les pays et les entreprises ; mieux vaut se renseigner et rester sobre. On utilise des verbes comme *gestionar, desarrollar, coordinar, negociar, traducir*, au prétérit (*gestioné, desarrollé*), ou au présent pour un poste actuel.

## La lettre de motivation
En anglais : **cover letter** ou **letter of application**. Structure : en-tête, objet, formule d’appel (*Dear Ms Taylor,* ; si le destinataire est inconnu : *Dear Sir or Madam,*), accroche, motivation, atouts avec exemples, conclusion, formule de politesse. Au Royaume-Uni, on termine par *Yours sincerely,* si l’on connaît le nom, *Yours faithfully,* sinon ; aux États-Unis, *Sincerely,*. En espagnol : *Estimado señor / Estimada señora:* et *Atentamente,*.

## L’entretien
La méthode **STAR** structure les réponses : **S**ituation, **T**ask (tâche), **A**ction, **R**esult (résultat). Exemple : « Durant mon stage (S), je devais livrer un devis en 24 heures (T). J’ai coordonné les équipes et traduit les documents (A). Le client a signé (R). »

## Cas pratique
*Consigne.* Reformuler en anglais cette ligne de CV : « Stagiaire en commerce international : j’ai traité les commandes, traduit des documents et augmenté le chiffre d’affaires de 10 %. »

*Corrigé commenté.* « *International trade intern, Company X, June to August 2026. Processed customer orders, translated technical documents into Spanish and English, and contributed to a 10 % increase in sales.* » On emploie des **verbes d’action au passé**, on **chiffre** le résultat, on indique l’entreprise et les dates, et on évite le « je ». Le mot *internship* peut remplacer *intern* selon la rubrique.

*Bilan.* Un bon CV est clair, adapté au pays, orienté résultats et sans fautes ; la lettre explique la motivation ; l’entretien se prépare avec des exemples structurés.`,
          },
          questions: [
            ['Dans un CV anglais, l’ordre des expériences est…', ['antichronologique, le plus récent en premier', 'chronologique, le plus ancien en premier', 'alphabétique', 'aléatoire'], 0, 'On commence par l’expérience la plus récente.'],
            ['Pourquoi évite-t-on photo et âge sur un CV britannique ou américain ?', ['Pour limiter les risques de discrimination', 'Parce que c’est interdit aux étudiants', 'Parce qu’on manque de place', 'Pour faire plus joli'], 0, 'Ces informations ne sont pas attendues pour garantir l’égalité de traitement.'],
            ['Quel temps emploie-t-on pour décrire une expérience terminée ?', ['Le prétérit : managed, developed', 'Le futur', 'L’infinitif', 'Le présent progressif'], 0, 'Les verbes d’action sont au passé.'],
            ['Quelle formulation est la plus efficace ?', ['Increased online sales by 15 %', 'I was responsible for the sales', 'Worked on sales', 'Was in charge of various tasks'], 0, 'Un verbe d’action et un résultat chiffré valorisent l’expérience.'],
            ['Que signifie « internship » ?', ['stage', 'emploi à vie', 'licence', 'entretien'], 0, 'C’est le terme américain pour un stage.'],
            ['Que désigne le CECRL ?', ['Le Cadre européen commun de référence pour les langues', 'Un diplôme', 'Une loi', 'Un test de personnalité'], 0, 'Il définit les niveaux A1 à C2.'],
            ['Comment termine-t-on une lettre britannique adressée à « Dear Ms Taylor » ?', ['Yours sincerely,', 'Yours faithfully,', 'Love,', 'Regards from France'], 0, 'Yours sincerely si l’on connaît le nom, Yours faithfully pour Dear Sir or Madam.'],
            ['Que signifie la méthode STAR ?', ['Situation, tâche, action, résultat', 'Stage, travail, accord, retour', 'Salaire, temps, avantages, rémunération', 'Savoir, talent, ambition, réussite'], 0, 'Elle structure la réponse à une question d’entretien.'],
            ['En espagnol, que désigne « Experiencia profesional » ?', ['La rubrique des expériences de travail', 'La rubrique des loisirs', 'La rubrique des langues', 'La lettre de motivation'], 0, 'C’est la section où l’on liste les postes occupés.'],
            ['Quelle est la formule de politesse espagnole courante en fin de lettre formelle ?', ['Atentamente,', 'Hasta luego,', 'Chao,', 'Buenas noches,'], 0, 'Atentamente est une formule standard.'],
            ['« Experience » en anglais professionnel est…', ['indénombrable', 'toujours au pluriel', 'un verbe', 'un adjectif'], 0, 'On dit some experience, a lot of experience.'],
            ['Pourquoi chiffrer les résultats dans un CV ?', ['Pour rendre les réalisations concrètes et vérifiables', 'Parce que c’est obligatoire légalement', 'Pour allonger le CV', 'Pour éviter la lettre'], 0, 'Les chiffres rendent la contribution visible.'],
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
