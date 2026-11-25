// ANGLAIS : LANGUE ET TRADUCTION — L1 LEA (licence de langues étrangères appliquées anglais-espagnol, 1re année).
// Matière `lea-anglais-langue`, classe « L1 lea ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-anglais-langue',
  nom: 'Anglais : langue et traduction',

  titreMigration: 'ANGLAIS LANGUE ET TRADUCTION L1 LEA — TEMPS, GROUPE NOMINAL, VERSION, THÈME (4 chapitres)',

  motif: `Contenu de la matière lea-anglais-langue de la licence LEA anglais-espagnol,
première année (classe « L1 lea »).

Quatre chapitres : les temps et les aspects ; le groupe nominal et les déterminants ; la version ;
le thème. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les temps et les aspects',
          axe: 'Anglais : langue et traduction — 1re année',
          lecon: {
            titre: 'Choisir le bon temps : le moment, mais aussi le point de vue',
            cours: `Le français choisit son temps d’abord selon le **moment** (passé, présent, futur). L’anglais ajoute un second critère, l’**aspect** : le locuteur présente-t-il l’action comme un **fait** (aspect simple), comme un **déroulement en cours** (aspect progressif, be + -ing) ou comme un **résultat présent d’une action passée** (aspect accompli, have + participe passé) ? C’est cette différence qui fait hésiter les étudiants en traduction.

## Le présent simple et le présent progressif
- **Présent simple** : habitudes, vérités générales, horaires. *The bank opens at 9.* (La banque ouvre à 9 h.) *Water boils at 100 °C.*
- **Présent progressif** : action en cours au moment où l’on parle, ou situation temporaire. *We are negotiating the price right now.* (Nous sommes en train de négocier le prix.)
- Les verbes d’état (**know, believe, like, want, own, belong, need**) ne se mettent normalement pas à la forme progressive : on dit *I know the answer*, jamais *I am knowing*.

## Le prétérit et le present perfect
C’est le couple le plus important du chapitre.

| Temps | Emploi | Repères | Exemple |
| Prétérit simple | Action terminée, située dans un passé daté ou datable | yesterday, last week, in 2020, two days ago | *We signed the contract last Monday.* |
| Present perfect | Lien avec le présent : résultat, expérience, durée qui continue | already, yet, ever, never, since, for, recently | *We have signed the contract.* (c’est fait, et cela compte maintenant) |

Règle d’or : **on n’emploie pas le present perfect avec une date ou un repère passé précis** (*Yesterday I have seen* est faux). Le français dit « j’ai vu » dans les deux cas : c’est le piège.

## Depuis, pendant, il y a
- **since** + point de départ (*since 2019, since Monday*), **for** + durée (*for three years*), **ago** + prétérit (*two years ago*).
- « Il habite à Lyon depuis 2019 » se traduit par un présent accompli : *He has lived in Lyon since 2019* (ou *has been living*). Le présent simple serait une faute, car l’action a commencé dans le passé et dure encore.

## Le past perfect et le past progressive
- **Past perfect** (had + participe passé) : action antérieure à une autre action passée. *By the time we arrived, the meeting had started.*
- **Past progressive** (was/were + -ing) : action en cours dans le passé, souvent interrompue par un prétérit. *She was working when the client arrived.* (Elle travaillait quand le client est arrivé.)

## Exprimer le futur
L’anglais n’a pas un futur unique.
- **will** : décision prise sur le moment, prévision, promesse. *The phone is ringing: I'll get it.*
- **be going to** : intention déjà formée ou prévision fondée sur un indice. *We are going to launch a new product.*
- **présent progressif** : projet arrangé. *I'm meeting the supplier tomorrow at 9.*
- Dans une subordonnée de temps ou de condition, **jamais de will après when, as soon as, if** : *Call me as soon as she arrives.*

## Cas pratique
*Consigne.* Traduire en anglais, en justifiant chaque temps : « Nous travaillons avec cette société depuis 2020. Hier, quand le directeur est arrivé, nous discutions déjà du budget. Dès que nous aurons signé, nous livrerons la commande. »

*Corrigé commenté.* « We have worked (ou have been working) with this company since 2020. » : action commencée dans le passé et toujours vraie, donc present perfect avec *since*. « Yesterday, when the manager arrived, we were already discussing the budget. » : *yesterday* impose un temps du passé ; la discussion était en cours, donc past progressive, interrompue par le prétérit *arrived*. « As soon as we have signed, we will deliver the order. » : après *as soon as*, on emploie un temps du présent (ici le present perfect) et non un futur.

*Bilan.* Trois questions guident le choix : l’action est-elle datée ? est-elle en cours ? a-t-elle un lien avec le présent ?`,
          },
          questions: [
            ['Quelle phrase est correcte ? « Elle habite à Lyon depuis 2019. »', ['She lives in Lyon since 2019.', 'She has lived in Lyon since 2019.', 'She lived in Lyon since 2019.', 'She is living in Lyon since 2019.'], 1, 'L’action commence dans le passé et se poursuit : present perfect avec since.'],
            ['Complétez : We ... the contract last Monday.', ['signed', 'have signed', 'have been signing', 'sign'], 0, 'Last Monday est un repère passé précis : prétérit.'],
            ['Quelle traduction convient à « Il pleut depuis ce matin » ?', ['It rains since this morning.', 'It is raining since this morning.', 'It has been raining since this morning.', 'It rained since this morning.'], 2, 'Une action commencée dans le passé et toujours en cours donne have been + -ing, avec since.'],
            ['Complétez : I have worked here ... three years.', ['since', 'for', 'ago', 'during since'], 1, 'For introduit une durée, since un point de départ.'],
            ['Quel verbe ne s’emploie normalement pas à la forme progressive ?', ['work', 'run', 'know', 'wait'], 2, 'Know est un verbe d’état : on dit I know, pas I am knowing.'],
            ['Complétez : By the time we arrived, the meeting ...', ['has started', 'had started', 'starts', 'was start'], 1, 'Action antérieure à une autre action passée : past perfect.'],
            ['Le téléphone sonne. Quelle réaction exprime une décision prise sur le moment ?', ['I\'m going to get it.', 'I\'ll get it.', 'I get it.', 'I\'m getting it tomorrow.'], 1, 'Will exprime une décision spontanée, prise au moment de parler.'],
            ["Quelle phrase exprime un rendez-vous déjà arrangé ?", ["I meet the supplier tomorrow.", "I'm meeting the supplier tomorrow at 9.", "I will have met the supplier.", "I met the supplier tomorrow."], 1, 'Le présent progressif exprime un projet arrangé.'],
            ['« Yesterday I have seen the report » est une phrase correcte.', ['Vrai', 'Faux'], 1, 'Avec un repère passé précis comme yesterday, on emploie le prétérit : I saw the report.'],
            ['Complétez : They launched the product two years ...', ['ago', 'since', 'for', 'before to'], 0, 'Ago se place après la durée et s’emploie avec le prétérit.'],
            ['Complétez : Call me as soon as she ...', ['will arrive', 'arrives', 'is going to arrive', 'would arrive'], 1, 'Après as soon as, on emploie le présent et non will.'],
            ['Quelle traduction convient à « Elle travaillait quand le client est arrivé » ?', ['She worked when the client was arriving.', 'She was working when the client arrived.', 'She has worked when the client arrived.', 'She had been working when the client was arriving.'], 1, 'Action en cours (past progressive) interrompue par une action brève (prétérit).'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le groupe nominal et les déterminants',
          axe: 'Anglais : langue et traduction — 1re année',
          lecon: {
            titre: 'Article, quantité, ordre des adjectifs : bien construire le nom',
            cours: `Le **groupe nominal** (GN) est l’ensemble formé par un nom et ce qui l’entoure : déterminant, adjectifs, compléments. Beaucoup d’erreurs de traduction viennent d’un mauvais choix d’article ou d’un oubli du caractère **dénombrable** ou **indénombrable** du nom.

## Les articles
- **a / an** : article indéfini singulier, devant un nom dénombrable. *a contract, an invoice.* On choisit **an** devant un **son** de voyelle (*an hour*, car le h est muet ; mais *a university*, car on prononce « you »).
- **the** : article défini, quand le référent est connu ou unique. *The manager of the company.*
- **Article zéro** : on n’emploie rien devant un pluriel ou un indénombrable pris au sens général. *Prices are rising.* (Les prix augmentent.) *Information is power.* En français, l’article est presque toujours obligatoire : c’est ce qui piège en version comme en thème.

## Dénombrable ou indénombrable
Certains noms français pluriels sont **indénombrables en anglais** : *information, advice, news, furniture, luggage, equipment, progress, research, work*. Ils n’ont pas de pluriel et le verbe reste au singulier.
- *The news is good.* (Les nouvelles sont bonnes.)
- *I need some advice.* / *a piece of advice* (un conseil).
- *The equipment was expensive.*

## Les quantificateurs
| Sens | Dénombrable | Indénombrable |
| beaucoup | many (négation, question), a lot of | much (négation, question), a lot of |
| peu (assez pour compter) | a few | a little |
| peu (insuffisant) | few | little |
| un peu / quelques | some (affirmation) | some (affirmation) |
| aucun | not any / no | not any / no |

*We don't have much time and few customers.* (Nous n’avons pas beaucoup de temps et peu de clients.) *There is a little milk left.* On emploie **some** dans les phrases affirmatives et **any** dans les négations et les questions : *Do you have any questions?*

## Le possessif et le cas possessif
- Adjectifs possessifs : **my, your, his, her, its, our, their**, qui s’accordent avec le **possesseur** et non avec la chose : *Sarah and her brother* (le frère de Sarah), *John and his sister*.
- Le **génitif** *’s* s’emploie surtout pour les êtres animés : *the manager's office, the company's results*. Pour un objet : *the door of the room*. L’ordre est inversé par rapport au français : on dit *the director's report*, « le rapport du directeur ».

## L’ordre des adjectifs et les noms composés
L’adjectif est **invariable** et se place **avant** le nom : *a new red car*. Quand il y en a plusieurs, l’ordre habituel est : avis, taille, âge, forme, couleur, origine, matière. *A beautiful old Italian leather bag.*
Le français utilise « de » où l’anglais juxtapose deux noms, le premier jouant le rôle d’adjectif et restant **au singulier** : *a sales manager* (un directeur des ventes), *a ten-page report* (un rapport de dix pages, sans -s), *a two-year contract*.

## Cas pratique
*Consigne.* Corriger et expliquer : « The informations about the new equipments are very interesting. We need an advices from the sales' manager. »

*Corrigé commenté.* *Information* et *equipment* sont indénombrables : **The information about the new equipment is very interesting** (singulier, pas de -s, verbe au singulier). *Advice* est indénombrable : **We need some advice** ou **a piece of advice**. Le génitif d’un nom singulier s’écrit *sales manager's*, et *sales* est ici un nom composé : **the sales manager's opinion**. Enfin on peut proposer : **We need some advice from the sales manager.**

*Bilan.* Devant un nom, on se pose toujours deux questions : est-il dénombrable ? le sens est-il général ou précis (article zéro ou *the*) ?`,
          },
          questions: [
            ['Quelle phrase est correcte ?', ['The informations are useful.', 'The information is useful.', 'The information are useful.', 'The informations is useful.'], 1, 'Information est indénombrable : pas de pluriel, verbe au singulier.'],
            ['Quel article convient : « ... hour »?', ['a hour', 'an hour', 'the hour only', 'article zéro'], 1, 'Le h de hour est muet : on choisit an devant le son de voyelle.'],
            ['Quel article convient : « ... university »?', ['an university', 'a university', 'the university seulement', 'article zéro'], 1, 'University commence par le son « you », une consonne : a.'],
            ['Complétez : We don\'t have ... time.', ['many', 'much', 'a few', 'few'], 1, 'Time est indénombrable : much dans une négation.'],
            ['Complétez : There are ... customers left, so we can\'t close the shop yet.', ['a few', 'a little', 'much', 'any'], 0, 'Customers est dénombrable ; a few exprime « quelques ».'],
            ['Quelle est la traduction correcte de « un rapport de dix pages » ?', ['a ten-pages report', 'a ten-page report', 'a report of ten page', 'a ten pages’ report'], 1, 'Un nom composé employé comme adjectif reste au singulier.'],
            ['Complétez : Sarah and ... brother work in Paris.', ['his', 'her', 'their own sister', 'its'], 1, 'Le possessif s’accorde avec le possesseur féminin, Sarah.'],
            ['Quel est le bon ordre ?', ['a leather old Italian bag', 'an old Italian leather bag', 'an Italian old leather bag', 'a leather Italian old bag'], 1, 'Âge, origine, matière, puis le nom.'],
            ['Que signifie l’article zéro dans « Prices are rising » ?', ['On parle de prix précis', 'On parle des prix en général', 'La phrase est incorrecte', 'Le nom est indénombrable'], 1, 'Pas d’article devant un pluriel pris au sens général.'],
            ['« Advice » est un nom dénombrable.', ['Vrai', 'Faux'], 1, 'Advice est indénombrable : some advice, a piece of advice.'],
            ['Quelle traduction convient à « le bureau du directeur » ?', ['the office of manager', 'the manager\'s office', 'the manager office\'s', 'the office\'s manager'], 1, 'Un possesseur animé prend le génitif : the manager\'s office.'],
            ['Complétez : Do you have ... questions?', ['a lot', 'any', 'a little', 'much'], 1, 'Any s’emploie dans les questions et les négations avec un dénombrable.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La version : traduire vers le français',
          axe: 'Anglais : langue et traduction — 1re année',
          lecon: {
            titre: 'Comprendre avant de traduire : méthode et pièges de la version',
            cours: `La **version** consiste à traduire un texte anglais vers le **français**. Le but n’est pas de remplacer les mots un à un, mais de rendre le **sens** et le **ton** dans un français naturel. On traduit une **idée**, pas un mot : c’est le principe qui sépare la traduction du mot à mot, appelé aussi calque.

## La méthode en quatre temps
1. **Lire** tout le texte : de qui parle-t-on, où, quand, dans quel type de document (presse, courriel, rapport) ?
2. **Repérer** les difficultés : mots polysémiques, faux amis, structures sans équivalent direct (-ing, passif, phrasal verbs).
3. **Traduire** phrase après phrase, en veillant à la cohérence des temps et des termes.
4. **Relire** le français seul : sonne-t-il comme un texte écrit en français ?

## Les faux amis les plus fréquents
Un faux ami est un mot qui ressemble au français mais qui a un autre sens.
| Mot anglais | Sens réel | À ne pas confondre avec |
| actually | en fait, en réalité | actuellement (= currently) |
| eventually | finalement, à terme | éventuellement (= possibly) |
| to attend | assister à | attendre (= to wait for) |
| a library | une bibliothèque | une librairie (= a bookshop) |
| sensible | raisonnable, sensé | sensible (= sensitive) |
| to support | soutenir | supporter (= to stand) |
| a prejudice | un préjugé | un préjudice (= harm, damage) |
| a lecture | un cours magistral, une conférence | une lecture (= reading) |

*Actually, the company is currently losing money.* : « En fait, l’entreprise perd actuellement de l’argent. »

## Les procédés de traduction
- **Transposition** : changer la nature grammaticale d’un mot. *He swam across the river.* devient « Il a traversé la rivière à la nage » (le verbe de mouvement passe du verbe à la préposition).
- **Modulation** : changer de point de vue. *It's not far.* devient « C’est tout près ».
- **Étoffement** : le français a souvent besoin de plus de mots. *The company's turnover* : « le chiffre d’affaires de l’entreprise ».
- **Omission** : on supprime ce qui est redondant en français.

## Les structures piégeuses
- Le **gérondif et les formes en -ing** : *Having signed the contract, they left.* donne « Après avoir signé le contrat, ils sont partis ».
- Le **passif** est plus rare en français : on préfère le « on » ou la forme active. *The meeting was cancelled.* : « La réunion a été annulée » ou « On a annulé la réunion ».
- Les **phrasal verbs** : *to carry out* (mener à bien, effectuer), *to turn down* (refuser), *to set up* (créer, mettre en place), *to look into* (examiner).
- Le **prétérit** peut se rendre par un passé composé ou un passé simple selon le registre.

## Cas pratique
*Texte à traduire.* « Actually, the board eventually turned down the offer, as it was not sensible to take on more debt. »

*Proposition brute et défauts.* « Actuellement, le conseil a éventuellement tourné vers le bas l’offre, car ce n’était pas sensible de prendre plus de dette. » La phrase accumule les faux amis (actually, eventually, sensible) et une traduction littérale de *turned down*.

*Version corrigée.* « En réalité, le conseil d’administration a finalement rejeté l’offre, car il n’était pas raisonnable de s’endetter davantage. » *Actually* devient « en réalité », *eventually* « finalement », *turned down* « a rejeté », *sensible* « raisonnable », et *take on more debt* est condensé par transposition en « s’endetter davantage ».

*Bilan.* Un bon traducteur vérifie chaque mot ressemblant au français, s’éloigne du mot à mot lorsque la phrase l’exige et relit le texte pour qu’il soit fluide.`,
          },
          questions: [
            ['Que signifie l’adverbe anglais « actually » ?', ['actuellement', 'en fait, en réalité', 'activement', 'récemment'], 1, 'Actually est un faux ami : actuellement se dit currently.'],
            ['« Eventually » se traduit en français par…', ['éventuellement', 'finalement, à terme', 'rarement', 'peut-être'], 1, 'Eventually signifie « finalement » ; éventuellement se dit possibly.'],
            ['« To attend a meeting » signifie…', ['attendre une réunion', 'assister à une réunion', 'annuler une réunion', 'organiser une réunion'], 1, 'To attend = assister à ; attendre se dit to wait for.'],
            ['Que désigne « a library » ?', ['une librairie', 'une bibliothèque', 'une imprimerie', 'une maison d’édition'], 1, 'La librairie se dit bookshop (ou bookstore).'],
            ['« A sensible decision » est une décision…', ['sensible', 'raisonnable', 'sensationnelle', 'émotionnelle'], 1, 'Sensible = raisonnable ; sensible se dit sensitive.'],
            ['« To turn down an offer » signifie…', ['accepter une offre', 'rejeter une offre', 'améliorer une offre', 'baisser une offre'], 1, 'Turn down = refuser, rejeter.'],
            ['« A prejudice » se traduit par…', ['un préjudice', 'un préjugé', 'une préférence', 'un procès'], 1, 'Le préjudice se dit harm ou damage.'],
            ['Quel procédé consiste à changer la nature grammaticale d’un mot ?', ['La modulation', 'La transposition', 'L’omission', 'Le calque'], 1, 'La transposition change la classe grammaticale sans changer le sens.'],
            ['La traduction mot à mot (calque) est toujours la meilleure.', ['Vrai', 'Faux'], 1, 'On traduit le sens et le ton dans un français naturel.'],
            ['Quelle traduction de « The meeting was cancelled » est la plus naturelle ?', ['La réunion fut annulée par on', 'On a annulé la réunion', 'La réunion annulait', 'La réunion était annulante'], 1, 'Le français préfère le « on » ou l’actif au passif lourd.'],
            ['« To carry out a survey » signifie…', ['porter un sondage', 'mener une enquête', 'annuler un sondage', 'répondre à une enquête'], 1, 'Carry out = effectuer, mener à bien.'],
            ['Quelle est la première étape de la méthode de version ?', ['Rédiger la traduction finale', 'Lire tout le texte pour le comprendre', 'Chercher chaque mot au dictionnaire', 'Traduire la dernière phrase'], 1, 'On comprend le texte dans son ensemble avant de traduire.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Le thème : traduire vers l’anglais',
          axe: 'Anglais : langue et traduction — 1re année',
          lecon: {
            titre: 'Du français à l’anglais : éviter les calques et les erreurs de structure',
            cours: `Le **thème** consiste à traduire un texte **français vers l’anglais**. L’exercice est plus exigeant que la version : il faut produire un anglais **correct**, **idiomatique** et fidèle au sens. La règle est de ne jamais traduire mot à mot, car les deux langues ne découpent pas la réalité de la même façon.

## Le piège des temps
- « Il habite ici **depuis** dix ans » : *He has lived here for ten years*. Jamais de présent simple.
- « Je viens de terminer » : *I have just finished* (just + present perfect).
- « Quand il **arrivera**, je lui dirai » : *When he arrives, I will tell him* (pas de futur après when).
- « Il y a deux ans » : *two years ago*, avec le prétérit. Mais « il y a » au sens d’existence se dit *there is / there are*.

## Les prépositions et les verbes
Beaucoup de verbes ne se construisent pas comme en français.
| Français | Anglais | Remarque |
| attendre quelqu’un | to wait for someone | préposition obligatoire |
| écouter la radio | to listen to the radio | listen to |
| demander quelque chose à quelqu’un | to ask someone for something | construction différente |
| répondre à une lettre | to answer a letter | pas de préposition |
| assister à une réunion | to attend a meeting | pas de préposition |
| regarder | to look at / to watch | look at (fixe), watch (spectacle) |
| s’habituer à | to get used to + -ing | to est une préposition |

## L’expression de l’obligation et de la capacité
- « Il faut que… », « vous devez » : **must** (obligation ressentie par le locuteur), **have to** (obligation extérieure), **need to** (nécessité). *You have to sign here.* À la forme négative, **mustn't** exprime l’interdiction, alors que **don't have to** exprime l’absence d’obligation.
- « Il peut » : *he can* ; au passé, « il a pu » se dit *he was able to* ou *he managed to*.

## Les structures du français qui piègent
- Le pronom **on** se traduit selon le contexte : *you* (sens général), *they*, *we*, ou **un passif**. *On parle anglais ici* : *English is spoken here*.
- « Les gens » est un pluriel : *people are*, jamais *people is*.
- Les mots comme **information, conseil, travail, meuble** sont indénombrables : *some information, some advice*.
- Le participe présent français ne se traduit pas toujours par -ing : « en entrant » peut donner *when he came in*.
- L’ordre des mots en anglais est rigide : sujet, verbe, complément ; lieu avant temps : *We met in Paris last week*.

## Le registre et le style
Un thème réussi respecte le niveau de langue du texte : un courriel professionnel emploie *Please find attached…* (Veuillez trouver ci-joint…), *I would be grateful if…* (Je vous serais reconnaissant de…). On évite les contractions (*don't*) dans un écrit formel, mais on les accepte à l’oral.

## Cas pratique
*Texte à traduire.* « Les gens m’ont demandé des informations sur l’entreprise. Il y a deux semaines, j’ai répondu à leur lettre. Je viens de leur envoyer le contrat. »

*Proposition brute et défauts.* « The peoples asked me informations about the company. It has two weeks, I answered to their letter. I come to send them the contract. » Les erreurs sont nombreuses : *people* est déjà un pluriel, *information* est indénombrable, « il y a » temporel se dit *ago*, *answer* se construit sans préposition, et « venir de » se rend par *have just*.

*Version corrigée.* « People asked me for some information about the company. Two weeks ago, I answered their letter. I have just sent them the contract. » On note *asked me for information* (construction du verbe *ask*) et le présent accompli avec *just*.

*Bilan.* En thème, on vérifie systématiquement : les temps, les prépositions, le caractère dénombrable des noms et l’ordre des mots.`,
          },
          questions: [
            ['Quelle traduction convient à « Il habite ici depuis dix ans » ?', ['He lives here since ten years.', 'He has lived here for ten years.', 'He lived here for ten years ago.', 'He is living here ten years.'], 1, 'Durée qui se prolonge : present perfect avec for.'],
            ['Quelle traduction convient à « Je viens de terminer » ?', ['I come to finish.', 'I have just finished.', 'I just finishing.', 'I am coming from finishing.'], 1, 'Venir de se rend par have just + participe passé.'],
            ['« Attendre quelqu’un » se dit…', ['to wait someone', 'to wait for someone', 'to expect to someone', 'to await for someone'], 1, 'To wait for : la préposition est obligatoire.'],
            ['Quelle construction est correcte ?', ['to answer to a letter', 'to answer a letter', 'to answer at a letter', 'to answer of a letter'], 1, 'Answer se construit sans préposition devant son complément.'],
            ['Quelle phrase traduit « Vous n’avez pas besoin de signer » ?', ['You mustn\'t sign.', 'You don\'t have to sign.', 'You can\'t to sign.', 'You shouldn\'t to sign.'], 1, 'Don\'t have to exprime l’absence d’obligation ; mustn\'t exprime l’interdiction.'],
            ['Que traduit « Il y a deux ans » ?', ['there are two years', 'two years ago', 'since two years', 'for two years'], 1, 'Ago se place après la durée et s’emploie avec le prétérit.'],
            ['Comment traduire « On parle anglais ici » ?', ['One speak English here.', 'English is spoken here.', 'It speaks English here.', 'They is speaking English here.'], 1, 'Le « on » se rend souvent par un passif en anglais.'],
            ['Quelle phrase est correcte ?', ['People is happy.', 'People are happy.', 'Peoples are happy.', 'A people are happy.'], 1, 'People est un pluriel : people are.'],
            ['Quelle traduction de « Quand il arrivera, je lui dirai » est correcte ?', ['When he will arrive, I will tell him.', 'When he arrives, I will tell him.', 'When he arrived, I tell him.', 'When he would arrive, I tell him.'], 1, 'Pas de futur après when : présent dans la subordonnée.'],
            ['« You mustn\'t park here » signifie…', ['Vous n’êtes pas obligé de vous garer ici.', 'Il est interdit de se garer ici.', 'Vous ne pouvez pas vous garer ailleurs.', 'Vous devriez vous garer ici.'], 1, 'Mustn\'t exprime l’interdiction.'],
            ['Quelle formule d’un courriel formel traduit « Veuillez trouver ci-joint » ?', ['Look at this', 'Please find attached', 'Take the attached', 'Here you have'], 1, 'Please find attached est la formule professionnelle usuelle.'],
            ['Quel est l’ordre habituel lieu-temps ?', ['We met last week in Paris.', 'We met in Paris last week.', 'In Paris we met last week met.', 'Last week we in Paris met.'], 1, 'Le lieu précède généralement le temps en fin de phrase.'],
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
