// ANGLAIS PROFESSIONNEL — L2 SPORTBIZ.
// Matière `sb-anglais-professionnel`, classe « L2 sportbiz » (bachelor 2e année,
// Sport Business Program). Les deux chapitres suivent le programme : un titre
// modifié là-bas doit l’être ici (le titre est la clé du chapitre en base).
//
// La 1re année a couvert le vocabulaire du sport business, l’e-mail, les
// connecteurs, les faux amis et le present perfect. Ici : l’anglais des
// réunions, du téléphone, des présentations et de la négociation, puis l’écrit
// long (rapport, proposition commerciale, post LinkedIn) et le registre.
// Questions souvent en anglais, explications en français. Les clubs, marques et
// montants des cas pratiques sont FICTIFS.

const brut = {
  slug: 'sb-anglais-professionnel',
  nom: 'Anglais professionnel',

  titreMigration: 'ANGLAIS PROFESSIONNEL L2 SPORTBIZ (2 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, deuxième année : la matière
sb-anglais-professionnel (classe « L2 sportbiz »).

Cette migration installe les 2 chapitres du programme : Oral Skills et Written
English Skills. Chaque chapitre : une leçon expliquée en français avec les
expressions anglaises utiles, un cas pratique et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Oral Skills',
          axe: 'Anglais professionnel — 2e année',
          lecon: {
            titre: 'Réunions, appels, présentations et négociation en anglais',
            cours: `Dans le sport business, l’anglais est la langue des fédérations internationales, des équipementiers, des agences et des plateformes de diffusion. En 2e année, l’objectif n’est plus de comprendre un e-mail : c’est de **tenir sa place à l’oral**, dans une réunion, au téléphone, devant un écran de présentation ou à la table de négociation. Le secret tient en deux mots : **des phrases toutes faites** et **de la politesse**.

## Participer à une réunion
Les réunions anglophones suivent un rituel : on ouvre, on suit l’*agenda* (l’ordre du jour, faux ami avec « agenda »), on décide, on conclut par les *action points*.

| Situation | Expression utile |
| Ouvrir | *Let’s get started. The purpose of today’s meeting is to…* |
| Donner son avis | *In my view… / As far as I’m concerned…* |
| Être d’accord | *I completely agree. / That’s a good point.* |
| Être en désaccord poliment | *I see your point, but… / I’m not sure I agree with that.* |
| Interrompre | *Sorry to interrupt, but could I add something?* |
| Faire préciser | *Could you elaborate on that?* |
| Conclure | *To wrap up, let’s go over the action points.* |

Les anglophones, surtout britanniques, **adoucissent** beaucoup leurs propos. Un « *I’m not sure that’s the best option* » signifie souvent un vrai désaccord.

!> L’erreur classique : traduire mot à mot la franchise française. « *You are wrong* » ou « *This is bad* » sonnent agressifs en réunion ; on dit plutôt « *I see it slightly differently* ».

## Téléphoner et visioconférer
Le téléphone a ses formules figées : *Hello, this is Léa Martin from…* (et non *I am Léa*), *Could I speak to…?*, *I’m calling about…*, *Could you hold the line, please?*, *I’ll put you through*, *Could you repeat that, please? The line is bad.* En visio : *Can everyone see my screen?*, *You’re on mute*, *I think we lost you for a second*.

Pour les chiffres, attention aux conventions : en anglais, le **point** sépare les décimales et la **virgule** les milliers. « 1,500 » se lit *one thousand five hundred* ; « 1.5 million » vaut 1,5 million. Une date à l’américaine *05/04* signifie le 4 mai, pas le 5 avril.

## Présenter : le signposting
Le **signposting** consiste à **annoncer à l’auditoire où l’on en est**, comme des panneaux sur une route. C’est ce qui rend une présentation facile à suivre pour un public non natif.

~ Introduce → Outline → Move on → Highlight → Sum up → Invite questions

- *Today I’d like to talk about… / I’ve divided my presentation into three parts.*
- *Let’s move on to… / This brings me to my next point.*
- *As you can see on this slide… / I’d like to draw your attention to…*
- *To sum up… / Thank you for your attention. I’m happy to take any questions.*

Face à une question difficile : *That’s a great question. Let me get back to you on that.*

> En anglais professionnel, la clarté prime sur l’élégance : des phrases courtes, des panneaux clairs et un débit lent valent mieux qu’un vocabulaire rare.

## Les phrases de la négociation
On retrouve en anglais les principes vus en négociation commerciale, avec une grammaire précise : le **conditionnel** pour proposer sans s’engager, et les conjonctions de condition pour échanger.

- Proposer : *We could offer… / Would you consider…?*
- Échanger une concession : *If you sign for three seasons, we would reduce the fee.* (premier ou deuxième conditionnel)
- Poser une condition avec **provided that** ou **as long as** : *We can agree to that, provided that the logo appears on the shirt.*
- Refuser poliment : *I’m afraid that’s not possible at this stage.*
- Conclure : *So, do we have a deal? / Let’s put that in writing.*

**Would** et **could** adoucissent une demande : *Could you send us the figures?* est plus poli que *Send us the figures*.

## Cas pratique
Un club de basket fictif reçoit en visio la responsable marketing d’un équipementier américain. Elle propose **USD 400,000** par saison ; le club vise **USD 500,000**.

**Analyse.** Le directeur commercial du club prépare trois temps : ouvrir (*Thank you for joining us. The purpose of this call is to discuss the kit partnership*), présenter avec du signposting (*First, our audience figures. Then, our activation ideas*), négocier au conditionnel.

**Recommandation.** Une phrase pivot : *If you could commit to three seasons at USD 460,000, we would add a co-branded youth camp every summer.* Le club obtiendrait 3 × 460 000 = **USD 1,380,000** sur la durée, soit USD 180,000 de plus que trois saisons à USD 400,000 (USD 1,200,000). Conclure par *Let me sum up what we’ve agreed, and I’ll send you a written proposal by Friday.*`,
          },
          questions: [
            ['What does « agenda » mean in a business meeting?', ['L’agenda personnel', 'L’ordre du jour', 'Le compte rendu', 'La salle de réunion'], 1, 'Agenda désigne l’ordre du jour ; l’agenda papier se dit diary ou planner.'],
            ['Which phrase is the most polite way to disagree in a meeting?', ['You are wrong.', 'This is a bad idea.', 'I see your point, but I see it slightly differently.', 'No, absolutely not.'], 2, 'On reconnaît le point de vue de l’autre avant d’exprimer un désaccord adouci.'],
            ['On the phone, how do you introduce yourself correctly?', ['I am Léa from the club.', 'Here is Léa from the club.', 'This is Léa from the club.', 'It’s me, Léa, from the club.'], 2, 'Au téléphone, on dit « This is… » pour se présenter.'],
            ['Que signifie « I’ll put you through » au téléphone ?', ['Je vous rappelle plus tard', 'Je vous passe la personne', 'Je raccroche', 'Je vous mets en attente'], 1, 'Put someone through signifie transférer l’appel vers la bonne personne.'],
            ['En anglais, comment s’écrit « un million deux cent mille » ?', ['1.200.000', '1,200,000', '1 200,000', '1,200.000'], 1, 'En anglais, la virgule sépare les milliers et le point les décimales.'],
            ['Une date américaine écrite 05/04 correspond au 5 avril.', ['Vrai', 'Faux'], 1, 'Aux États-Unis, le mois vient en premier : 05/04 signifie le 4 mai.'],
            ['What is signposting in a presentation?', ['Showing many slides quickly', 'Telling the audience where you are in the talk', 'Reading the slides aloud', 'Answering questions before starting'], 1, 'Le signposting annonce les étapes (« Let’s move on to… ») pour guider l’auditoire.'],
            ['Which phrase best introduces the next part of a presentation?', ['To wrap up…', 'This brings me to my next point.', 'Sorry to interrupt…', 'You’re on mute.'], 1, '« This brings me to my next point » marque la transition vers la partie suivante.'],
            ['Complete: « We can accept, ___ the logo appears on the front of the shirt. »', ['although', 'provided that', 'unless', 'despite'], 1, 'Provided that (à condition que) pose une condition ; unless signifierait « à moins que ».', 'Quelle conjonction exprime la condition sur le logo du maillot ?'],
            ['Which request is the most polite?', ['Send us the figures.', 'You must send us the figures.', 'Could you send us the figures?', 'Figures, please, now.'], 2, 'Could adoucit la demande et la rend polie.'],
            ['In a video call, what does « You’re on mute » mean?', ['Votre micro est coupé', 'Votre caméra est floue', 'Vous parlez trop vite', 'Vous êtes déconnecté'], 0, 'On mute signifie que le micro est coupé : on ne vous entend pas.'],
            ['En anglais britannique, « I’m not sure that’s the best option » peut exprimer un vrai désaccord.', ['Vrai', 'Faux'], 0, 'Les Britanniques adoucissent souvent leurs objections : la formule polie cache fréquemment un refus net.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Written English Skills',
          axe: 'Anglais professionnel — 2e année',
          lecon: {
            titre: 'Rapport, proposition commerciale et post LinkedIn en anglais',
            cours: `L’e-mail a été vu en 1re année. En 2e année, on écrit **plus long et plus engageant** : un **rapport** pour une direction, une **proposition commerciale** pour un partenaire étranger, un **post LinkedIn** pour se faire connaître. Chaque texte a son **registre**, et choisir le mauvais registre est la faute la plus visible.

## Formel ou informel : choisir son registre
Le **registre formel** s’utilise avec un client, un partenaire, une institution ou un inconnu ; l’**informel** avec un collègue proche ou sur certains réseaux.

| Formel | Informel |
| *I am writing to inform you that…* | *Just a quick note to say…* |
| *We would be grateful if you could…* | *Can you…?* |
| *obtain, receive, require* | *get, need* |
| *Please find attached…* | *Here’s the file.* |
| *I look forward to hearing from you.* | *Talk soon!* |

Trois marqueurs du formel : **pas de contractions** (*do not* plutôt que *don’t*), des **verbes d’origine latine** plutôt que des *phrasal verbs* (*postpone* plutôt que *put off*), et des formules de politesse codifiées. En anglais britannique, *Dear Sir or Madam* se clôt par *Yours faithfully* ; *Dear Mr Smith* par *Yours sincerely*. *Kind regards* convient à la plupart des échanges professionnels courants.

!> L’erreur classique : écrire « *Hi guys!* » à un sponsor qu’on n’a jamais rencontré, ou à l’inverse un « *Yours faithfully* » à un collègue de bureau. Le registre doit suivre la relation, pas l’humeur.

## Le rapport (report)
Un rapport anglo-saxon commence par la conclusion : le lecteur pressé doit tout comprendre dès la première page.

~ Executive summary → Introduction → Findings → Conclusions → Recommendations → Appendices

- L’**executive summary** résume en quelques lignes le problème, les résultats clés et les recommandations.
- Les **findings** présentent les faits et les chiffres, sans opinion : *Attendance rose by 12% over the season.*
- Les **recommendations** utilisent *should* ou *we recommend that…* : *We recommend that the club should launch a family pass.*

Le ton reste **impersonnel** ; la voix passive est fréquente (*A survey was conducted among 800 season-ticket holders*). Les verbes de tendance sont précieux : *increase, rise, grow* ; *decrease, fall, drop* ; *remain stable* ; *peak*.

## La proposition commerciale (proposal)
Une **proposal** répond à un besoin du client, pas à l’envie du vendeur de parler de lui.

1. **The client’s objectives** : ce que le partenaire veut obtenir (*to reach younger fans*).
2. **Our solution** : l’offre, présentée comme une réponse à ces objectifs.
3. **Benefits** : ce que le client y gagne, chiffré si possible.
4. **Pricing and terms** : prix, durée, modalités.
5. **Next steps** : *We would be delighted to discuss this proposal at your convenience.*

On privilégie le **you** au **we** : *You will reach 50,000 fans per match* parle davantage au lecteur que *We have 50,000 fans*.

> Une bonne proposition parle d’abord du lecteur : ses objectifs, ses bénéfices, sa décision.

## Le post LinkedIn
LinkedIn est un réseau professionnel, mais son ton est **semi-formel** : personnel sans être familier.

- **Une accroche** dans les deux premières lignes, seules visibles avant « voir plus » : *Three days, 5,000 runners and 200 volunteers.*
- **Une histoire courte** et un **enseignement** : ce que l’expérience vous a appris.
- **Des paragraphes d’une ou deux phrases**, quelques hashtags pertinents, la mention des partenaires.
- **Un appel à l’échange** : *What would you have done differently?*

On évite le jargon creux et l’autopromotion lourde ; on remercie l’équipe nommément.

## Cas pratique
Après un tournoi de padel fictif, une étudiante en alternance doit écrire deux textes : un rapport au directeur, en anglais, pour le partenaire principal britannique, et un post LinkedIn.

**Analyse.** Les chiffres : 1,600 spectators against 1,250 the year before, soit (1 600 − 1 250) ÷ 1 250 = **+28 %** ; 62% of tickets bought online.

**Recommandation.** Le rapport s’ouvre sur un *executive summary* : *Attendance increased by 28% to 1,600 spectators. We recommend extending the event to two days next year.* Les *findings* restent factuels et à la voix passive, les *recommendations* utilisent *should*. Le post LinkedIn, lui, commence par une accroche : *1,600 fans, 64 teams, one unforgettable weekend.* Il raconte une anecdote du tournoi, remercie les bénévoles et le partenaire, et se termine par une question au réseau. Même faits, deux registres.`,
          },
          questions: [
            ['Which sentence is the most formal?', ['Can you send me the file?', 'We would be grateful if you could send us the file.', 'Send the file, thanks.', 'Just shoot me the file.'], 1, 'La formule conditionnelle « We would be grateful if you could… » est typique du registre formel.'],
            ['In formal British English, a letter starting « Dear Sir or Madam » ends with…', ['Yours sincerely', 'Yours faithfully', 'Cheers', 'See you soon'], 1, 'Quand on ignore le nom du destinataire, on conclut par Yours faithfully.'],
            ['A formal letter starting « Dear Mr Smith » ends, in British English, with…', ['Yours faithfully', 'Yours sincerely', 'Love', 'Best wishes, mate'], 1, 'Quand on connaît le nom du destinataire, on conclut par Yours sincerely.'],
            ['Which verb is the formal equivalent of « put off »?', ['Postpone', 'Get', 'Find out', 'Give up'], 0, 'Put off signifie reporter ; son équivalent formel d’origine latine est postpone.'],
            ['Les contractions comme « don’t » ou « we’re » sont recommandées dans un rapport formel.', ['Vrai', 'Faux'], 1, 'Le registre formel les évite : on écrit « do not » et « we are ».'],
            ['In a business report, the executive summary is placed…', ['At the very end', 'At the beginning', 'In the appendices', 'Only in the e-mail'], 1, 'Le résumé ouvre le rapport pour que le lecteur pressé saisisse l’essentiel immédiatement.'],
            ['Which sentence belongs to the « findings » section of a report?', ['We should launch a family pass.', 'Attendance rose by 12% over the season.', 'I think the season was great!', 'Please find attached the invoice.'], 1, 'Les findings présentent des faits chiffrés, sans opinion ni recommandation.'],
            ['Complete the recommendation: « We recommend that the club ___ a family pass. »', ['launched', 'should launch', 'has launched', 'launching'], 1, 'Les recommandations s’expriment avec should (ou le subjonctif « launch »).', 'Quelle forme verbale convient à une recommandation de pass famille ?'],
            ['Attendance went from 1,250 to 1,600. How would you describe it?', ['Attendance fell by 28%.', 'Attendance increased by 28%.', 'Attendance remained stable.', 'Attendance increased by 35%.'], 1, '(1 600 − 1 250) ÷ 1 250 = 0,28, soit une hausse de 28 %.'],
            ['Dans une proposition commerciale, que vaut-il mieux mettre en avant ?', ['L’histoire du club en détail', 'Les objectifs et les bénéfices du client', 'Le nombre de salariés du club', 'Les difficultés financières du club'], 1, 'Une proposal répond au besoin du client : ses objectifs et ce qu’il y gagne.'],
            ['Sur LinkedIn, pourquoi soigner les deux premières lignes d’un post ?', ['Ce sont les seules visibles avant « voir plus »', 'Elles sont traduites automatiquement', 'Elles contiennent obligatoirement les hashtags', 'LinkedIn supprime le reste du texte'], 0, 'L’accroche doit donner envie de cliquer pour lire la suite.'],
            ['Le ton attendu sur LinkedIn est semi-formel : personnel sans être familier.', ['Vrai', 'Faux'], 0, 'LinkedIn est un réseau professionnel où l’on raconte une expérience personnelle dans un ton correct.'],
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
