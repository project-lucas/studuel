// COMMUNICATION DES MARQUES — L3 SPORTBIZ.
// Matière `sb-communication-marques`, classe « L3 sportbiz »
// (bachelor 3e année, Sport Business Program). Les trois chapitres suivent
// le programme : un titre modifié là-bas doit l’être ici (le titre est la clé
// du chapitre en base).
//
// La 1re année a posé les bases (4P, AIDA, communiqué, pyramide inversée,
// culture graphique) : ici on passe au niveau du premier poste — identité et
// campagne 360, social media management avancé, plan RP et gestion de crise.
// Les marques, clubs et chiffres des cas pratiques sont FICTIFS.

const brut = {
  slug: 'sb-communication-marques',
  nom: 'Communication des marques',

  titreMigration: 'COMMUNICATION DES MARQUES L3 SPORTBIZ (3 chapitres)',

  motif: `Module de contenu du bachelor Sport Business, troisième année : la matière
sb-communication-marques (classe « L3 sportbiz »).

Cette migration installe les 3 chapitres du programme : communication visuelle,
social media management, relations publiques et relations presse. Chaque chapitre :
une leçon appliquée aux marques de sport, un cas pratique résolu et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Communication visuelle',
          axe: 'Communication des marques — 3e année',
          lecon: {
            titre: 'De l’identité visuelle à la campagne 360',
            cours: `Une marque de sport se reconnaît souvent avant même qu’on lise son nom : une forme, une couleur, une typographie suffisent. La **communication visuelle** organise ces signes pour qu’ils racontent tous la même histoire, du logo brodé sur un maillot à la vidéo verticale de six secondes. En 3e année, l’enjeu n’est plus de savoir ce qu’est un logo, mais de **piloter un système visuel cohérent** et de le décliner dans une campagne.

## L’identité visuelle, traduction d’une plateforme de marque
L’identité visuelle ne se dessine pas au hasard : elle traduit la **plateforme de marque** (mission, vision, valeurs, personnalité, promesse). Une marque de running qui promet « le plaisir de courir pour tous » n’aura pas les codes d’une marque de compétition élitiste.

| Élément | Rôle | Exemple de règle dans la charte |
| Logo et emblème | Signer, être reconnu en un coup d’œil | Zone de protection, taille minimale, versions monochromes |
| Palette | Créer une mémoire chromatique | Couleur principale, secondaires, codes CMJN, RVB et hexadécimaux |
| Typographies | Donner une voix écrite | Une police de titre, une police de texte, hiérarchie des tailles |
| Iconographie | Fixer le style des images | Photos en mouvement, lumière naturelle, vrais pratiquants |
| Motifs et gabarits | Accélérer la production | Grilles de mise en page pour posts, affiches, kakémonos |

La **charte graphique** (ou *brand book*) rassemble ces règles. Elle protège la cohérence quand des dizaines d’intervenants produisent : agence, service communication du club, partenaires, revendeurs.

!> Refaire son logo ne règle pas un problème de positionnement : si la promesse est floue, un nouveau dessin ne fera que l’habiller.

## Lire une image : la sémiologie
La **sémiologie** étudie les signes et la manière dont ils produisent du sens. Deux niveaux de lecture sont essentiels.

- La **dénotation** : ce que l’image montre objectivement (une joueuse sous la pluie, maillot boueux).
- La **connotation** : ce qu’elle suggère culturellement (la détermination, le refus d’abandonner).

On distingue aussi trois familles de signes : les **signes iconiques** (ce qui est représenté : personnes, objets, décor), les **signes plastiques** (cadrage, couleur, lumière, composition) et les **signes linguistiques** (accroche, slogan, signature). Une contre-plongée grandit l’athlète ; un noir et blanc évoque l’héritage ; un gros plan sur le visage installe l’émotion. Le texte, enfin, **ancre** le sens : il oriente une image ambiguë vers l’interprétation voulue.

> Une bonne image de marque se lit en trois secondes : ce qu’elle montre, ce qu’elle veut dire, et qui la signe.

## La campagne 360
Une **campagne 360** diffuse un même concept sur l’ensemble des points de contact : médias payés, propres et gagnés.

~ Insight → Concept → Key visual → Déclinaisons → Activation → Mesure

- **Paid media** : affichage, TV, publicité sociale, presse.
- **Owned media** : site, applications, réseaux sociaux de la marque, boutiques, stade.
- **Earned media** : retombées presse, partages, contenus créés par les fans.

Le **key visual** est l’image maîtresse de la campagne. Il porte l’idée créative et sert de matrice à toutes les déclinaisons. Une campagne 360 n’est pas la somme de supports juxtaposés : c’est **une idée unique** qui s’adapte à chaque support sans se perdre.

## Les déclinaisons : adapter sans trahir
Décliner, c’est adapter le key visual aux formats et aux usages : affiche 4 × 3, abribus, bannière web, story verticale 9:16, post carré, écran géant du stade, PLV en magasin. Chaque format impose ses contraintes : lisibilité à distance pour l’affichage, son coupé par défaut sur mobile, quelques secondes d’attention dans un fil.

1. Hiérarchiser : une seule information principale par format.
2. Recadrer : le sujet reste lisible du 16:9 au 9:16.
3. Raccourcir : l’accroche d’une affiche n’est pas celle d’une story.
4. Vérifier : couleurs, logo et mentions légales conformes à la charte.

## Cas pratique
*Allure*, marque fictive de chaussures de running, lance un modèle destiné aux coureurs débutants. Budget de campagne : **400 000 €**. L’insight retenu : beaucoup de débutants n’osent pas dire « je suis coureur ». Concept : « Tu cours ? Alors tu es coureur. »

Analyse : la cible est jeune, mobile, sensible aux pairs ; la marque doit montrer de vrais pratiquants, pas des champions. Le key visual montre une coureuse essoufflée mais souriante, plan large, lumière du matin, accroche courte.

Recommandation de répartition :

| Poste | Part | Montant |
| Production (shooting, vidéo, déclinaisons) | 25 % | 100 000 € |
| Achat média (social, affichage urbain) | 55 % | 220 000 € |
| Activation (runs gratuits en ville, ambassadeurs) | 20 % | 80 000 € |

Total : 100 000 + 220 000 + 80 000 = **400 000 €**. Les déclinaisons prioritaires sont la story 9:16 et l’affichage près des parcs. La mesure suivra la notoriété assistée avant et après campagne, le trafic en boutique et le nombre d’inscrits aux runs.`,
          },
          questions: [
            ['Quel document rassemble les règles d’usage du logo, des couleurs et des typographies d’une marque ?', ['La charte graphique', 'Le brief créatif', 'Le plan média', 'Le communiqué de presse'], 0, 'La charte graphique fixe les règles qui garantissent la cohérence visuelle.'],
            ['Dans une affiche, la dénotation correspond…', ['Aux valeurs suggérées par l’image', 'À ce que l’image montre objectivement', 'Au slogan de la marque', 'Au budget de production'], 1, 'La dénotation est le niveau littéral : ce qui est effectivement représenté.'],
            ['Une contre-plongée sur un athlète connote le plus souvent…', ['La fragilité', 'La puissance et la grandeur', 'L’humour', 'La nostalgie'], 1, 'Filmer d’en bas grandit le sujet et suggère la puissance.'],
            ['Le cadrage, la lumière et la couleur appartiennent aux signes…', ['Linguistiques', 'Iconiques', 'Plastiques', 'Juridiques'], 2, 'Les signes plastiques relèvent de la forme de l’image.'],
            ['Quel est le rôle du texte qui accompagne une image publicitaire ambiguë ?', ['Remplacer le logo', 'Ancrer le sens voulu', 'Augmenter le budget média', 'Supprimer la connotation'], 1, 'Le texte oriente la lecture vers l’interprétation choisie par la marque.'],
            ['Dans une campagne 360, les retombées presse et les partages spontanés relèvent…', ['Du paid media', 'De l’owned media', 'De l’earned media', 'Du hors média'], 2, 'L’earned media est la visibilité gagnée, non achetée.'],
            ['Le site et l’application d’une marque sont des médias propres (owned media).', ['Vrai', 'Faux'], 0, 'La marque possède et contrôle ces canaux.'],
            ['Qu’est-ce que le key visual d’une campagne ?', ['La liste des supports achetés', 'L’image maîtresse qui porte l’idée créative', 'Le logo redessiné', 'Le rapport de fin de campagne'], 1, 'Le key visual sert de matrice à toutes les déclinaisons.'],
            ['Une campagne 360 réussie se caractérise surtout par…', ['Un concept différent sur chaque support', 'Une idée unique adaptée à chaque point de contact', 'La présence sur le plus grand nombre de supports possible', 'L’absence de mesure'], 1, 'La force du 360 vient de la cohérence d’une idée déclinée partout.'],
            ['Pour décliner une affiche en story verticale, quelle précaution est prioritaire ?', ['Garder exactement le même texte long', 'Recadrer pour que le sujet reste lisible en 9:16', 'Supprimer le logo', 'Changer de palette'], 1, 'Le passage au format vertical impose de recadrer le sujet.'],
            ['Changer de logo suffit à corriger un positionnement flou.', ['Vrai', 'Faux'], 1, 'Le logo traduit la plateforme de marque ; si celle-ci est floue, le dessin n’y change rien.'],
            ['Sur un budget de 400 000 €, combien représentent 55 % consacrés à l’achat média ?', ['200 000 €', '220 000 €', '240 000 €', '180 000 €'], 1, '400 000 × 0,55 = 220 000 €.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Social media management',
          axe: 'Communication des marques — 3e année',
          lecon: {
            titre: 'Piloter les réseaux sociaux d’une marque de sport',
            cours: `Le **social media manager** ne se contente plus de publier : il construit une stratégie par plateforme, anime une communauté, protège la marque, écoute ce qui se dit d’elle et rend des comptes chiffrés. Dans le sport, où l’actualité tombe chaque week-end et où les fans réagissent à chaud, c’est un métier de **méthode** autant que de créativité.

## Une stratégie par plateforme
Publier le même contenu partout est l’erreur la plus fréquente. Chaque plateforme a ses usages, ses formats et son public.

| Plateforme | Usage dominant | Format qui fonctionne | Objectif typique |
| Instagram | Image de marque, coulisses | Carrousels, Reels, stories | Notoriété, désirabilité |
| TikTok | Divertissement, tendances | Vidéo verticale courte, rythmée | Toucher les jeunes publics |
| YouTube | Contenu long et recherche | Documentaires, résumés, tutoriels | Profondeur, fidélisation |
| LinkedIn | Écosystème professionnel | Posts experts, annonces partenaires | B2B, recrutement, sponsors |
| X | Actualité en direct | Messages courts, live du match | Réactivité, médias |

La **ligne éditoriale** fixe le ton, les thèmes (piliers de contenu) et ce que la marque ne dira jamais. Le **calendrier éditorial** planifie les temps forts (matchs, lancements, mercato) et laisse de la place à la réactivité.

## Comprendre les algorithmes sans les fantasmer
Les règles précises des algorithmes changent souvent et ne sont jamais totalement publiques : se méfier des « astuces » affirmées sans source. Quelques principes restent stables : les plateformes cherchent à garder l’utilisateur, donc elles favorisent les contenus qui **retiennent l’attention** (temps de visionnage, vidéo regardée jusqu’au bout), qui **suscitent des interactions** (commentaires, partages, enregistrements) et qui sont **pertinents** pour la personne qui les voit.

> On n’optimise pas pour l’algorithme, on optimise pour l’attention de la cible : l’algorithme suit.

## Modération et gestion de communauté
La **modération** protège la communauté et la marque. Elle s’appuie sur une **charte de modération** publique (ce qui est supprimé : insultes, propos racistes ou sexistes, spam, données personnelles) et sur une **grille de réponse** interne.

1. Qualifier le message : question, critique argumentée, troll, propos illicite.
2. Répondre vite aux questions et aux critiques fondées, sur un ton constant.
3. Masquer ou supprimer les propos illicites, et les signaler à la plateforme.
4. Escalader vers la direction ou le juridique quand un message peut devenir une crise.

!> Supprimer une critique légitime est souvent pire que la critique elle-même : capture d’écran, effet Streisand, perte de confiance.

## Social listening et reporting
Le **social listening** consiste à écouter ce qui se dit de la marque, de ses concurrents et de son secteur, au-delà de ses propres comptes : volume de mentions, tonalité, sujets émergents, influenceurs qui comptent. Il sert à anticiper une crise, trouver des idées de contenu et mesurer l’image.

Le **reporting** transforme les données en décisions. Il distingue les indicateurs de **visibilité** (portée, impressions), d’**engagement** et de **conversion** (clics, ventes, inscriptions).

= Taux d’engagement = interactions ÷ portée × 100
= CPM = coût de la campagne ÷ impressions × 1 000

Le taux d’engagement peut aussi se calculer par rapport au nombre d’abonnés : l’essentiel est de **toujours préciser la base** et de garder la même d’un rapport à l’autre.

## Le budget paid
L’organique ne suffit plus pour toucher de nouveaux publics. Le **paid social** permet de cibler (âge, centres d’intérêt, zone autour du stade), de pousser les meilleurs contenus et de mesurer précisément. On l’achète au **CPM** (coût pour mille impressions), au **CPC** (coût par clic) ou à l’objectif. La règle : tester plusieurs créations sur de petits budgets, puis concentrer la dépense sur celles qui performent.

## Cas pratique
Le *BC Val-de-Loire*, club fictif de basket de deuxième division, veut remplir sa salle de 3 000 places. Constat : ses comptes publient les mêmes visuels partout, et l’essentiel de l’audience a plus de 35 ans.

Analyse : le dernier post de résumé a atteint une portée de 90 000 personnes pour 4 500 interactions, soit 4 500 ÷ 90 000 × 100 = **5 %** d’engagement, un bon niveau qu’il faut exploiter.

Recommandation :
- TikTok et Reels : actions spectaculaires et coulisses de vestiaire, pour les 15-25 ans ;
- LinkedIn : annonces partenaires et offres d’hospitalité pour les entreprises locales ;
- paid social de **6 000 €** sur la saison, ciblé à 30 km autour de la salle, avec un CPM estimé à 5 € : 6 000 ÷ 5 × 1 000 = **1 200 000 impressions** ;
- un reporting mensuel reliant impressions, clics vers la billetterie et billets vendus par code promo dédié.`,
          },
          questions: [
            ['Quelle plateforme est la plus adaptée pour annoncer un partenariat à des décideurs d’entreprise ?', ['TikTok', 'LinkedIn', 'Snapchat', 'Twitch'], 1, 'LinkedIn est le réseau de l’écosystème professionnel et du B2B.'],
            ['Publier exactement le même contenu sur toutes les plateformes est une bonne pratique.', ['Vrai', 'Faux'], 1, 'Chaque plateforme a ses formats et ses usages ; le contenu doit être adapté.'],
            ['Quel document fixe le ton, les thèmes et les limites de prise de parole d’une marque sur les réseaux ?', ['Le calendrier éditorial', 'La ligne éditoriale', 'Le plan de trésorerie', 'Le dossier de presse'], 1, 'La ligne éditoriale définit quoi dire, comment et ce qu’on ne dira pas.'],
            ['Quel principe des algorithmes sociaux reste stable malgré leurs évolutions ?', ['Ils favorisent les publications les plus longues', 'Ils favorisent les contenus qui retiennent l’attention et suscitent des interactions', 'Ils affichent les posts dans l’ordre strictement chronologique', 'Ils ignorent le temps de visionnage'], 1, 'Les plateformes cherchent à garder l’utilisateur, donc elles valorisent l’attention et l’engagement.'],
            ['Un message contenant des propos racistes sous un post du club doit être…', ['Laissé en ligne pour la liberté d’expression', 'Masqué ou supprimé et signalé à la plateforme', 'Commenté avec humour', 'Épinglé en haut des commentaires'], 1, 'Les propos illicites sont retirés et signalés, conformément à la charte de modération.'],
            ['Pourquoi supprimer une critique légitime est-il risqué ?', ['Cela augmente le CPM', 'Cela peut provoquer captures d’écran, effet Streisand et perte de confiance', 'Cela est interdit par le Code du sport', 'Cela réduit automatiquement le nombre d’abonnés'], 1, 'La suppression d’une critique fondée amplifie souvent le problème.'],
            ['Le social listening consiste à…', ['Écouter uniquement les commentaires de ses propres posts', 'Suivre ce qui se dit de la marque, des concurrents et du secteur sur l’ensemble du web social', 'Acheter des abonnés', 'Programmer les publications'], 1, 'Il dépasse les comptes de la marque pour capter mentions, tonalité et tendances.'],
            ['Un post atteint 40 000 personnes et génère 1 200 interactions. Quel est son taux d’engagement sur la portée ?', ['1,2 %', '3 %', '4 %', '30 %'], 1, '1 200 ÷ 40 000 × 100 = 3 %.'],
            ['Une campagne coûte 2 000 € et génère 500 000 impressions. Quel est son CPM ?', ['2 €', '4 €', '25 €', '0,4 €'], 1, '2 000 ÷ 500 000 × 1 000 = 4 €.'],
            ['Que signifie CPC ?', ['Coût par conversion', 'Coût par clic', 'Contenu par communauté', 'Calendrier de publication commerciale'], 1, 'Le CPC est le prix payé pour chaque clic sur la publicité.'],
            ['Dans un reporting, le nombre de billets vendus via un code promo social est un indicateur de…', ['Visibilité', 'Conversion', 'Notoriété spontanée', 'Modération'], 1, 'Il mesure une action concrète générée par la campagne.'],
            ['Quelle méthode est recommandée pour dépenser un budget paid social ?', ['Tout miser d’emblée sur une seule création', 'Tester plusieurs créations sur de petits budgets puis concentrer sur les meilleures', 'Répartir le budget à parts égales sans jamais mesurer', 'Attendre la fin de saison pour lancer les publicités'], 1, 'Le test puis la concentration maximisent l’efficacité de chaque euro.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Relations publiques et relations presse',
          axe: 'Communication des marques — 3e année',
          lecon: {
            titre: 'Gagner la confiance des médias et traverser une crise',
            cours: `Les **relations publiques** (RP) regroupent les actions qui construisent la confiance entre une organisation et ses publics : médias, partenaires, institutions, collectivités, supporters. Les **relations presse** en sont une partie : elles visent à obtenir des retombées dans les médias, sans les acheter. En 1re année, on a appris à écrire un communiqué ; en 3e année, on bâtit un **plan RP** complet et on apprend à gérer une crise.

## Le plan RP
Un plan RP part d’objectifs précis et s’étale dans le temps.

~ Diagnostic → Objectifs → Publics → Messages clés → Actions → Calendrier → Mesure

- **Diagnostic** : image actuelle, retombées passées, sujets sensibles.
- **Publics** : journalistes sportifs, presse économique, presse locale, médias spécialisés, créateurs de contenu.
- **Messages clés** : trois idées maximum, formulées simplement, que tous les porte-parole répètent.
- **Actions** : communiqués, conférences de presse, voyages de presse, interviews exclusives, événements.
- **Mesure** : nombre et qualité des retombées, tonalité, reprise des messages clés, audience des supports.

!> Mesurer les retombées en « équivalent publicitaire » (le prix qu’aurait coûté l’espace) est une pratique répandue mais critiquée : elle ignore la tonalité et la crédibilité du média.

## Communiqué, dossier de presse et relation avec les journalistes
| Outil | Contenu | Quand l’utiliser |
| Communiqué de presse | Une information, une page | Annonce ponctuelle : signature, résultat, nomination |
| Dossier de presse | Contexte complet, chiffres, biographies, visuels | Lancement, événement, saison |
| Kit média en ligne | Logos, photos libres de droits, vidéos | En permanence, pour faciliter le travail |
| Exclusivité | Information donnée à un seul média | Pour maximiser l’impact d’une annonce forte |

La relation presse repose sur la **confiance** : un **fichier presse** à jour et ciblé, un **angle** adapté à chaque média (le quotidien régional veut l’emploi local, la presse économique veut le modèle d’affaires) et le respect des contraintes des journalistes (bouclage, embargo). Un journaliste n’est ni un client ni un relais publicitaire : il reste libre de son traitement.

## Le porte-parole et le media training
Le **porte-parole** incarne l’organisation : président, directeur général, capitaine, ambassadeur. Il doit être légitime sur le sujet, disponible et préparé. Le **media training** l’entraîne à porter les messages clés, à répondre aux questions difficiles, à gérer le direct.

1. Préparer trois messages clés et les preuves qui les appuient.
2. Anticiper les questions gênantes et rédiger des réponses honnêtes.
3. Répondre court, puis revenir au message (technique du pont).
4. Ne jamais dire « pas de commentaire » sans expliquer pourquoi.

> En RP, tout ce qui est dit à un journaliste peut être publié : le « off » est un accord de confiance, jamais une garantie.

## La gestion de crise
Une **crise** est un événement qui menace la réputation, l’activité ou la sécurité : accident lors d’un événement, comportement d’un athlète sponsorisé, défaut d’un produit, polémique virale. On anticipe avec une **cellule de crise** désignée à l’avance, une cartographie des risques et des messages d’attente prêts (*holding statement*).

Les règles de la prise de parole : **rapidité** (prendre la parole avant que d’autres ne la prennent pour vous), **transparence** sur ce que l’on sait et ne sait pas, **empathie** envers les personnes touchées, **unicité** de la parole (un seul porte-parole, un seul message), puis **actions correctives** visibles.

## L’e-réputation
L’**e-réputation** est l’image d’une marque telle qu’elle apparaît en ligne : résultats des moteurs de recherche, avis, réseaux sociaux, forums. Elle se surveille par une veille permanente et se construit par des contenus de fond. Face à un article inexact, la marque peut demander une rectification et, dans certains cas, exercer un **droit de réponse** prévu par la loi sur la presse ; face à un avis négatif, une réponse publique courtoise et factuelle est presque toujours préférable au silence.

## Cas pratique
*Trace*, équipementier fictif, sponsorise une jeune nageuse. Un vendredi soir, une vidéo montre un lot de combinaisons de la marque qui se déchirent à l’échauffement d’une compétition régionale. La vidéo circule fortement en quelques heures.

Analyse : le risque touche la promesse de la marque (la performance) et l’athlète, qui n’y est pour rien. Le pire scénario serait le silence jusqu’à lundi.

Recommandation :
- dans l’heure, un message d’attente : la marque a vu la vidéo, prend le sujet au sérieux, enquête et reviendra vers le public dans les 24 heures ;
- cellule de crise le soir même : production, qualité, juridique, communication ;
- le lendemain, un seul porte-parole (le directeur général) annonce les faits établis, le rappel et l’échange gratuit du lot concerné ;
- soutien public à l’athlète, sans la mettre en avant pour défendre le produit ;
- un mois plus tard, un bilan transparent sur les causes et les mesures prises, et une mesure de la tonalité des mentions avant et après la crise.`,
          },
          questions: [
            ['Quelle différence principale sépare les relations presse de la publicité ?', ['Les relations presse sont plus chères', 'En relations presse, l’espace n’est pas acheté et le journaliste reste libre de son traitement', 'La publicité ne passe jamais dans les médias', 'Les relations presse ne concernent que la télévision'], 1, 'Les retombées presse se gagnent : le média décide seul de publier et de l’angle.'],
            ['Combien de messages clés un plan RP doit-il idéalement retenir ?', ['Un par journaliste', 'Trois au maximum', 'Au moins dix', 'Aucun, il faut improviser'], 1, 'Peu de messages, simples et répétés, sont mieux retenus.'],
            ['Quel outil présente le contexte complet d’un lancement avec chiffres, biographies et visuels ?', ['Le communiqué de presse', 'Le dossier de presse', 'Le holding statement', 'Le droit de réponse'], 1, 'Le dossier de presse donne aux journalistes toute la matière d’un sujet.'],
            ['Mesurer des retombées en « équivalent publicitaire » est critiqué parce que…', ['C’est interdit par la loi', 'Cela ignore la tonalité et la crédibilité du média', 'Cela surestime toujours le coût du communiqué', 'Les journalistes le refusent'], 1, 'Un article négatif aurait la même « valeur » qu’un article positif.'],
            ['Pour un quotidien régional, quel angle est le plus pertinent pour annoncer l’implantation d’un centre d’entraînement ?', ['Le modèle financier détaillé du groupe', 'L’emploi local et l’impact pour le territoire', 'La stratégie internationale de la marque', 'Le cours de bourse de l’actionnaire'], 1, 'La presse locale s’intéresse d’abord aux retombées pour ses lecteurs.'],
            ['Une information donnée « en off » à un journaliste est juridiquement garantie de ne jamais être publiée.', ['Vrai', 'Faux'], 1, 'Le off repose sur un accord de confiance, pas sur une garantie.'],
            ['La technique du pont en interview consiste à…', ['Refuser toutes les questions', 'Répondre brièvement puis revenir à son message clé', 'Renvoyer le journaliste vers un autre porte-parole', 'Poser des questions au journaliste'], 1, 'Elle permet de rester honnête tout en ramenant l’échange vers ses messages.'],
            ['Qu’est-ce qu’un holding statement en gestion de crise ?', ['Un communiqué financier annuel', 'Un message d’attente préparé, publié vite en attendant les faits', 'Un contrat de sponsoring', 'Un démenti systématique'], 1, 'Il permet de prendre la parole rapidement sans affirmer ce qui n’est pas établi.'],
            ['Laquelle de ces règles relève de la bonne gestion de crise ?', ['Multiplier les porte-parole pour occuper l’espace', 'Attendre que la polémique retombe d’elle-même', 'Unicité de la parole : un porte-parole, un message', 'Nier les faits tant qu’ils ne sont pas prouvés par la presse'], 2, 'Une parole unique évite les contradictions qui aggravent la crise.'],
            ['La cellule de crise doit idéalement être…', ['Créée après la première question d’un journaliste', 'Désignée à l’avance, avec ses rôles définis', 'Composée uniquement du service communication', 'Confiée à l’athlète concerné'], 1, 'L’anticipation fait gagner un temps décisif le jour de la crise.'],
            ['Face à un avis négatif mais argumenté sur une marque, la réponse la plus recommandée est…', ['Le supprimer', 'Ne jamais répondre', 'Répondre publiquement, avec courtoisie et faits', 'Menacer l’auteur de poursuites'], 2, 'Une réponse factuelle montre l’écoute de la marque à tous les lecteurs.'],
            ['La loi française sur la presse prévoit, dans certains cas, un droit de réponse pour la personne mise en cause dans un article.', ['Vrai', 'Faux'], 0, 'Le droit de réponse permet de faire publier sa version dans le même média.'],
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
