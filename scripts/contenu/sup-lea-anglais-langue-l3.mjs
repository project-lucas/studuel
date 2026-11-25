// ANGLAIS : LANGUE ET TRADUCTION — L3 LEA (licence de langues étrangères appliquées anglais-espagnol, 3e année).
// Matière `lea-anglais-langue`, classe « L3 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-anglais-langue',
  nom: 'Anglais : langue et traduction',

  titreMigration: 'ANGLAIS LANGUE ET TRADUCTION L3 LEA — TRADUCTION SPÉCIALISÉE, RÉDACTION PROFESSIONNELLE, SYNTHÈSE DE DOCUMENTS (3 chapitres)',

  motif: `Contenu de la matière lea-anglais-langue de la licence LEA anglais-espagnol,
troisième année (classe « L3 lea »).

Trois chapitres : la traduction spécialisée, juridique et commerciale ; la rédaction professionnelle ;
la synthèse de documents. Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas
pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La traduction spécialisée : juridique et commerciale',
          axe: 'Anglais : langue et traduction — 3e année',
          lecon: {
            titre: 'Traduire un contrat et un document commercial : termes, formules, pièges',
            cours: `La **traduction spécialisée** consiste à rendre un texte dont le lexique, la structure et la fonction sont propres à un domaine. En licence 3, on traduit des clauses de contrats, des conditions générales de vente, des factures, des lettres de crédit. Le traducteur ne cherche plus seulement le mot juste : il cherche l’**équivalent fonctionnel**, c’est-à-dire le terme qui produit le même effet dans le système juridique ou commercial d’arrivée.

## Les spécificités du texte juridique anglais
Le droit anglo-saxon est un droit de **common law** : il repose sur la jurisprudence. Le droit français est un droit codifié. Certains concepts n’ont donc pas d’équivalent exact.
- *Consideration* : contrepartie, élément essentiel du contrat en common law, qui n’équivaut pas exactement à la « cause » du droit français.
- *Tort* : responsabilité civile délictuelle, et non « tort » au sens courant.
- *Trust* : fiducie anglo-saxonne, proche mais pas identique à la fiducie française.
- *Attorney* (États-Unis) ou *solicitor* / *barrister* (Royaume-Uni) : avocat, avec des rôles distincts au Royaume-Uni.
Face à une notion sans équivalent, on choisit entre l’**équivalent approximatif**, l’**emprunt** accompagné d’une explication, ou la **traduction littérale** suivie d’une note du traducteur.

## Le style des contrats
Les contrats anglais utilisent des formules figées, longues et redondantes.
| Anglais | Français |
| *This Agreement is made between* | Le présent contrat est conclu entre |
| *hereinafter referred to as* | ci-après dénommé |
| *shall* (obligation) | devra, s’engage à |
| *notwithstanding* | nonobstant, malgré |
| *null and void* | nul et de nul effet |
| *to the extent that* | dans la mesure où |
| *governing law* | loi applicable |
| *force majeure* | force majeure |
| *breach of contract* | inexécution du contrat |
| *liquidated damages* | clause pénale, dommages-intérêts forfaitaires |

Le mot **shall** exprime l’obligation contractuelle : *The Seller shall deliver the goods* se traduit « Le vendeur livrera les marchandises » ou « Le vendeur s’engage à livrer ». En français juridique, on emploie le **présent** ou le **futur** de l’indicatif pour les obligations, rarement « devra » à chaque phrase.

## Le texte commercial
Les documents commerciaux sont plus brefs mais très normalisés.
- *Invoice* : facture ; *purchase order* : bon de commande ; *delivery note* : bon de livraison ; *bill of lading* : connaissement.
- *Terms and conditions* : conditions générales ; *payment terms* : conditions de paiement ; *net 30 days* : paiement net à trente jours.
- *Lead time* : délai d’approvisionnement ; *quotation* ou *quote* : devis ; *tender* : appel d’offres.
- *Warranty* : garantie commerciale ; *liability* : responsabilité.

## Les pièges classiques
- **Faux amis** : *actually* (en réalité), *to resume* (reprendre), *eventually* (finalement), *a delay* (un retard, et non un délai : le délai se dit *deadline* ou *time limit*), *to attend* (assister à), *control* (maîtrise ou vérification selon le contexte).
- **Les majuscules** : en anglais, les parties au contrat prennent une majuscule (*the Buyer*, *the Seller*), pas en français courant, où l’on écrit « l’acheteur » ou garde la majuscule si le contrat le définit ainsi.
- **Les nombres** : un contrat écrit souvent le montant en chiffres et en lettres ; en cas de divergence, la mention en lettres l’emporte en général. Il faut reproduire les deux sans les corriger.
- **Les dates** : 03/04/2026 se lit le 3 avril au Royaume-Uni (jour, mois), mais le 4 mars aux États-Unis (mois, jour). Le traducteur écrit la date en toutes lettres.

## Méthode
1. Identifier le **type de texte** et sa fonction (obliger, informer, protéger).
2. Repérer les **termes techniques** et vérifier chacun dans un dictionnaire spécialisé ou un texte parallèle.
3. Traduire en respectant le **registre** et la **structure** du genre d’arrivée.
4. Relire en vérifiant chiffres, noms propres, dates et références.

## Cas pratique
*Texte à traduire.* « The Seller shall deliver the Goods to the Buyer within thirty days of receipt of the purchase order. Notwithstanding the foregoing, the Seller shall not be liable for any delay caused by force majeure. »

*Version.* « Le vendeur livre les marchandises à l’acheteur dans un délai de trente jours à compter de la réception du bon de commande. Nonobstant ce qui précède, le vendeur n’est pas responsable des retards causés par un cas de force majeure. »

*Commentaire.* *Shall deliver* devient un présent de l’indicatif, forme courante de l’obligation en français juridique. *Within thirty days of receipt* se rend par « dans un délai de trente jours à compter de la réception ». *Notwithstanding the foregoing* est une formule figée : « nonobstant ce qui précède ». *Liable* est traduit par « responsable » et *delay* par « retard », non par « délai ».

*Bilan.* Traduire un texte spécialisé, c’est chercher l’équivalent fonctionnel, respecter les formules figées du genre et vérifier chaque terme technique plutôt que de le deviner.`,
          },
          questions: [
            ['Que cherche-t-on en traduction juridique face à un concept sans équivalent exact ?', ['Un mot au hasard', 'L’équivalent fonctionnel, ou un emprunt expliqué', 'Toujours la traduction littérale', 'Il faut supprimer le passage'], 1, 'On cherche l’équivalent fonctionnel ; à défaut, un emprunt accompagné d’une explication ou d’une note.'],
            ['Que signifie « consideration » dans un contrat de common law ?', ['la politesse', 'la contrepartie', 'la clause pénale', 'le préavis'], 1, 'La consideration est la contrepartie, élément essentiel du contrat en common law.'],
            ['Comment traduit-on « hereinafter referred to as » ?', ['ci-après dénommé', 'auparavant appelé', 'ci-dessus cité', 'nonobstant'], 0, 'C’est la formule figée de la désignation des parties : ci-après dénommé.'],
            ['Quelle valeur a « shall » dans « The Seller shall deliver » ?', ['une hypothèse', 'une obligation contractuelle', 'une habitude', 'une politesse'], 1, 'Dans un contrat, shall exprime l’obligation.'],
            ['Que veut dire « a delay » dans une lettre commerciale ?', ['un délai', 'un retard', 'une remise', 'un paiement'], 1, 'Delay est un faux ami : c’est un retard ; le délai se dit deadline ou time limit.'],
            ['Quel terme désigne le connaissement ?', ['bill of lading', 'purchase order', 'delivery note', 'invoice'], 0, 'Le bill of lading est le document de transport maritime, le connaissement.'],
            ['« Notwithstanding the foregoing » se traduit par…', ['grâce à ce qui précède', 'nonobstant ce qui précède', 'selon ce qui suit', 'à cause de ce qui précède'], 1, 'Notwithstanding signifie nonobstant, malgré.'],
            ['Que désigne « liquidated damages » ?', ['des biens liquidés', 'une clause pénale, des dommages-intérêts forfaitaires', 'un dépôt de garantie', 'une faillite'], 1, 'Les liquidated damages sont une somme forfaitaire prévue au contrat en cas d’inexécution.'],
            ['Au Royaume-Uni, 03/04/2026 correspond à…', ['le 4 mars 2026', 'le 3 avril 2026', 'le 3 avril 2062', 'une date invalide'], 1, 'Le format britannique est jour, mois, année ; le format américain inverse jour et mois.'],
            ['Qu’est-ce qu’un « purchase order » ?', ['une facture', 'un bon de commande', 'un devis', 'un reçu'], 1, 'Purchase order : bon de commande.'],
            ['Que faire en cas de divergence entre montant en chiffres et en lettres dans l’original ?', ['Corriger sans rien dire', 'Reproduire fidèlement les deux, sans corriger', 'Supprimer l’un des deux', 'Prendre la moyenne'], 1, 'Le traducteur reproduit fidèlement l’original et peut signaler la divergence par une note.'],
            ['Le « tort » en common law désigne…', ['une erreur de grammaire', 'la responsabilité civile délictuelle', 'un gâteau', 'un contrat de vente'], 1, 'Tort : branche de la responsabilité civile, hors contrat.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La rédaction professionnelle',
          axe: 'Anglais : langue et traduction — 3e année',
          lecon: {
            titre: 'Écrire en anglais au travail : e-mails, lettres, rapports et comptes rendus',
            cours: `La **rédaction professionnelle** en anglais obéit à trois principes : la **clarté**, la **concision** et l’**adaptation au destinataire**. Un étudiant de LEA doit savoir rédiger sans calquer le français : l’anglais des affaires préfère les phrases courtes, les verbes d’action et la voix active.

## Le registre : formel, neutre, informel
| Registre | Ouverture | Clôture | Exemple |
| formel | *Dear Mr Smith,* / *Dear Sir or Madam,* | *Yours sincerely,* / *Yours faithfully,* | lettre à un client inconnu |
| neutre | *Dear Anna,* | *Kind regards,* / *Best regards,* | e-mail à un collègue |
| informel | *Hi Tom,* | *Best,* / *Cheers,* | message interne rapide |

Règle britannique : *Dear Sir or Madam* se clôt par *Yours faithfully* ; *Dear Mr Smith* se clôt par *Yours sincerely*. En anglais américain, on écrit *Sincerely* ou *Best regards* dans les deux cas.

## La structure d’un e-mail professionnel
1. **Objet** (*subject line*) : précis et court. *Meeting on 12 May: agenda.*
2. **Ouverture** : *I am writing to...*, *Thank you for your message of...*
3. **Corps** : un paragraphe par idée, l’information principale en tête.
4. **Action attendue** : *Could you please confirm by Friday?*
5. **Clôture** : *Please do not hesitate to contact me.* / *I look forward to hearing from you.*

## Formules utiles
- Demander : *I would be grateful if you could...*, *Could you please send...?*
- Informer : *I am pleased to inform you that...*, *Please find attached...* (« Veuillez trouver ci-joint »).
- Refuser poliment : *Unfortunately, we are unable to...*, *I regret to inform you that...*
- S’excuser : *We apologise for any inconvenience caused.*
- Relancer : *I am following up on my previous e-mail...*
- Rappeler : *As discussed on the phone...* (« Comme convenu au téléphone »).

## La lettre de motivation et le CV
Le *CV* britannique ou *résumé* américain est plus court qu’en France : une ou deux pages, sans photo ni état civil, avec des verbes d’action (*managed, developed, negotiated, increased*). La *cover letter* tient en une page : accroche, parcours, motivation pour le poste, conclusion.

## Le rapport et le compte rendu
- Un **rapport** (*report*) comporte : titre, résumé (*executive summary*), introduction, développement, conclusions, recommandations.
- Un **compte rendu de réunion** (*minutes*) note : date, participants (*attendees*), excuses d’absence (*apologies*), points traités (*agenda items*), décisions et actions avec le responsable et l’échéance (*action points*).
- Les minutes emploient le passé ou le présent historique et la voix passive : *It was agreed that...*, *The committee approved the budget.*

## Les règles de style
- Préférer les mots simples : *use* plutôt que *utilize*, *buy* plutôt que *purchase* dans un texte courant.
- Éviter les calques : en français « Je reviens vers vous » ne se dit pas *I come back to you* mais *I will get back to you*.
- Bannir la répétition : employer des connecteurs variés (*however, moreover, therefore, in addition, as a result*).
- Ponctuer à l’anglaise : pas d’espace avant les deux-points ni le point d’interrogation ; la virgule d’énumération avant le dernier terme (*Oxford comma*) est facultative et varie selon les maisons.
- Dates : *12 May 2026* (britannique) ou *May 12, 2026* (américain).

## Cas pratique
*Consigne.* Rédiger un e-mail formel pour relancer un fournisseur britannique, M. Brown, qui n’a pas livré une commande de 200 pièces annoncée pour le 5 mars.

*Proposition.* « Subject: Order no. 4521 – delivery overdue. Dear Mr Brown, I am writing to follow up on our order no. 4521 for 200 units, which was due for delivery on 5 March. As of today, we have not received the goods. Could you please let us know the new delivery date by Friday? We would be grateful for your prompt reply, as this delay affects our production schedule. Yours sincerely, Claire Martin, Purchasing Manager. »

*Commentaire.* L’objet est précis ; l’ouverture annonce le motif ; l’action attendue est datée ; le ton reste courtois malgré la relance ; *Yours sincerely* convient puisque le destinataire est nommé.

*Bilan.* Un bon texte professionnel anglais est court, structuré, poli et orienté vers l’action, avec le registre choisi selon le destinataire.`,
          },
          questions: [
            ['Quelle formule de clôture suit « Dear Sir or Madam » en anglais britannique ?', ['Yours sincerely', 'Yours faithfully', 'Cheers', 'Best'], 1, 'En anglais britannique, Dear Sir or Madam se clôt par Yours faithfully.'],
            ['Quelle formule de clôture suit « Dear Mr Smith » en anglais britannique ?', ['Yours faithfully', 'Yours sincerely', 'Hi', 'See you'], 1, 'Quand le destinataire est nommé, on clôt par Yours sincerely.'],
            ['Que signifie « Please find attached » ?', ['Veuillez trouver ci-joint', 'Veuillez attacher', 'Merci de chercher', 'Veuillez détacher'], 0, 'Please find attached : veuillez trouver ci-joint.'],
            ['Quelle est la meilleure traduction de « Je reviens vers vous » ?', ['I come back to you.', 'I will get back to you.', 'I return to you.', 'I turn to you.'], 1, 'La formule idiomatique est I will get back to you ; le calque est à éviter.'],
            ['Que contient un compte rendu de réunion (minutes) ?', ['Seulement des blagues', 'Participants, points traités, décisions et actions', 'Uniquement le budget', 'Le CV des participants'], 1, 'Les minutes consignent participants, ordre du jour, décisions et actions attribuées.'],
            ['Que désigne « apologies » dans des minutes ?', ['des excuses d’absence', 'des félicitations', 'des plaintes', 'des remerciements'], 0, 'Dans les minutes, apologies liste les personnes excusées.'],
            ['Quel élément est déconseillé sur un CV anglo-saxon ?', ['des verbes d’action', 'une photo et l’état civil', 'des dates d’emploi', 'des compétences'], 1, 'Le CV britannique ou américain omet généralement la photo et l’état civil.'],
            ['Un objet d’e-mail efficace doit être…', ['vide', 'précis et court', 'très long', 'en majuscules'], 1, 'L’objet résume le sujet en peu de mots.'],
            ['Quelle expression sert à relancer ?', ['I am following up on...', 'I am cooking up...', 'I am going down...', 'I am turning up...'], 0, 'To follow up on : relancer, faire le suivi.'],
            ['Comment écrire poliment un refus ?', ['No way.', 'Unfortunately, we are unable to...', 'We don’t want.', 'Never.'], 1, 'Unfortunately, we are unable to... est une formule courtoise de refus.'],
            ['Que signifie « executive summary » ?', ['le salaire du directeur', 'le résumé en tête d’un rapport', 'la conclusion d’un contrat', 'l’ordre du jour'], 1, 'L’executive summary est un résumé destiné aux décideurs, placé au début du rapport.'],
            ['Dans une lettre, que signifie « I look forward to hearing from you » ?', ['J’espère recevoir votre réponse', 'Je regarde en avant', 'Je vous ai déjà entendu', 'J’attends dehors'], 0, 'Formule de clôture : dans l’attente de votre réponse.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La synthèse de documents',
          axe: 'Anglais : langue et traduction — 3e année',
          lecon: {
            titre: 'Synthétiser plusieurs documents : méthode, plan, reformulation',
            cours: `La **synthèse de documents** est l’épreuve phare des concours et des examens de LEA : on lit un dossier de trois à cinq documents en anglais (articles, graphiques, extraits de rapports) et on rédige, en français ou en anglais selon la consigne, un texte court et structuré qui **confronte** les documents autour d’une problématique. Ce n’est ni un résumé successif, ni un commentaire personnel.

## Ce que l’épreuve exige
- Une **compréhension fine** : identifier le thème, l’idée centrale et la nature de chaque document (point de vue d’un journaliste, rapport officiel, statistique).
- Une **mise en relation** : les documents se complètent, se contredisent ou se nuancent.
- Une **objectivité** : aucune opinion personnelle, aucune information extérieure au dossier.
- Une **limite de longueur** : généralement 400 à 600 mots, avec une marge de plus ou moins dix pour cent. Il faut compter les mots et les indiquer si la consigne le demande.

## Les étapes
1. **Lecture rapide** : titre, source, date, nature de chaque document.
2. **Lecture analytique** : surligner idées clés, chiffres, exemples ; noter en marge l’idée de chaque paragraphe.
3. **Tableau de confrontation** : en lignes, les idées ; en colonnes, les documents.
4. **Problématique** : une question qui rassemble le dossier.
5. **Plan** : deux ou trois parties, jamais un plan par document.
6. **Rédaction** et **relecture**.

## Le tableau de confrontation
| Idée | Document 1 | Document 2 | Document 3 |
| Cause du phénomène | emploi précaire | non traité | hausse des prix |
| Conséquence | baisse de la consommation | baisse de la consommation | tensions sociales |
| Solution proposée | aucune | réforme fiscale | hausse des salaires |

Ce tableau fait apparaître les convergences (deux documents sur la baisse de la consommation) et les divergences (solutions différentes).

## Le plan
Le plan est **thématique** : par exemple, I. Les causes du phénomène ; II. Ses conséquences ; III. Les réponses envisagées. Chaque partie mobilise plusieurs documents. On évite le plan par document (« le premier texte dit... le deuxième dit... ») qui n’est pas une synthèse.

## L’introduction et la conclusion
- **Introduction** : amener le sujet, présenter le dossier (nature et nombre de documents, sources en un mot), formuler la problématique, annoncer le plan.
- **Conclusion** : répondre brièvement à la problématique sans ajouter d’opinion, ni d’idée nouvelle.

## La reformulation
On ne recopie pas. On reformule avec ses propres mots et on **cite la source** par un renvoi simple : *selon le document 2*, *comme le souligne l’article du Financial Times*. Quelques verbes utiles : *affirmer, souligner, nuancer, contredire, illustrer, confirmer, s’opposer à, déplorer*. En anglais, on emploie : *the author argues that*, *according to document 1*, *whereas*, *by contrast*, *similarly*, *in line with*.

## Les chiffres
Un chiffre est repris avec précision et situé : « selon le document 3, le chômage atteint 7 % en 2025 ». On n’arrondit que si l’écart est négligeable. Un graphique est présenté par sa tendance générale, puis une valeur extrême ou un écart notable.

## Les erreurs à éviter
- Résumer chaque document l’un après l’autre.
- Ajouter ses connaissances personnelles.
- Dépasser la limite de mots.
- Employer « je » ou donner son avis.
- Citer de longs passages entre guillemets.

## Cas pratique
*Dossier fictif.* Trois documents sur le télétravail. Le document 1 (étude d’un institut) indique que 60 % des salariés interrogés jugent le télétravail positif pour leur équilibre de vie. Le document 2 (article de presse) souligne le risque d’isolement. Le document 3 (rapport d’entreprise) montre une hausse de productivité de 5 % en moyenne, mais un affaiblissement de la cohésion d’équipe.

*Problématique.* Le télétravail est-il un progrès durable pour les salariés et les entreprises ?

*Plan.* I. Des avantages reconnus (documents 1 et 3 : équilibre de vie, productivité). II. Des limites à ne pas négliger (documents 2 et 3 : isolement, cohésion).

*Commentaire.* Le document 3 est utilisé dans les deux parties : c’est la marque d’une vraie synthèse. Aucune opinion n’est ajoutée, et chaque chiffre est attribué à sa source.

*Bilan.* Une synthèse réussie confronte les documents selon un plan thématique, reformule fidèlement, cite ses sources et respecte la limite de mots.`,
          },
          questions: [
            ['Qu’est-ce qu’une synthèse de documents ?', ['Un résumé de chaque document l’un après l’autre', 'Un texte qui confronte les documents autour d’une problématique', 'Un commentaire personnel', 'Une traduction mot à mot'], 1, 'La synthèse confronte les documents selon un plan thématique, sans opinion personnelle.'],
            ['Quel plan est à éviter ?', ['Un plan thématique', 'Un plan par document', 'Un plan en deux parties', 'Un plan problématisé'], 1, 'Le plan par document juxtapose les textes au lieu de les confronter.'],
            ['Peut-on ajouter ses connaissances personnelles dans une synthèse ?', ['Oui, toujours', 'Non, seulement le dossier', 'Oui, dans la conclusion', 'Oui, si elles sont exactes'], 1, 'Seules les informations du dossier sont utilisées.'],
            ['À quoi sert le tableau de confrontation ?', ['À décorer la copie', 'À repérer convergences et divergences entre documents', 'À compter les mots', 'À traduire'], 1, 'Il met en regard les idées de chaque document.'],
            ['Que doit contenir l’introduction ?', ['Seulement une citation', 'Le sujet, la présentation du dossier, la problématique, le plan', 'Un avis personnel', 'La conclusion'], 1, 'L’introduction amène, présente, problématise et annonce.'],
            ['Quel renvoi est correct pour citer une source ?', ['selon le document 2', 'selon moi', 'je pense que', 'tout le monde sait que'], 0, 'On attribue chaque idée à son document.'],
            ['Que faire du nombre de mots demandé ?', ['L’ignorer', 'Le respecter avec la marge indiquée', 'Le doubler', 'Le diviser par deux'], 1, 'La limite de longueur est une consigne à respecter, avec une marge de plus ou moins dix pour cent.'],
            ['Comment s’exprime l’opposition entre deux documents en anglais ?', ['by contrast', 'in line with', 'similarly', 'moreover'], 0, 'By contrast marque l’opposition ; similarly et in line with marquent la convergence.'],
            ['Que doit répondre la conclusion ?', ['Elle ajoute une idée nouvelle', 'Elle répond à la problématique sans opinion', 'Elle critique les documents', 'Elle recopie l’introduction'], 1, 'La conclusion répond à la question posée sans élément nouveau.'],
            ['Comment traiter un chiffre d’un document ?', ['L’inventer', 'Le reprendre avec précision et attribuer la source', 'L’ignorer', 'L’arrondir fortement'], 1, 'Un chiffre est exact et rattaché à son document.'],
            ['Un document peut-il servir dans deux parties du plan ?', ['Non, jamais', 'Oui, c’est même un signe de vraie synthèse', 'Oui, mais seulement en conclusion', 'Non, sauf un graphique'], 1, 'Les documents sont mobilisés selon les idées, pas selon un découpage par texte.'],
            ['Quelle étape précède la rédaction ?', ['La relecture finale', 'La problématique et le plan', 'La remise de la copie', 'La lecture du corrigé'], 1, 'On élabore problématique et plan avant de rédiger.'],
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
