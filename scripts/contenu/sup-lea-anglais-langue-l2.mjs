// ANGLAIS : LANGUE ET TRADUCTION — L2 LEA (licence de langues étrangères appliquées anglais-espagnol, 2e année).
// Matière `lea-anglais-langue`, classe « L2 lea ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-anglais-langue',
  nom: 'Anglais : langue et traduction',

  titreMigration: 'ANGLAIS LANGUE ET TRADUCTION L2 LEA — MODAUX, PASSIF ET CAUSATIFS, TRADUCTION ÉCONOMIQUE ET DE PRESSE, PHONÉTIQUE (4 chapitres)',

  motif: `Contenu de la matière lea-anglais-langue de la licence LEA anglais-espagnol,
deuxième année (classe « L2 lea »).

Quatre chapitres : les modaux ; le passif et les structures causatives ; la traduction économique et
de presse ; la phonétique et l’accentuation. Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les modaux',
          axe: 'Anglais : langue et traduction — 2e année',
          lecon: {
            titre: 'Les modaux : obligation, probabilité, hypothèse et reproche',
            cours: `Les **modaux** (can, could, may, might, must, shall, should, will, would) sont des auxiliaires qui expriment le point de vue du locuteur sur l’action : possibilité, obligation, probabilité, conseil. Ils n’ont ni -s à la troisième personne, ni infinitif, ni participe, et sont suivis de la **base verbale** sans *to* : *She can swim*, *He must leave*. Leur traduction en français est un exercice délicat, car un même modal a plusieurs valeurs selon le contexte.

## Deux grandes valeurs : radicale et épistémique
- **Valeur radicale** : le modal porte sur l’action elle-même (capacité, permission, obligation). *You must wear a helmet.* (Vous devez porter un casque.)
- **Valeur épistémique** : le modal porte sur le degré de certitude du locuteur. *He must be at the office.* (Il doit être au bureau : j’en suis presque sûr.)

## L’échelle de la probabilité
| Modal | Degré de certitude | Exemple | Traduction |
| must | quasi-certitude | *She must be tired.* | Elle doit être fatiguée. |
| will | forte probabilité | *That will be the postman.* | Ce doit être le facteur. |
| should | probabilité normale attendue | *The goods should arrive on Friday.* | Les marchandises devraient arriver vendredi. |
| may / might / could | simple possibilité | *It might rain.* | Il se pourrait qu’il pleuve. |
| can't | certitude négative | *He can't be serious.* | Il ne peut pas être sérieux. |

Attention : pour la déduction négative, on emploie **can't** (ou *couldn't*) et non *mustn't*. *You mustn't smoke here* exprime une interdiction.

## Obligation, absence d’obligation, conseil
- **must** : obligation ressentie par le locuteur ; **have to** : obligation extérieure (règlement, loi). *Employees have to wear a badge.*
- **mustn't** : interdiction ; **don't have to / needn't** : absence d’obligation. *You needn't come: it's optional.*
- **should / ought to** : conseil ou devoir moral. *You should check the figures.*
- **had better** : conseil pressant avec menace implicite. *You had better hurry.*
- **be supposed to** : obligation prévue ou convention. *The meeting is supposed to start at nine.*

## Modal et passé
Le modal suivi de **have + participe passé** parle du passé.
- *He must have forgotten.* : déduction sur le passé (Il a dû oublier).
- *He may / might have left.* : possibilité passée.
- *She can't have seen it.* : impossibilité déduite.
- *You should have called.* : reproche (Vous auriez dû appeler) ; *You shouldn't have said that.* (Vous n’auriez pas dû dire cela).
- *We needn't have hurried.* : on s’est dépêché pour rien.
- Pour la capacité passée ponctuelle, on emploie **was able to** ou **managed to**, non *could* : *He managed to sign the deal.*

## Could, would et l’hypothèse
- **would** exprime la conséquence d’une hypothèse (*If I had time, I would help*), l’habitude passée (*Every summer we would go to Spain*) et la politesse (*Would you mind...?*).
- **could** : capacité passée générale (*She could swim at five*), possibilité, requête polie (*Could you send me the file?*).
- **may** est plus formel que **can** pour la permission : *May I take a seat?*

## Cas pratique
*Consigne.* Traduire en anglais : « Le client aurait dû confirmer sa commande hier. Il a peut-être oublié. Il ne peut pas être absent, car son assistante vient de répondre : il doit être en réunion. Vous n’avez pas besoin de le rappeler ; vous devriez plutôt lui écrire. »

*Corrigé commenté.* « The customer should have confirmed his order yesterday. » : reproche sur le passé, *should have* + participe passé. « He may have forgotten. » : possibilité passée. « He can't be away, as his assistant has just answered: he must be in a meeting. » : *can't* pour la déduction négative, *must* pour la quasi-certitude. « You needn't call him again; you had better write to him. » : *needn't* pour l’absence d’obligation, *had better* ou *should* pour le conseil.

*Bilan.* Devant un modal, on se demande toujours : parle-t-il de l’action (permission, obligation) ou de la certitude du locuteur ? et vise-t-il le présent ou le passé ?`,
          },
          questions: [
            ['Quelle phrase exprime une interdiction ?', ['You needn\'t park here.', 'You mustn\'t park here.', 'You don\'t have to park here.', 'You may not need to park here.'], 1, 'Mustn\'t exprime l’interdiction ; needn\'t et don\'t have to expriment l’absence d’obligation.'],
            ['Que signifie « He must have forgotten » ?', ['Il doit oublier.', 'Il a dû oublier.', 'Il aurait dû oublier.', 'Il peut oublier.'], 1, 'Must have + participe passé exprime une déduction sur le passé.'],
            ['Quelle phrase traduit un reproche : « Vous auriez dû appeler » ?', ['You must call.', 'You should have called.', 'You can have called.', 'You would call.'], 1, 'Should have + participe passé exprime le reproche ou le regret.'],
            ['Quelle est la négation de la déduction « He must be serious » ?', ['He mustn\'t be serious.', 'He can\'t be serious.', 'He doesn\'t must be serious.', 'He shouldn\'t be serious.'], 1, 'La certitude négative se dit can\'t ; mustn\'t est une interdiction.'],
            ['Quelle formule exprime une obligation imposée par un règlement ?', ['You must', 'You have to', 'You may', 'You would'], 1, 'Have to exprime une obligation extérieure au locuteur.'],
            ['Complétez : We ... have hurried: the train was late.', ['mustn\'t', 'needn\'t', 'can\'t', 'shouldn\'t be'], 1, 'Needn\'t have + participe passé : on s’est dépêché inutilement.'],
            ['Comment dit-on « Il a réussi à signer le contrat » (réussite ponctuelle) ?', ['He could sign the contract.', 'He managed to sign the contract.', 'He might sign the contract.', 'He would sign the contract.'], 1, 'Pour une réussite ponctuelle au passé, on emploie was able to ou managed to.'],
            ['Quel modal exprime la politesse dans « ... you send me the file? »', ['Could', 'Must', 'Needn\'t', 'Ought'], 0, 'Could introduit une requête polie.'],
            ['Dans « The goods should arrive on Friday », should exprime…', ['une interdiction', 'une probabilité normale', 'un reproche', 'une capacité'], 1, 'Should au sens épistémique : ce qu’on s’attend à voir se produire.'],
            ['Un modal est suivi de « to » + infinitif.', ['Vrai', 'Faux'], 1, 'Les modaux sont suivis de la base verbale sans to (sauf ought to et have to).'],
            ['Quelle expression marque un conseil pressant avec menace implicite ?', ['had better', 'is able to', 'used to', 'is going to'], 0, 'You had better hurry sous-entend une conséquence fâcheuse.'],
            ['Quelle valeur a « would » dans « Every summer we would go to Spain » ?', ['La politesse', 'L’habitude passée', 'La certitude', 'L’interdiction'], 1, 'Would peut exprimer une habitude révolue.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le passif et les structures causatives',
          axe: 'Anglais : langue et traduction — 2e année',
          lecon: {
            titre: 'Passif, passifs particuliers et causatifs : have, get, make, let',
            cours: `Le **passif** anglais est beaucoup plus fréquent que le passif français, surtout dans l’écrit professionnel, la presse et le droit. Il permet de mettre en avant ce qui subit l’action ou de taire l’auteur. Une version vers le français exige souvent de le transformer, un thème d’y recourir.

## Formation du passif
Le passif se forme avec **be** conjugué au temps voulu + **participe passé**, et l’agent éventuel est introduit par **by**.
| Temps | Actif | Passif |
| Présent simple | *They sell cars.* | *Cars are sold.* |
| Prétérit | *They signed the contract.* | *The contract was signed.* |
| Present perfect | *They have cancelled the order.* | *The order has been cancelled.* |
| Futur | *They will deliver the goods.* | *The goods will be delivered.* |
| Modal | *You must sign it.* | *It must be signed.* |
| Progressif | *They are building a factory.* | *A factory is being built.* |

*The report was written by the finance team.* L’agent n’est exprimé que s’il est informatif.

## Les passifs particuliers
En anglais, le **complément d’objet indirect** peut devenir sujet du passif, ce qui est impossible en français.
- *She was given a raise.* (On lui a accordé une augmentation.) Actif : *They gave her a raise.*
- *He was offered the job.* (On lui a proposé le poste.)
- Les verbes à préposition gardent leur préposition : *The plan was approved of*, *She is being looked after*, *The proposal was turned down*.

Les verbes d’opinion et de déclaration ont un passif impersonnel : *He is said to be rich* (On dit qu’il est riche) ; *The company is expected to announce its results* (On s’attend à ce que l’entreprise annonce ses résultats) ; *It is believed that...*

## Traduire le passif
Le français évite le passif lourd. On le rend par :
- le pronom **on** : *English is spoken here* : « Ici, on parle anglais » ;
- une forme **pronominale** : *This product is sold in Spain* : « Ce produit se vend en Espagne » ;
- une **tournure active** : *He was told to wait* devient « On lui a dit d’attendre » ; en revanche le passif français reste naturel quand le sujet est le point de départ : *The firm was founded in 1998* : « L’entreprise a été fondée en 1998 ».

## Les structures causatives
Elles expriment qu’on fait faire quelque chose.
- **have + objet + participe passé** : faire faire par quelqu’un. *We had the contract translated.* (Nous avons fait traduire le contrat.) Elle peut aussi exprimer un événement subi : *He had his wallet stolen.* (On lui a volé son portefeuille.)
- **get + objet + participe passé** : même sens, plus familier. *I must get my car repaired.*
- **have + personne + base verbale** : *The manager had his assistant book a flight.*
- **get + personne + to + verbe** : *I got him to sign.* (Je l’ai convaincu de signer.)
- **make + personne + base verbale** : contrainte. *The delay made us cancel the meeting.* Au passif, *to* réapparaît : *We were made to wait.*
- **let + personne + base verbale** : permission. *She let me use her office.* ; pas de passif courant.

## Cas pratique
*Consigne.* Traduire en français puis réécrire en anglais avec un causatif : « The new regulation is expected to be adopted next year. Employees were given a training course. » ; « Nous avons fait réviser nos comptes par un expert. »

*Corrigé commenté.* « On s’attend à ce que le nouveau règlement soit adopté l’an prochain. Les salariés ont reçu une formation. » : le passif impersonnel (*is expected to*) donne une tournure en « on s’attend à ce que » ; *were given* se rend par une forme active, puisque le complément indirect devient sujet. En anglais : « We had our accounts audited by an expert. » : *have* + objet + participe passé ; l’agent *by an expert* est exprimé car il est informatif.

*Bilan.* En version, on déplace le passif vers un « on » ou un pronominal ; en thème, on pense au passif dès que l’agent est inconnu ou sans importance, et au causatif pour « faire faire ».`,
          },
          questions: [
            ['Quelle est la forme passive de « They have cancelled the order » ?', ['The order is cancelled.', 'The order has been cancelled.', 'The order was cancelled.', 'The order has cancelled.'], 1, 'Present perfect passif : has/have been + participe passé.'],
            ['Quelle phrase est un passif correct avec modal ?', ['It must sign.', 'It must be signed.', 'It must been signed.', 'It must being signed.'], 1, 'Modal + be + participe passé.'],
            ['« She was given a raise » est possible en anglais car…', ['le complément indirect peut devenir sujet du passif', 'le passif n’a pas de sujet', 'raise est indénombrable', 'given est un modal'], 0, 'L’anglais permet de passiver le complément d’objet indirect, contrairement au français.'],
            ['Comment traduire « English is spoken here » de façon naturelle ?', ['L’anglais est parlé ici.', 'Ici, on parle anglais.', 'Ici parle anglais.', 'Anglais être parlé ici.'], 1, 'Le français préfère le « on » au passif lourd.'],
            ['Quelle phrase signifie « Nous avons fait traduire le contrat » ?', ['We translated the contract.', 'We had the contract translated.', 'We made the contract translate.', 'We let the contract translated.'], 1, 'Have + objet + participe passé exprime le fait de faire faire.'],
            ['Quel causatif exprime la contrainte ?', ['let', 'make', 'have the report done', 'allow'], 1, 'Make + personne + base verbale : contraindre.'],
            ['Complétez : We were made ... wait.', ['wait', 'to', 'for', 'of'], 1, 'Au passif, le to de l’infinitif réapparaît après make.'],
            ['« He is said to be rich » signifie…', ['Il dit être riche.', 'On dit qu’il est riche.', 'Il a dit être riche.', 'Il doit être riche.'], 1, 'Passif impersonnel d’un verbe de déclaration : « on dit que ».'],
            ['Quelle phrase signifie « On lui a volé son portefeuille » ?', ['He had his wallet stolen.', 'He stole his wallet.', 'He made steal his wallet.', 'He was stealing his wallet.'], 0, 'Have + objet + participe passé peut exprimer un événement subi : on lui a volé son portefeuille.'],
            ['L’agent du passif est introduit par…', ['with', 'by', 'from', 'of'], 1, 'By introduit l’agent : written by the finance team.'],
            ['Quel verbe exprime la permission dans une structure causative ?', ['make', 'get', 'let', 'have'], 2, 'Let + personne + base verbale : laisser faire.'],
            ['Quelle phrase est correcte pour « Une usine est en construction » ?', ['A factory builds.', 'A factory is being built.', 'A factory is build.', 'A factory has built.'], 1, 'Présent progressif passif : is being + participe passé.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La traduction économique et de presse',
          axe: 'Anglais : langue et traduction — 2e année',
          lecon: {
            titre: 'Traduire la presse économique : vocabulaire, titres et chiffres',
            cours: `La presse économique anglophone (*Financial Times*, *The Economist*, *Wall Street Journal*) emploie un style dense, un lexique spécialisé et des conventions de titrage propres. Traduire ces textes vers le français demande de maîtriser le **vocabulaire**, de **lire les chiffres** sans erreur et de restituer le ton.

## Le vocabulaire de base
| Anglais | Français |
| turnover (britannique) / revenue, sales (américain) | chiffre d’affaires |
| profit, earnings | bénéfice, résultats |
| shares (britannique), stocks (américain) | actions |
| shareholder / stakeholder | actionnaire / partie prenante |
| merger / takeover | fusion / rachat, prise de contrôle |
| to lay off | licencier (pour motif économique) |
| workforce | main-d’œuvre, effectifs |
| bond / yield | obligation / rendement |
| inflation / unemployment rate | inflation / taux de chômage |
| trade deficit | déficit commercial |

Les faux amis sont nombreux : *to launch* (lancer, ou sortir un produit), *a firm* (une entreprise, non « ferme »), *a policy* (une politique, ou une police d’assurance), *to realize* (se rendre compte, non « réaliser »), *eventually* (finalement).

## Les verbes de variation
La presse décrit des évolutions chiffrées avec des verbes précis, à rendre par des verbes français aussi variés.
- Hausse : *to rise, to climb, to surge* (bondir), *to soar* (s’envoler).
- Baisse : *to fall, to drop, to slump* (s’effondrer), *to plunge* (chuter).
- Stabilité : *to level off, to stabilise, to remain flat*.
Les prépositions comptent : *rise **by** 5 %* (de 5 %), *rise **to** 5 %* (jusqu’à 5 %), *an increase **of** 3 %*, *an increase **in** prices* (des prix), *from 2 % to 4 %*.

## Les chiffres
- *Billion* en anglais moderne vaut un **milliard** ; *trillion* vaut mille milliards. *Million* : million.
- Le point anglais correspond à la virgule française : *3.5 %* se lit « 3,5 % », et la virgule anglaise sépare les milliers : *1,000* = « 1 000 ».
- *Basis points* : un point de base vaut 0,01 point de pourcentage ; 50 points de base valent donc 0,5 point.
- *Year-on-year* : sur un an ; *quarter-on-quarter* : d’un trimestre à l’autre ; *fiscal year* : exercice.

## Les titres de presse
Les titres emploient le **présent** pour un fait passé (*Bank raises rates* : « La banque relève ses taux »), l’**infinitif** pour un futur (*Firm to cut 500 jobs* : « L’entreprise va supprimer 500 emplois »), suppriment les articles et utilisent des mots courts (*probe* pour enquête, *bid* pour offre, *hike* pour hausse, *curb* pour limiter, *slash* pour réduire fortement). Le traducteur rétablit une phrase complète en français.

## Cas pratique
*Texte à traduire.* « Retailer slashes 2,000 jobs as sales slump. Revenue fell by 8 % year-on-year, while the firm's shares plunged to their lowest level in three years. »

*Version.* « Le distributeur supprime 2 000 emplois face à l’effondrement de ses ventes. Le chiffre d’affaires a reculé de 8 % sur un an, tandis que l’action de l’entreprise a chuté à son plus bas niveau depuis trois ans. »

*Commentaire.* *Slashes* et *slump* gardent leur force (« supprime », « effondrement ») ; *fell by 8 %* se rend par « reculé de 8 % » (la préposition *by* donne l’ampleur) ; *shares* devient « l’action » ou « les actions » selon le contexte ; *year-on-year* est condensé en « sur un an ». Le titre au présent est traduit au présent, mais l’article « le » est rétabli.

*Bilan.* Une bonne traduction économique repose sur trois vérifications : le terme technique exact, la lecture correcte des chiffres et des prépositions, et un français aussi précis que l’original.`,
          },
          questions: [
            ['Que signifie « turnover » en anglais britannique des affaires ?', ['le bénéfice', 'le chiffre d’affaires', 'la dette', 'le salaire'], 1, 'En anglais britannique, turnover désigne le chiffre d’affaires ; l’américain dit plutôt revenue ou sales.'],
            ['Un « billion » en anglais moderne vaut…', ['un million', 'un milliard', 'mille milliards', 'cent millions'], 1, 'Billion = 10 puissance 9, soit un milliard ; mille milliards se dit trillion.'],
            ['« Rise by 5 % » signifie…', ['monter jusqu’à 5 %', 'monter de 5 %', 'monter à 5 % près', 'monter pendant 5 %'], 1, 'By indique l’ampleur de la variation ; to indique le niveau atteint.'],
            ['Que signifie « to lay off » ?', ['embaucher', 'licencier', 'former', 'muter'], 1, 'To lay off : licencier, souvent pour motif économique.'],
            ['Dans un titre, « Firm to cut 500 jobs » annonce…', ['un fait passé', 'un fait futur', 'un fait impossible', 'une hypothèse'], 1, 'Dans les titres, to + infinitif exprime le futur.'],
            ['Que signifie « shares » en anglais britannique ?', ['actions', 'partages', 'obligations', 'dividendes'], 0, 'Shares = actions ; stocks est plutôt américain.'],
            ['50 « basis points » équivalent à…', ['50 %', '5 %', '0,5 point de pourcentage', '0,05 point de pourcentage'], 2, 'Un point de base vaut 0,01 point de pourcentage ; 50 points valent 0,5 point.'],
            ['Quel verbe exprime une chute brutale ?', ['to level off', 'to plunge', 'to remain flat', 'to stabilise'], 1, 'To plunge : chuter, plonger.'],
            ['« Year-on-year » signifie…', ['d’une année sur l’autre, sur un an', 'tous les ans', 'depuis un an', 'dans un an'], 0, 'Year-on-year compare avec la même période de l’année précédente.'],
            ['« A firm » en économie désigne…', ['une ferme', 'une entreprise', 'un contrat ferme', 'un juge'], 1, 'Firm est ici un nom : une entreprise.'],
            ['Dans « 3.5 % », le point correspond en français à…', ['une virgule décimale', 'un séparateur de milliers', 'un espace', 'un tiret'], 0, 'Le point décimal anglais devient la virgule en français : 3,5 %.'],
            ['Quelle traduction est la plus fidèle pour « Bank raises rates » ?', ['La banque a élevé ses tarifs d’hier', 'La banque relève ses taux', 'Banque lever taux', 'La banque lève des taux'], 1, 'Titre au présent : la banque relève ses taux, avec articles rétablis.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La phonétique et l’accentuation',
          axe: 'Anglais : langue et traduction — 2e année',
          lecon: {
            titre: 'Accent de mot, rythme de phrase et sons difficiles pour un francophone',
            cours: `Le français est une langue à **accent de groupe** fixe sur la dernière syllabe, avec un rythme syllabique régulier. L’anglais est une langue à **accent de mot** mobile, au rythme dit « accentuel » : les syllabes accentuées reviennent à intervalles réguliers et les autres sont réduites. Maîtriser l’accentuation est indispensable pour être compris, y compris dans un contexte professionnel (téléphone, réunions).

## Le schwa et la réduction vocalique
Dans une syllabe non accentuée, la voyelle devient souvent la voyelle neutre **/ə/** (schwa). Exemples : *about* /əˈbaʊt/, *banana* /bəˈnɑːnə/, *company* /ˈkʌmpəni/. Les mots grammaticaux (*to, of, for, and, at*) sont faibles : *a cup **of** tea* /əv/. C’est la raison pour laquelle l’anglais « avale » certaines syllabes.

## L’accent de mot
- Dans les noms et adjectifs de deux syllabes, l’accent tombe souvent sur la **première** : *ˈtable, ˈproduct, ˈcompany*.
- Dans les verbes de deux syllabes, il tombe souvent sur la **seconde** : *reˈceive, deˈcide, reˈfuse*.
- Paires nom / verbe : *ˈrecord* (nom) et *reˈcord* (verbe) ; *ˈimport* et *imˈport* ; *ˈpresent* (cadeau) et *preˈsent* (présenter).
- Les mots en **-tion, -sion, -ic, -ical, -ity** sont accentués sur la syllabe qui précède le suffixe : *eˈconomy... econoˈmic, ecoˈnomical, inforˈmation, eˈlectric, elecˈtricity*. L’accent se déplace donc quand on ajoute un suffixe : *ˈphotograph, phoˈtography, photoˈgraphic*.
- Composés : *a ˈgreenhouse* (une serre, accent sur le premier élément) contraste avec *a green ˈhouse* (une maison verte).

## L’accentuation de phrase
Les mots **lexicaux** (noms, verbes, adjectifs, adverbes) sont accentués ; les mots **grammaticaux** sont faibles. *The ˈmanager ˈsent the ˈreport to the ˈclient.* L’accent d’insistance peut déplacer le sens : *I didn't say HE stole it* (c’est quelqu’un d’autre qui l’a volé) / *I didn't SAY he stole it* (je l’ai laissé entendre).

## L’intonation
- **Descendante** : phrases affirmatives, questions ouvertes (*Where do you work?*), ordres.
- **Montante** : questions fermées (*Are you ready?*), demandes de confirmation.
- Dans une énumération, la voix monte sur chaque élément et descend sur le dernier.

## Sons difficiles pour un francophone
| Son | Exemple | Piège |
| /θ/ et /ð/ | *think, this* | ne pas prononcer /s/ ou /z/ ; placer la langue entre les dents |
| /h/ aspiré | *house, hotel* | on le prononce (mais pas dans *hour*, *honest*) |
| /ɪ/ court et /iː/ long | *ship* et *sheep* | la durée distingue deux mots |
| /æ/ | *man, bad* | entre « a » et « è » |
| terminaison -ed | *worked* /t/, *played* /d/, *wanted* /ɪd/ | trois prononciations |
| terminaison -s | *books* /s/, *bags* /z/, *boxes* /ɪz/ | trois prononciations |

## Cas pratique
*Consigne.* Placer l’accent et justifier la prononciation du pluriel et du passé : « He decided to export the products. »

*Corrigé commenté.* *deˈcided* : verbe de trois syllabes, accent sur la deuxième ; le suffixe -ed se prononce /ɪd/ car le verbe finit par /d/. *exˈport* : verbe, accent sur la seconde syllabe (le nom serait *ˈexport*). *ˈproducts* : nom de deux syllabes, accent sur la première, et le -s se prononce /s/ après la consonne sourde /t/. Dans la phrase, *to* est faible /tə/ et *the* est réduit /ðə/.

*Bilan.* On accentue les mots porteurs de sens, on réduit les autres en schwa, et on vérifie le suffixe : le suffixe peut déplacer l’accent.`,
          },
          questions: [
            ['Comment s’appelle la voyelle neutre de l’anglais, très fréquente en syllabe non accentuée ?', ['le schwa', 'la diphtongue', 'la consonne sourde', 'le digramme'], 0, 'Le schwa /ə/ est la voyelle de réduction.'],
            ['Où tombe l’accent dans le verbe « to refuse » ?', ['sur la première syllabe', 'sur la seconde syllabe', 'il n’y a pas d’accent', 'sur les deux'], 1, 'Dans les verbes de deux syllabes, l’accent est souvent sur la seconde : reˈfuse.'],
            ['Quelle paire illustre la différence nom / verbe par l’accent ?', ['table / chair', 'ˈrecord / reˈcord', 'work / worked', 'cat / cats'], 1, 'Le nom est accentué sur la première syllabe, le verbe sur la seconde.'],
            ['Dans « photograph », « photography », « photographic », l’accent…', ['ne bouge jamais', 'se déplace avec le suffixe', 'est toujours sur la dernière syllabe', 'disparaît'], 1, 'Les suffixes comme -y et -ic déplacent l’accent : ˈphotograph, phoˈtography, photoˈgraphic.'],
            ['Comment se prononce la terminaison -ed dans « wanted » ?', ['/t/', '/d/', '/ɪd/', 'elle est muette'], 2, 'Après /t/ ou /d/, -ed se prononce /ɪd/.'],
            ['Comment se prononce la terminaison -ed dans « worked » ?', ['/t/', '/d/', '/ɪd/', '/z/'], 0, 'Après une consonne sourde (/k/), -ed se prononce /t/.'],
            ['Comment se prononce le -s de « bags » ?', ['/s/', '/z/', '/ɪz/', 'muet'], 1, 'Après une consonne voisée (/g/), le -s se prononce /z/.'],
            ['Quel mot garde son h prononcé ?', ['hour', 'honest', 'house', 'heir'], 2, 'Dans house, le h est aspiré ; il est muet dans hour, honest et heir.'],
            ['Quelle intonation a une question fermée comme « Are you ready? » ?', ['descendante', 'montante', 'plate', 'indifférente'], 1, 'Les questions auxquelles on répond par oui ou non montent généralement.'],
            ['Quelle différence entre « a ˈgreenhouse » et « a green ˈhouse » ?', ['aucune', 'serre contre maison verte', 'singulier contre pluriel', 'verbe contre nom'], 1, 'L’accent sur le premier élément signale un nom composé : une serre.'],
            ['Quel type de mot est normalement faible dans la phrase ?', ['les noms', 'les verbes lexicaux', 'les mots grammaticaux comme to, of, for', 'les adjectifs'], 2, 'Les mots grammaticaux sont non accentués et réduits.'],
            ['Quel son anglais n’existe pas en français et se prononce langue entre les dents ?', ['/θ/', '/p/', '/m/', '/l/'], 0, 'Le /θ/ de think (et le /ð/ de this) se prononce langue entre les dents.'],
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
