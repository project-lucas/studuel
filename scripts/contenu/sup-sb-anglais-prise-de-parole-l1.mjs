// ANGLAIS ET PRISE DE PAROLE — L1 SPORT BUSINESS.
// Matière `sb-anglais-prise-de-parole`, classe « L1 sportbiz » (bachelor
// 1re année, école de commerce, Sport Business Program).
// Les deux titres de chapitre sont la clé en base : un titre modifié ici doit
// l’être aussi dans le cursus. Le premier chapitre garde son titre anglais.
//
// Le cours d’anglais est expliqué en français, exemples en anglais ; certaines
// questions sont posées en anglais, toutes les explications sont en français.

const brut = {
  slug: 'sb-anglais-prise-de-parole',
  nom: 'Anglais et prise de parole',

  titreMigration: 'ANGLAIS ET PRISE DE PAROLE — L1 SPORT BUSINESS (2 chapitres)',

  motif: `Module de contenu du supérieur : la matière sb-anglais-prise-de-parole du
bachelor Sport Business, première année (classe « L1 sportbiz »).

Deux chapitres : l’anglais professionnel du sport business (vocabulaire, e-mail,
faux amis, temps) et la prise de parole en public (structure, pitch, voix, trac,
supports, questions). Chaque chapitre : une leçon avec un cas pratique, et 12
questions.`,

  blocs: [
    {
      niveaux: ['L1 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Oral and Written English Skills',
          axe: 'Anglais et prise de parole — 1re année',
          lecon: {
            titre: 'L’anglais professionnel du sport business',
            cours: `Le sport business est un secteur **international** : droits de diffusion vendus dans le monde entier, sponsors mondiaux, joueurs et dirigeants de toutes nationalités. L’anglais y est la **langue de travail** des fédérations, des agences et des grandes marques. Ce chapitre réunit le vocabulaire clé, les règles de l’e-mail professionnel et les pièges les plus fréquents pour un francophone.

## Le vocabulaire du sport business
| English | Français | Exemple |
| Sponsorship | Parrainage, sponsoring | *The club signed a new sponsorship deal.* |
| Broadcasting rights | Droits de diffusion | *Broadcasting rights are the main revenue stream of many leagues.* |
| Revenue streams | Sources de revenus | *Ticketing, merchandising and sponsorship are key revenue streams.* |
| Merchandising | Produits dérivés | *Jersey sales boost merchandising income.* |
| Fan engagement | Engagement des supporters | *The app improves fan engagement.* |
| Ticketing | Billetterie | *Ticketing went fully digital this season.* |
| Stakeholder | Partie prenante | *Fans, sponsors and players are all stakeholders.* |

On parle aussi de *matchday revenue* (recettes les jours de match), de *naming rights* (droit de donner son nom à un stade) et de *endorsement* (contrat d’image d’un athlète avec une marque).

## L’e-mail professionnel
Un e-mail professionnel en anglais suit une structure stable :

1. **Objet** (*subject line*) court et précis : *Partnership proposal — Spring tournament*.
2. **Salutation** : *Dear Mr Smith* si l’on connaît le nom, *Dear Sir or Madam* sinon.
3. **But du message** dès la première phrase : *I am writing to propose…*
4. **Corps** : un paragraphe par idée.
5. **Appel à l’action** : *Could you let me know by Friday?*
6. **Formule de clôture** : *Yours sincerely* (nom connu) ou *Yours faithfully* (nom inconnu) en anglais britannique formel ; *Best regards* ou *Kind regards* dans un registre courant.

Le **registre formel** évite les contractions (*I am* plutôt que *I’m*) et les formules familières (*Hi guys*). Pour rester poli, on préfère les tournures indirectes : *Would it be possible to…?* plutôt que *Send me…*

## Les connecteurs logiques
Les **connecteurs** structurent le discours écrit comme oral.

- Ajouter : *moreover, furthermore, in addition*.
- Opposer : *however, whereas, although*.
- Conclure ou déduire : *therefore, as a result, consequently*.
- Illustrer : *for instance, for example, such as*.

## Les faux amis
Un **faux ami** ressemble à un mot français mais n’a pas le même sens.

| Mot anglais | Sens réel | Ne veut PAS dire |
| *Actually* | En fait | Actuellement (*currently*) |
| *Eventually* | Finalement, à terme | Éventuellement (*possibly*) |
| *Sensible* | Raisonnable, sensé | Sensible (*sensitive*) |
| *Library* | Bibliothèque | Librairie (*bookshop*) |
| *To attend* | Assister à | Attendre (*to wait*) |

!> Écrire *Actually, the club has 20,000 members* pour dire « actuellement ». Le lecteur comprend « en fait » ; il fallait *currently* ou *at present*.

## Present perfect ou past simple ?
Le **past simple** décrit une action **terminée à un moment précis du passé** : *The club signed the deal in 2023.* Le **present perfect** (*have* + participe passé) relie le passé au présent, sans date précise : *The club has signed a new deal* (le résultat compte aujourd’hui), ou une période non terminée : *We have sold 5,000 tickets this week.*

> Une date ou un marqueur passé précis (*yesterday, last year, in 2023, ago*) appelle le past simple ; *since, for, already, yet, ever, never* accompagnent souvent le present perfect.

= Past simple : action datée, terminée. Present perfect : lien avec le présent.

## Cas pratique
**Situation** : stagiaire dans un club de basket, tu dois écrire à une marque américaine de boissons pour lui proposer un partenariat sur un tournoi jeunes.

**Analyse** : un premier jet commence par *Hi*, utilise *actually* pour dire « actuellement » et ne précise pas ce qui est attendu du destinataire. Le message paraît familier et confus.

**Recommandation** : objet clair (*Sponsorship opportunity — Youth tournament*), *Dear Ms Johnson*, but annoncé dès la première ligne (*I am writing to propose a sponsorship partnership*), deux paragraphes (visibilité offerte, public touché) reliés par *moreover*, *currently* au lieu de *actually*, une demande précise (*Would you be available for a call next week?*) et *Kind regards* pour conclure.`,
          },
          questions: [
            ['What does « broadcasting rights » mean?', ['Droits de diffusion', 'Droits d’auteur', 'Droits des supporters', 'Droits d’entrée au stade'], 0, 'Broadcasting rights sont les droits de retransmettre une compétition.'],
            ['Que signifie « merchandising » dans le sport business ?', ['La vente de billets', 'Les produits dérivés', 'Le recrutement de joueurs', 'La gestion du stade'], 1, 'Le merchandising regroupe maillots, écharpes et autres produits dérivés.'],
            ['Que signifie « revenue streams » ?', ['Des flux vidéo', 'Des sources de revenus', 'Des dépenses fixes', 'Des retransmissions en direct'], 1, 'Revenue streams désigne les différentes sources de revenus d’une organisation.'],
            ['Quelle est la traduction correcte de « actually » ?', ['Actuellement', 'En fait', 'Finalement', 'Éventuellement'], 1, 'Actually est un faux ami : il signifie « en fait » ; « actuellement » se dit currently.'],
            ['« Eventually » signifie « éventuellement ».', ['Vrai', 'Faux'], 1, 'Eventually signifie « finalement, à terme » ; « éventuellement » se dit possibly.'],
            ['What does « sensible » mean in English?', ['Sensible, émotif', 'Raisonnable, sensé', 'Visible', 'Rapide'], 1, 'Sensible veut dire raisonnable ; « sensible » au sens d’émotif se dit sensitive.'],
            ['Which closing is correct in a formal British e-mail that starts with « Dear Sir or Madam »?', ['Yours faithfully', 'Cheers', 'See you', 'Love'], 0, 'Quand on ignore le nom du destinataire, la formule formelle britannique est Yours faithfully.'],
            ['Choose the correct sentence about a deal signed in 2023.', ['The club has signed the deal in 2023.', 'The club signed the deal in 2023.', 'The club have sign the deal in 2023.', 'The club is signing the deal in 2023 ago.'], 1, 'Une date précise et terminée (in 2023) appelle le past simple.'],
            ['Choose the correct sentence about ticket sales since Monday.', ['We sold 5,000 tickets since Monday.', 'We have sold 5,000 tickets since Monday.', 'We sell 5,000 tickets since Monday.', 'We are sold 5,000 tickets since Monday.'], 1, 'Since indique une période qui dure jusqu’à maintenant : present perfect.'],
            ['Quel connecteur exprime une opposition ?', ['Moreover', 'However', 'Therefore', 'For instance'], 1, 'However introduit une opposition ; moreover ajoute, therefore conclut.'],
            ['Dans un e-mail formel, il est préférable d’éviter les contractions comme « I’m ».', ['Vrai', 'Faux'], 0, 'Le registre formel privilégie les formes complètes : I am, do not.'],
            ['What is a « stakeholder »?', ['Un actionnaire uniquement', 'Une partie prenante', 'Un parieur sportif', 'Un gardien de but'], 1, 'Un stakeholder est toute personne ou organisation concernée par l’activité : fans, sponsors, joueurs, collectivités.'],
          ],
        },
        // ---------------------------------------------------------------- 2
        {
          titre: 'Prise de parole en public',
          axe: 'Anglais et prise de parole — 1re année',
          lecon: {
            titre: 'Convaincre à l’oral',
            cours: `Présenter un projet à un sponsor, défendre un budget devant un comité de direction, pitcher une start-up devant des investisseurs, animer une conférence de presse : dans le sport business, **parler en public fait partie du métier**. La bonne nouvelle, c’est que l’aisance à l’oral **s’apprend** : elle repose sur une préparation méthodique et sur l’entraînement, bien plus que sur un talent inné.

## Préparer : public, objectif, message
Avant d’écrire une seule diapositive, trois questions :

1. **Qui m’écoute ?** Un comité financier attend des chiffres, des supporters attendent de l’émotion.
2. **Quel est mon objectif ?** Informer, convaincre, faire agir : obtenir un rendez-vous, un budget, une signature.
3. **Quel est mon message clé ?** Une phrase que le public doit retenir s’il ne retient qu’une chose.

> Si tu ne peux pas résumer ton intervention en une phrase, ton public ne le pourra pas non plus.

## Structurer : accroche, plan, conclusion
Une intervention efficace suit une structure lisible.

~ Accroche → Annonce du plan → Développement → Conclusion → Appel à l’action

L’**accroche** capte l’attention dans les premières secondes : une question, un chiffre frappant, une anecdote, une image. L’**annonce du plan** rassure l’auditoire : il sait où on l’emmène. Le **développement** tient en **deux ou trois idées** principales, chacune illustrée par un exemple. La **conclusion** reprend le message clé et se termine par un **appel à l’action** clair : ce que le public doit faire ensuite.

## Le pitch
Le **pitch** est une présentation courte et persuasive d’un projet. L’**elevator pitch** doit tenir le temps d’un trajet en ascenseur, soit environ **trente secondes à une minute**. Il répond à quelques questions simples : quel problème, quelle solution, pour qui, pourquoi nous, et qu’attend-on de l’interlocuteur.

## La voix, le regard et la posture
| Levier | Bonne pratique | À éviter |
| Voix | Débit posé, pauses, variations de ton | Parler vite et sur un ton monotone |
| Regard | Balayer la salle, regarder des personnes précises | Fixer ses notes ou l’écran |
| Posture | Ancrage stable sur les deux pieds, épaules ouvertes | Se balancer, croiser les bras |
| Gestes | Gestes ouverts qui accompagnent la parole | Mains dans les poches, stylo tripoté |

Le **silence** est un outil : une pause après une idée forte lui laisse le temps d’être comprise.

!> Invoquer la « règle des 7-38-55 » pour affirmer que les mots ne comptent que pour 7 % d’un message. Les travaux d’Albert Mehrabian portaient sur l’expression de sentiments dans des situations très particulières ; ils ne s’appliquent pas à une présentation, où le fond reste essentiel.

## Gérer le trac
Le **trac** est une réaction normale de stress, ressentie même par des orateurs expérimentés ; il peut même améliorer la concentration. Pour le maîtriser :

- **Répéter à voix haute**, si possible debout et chronométré, plusieurs fois.
- Pratiquer la **respiration abdominale** lente avant de prendre la parole.
- **Connaître parfaitement ses premières phrases** : le trac est maximal au début.
- Arriver en avance pour repérer la salle et tester le matériel.

## Supports visuels et questions-réponses
Les **diapositives** soutiennent l’orateur, elles ne le remplacent pas : **une idée par diapositive**, peu de texte, des visuels lisibles et des chiffres mis en valeur. L’orateur ne lit jamais ses slides.

Pendant les **questions-réponses**, on écoute la question jusqu’au bout, on la **reformule** pour s’assurer de l’avoir comprise, on répond brièvement, puis on vérifie que la réponse convient. Si on ne sait pas, on le dit honnêtement et on s’engage à revenir vers la personne.

## Cas pratique
**Situation** : tu dois présenter en cinq minutes, devant le directeur marketing d’une banque régionale, un projet de partenariat pour un club de volley.

**Analyse** : le directeur reçoit beaucoup de sollicitations et raisonne en retour sur investissement. Une présentation centrée sur l’histoire du club, avec vingt diapositives chargées, le perdrait.

**Recommandation** : ouvrir sur un chiffre fort (l’affluence moyenne, l’audience des réseaux du club), annoncer un plan en trois points (visibilité, public touché, activations proposées), limiter le support à six ou sept diapositives visuelles, conclure par une demande précise (un second rendez-vous pour chiffrer l’offre) et préparer à l’avance les réponses aux questions probables sur le coût et la mesure des résultats.`,
          },
          questions: [
            ['Quelle est la première étape de la préparation d’une prise de parole ?', ['Choisir la police des diapositives', 'Identifier son public, son objectif et son message clé', 'Apprendre tout le texte par cœur', 'Réserver la salle la plus grande'], 1, 'Tout découle de qui écoute, de ce qu’on veut obtenir et de ce qu’on veut faire retenir.'],
            ['À quoi sert l’accroche ?', ['À remercier les organisateurs', 'À capter l’attention dès les premières secondes', 'À présenter la bibliographie', 'À répondre aux questions'], 1, 'Question, chiffre ou anecdote : l’accroche donne envie d’écouter la suite.'],
            ['Combien d’idées principales est-il conseillé de développer dans une intervention courte ?', ['Deux ou trois', 'Une dizaine', 'Aucune', 'Autant que possible'], 0, 'Deux ou trois idées illustrées restent mémorisables pour le public.'],
            ['Par quoi doit se terminer une présentation persuasive ?', ['Par une blague', 'Par un appel à l’action clair', 'Par la liste des sources', 'Par une nouvelle idée'], 1, 'La conclusion dit au public ce qu’il doit faire ensuite.'],
            ['Combien de temps dure environ un elevator pitch ?', ['Trente secondes à une minute', 'Dix minutes', 'Une demi-heure', 'Une heure'], 0, 'Il doit tenir le temps d’un trajet en ascenseur.'],
            ['Le trac disparaît complètement chez les orateurs expérimentés.', ['Vrai', 'Faux'], 1, 'Même les orateurs aguerris le ressentent ; ils ont appris à le canaliser.'],
            ['Quel moment de l’intervention concentre le plus de trac ?', ['Le début', 'Le milieu', 'La fin', 'Les questions'], 0, 'Le trac est maximal au début : d’où l’intérêt de connaître parfaitement ses premières phrases.'],
            ['Quelle est la bonne pratique pour les diapositives ?', ['Les lire mot à mot', 'Une idée par diapositive, peu de texte', 'Le plus de texte possible', 'Changer de police à chaque diapositive'], 1, 'La diapositive soutient l’orateur sans le remplacer.'],
            ['Pendant les questions-réponses, pourquoi reformuler la question ?', ['Pour gagner du temps sans répondre', 'Pour s’assurer de l’avoir comprise et que toute la salle l’entende', 'Pour corriger la personne', 'Pour changer de sujet'], 1, 'La reformulation vérifie la compréhension et associe toute l’assistance.'],
            ['La « règle des 7-38-55 » prouve que le contenu d’une présentation ne compte que pour 7 %.', ['Vrai', 'Faux'], 1, 'Les travaux de Mehrabian portaient sur l’expression de sentiments et ne s’appliquent pas à une présentation.'],
            ['Quelle posture transmet de l’assurance ?', ['Bras croisés', 'Ancrage stable sur les deux pieds, épaules ouvertes', 'Mains dans les poches', 'Se balancer d’un pied sur l’autre'], 1, 'Une posture stable et ouverte inspire confiance.'],
            ['Que faire si l’on ne connaît pas la réponse à une question ?', ['Inventer une réponse plausible', 'Le dire honnêtement et proposer de revenir vers la personne', 'Ignorer la question', 'Mettre fin à la présentation'], 1, 'L’honnêteté préserve la crédibilité, et l’engagement à répondre montre le sérieux.'],
          ],
        },
      ],
    },
  ],
}

// Les bonnes réponses des QCM à quatre options sont réparties par une rotation
// déterministe (position de la question + rang du chapitre) : la source garde la
// lecture naturelle, le quiz sert des positions variées. Les UUID de questions ne
// dépendent ni des options ni de leur ordre. Les vrai/faux restent inchangés.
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
