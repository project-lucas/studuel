// EMC — CM2, les 4 chapitres (08/12/2026).
// Programme : BO du 13/06/2024, CM2 « Vivre en république » : citoyenneté et nationalité,
// libertés et droits fondamentaux, respecter les droits de tous, l'école laïque.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/emc-cm2.mjs

export default {
  slug: 'emc',
  nom: 'EMC',

  titreMigration: 'EMC CM2',

  motif: 'Le primaire, CM2 : le citoyen, ses droits, la laïcité, le harcèlement.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Être citoyen',
          axe: 'La République',
          fiche: {
            accroche: 'Un jour, ta voix comptera.',
            retenir: [
              'Un citoyen français a la nationalité française et des droits politiques.',
              'À 18 ans, il peut voter et être élu.',
              'Les députés et les sénateurs votent les lois.',
            ],
            image: 'a voter card with a blue white red ribbon and a ballot envelope',
          },
          lecon: {
            titre: 'La carte dans l’enveloppe',
            cours: `La grande sœur de Yanis fête ses 18 ans. Au courrier, une enveloppe : sa **carte électorale** ! Au dos, il est écrit : « Voter est un droit, c’est aussi un devoir civique. »

## Nationalité et citoyenneté
On a la **nationalité** française par exemple si l’un de ses parents est français, ou si on la demande plus tard en remplissant des conditions. À 18 ans, un Français devient **citoyen** à part entière : il peut **voter** et **être élu**. Ce sont des **droits politiques**.

## Comment naît une loi ?
Les citoyens élisent des **députés**. Avec les **sénateurs**, ils forment le **Parlement**.
~ une idée de loi → les députés et les sénateurs en discutent → ils votent → le président la signe → tout le monde la respecte

## Symboles et Europe
Le drapeau, La Marseillaise, la devise, Marianne : ces **symboles** nous rassemblent. Le **14 juillet** rappelle la prise de la Bastille (1789) et la fête de la Fédération (1790). La France fait aussi partie de l’**Union européenne**.

% drapeau France ; Europe

!> Tout habitant a des droits (être soigné, aller à l’école), même s’il n’est pas français. Mais seuls les citoyens élisent le président.

> Le citoyen vote, peut être élu et respecte les lois.`,
          },
          questions: [
            ['Quel droit un citoyen français obtient-il à 18 ans ?', ['Le droit de vote', 'Le droit d’aller à l’école', 'Le droit d’être soigné', 'Le droit d’avoir un nom'], 0, 'À 18 ans, il peut voter et être élu.'],
            ['Qui vote les lois en France ?', ['Les députés et les sénateurs', 'Les maires et leurs conseillers', 'Les juges et les avocats', 'Le président et les policiers'], 0, 'Ensemble, ils forment le Parlement.'],
            ['La France fait partie de l’Union européenne.', ['Vrai', 'Faux'], 0, 'Oui, c’est même l’un des pays fondateurs.'],
            ['Quel est le drapeau de l’Union européenne ?\n% drapeau Italie ; Europe ; Royaume-Uni ; France', ['B', 'A', 'C', 'D'], 0, 'B : douze étoiles jaunes en cercle sur fond bleu.'],
            ['Seuls les enfants français ont le droit d’aller à l’école en France.', ['Vrai', 'Faux'], 1, 'Tous les enfants qui vivent en France ont le droit d’aller à l’école.'],
            ['Les députés et les sénateurs forment le ___.', ['Parlement', 'conseil municipal', 'gouvernement', 'tribunal'], 0, 'Le Parlement discute et vote les lois.', 'cm2-emc-parlement'],
            ['Dans quel ordre naît une loi ?', ['Discussion, vote, signature', 'Signature, vote, discussion', 'Vote, signature, discussion', 'Signature, discussion, vote'], 0, 'On en discute, on la vote, puis le président la signe.'],
            ['« Voter est un droit, c’est aussi un devoir civique » : que veut dire cette phrase ?', ['Voter aide la démocratie à vivre', 'On paie une amende sans vote', 'On vote à la place des autres', 'On doit voter pour le maire'], 0, 'Personne n’est puni, mais sans votants, pas de démocratie.'],
            ['Que rappelle le 14 juillet ?', ['La prise de la Bastille', 'La fin de la guerre de 1914', 'La naissance de Louis XIV', 'Le débarquement de 1944'], 0, 'La prise de la Bastille en 1789, puis la fête de la Fédération en 1790.'],
            ['Un Français de 20 ans peut se présenter à une élection municipale.', ['Vrai', 'Faux'], 0, 'À 18 ans, un citoyen peut voter et être élu conseiller municipal.'],
            ['Léa, 17 ans, est française. Que ne peut-elle pas encore faire ?', ['Voter', 'Être soignée', 'Donner son avis', 'Aller au lycée'], 0, 'Elle doit attendre sa majorité, à 18 ans.'],
            ['Une fois votée, une loi ne s’applique qu’à ceux qui l’ont voulue.', ['Vrai', 'Faux'], 1, 'La loi est la même pour tous.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Droits et devoirs',
          axe: 'La République',
          fiche: {
            accroche: 'Pas de droits sans devoirs.',
            retenir: [
              'Un droit est ce que la loi me permet ou me garantit.',
              'Un devoir est ce que je dois faire : respecter la loi, payer l’impôt.',
              'Les enfants ont leurs droits : une Convention de 1989.',
            ],
            image: 'a balanced brass scale with a heart on one side and a book on the other',
          },
          lecon: {
            titre: 'La balance',
            cours: `« J’ai le droit de parler ! » crie Tom. « Oui, répond la maîtresse, et Inès a le droit d’être écoutée. » Chaque droit va avec un devoir, comme les deux plateaux d’une balance.

## Mes droits
Un **droit**, c’est ce que la loi me garantit. Trois grands textes les protègent.

% frise 1789 = Déclaration des droits de l’homme et du citoyen ; 1948 = Déclaration universelle des droits de l’homme ; 1989 = Convention des droits de l’enfant

Les **enfants** ont le droit d’avoir un nom, d’être soignés, protégés, d’aller à l’école et de jouer.

## Mes devoirs
Un **devoir**, c’est ce que je dois faire : **respecter la loi** et les droits des autres. Les adultes paient des **impôts**, qui financent les écoles, les hôpitaux, les routes.

| Mon droit | Mon devoir |
| apprendre | écouter et laisser apprendre |
| m’exprimer | ne pas insulter |
| un air pur | protéger la nature |

## Deux sortes de devoirs
Certains sont dans la **loi** : s’arrêter au feu rouge. D’autres sont **moraux** : aider un voisin, trier ses déchets.

!> Un droit n’est pas une envie : on a le droit d’être soigné, pas d’avoir une console.

> J’ai des droits. Les autres ont les mêmes : mon devoir est de les respecter.`,
          },
          questions: [
            ['Lequel est un droit de l’enfant ?', ['Aller à l’école', 'Avoir un téléphone', 'Se coucher tard', 'Choisir le menu'], 0, 'L’éducation est un droit, garanti par la Convention de 1989.'],
            ['À quoi servent les impôts ?', ['À payer les services publics', 'À payer les vacances du maire', 'À acheter des cadeaux', 'À punir les voleurs'], 0, 'Ils financent écoles, hôpitaux, routes, pompiers…'],
            ['Respecter la loi est un devoir.', ['Vrai', 'Faux'], 0, 'Oui, pour tous les habitants du pays.'],
            ['En quelle année a été signée la Convention des droits de l’enfant ?', ['1989', '1789', '1948', '2010'], 0, 'En 1989, aux Nations unies.'],
            ['Quel texte est le plus ancien ?\n% frise 1789 = Droits de l’homme et du citoyen ; 1948 = Déclaration universelle ; 1989 = Droits de l’enfant', ['Les droits de l’homme et du citoyen', 'La Déclaration universelle', 'Les droits de l’enfant', 'Ils ont le même âge'], 0, 'Il date de 1789, pendant la Révolution française.'],
            ['Avoir la dernière console est un droit de l’enfant.', ['Vrai', 'Faux'], 1, 'C’est une envie, pas un droit.'],
            ['Awa a le droit de s’exprimer. Quel devoir va avec ce droit ?', ['Ne pas insulter', 'Parler le plus fort', 'Parler en premier', 'Toujours dire oui'], 0, 'La liberté de l’un s’arrête où commence le respect de l’autre.'],
            ['Quel devoir est inscrit dans la loi ?', ['S’arrêter au feu rouge', 'Sourire à ses voisins', 'Prêter son vélo', 'Fêter les anniversaires'], 0, 'Le Code de la route est une loi. Les autres gestes sont gentils, mais pas obligatoires.'],
            ['Aider son voisin âgé est un devoir moral, pas un devoir puni par la loi.', ['Vrai', 'Faux'], 0, 'Personne ne l’impose, mais c’est ce qu’il est bon de faire.'],
            ['Dans un pays, des enfants de 8 ans travaillent en usine. Quel droit n’est pas respecté ?', ['Le droit à l’éducation', 'Le droit de vote', 'Le droit de voyager', 'Le droit au silence'], 0, 'Un enfant doit être protégé et aller à l’école.'],
            ['Si plus personne ne payait d’impôts, que se passerait-il ?', ['Les écoles publiques fermeraient', 'Les magasins seraient gratuits', 'Les salaires doubleraient', 'Les routes seraient neuves'], 0, 'Les impôts paient les services publics.'],
            ['Mes droits sont plus importants que ceux des autres.', ['Vrai', 'Faux'], 1, 'Nous avons tous les mêmes droits.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La laïcité et les libertés',
          axe: 'La République',
          fiche: {
            accroche: 'Croire, ne pas croire : chacun est libre.',
            retenir: [
              'La laïcité garantit la liberté de croire ou de ne pas croire.',
              'L’État est neutre : il ne favorise aucune religion.',
              'Une liberté a des limites : celles que fixe la loi.',
            ],
            image: 'a white dove flying out of an open book',
          },
          lecon: {
            titre: 'Chacun sa conviction',
            cours: `Dans la classe, Noé va à l’église, Sami à la mosquée, Sarah à la synagogue, et Lou ne croit en aucun dieu. À la cantine, ils rient tous à la même table. Comment est-ce possible ?

## La laïcité
La **laïcité** garantit à chacun la liberté de **croire**, de **ne pas croire** ou de **changer** de religion. L’État est **neutre** : il n’en favorise aucune. Depuis la loi de **1905**, les Églises et l’État sont séparés.

## À l’école publique
| Qui ? | La règle |
| les enseignants | ils ne montrent pas leur religion |
| les élèves | pas de signe religieux très visible |
| les cours | les mêmes pour tous |
On y parle des religions pour **comprendre** l’histoire et l’art, jamais pour faire croire.

## Les grandes libertés
- La liberté d’**opinion** : penser ce que l’on veut.
- La liberté d’**expression** : le dire ou l’écrire.
- La liberté de la **presse** : les journaux informent librement.

Mais la loi fixe des **limites** : les insultes, les menaces et le racisme sont interdits.

!> La laïcité n’interdit pas les religions : elle les protège toutes, et protège ceux qui n’en ont pas.

> Grâce à la laïcité, chacun est libre de croire ou non, et tous sont respectés.`,
          },
          questions: [
            ['Que garantit la laïcité ?', ['La liberté de croire ou non', 'Une religion pour tous', 'L’absence de religion', 'La religion du président'], 0, 'Chacun est libre de croire, de ne pas croire ou de changer.'],
            ['De quelle année date la loi qui sépare les Églises et l’État ?', ['1905', '1789', '1945', '2004'], 0, 'C’est la loi du 9 décembre 1905.'],
            ['La laïcité interdit d’avoir une religion.', ['Vrai', 'Faux'], 1, 'Non : elle protège la liberté de chacun.'],
            ['Dire que l’État est neutre, c’est dire qu’il…', ['ne favorise aucune religion', 'ne vote aucune loi', 'n’a pas de drapeau', 'ne parle à personne'], 0, 'L’État traite toutes les religions de la même façon.'],
            ['Dire ou écrire ce que l’on pense, c’est la liberté d’___.', ['expression', 'association', 'élection', 'exception'], 0, 'La liberté d’expression permet de dire ce que l’on pense, en respectant la loi.', 'cm2-emc-expression'],
            ['À l’école publique, les cours sont les mêmes pour tous les élèves.', ['Vrai', 'Faux'], 0, 'Quelle que soit leur religion, tous apprennent la même chose.'],
            ['Pourquoi le maître de l’école publique ne porte-t-il pas de signe religieux ?', ['Il représente l’État, qui est neutre', 'Il n’a jamais de religion', 'Il n’aime pas les religions', 'Il doit porter un uniforme'], 0, 'Il peut croire chez lui, mais dans son métier il reste neutre.'],
            ['La classe visite une cathédrale. Est-ce contraire à la laïcité ?', ['Non, on y étudie l’histoire et l’art', 'Oui, c’est un lieu religieux', 'Oui, sauf pour les chrétiens', 'Non, si l’on prie ensemble'], 0, 'On la visite pour comprendre l’histoire et l’art, pas pour prier.'],
            ['La liberté d’expression permet d’insulter quelqu’un sur Internet.', ['Vrai', 'Faux'], 1, 'La loi interdit les insultes, les menaces et le racisme.'],
            ['Un camarade dit à Lou : « Tu dois croire en Dieu ! » Que peut répondre Lou ?', ['Chacun est libre de croire ou non', 'D’accord, je vais obéir', 'La religion est interdite', 'Je le dirai au président'], 0, 'C’est la liberté de conscience, protégée par la laïcité.'],
            ['Dans un pays, un journaliste est en prison pour un article vrai sur le roi. Quelle liberté manque ?', ['La liberté de la presse', 'La liberté de voyager', 'La liberté de religion', 'La liberté de vote'], 0, 'Les journaux doivent pouvoir informer librement.'],
            ['On a le droit de changer de religion.', ['Vrai', 'Faux'], 0, 'La laïcité protège aussi cette liberté.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Stop au harcèlement',
          axe: 'Vivre ensemble',
          fiche: {
            accroche: 'Se taire protège le harceleur. Parler protège.',
            retenir: [
              'Le harcèlement : des violences qui se répètent.',
              'C’est un délit : la loi le punit.',
              'J’en parle à un adulte, ou j’appelle le 3018.',
            ],
            image: 'a red stop hand sign shaped like a shield',
          },
          lecon: {
            titre: 'Ce n’est pas un jeu',
            cours: `Chaque jour, trois élèves se moquent de Malo. Ils cachent son sac, l’appellent par un surnom. Le soir, les messages continuent sur le téléphone. Les autres regardent. Certains rient. Malo a mal au ventre avant d’aller à l’école.

## Le reconnaître
Le **harcèlement**, ce sont des violences qui **se répètent** : moqueries, coups, rumeurs, mise à l’écart. Quand il passe par les écrans, c’est du **cyberharcèlement**.
Une dispute, elle, a lieu une fois, entre deux élèves à égalité.

## Trois rôles
| Rôle | Ce qu’il fait |
| l’auteur | il fait du mal |
| la victime | elle subit, ce n’est jamais sa faute |
| le témoin | il voit, et il peut tout changer |

## Agir
Le harcèlement est un **délit** : la loi le punit. Racisme, sexisme, moqueries sur un handicap sont interdits aussi.
1. Je **parle** à un adulte de confiance.
2. Je garde les **preuves** : je photographie l’écran.
3. J’appelle le **3018** : c’est gratuit et anonyme.

!> Prévenir un adulte, ce n’est pas rapporter : c’est protéger quelqu’un.

> Le harcèlement se répète et fait souffrir. Victime ou témoin, j’en parle.`,
          },
          questions: [
            ['Quel numéro appeler en cas de harcèlement ?', ['3018', '3030', '1515', '1800'], 0, 'Le 3018 est gratuit et anonyme. Des gens formés t’écoutent.'],
            ['Qu’est-ce qui distingue le harcèlement d’une dispute ?', ['Il se répète', 'Il a lieu à l’école', 'Il fait du bruit', 'Il dure une minute'], 0, 'Le harcèlement se répète, jour après jour.'],
            ['La victime de harcèlement est responsable de ce qui lui arrive.', ['Vrai', 'Faux'], 1, 'Jamais. Ce n’est jamais la faute de la victime.'],
            ['Celui qui voit un harcèlement s’appelle le ___.', ['témoin', 'délégué', 'citoyen', 'juge'], 0, 'Le témoin peut tout changer en prévenant un adulte.', 'cm2-emc-temoin'],
            ['Le harcèlement est puni par la loi.', ['Vrai', 'Faux'], 0, 'Oui, c’est un délit.'],
            ['Le harcèlement par messages ou réseaux sociaux s’appelle…', ['le cyberharcèlement', 'la sobriété numérique', 'la désinformation', 'le téléchargement'], 0, '« Cyber » veut dire : par Internet et les écrans.'],
            ['Tu reçois des messages méchants chaque soir. Que fais-tu en premier ?', ['Je garde les preuves et j’en parle', 'J’efface tout pour oublier', 'Je réponds par des insultes', 'Je n’en parle à personne'], 0, 'On garde les preuves et on prévient un adulte.'],
            ['Trois élèves rient quand on se moque de Zoé, mais ne disent rien. En riant…', ['ils encouragent l’auteur', 'ils aident Zoé', 'ils restent neutres', 'ils arrêtent la moquerie'], 0, 'Rire donne de la force à celui qui fait du mal.'],
            ['Prévenir un adulte pour aider un camarade, c’est rapporter.', ['Vrai', 'Faux'], 1, 'Non, c’est protéger quelqu’un en danger.'],
            ['Tom et Adam se disputent une fois pour un ballon, puis se réconcilient. C’est…', ['une dispute', 'du harcèlement', 'du cyberharcèlement', 'une discrimination'], 0, 'Cela ne se répète pas : c’est une simple dispute.'],
            ['Se moquer sans cesse du handicap d’un élève est interdit.', ['Vrai', 'Faux'], 0, 'C’est du harcèlement, et la loi le punit.'],
            ['Inès est mise à l’écart tous les jours. Tu es témoin. Quelle est la meilleure idée ?', ['L’inviter à jouer et prévenir', 'Attendre que ça passe', 'En rire avec les autres', 'Lui dire de changer'], 0, 'Tu la soutiens, et l’adulte peut faire cesser la situation.'],
          ],
        },
      ],
    },
  ],
}
