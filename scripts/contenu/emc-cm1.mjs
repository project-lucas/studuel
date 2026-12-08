// EMC — CM1, les 4 chapitres (08/12/2026).
// Programme : BO du 13/06/2024, CM1 « Faire société » : civisme et citoyenneté, l'égalité
// dans la dignité, comment faire société. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/emc-cm1.mjs

export default {
  slug: 'emc',
  nom: 'EMC',

  titreMigration: 'EMC CM1',

  motif: 'Le primaire, CM1 : civisme, démocratie, égalité, fraternité.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Le civisme',
          axe: 'Vivre ensemble',
          fiche: {
            accroche: 'Des petits gestes qui changent la vie de tous.',
            retenir: [
              'Le civisme, c’est agir pour le bien de tous, en respectant les règles.',
              'Une incivilité est un geste qui gêne les autres.',
              'En ligne aussi, on reste poli et on respecte les autres.',
            ],
            image: 'a hand putting a paper ball into a green recycling bin',
          },
          lecon: {
            titre: 'Le papier de la cour',
            cours: `La cloche sonne. Dans la cour, un emballage de goûter traîne par terre. Dix élèves passent devant. Le onzième, Adam, se baisse et le met à la poubelle. Personne ne le lui a demandé.

## Agir pour tous
Le **civisme**, c’est agir pour le bien de tous en respectant les règles. Ramasser un papier, céder sa place dans le bus, trier ses déchets : ce sont des gestes **civiques**.

## Les incivilités
Une **incivilité** est un geste qui gêne les autres et abîme la vie en commun.
| Geste civique | Incivilité |
| dire bonjour | ignorer ou insulter |
| trier ses déchets | jeter par terre |
| attendre son tour | doubler tout le monde |
| parler doucement dans le train | mettre sa musique à fond |

## Le civisme en ligne
Sur Internet, derrière chaque écran, il y a une **vraie personne**. On n’écrit pas ce qu’on n’oserait pas dire en face. On demande l’accord d’un ami avant de publier sa photo. Et on sait **se déconnecter** : les écrans fatiguent et consomment de l’énergie.

!> « Ce n’est pas moi qui l’ai jeté » n’empêche pas de ramasser : la cour est à tout le monde.

> Le civisme, c’est penser aux autres et respecter les règles, dans la rue comme en ligne.`,
          },
          questions: [
            ['Qu’est-ce que le civisme ?', ['Agir pour le bien de tous', 'Agir pour gagner de l’argent', 'Agir seulement pour sa famille', 'Agir quand on est puni'], 0, 'Le civisme, c’est agir pour le bien de tous en respectant les règles.'],
            ['Lequel de ces gestes est une incivilité ?', ['Doubler dans la file', 'Céder sa place', 'Tenir la porte', 'Trier ses déchets'], 0, 'Doubler ne respecte pas ceux qui attendent : c’est une incivilité.'],
            ['Céder sa place à une personne âgée dans le bus est un geste civique.', ['Vrai', 'Faux'], 0, 'Oui : on pense au bien-être de l’autre.'],
            ['Avant de publier la photo d’un ami, on doit…', ['lui demander son accord', 'ajouter un filtre', 'cacher son prénom', 'attendre le soir'], 0, 'Son image lui appartient : il faut son accord.'],
            ['Sur Internet, on peut écrire des insultes, car on est caché par un écran.', ['Vrai', 'Faux'], 1, 'Derrière l’écran, il y a une vraie personne. Insulter est interdit, en ligne aussi.'],
            ['Un geste qui gêne les autres et abîme la vie en commun est une ___.', ['incivilité', 'élection', 'politesse', 'loi'], 0, 'On parle d’incivilité : jeter par terre, insulter, doubler…', 'cm1-emc-incivilite'],
            ['Dans le train, Zoé veut écouter de la musique. Quel est le choix le plus civique ?', ['Mettre des écouteurs', 'Baisser un peu le son', 'Mettre le son à fond', 'Chanter par-dessus'], 0, 'Avec des écouteurs, elle ne gêne personne.'],
            ['Noé voit un papier qu’il n’a pas jeté. S’il le ramasse, il fait preuve de civisme.', ['Vrai', 'Faux'], 0, 'Il agit pour tous, sans y être obligé : c’est du civisme.'],
            ['Pourquoi dit-on que la politesse fait partie du civisme ?', ['Elle montre du respect', 'Elle est punie par la loi', 'Elle fait gagner du temps', 'Elle rend plus intelligent'], 0, 'Dire bonjour ou merci, c’est montrer aux autres qu’on les respecte.'],
            ['Quel geste est bon pour la planète ET pour la santé ?', ['Éteindre sa console plus tôt', 'Laisser l’écran en veille', 'Regarder des vidéos au lit', 'Jouer sur deux écrans'], 0, 'Moins d’écran, c’est moins d’énergie utilisée et un meilleur sommeil.'],
            ['Une incivilité ne gêne jamais que celui qui la fait.', ['Vrai', 'Faux'], 1, 'Au contraire : elle gêne les autres et abîme la vie de tous.'],
            ['Lina lit une rumeur méchante sur un camarade. Que faire ?', ['Ne pas la partager et prévenir', 'La partager à un seul ami', 'La commenter en riant', 'Répondre par une autre rumeur'], 0, 'On ne la fait pas circuler et on en parle à un adulte.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Voter : la démocratie',
          axe: 'La République',
          fiche: {
            accroche: 'Une personne, une voix : le peuple décide.',
            retenir: [
              'En démocratie, le pouvoir appartient au peuple.',
              'En France, on vote à partir de 18 ans. Le vote est secret.',
              'Celui qui a le plus de voix est élu.',
            ],
            image: 'a transparent ballot box with a white envelope going in',
          },
          lecon: {
            titre: 'L’élection des délégués',
            cours: `Aujourd’hui, la classe élit ses délégués. Awa et Malo sont **candidats**. Chacun présente ses idées. Puis chaque élève passe dans l’isoloir, seul, et glisse son papier dans l’urne.

## Le pouvoir au peuple
Le mot **démocratie** vient du grec : « demos », le peuple, et « kratos », le pouvoir. Dans une démocratie, ce sont les **citoyens** qui décident, en votant.

## Les règles du vote
En France, on vote à partir de **18 ans**.
- Le vote est **libre** : personne ne peut t’obliger à choisir quelqu’un.
- Le vote est **secret** : on passe dans l’**isoloir**.
- Le vote est **égal** : une personne, une voix.

## Compter les voix
% diagramme Awa=14 ; Malo=9 ; Blanc=2

Awa a 14 voix sur 25 : c’est plus de la moitié. Elle a la **majorité absolue**, elle est élue. Un bulletin **blanc** ne choisit aucun candidat.

## Une longue histoire
% frise 1789 = le peuple devient souverain ; 1848 = tous les hommes peuvent voter ; 1944 = les femmes obtiennent le droit de vote ; 1974 = on vote dès 18 ans

!> La majorité décide, mais elle doit respecter les droits de ceux qui ont perdu.

> En démocratie, le pouvoir appartient au peuple : il vote librement, en secret, chacun une voix.`,
          },
          questions: [
            ['À partir de quel âge vote-t-on en France ?', ['18 ans', '16 ans', '21 ans', '10 ans'], 0, 'On peut voter à sa majorité, à 18 ans.'],
            ['Dans une démocratie, à qui appartient le pouvoir ?', ['Au peuple', 'Au roi', 'À l’armée', 'Aux plus riches'], 0, 'Démocratie veut dire « pouvoir du peuple ».'],
            ['En France, le vote est secret.', ['Vrai', 'Faux'], 0, 'On vote seul dans l’isoloir : personne ne sait ce qu’on a choisi.'],
            ['Où glisse-t-on son bulletin de vote ?', ['Dans l’urne', 'Dans l’isoloir', 'Dans la boîte aux lettres', 'Dans le cartable'], 0, 'On prépare son vote dans l’isoloir, puis on le glisse dans l’urne.'],
            ['Le président a droit à deux voix quand il vote.', ['Vrai', 'Faux'], 1, 'Non : une personne, une voix, même pour le président.'],
            ['Qui est élu délégué ?\n% diagramme Inès=11 ; Tom=8 ; Lou=6', ['Inès', 'Tom', 'Lou', 'Personne'], 0, 'Inès a le plus de voix : 11.'],
            ['Combien d’élèves ont voté ?\n% diagramme Inès=11 ; Tom=8 ; Lou=6', ['25', '11', '19', '24'], 0, '11 + 8 + 6 = 25 votes.'],
            ['En quelle année les femmes ont-elles obtenu le droit de vote en France ?', ['1944', '1789', '1848', '1974'], 0, 'Elles l’obtiennent en 1944 et votent pour la première fois en 1945.'],
            ['Sami dit à Jade : « Vote pour moi ou tu n’es plus mon amie ! » Quelle règle oublie-t-il ?', ['Le vote est libre', 'Le vote est public', 'Le vote est payant', 'Le vote est à 18 ans'], 0, 'Personne ne doit forcer le choix d’un autre : le vote est libre.'],
            ['Une classe a 24 votes. Combien de voix faut-il au moins pour avoir plus de la moitié ?', ['13', '12', '24', '10'], 0, 'La moitié de 24 est 12 : il faut au moins 13 voix.'],
            ['Ceux qui ont perdu le vote n’ont plus le droit de donner leur avis.', ['Vrai', 'Faux'], 1, 'En démocratie, chacun garde ses droits et peut s’exprimer.'],
            ['Un bulletin blanc est un vote qui…', ['ne choisit aucun candidat', 'choisit tous les candidats', 'compte deux fois', 'va au gagnant'], 0, 'L’électeur a voté, mais sans choisir de candidat.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Tous égaux',
          axe: 'Vivre ensemble',
          fiche: {
            accroche: 'Différents, oui. Inégaux, jamais.',
            retenir: [
              'Tous les humains naissent libres et égaux en droits.',
              'Discriminer, c’est traiter quelqu’un moins bien pour ce qu’il est.',
              'Un stéréotype est une idée toute faite : on la vérifie !',
            ],
            image: 'colourful wooden figures of different shapes standing on the same level podium',
          },
          lecon: {
            titre: 'Pas de fille au foot ?',
            cours: `À la récré, Lina veut jouer au foot. « Non, répond un élève, les filles ne savent pas jouer ! » Pourtant, Lina s’entraîne en club deux fois par semaine. Cette phrase est-elle juste ?

## Égaux en droits
La **Déclaration des droits de l’homme et du citoyen**, en 1789, l’affirme : les hommes naissent « libres et égaux en droits ». Être égaux, ce n’est pas être pareils : on peut être grand, petit, blond, brun, croyant ou non. Mais chacun a les **mêmes droits** et mérite le même respect. C’est la **dignité**.

## Le stéréotype et le préjugé
Un **stéréotype** est une idée toute faite sur un groupe : « les filles ne savent pas jouer ». Juger quelqu’un avant de le connaître, c’est un **préjugé**.

## La discrimination
**Discriminer**, c’est traiter quelqu’un moins bien à cause de son origine, de son sexe, de sa religion, de son handicap… C’est **interdit par la loi**.
~ une idée toute faite → un jugement → une injustice

!> Aider davantage un élève en fauteuil n’est pas une injustice : une rampe lui permet d’entrer comme les autres.

> Nous sommes différents, mais égaux en droits. La discrimination est interdite.`,
          },
          questions: [
            ['Que veut dire « égaux en droits » ?', ['Avoir les mêmes droits', 'Avoir les mêmes goûts', 'Avoir la même taille', 'Avoir les mêmes notes'], 0, 'On peut être différents et avoir exactement les mêmes droits.'],
            ['Une idée toute faite sur un groupe de personnes s’appelle un ___.', ['stéréotype', 'souvenir', 'règlement', 'symbole'], 0, 'C’est un stéréotype, comme « les filles n’aiment pas le foot ».', 'cm1-emc-stereotype'],
            ['La discrimination est interdite par la loi.', ['Vrai', 'Faux'], 0, 'Oui : en France, la loi punit les discriminations.'],
            ['Quelle phrase est un stéréotype ?', ['Les garçons ne pleurent pas', 'Tom a pleuré hier', 'Certains enfants pleurent', 'Pleurer peut soulager'], 0, 'C’est une idée toute faite sur tous les garçons. Elle est fausse.'],
            ['Quel texte de 1789 dit que les hommes naissent libres et égaux en droits ?', ['La Déclaration des droits de l’homme', 'La Marseillaise', 'Le règlement de l’école', 'Le Code de la route'], 0, 'C’est la Déclaration des droits de l’homme et du citoyen.'],
            ['Pour être égaux, il faut être tous pareils.', ['Vrai', 'Faux'], 1, 'Non : on peut être différents et avoir les mêmes droits.'],
            ['Un magasin refuse d’embaucher Awa à cause de sa couleur de peau. C’est…', ['une discrimination', 'une élection', 'une opinion', 'une incivilité'], 0, 'Elle est traitée moins bien pour ce qu’elle est : la loi le punit.'],
            ['Yanis est en fauteuil. La mairie construit une rampe devant l’école. C’est…', ['une aide juste', 'un privilège', 'une discrimination', 'un gaspillage'], 0, 'La rampe lui permet d’entrer comme les autres : c’est l’égalité.'],
            ['Juger quelqu’un avant de le connaître, c’est avoir un préjugé.', ['Vrai', 'Faux'], 0, '« Pré-jugé » : jugé d’avance, sans savoir.'],
            ['Malo aime la danse. On se moque : « C’est pour les filles ! » Que répondre ?', ['Chacun choisit son activité', 'Arrête la danse', 'Danse en cachette', 'Choisis le foot'], 0, 'Une activité n’est ni pour les filles ni pour les garçons : chacun choisit.'],
            ['On peut refuser un élève à l’école publique à cause de sa religion.', ['Vrai', 'Faux'], 1, 'Non : l’école publique accueille tous les enfants.'],
            ['Dans quelle situation l’égalité n’est-elle PAS respectée ?', ['Les garçons choisissent en premier', 'Chacun joue à son tour', 'On tire au sort les équipes', 'Tous ont le même temps'], 0, 'Filles et garçons doivent avoir les mêmes droits.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Fraternité et empathie',
          axe: 'Vivre ensemble',
          fiche: {
            accroche: 'Se mettre à la place de l’autre.',
            retenir: [
              'L’empathie, c’est comprendre ce que ressent l’autre.',
              'La fraternité, c’est s’entraider, même sans être amis.',
              'On peut ne pas être d’accord et se respecter.',
            ],
            image: 'two hands forming a heart shape around a small sprout',
          },
          lecon: {
            titre: 'À la place de Sami',
            cours: `Sami est nouveau. À la récré, il reste seul contre le mur. Jade le voit. Elle pense : « Si j’étais à sa place, je serais triste. » Alors elle s’approche : « Tu viens jouer ? »

## L’empathie
L’**empathie**, c’est se mettre à la place de l’autre pour comprendre ce qu’il ressent. On regarde son visage, on écoute sa voix, on lui pose des questions.
~ j’observe → je comprends → j’agis

## La fraternité
La **fraternité** est le troisième mot de la devise. C’est **s’entraider**, même quand on n’est pas amis. Donner à une collecte alimentaire, aider un voisin âgé, ce sont des gestes de fraternité.

| L’égoïste | L’altruiste |
| pense d’abord à lui | pense aussi aux autres |
| garde tout | partage |

## Ne pas être d’accord
On a le droit d’avoir un avis différent. On écoute jusqu’au bout, on parle calmement, on critique une **idée**, jamais la **personne**.

!> Avoir de l’empathie ne veut pas dire être d’accord avec tout : on peut comprendre quelqu’un et lui dire non.

> L’empathie aide à comprendre l’autre. La fraternité pousse à l’aider.`,
          },
          questions: [
            ['Qu’est-ce que l’empathie ?', ['Comprendre ce que l’autre ressent', 'Être toujours d’accord', 'Avoir beaucoup d’amis', 'Gagner tous les débats'], 0, 'C’est se mettre à la place de l’autre.'],
            ['La fraternité fait partie de la devise de la République.', ['Vrai', 'Faux'], 0, 'Liberté, Égalité, Fraternité.'],
            ['Une personne qui pense aux autres et les aide est ___.', ['altruiste', 'égoïste', 'distraite', 'prudente'], 0, 'Altruiste est le contraire d’égoïste.', 'cm1-emc-altruiste'],
            ['Quel geste montre de la fraternité ?', ['Donner à une collecte', 'Garder son goûter', 'Gagner une course', 'Ranger sa chambre'], 0, 'Donner à ceux qui en ont besoin, c’est s’entraider.'],
            ['On n’aide que ses amis : c’est cela, la fraternité.', ['Vrai', 'Faux'], 1, 'Non : la fraternité, c’est aider même ceux qu’on ne connaît pas.'],
            ['Lou baisse la tête et ne parle plus. Que fais-tu d’abord ?', ['Je lui demande ce qui ne va pas', 'Je l’imite pour rire', 'Je l’ignore toute la journée', 'Je le raconte à toute la classe'], 0, 'Poser la question avec douceur, c’est de l’empathie.'],
            ['Pendant un débat, tu n’es pas d’accord avec Tom. Que dis-tu ?', ['« Je ne pense pas comme toi, car… »', '« Tu dis toujours n’importe quoi ! »', '« Tais-toi, tu as tort ! »', '« Tu es trop petit pour parler ! »'], 0, 'On critique l’idée, pas la personne, et on explique pourquoi.'],
            ['On peut comprendre la colère d’un ami et lui dire qu’il a eu tort de frapper.', ['Vrai', 'Faux'], 0, 'Comprendre ne veut pas dire tout accepter.'],
            ['Inès gagne la course, Noé pleure. Quelle phrase montre de l’empathie ?', ['« C’est dur de perdre, tu as bien couru »', '« Pleurer ne sert à rien »', '« J’ai gagné, c’est normal »', '« Tu n’avais qu’à courir »'], 0, 'Elle comprend ce que Noé ressent et l’encourage.'],
            ['Pourquoi l’empathie aide-t-elle à lutter contre le harcèlement ?', ['On comprend la peine de l’autre', 'On devient plus fort que lui', 'On évite de lui parler', 'On oublie ce qui s’est passé'], 0, 'Quand on imagine sa souffrance, on a envie de l’aider.'],
            ['Écouter l’autre jusqu’au bout est inutile si on pense qu’il a tort.', ['Vrai', 'Faux'], 1, 'L’écouter permet de le comprendre, et parfois de changer d’avis.'],
            ['Adam partage son parapluie avec un élève qu’il ne connaît pas. Il est…', ['altruiste', 'égoïste', 'jaloux', 'moqueur'], 0, 'Il pense aux autres et les aide.'],
          ],
        },
      ],
    },
  ],
}
