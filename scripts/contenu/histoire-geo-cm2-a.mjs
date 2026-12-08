// Histoire-Géo — CM2, lot A : l’Histoire, de la Révolution à nos jours (08/12/2026).
// Sommaire : docs/CADRAGE-PRIMAIRE.md. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/histoire-geo-cm2-a.mjs

const F1 = '1792 = La République est proclamée ; 1799 = Bonaparte prend le pouvoir ; 1804 = Napoléon devient empereur ; 1815 = Défaite de Waterloo'
const F2 = '1848 = La IIe République ; 1852 = Le Second Empire ; 1870 = La IIIe République ; 1882 = L’école devient obligatoire ; 1905 = L’Église et l’État sont séparés'
const F3 = 'Vers 1830 = Les premiers chemins de fer ; 1884 = Les syndicats sont autorisés ; 1889 = La tour Eiffel ; 1895 = Le cinéma des frères Lumière'
const F4 = '1914 = Le début de la guerre ; 1916 = La bataille de Verdun ; 1918 = L’armistice du 11 novembre ; 1919 = Le traité de Versailles'
const F5 = '1939 = La guerre commence ; 1940 = La défaite de la France ; 1944 = Le débarquement en Normandie ; 1945 = La fin de la guerre en Europe'
const F6 = '18 juin 1940 = L’appel du général de Gaulle ; 1942 = La rafle du Vél’ d’Hiv ; 1943 = Mort de Jean Moulin ; 27 janvier 1945 = Libération d’Auschwitz'
const F7 = '1945 = Les femmes votent ; 1958 = La Ve République ; 1962 = Le président élu par tous ; 1981 = La peine de mort est abolie ; 2002 = L’euro en pièces et billets'

export default {
  slug: 'histoire-geo',
  nom: 'Histoire-Géo',

  titreMigration: 'HISTOIRE-GÉO CM2 (A)',

  motif: 'Le primaire, lot CM2 : de la République à l’Empire, les Républiques, l’âge industriel, les deux guerres mondiales, la Résistance et la mémoire, la France depuis 1945.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'De la République à l’Empire',
          axe: 'Histoire',
          fiche: {
            accroche: 'Du roi à la République, puis à l’empereur Napoléon.',
            retenir: [
              'En 1792, la France devient une République : il n’y a plus de roi.',
              'Napoléon Bonaparte devient empereur des Français en 1804.',
              'Il crée le Code civil, mais il est vaincu à Waterloo en 1815.',
            ],
            image: 'a black bicorne hat of the Napoleonic era on a white background',
          },
          lecon: {
            titre: 'Du roi à l’empereur',
            cours: `Sami visite les Invalides, à Paris. Sous le grand dôme se trouve le tombeau de Napoléon. Qui était cet homme, et comment est-il devenu empereur ?

## De la Révolution à la République
En 1789, la Révolution commence. En 1792, la France devient une **République** : il n’y a plus de roi. Louis XVI meurt en 1793. Les rois d’Europe font la guerre à la France. La jeune République doit se défendre.

## Napoléon Bonaparte
Napoléon naît en 1769, en Corse. Jeune général, il gagne de grandes victoires. En 1799, il prend le pouvoir. En 1804, il devient **empereur** des Français. Il est sacré à Notre-Dame de Paris.

## Un chef qui organise la France
Napoléon crée les lycées et la Légion d’honneur. En 1804, il fait écrire le **Code civil** : des lois écrites, les mêmes dans toute la France.

## La chute
Napoléon fait la guerre à l’Europe. Il gagne à Austerlitz en 1805. Mais en 1815, il est battu à **Waterloo**. Il est exilé à Sainte-Hélène, une île lointaine de l’Atlantique, où il meurt en 1821. Un roi revient alors sur le trône.

% frise ${F1}

~ Révolution → République → Empire

!> Napoléon n’est pas un roi : il est empereur, et la France devient un Empire.

> En 1792, la France devient une République ; en 1804, Napoléon est sacré empereur.`,
          },
          questions: [
            ['En quelle année la France devient-elle une République ?', ['1792', '1804', '1815', '1799'], 0, 'En 1792, la République est proclamée : il n’y a plus de roi.'],
            ['Napoléon Bonaparte est né en Corse.', ['Vrai', 'Faux'], 0, 'Napoléon naît en 1769 à Ajaccio, en Corse.'],
            ['Que devient Napoléon Bonaparte en 1804 ?', ['Empereur des Français', 'Roi des Français', 'Président de la France', 'Général en chef des armées'], 0, 'En 1804, il est sacré empereur à Notre-Dame de Paris.'],
            [`Quel événement a lieu en dernier ?\n% frise ${F1}`, ['La défaite de Waterloo', 'Le sacre de Napoléon', 'La République proclamée', 'Bonaparte prend le pouvoir'], 0, 'Waterloo, en 1815, est l’événement le plus récent de la frise.'],
            ['Sous une République, la France est dirigée par un roi.', ['Vrai', 'Faux'], 1, 'Dans une République, il n’y a pas de roi.'],
            ['En 1804, Napoléon fait écrire le ___ civil, un recueil de lois.', ['Code', 'Traité', 'Décret', 'Livre'], 0, 'Le Code civil rassemble des lois écrites, les mêmes pour tous.', 'cm2-hg-empire-code'],
            ['Dans quelle ville Napoléon est-il sacré empereur ?', ['À Paris, à Notre-Dame', 'À Versailles, au château', 'À Reims, à la cathédrale', 'À Ajaccio, en Corse'], 0, 'Le sacre a lieu à Notre-Dame de Paris, en 1804.'],
            [`Combien d’années séparent la République du sacre de Napoléon ?\n% frise ${F1}`, ['12 ans', '10 ans', '14 ans', '22 ans'], 0, '1804 − 1792 = 12 ans.'],
            ['Napoléon est vaincu à Waterloo en 1815.', ['Vrai', 'Faux'], 0, 'Waterloo, en 1815, est sa dernière défaite.'],
            ['Pourquoi le Code civil est-il important ?', ['Il fixe les mêmes lois pour toute la France', 'Il redonne tout le pouvoir au roi de France', 'Il oblige tous les enfants à entrer au lycée', 'Il permet à chaque région de faire ses lois'], 0, 'Il rassemble des lois écrites valables dans toute la France.'],
            ['Napoléon a fini sa vie à Paris, sur le trône.', ['Vrai', 'Faux'], 1, 'Vaincu, il meurt en exil à Sainte-Hélène en 1821.'],
            ['Où Napoléon est-il envoyé en exil après Waterloo ?', ['À Sainte-Hélène, île de l’Atlantique', 'À l’île d’Elbe, dans la Méditerranée', 'En Corse, dans son île de naissance', 'À Londres, chez ses ennemis anglais'], 0, 'Après Waterloo, il est exilé sur l’île de Sainte-Hélène.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La IIe et la IIIe République',
          axe: 'Histoire',
          fiche: {
            accroche: 'Le vote pour tous, l’école de Jules Ferry et la laïcité.',
            retenir: [
              'En 1848, tous les hommes peuvent voter : c’est le suffrage universel.',
              'Jules Ferry rend l’école gratuite, laïque et obligatoire.',
              'La loi de 1905 sépare les Églises et l’État : c’est la laïcité.',
            ],
            image: 'an old wooden school desk with an inkwell and a slate on a white background',
          },
          lecon: {
            titre: 'Une République pour tous',
            cours: `Zoé passe devant l’entrée de son école. Au-dessus de la porte, elle lit : « Liberté, Égalité, Fraternité ». Cette école existe grâce à des lois votées au XIXe siècle.

## La IIe République
En 1848, une révolution chasse le roi. C’est la **IIe République**. Tous les hommes peuvent voter : c’est le **suffrage universel** masculin. Les femmes ne votent pas encore. L’esclavage est aboli. Louis-Napoléon Bonaparte, neveu de Napoléon Ier, est élu président. En 1852, il se fait empereur : c’est Napoléon III.

## La IIIe République
En 1870, Napoléon III perd la guerre contre la Prusse. Son empire tombe. La **IIIe République** est proclamée le 4 septembre 1870.

## L’école de Jules Ferry
Dans les années 1880, Jules Ferry fait voter des lois pour l’école.

| Mot | Sens |
| gratuite | les familles ne paient pas |
| laïque | on n’y enseigne aucune religion |
| obligatoire | tous les enfants de 6 à 13 ans y vont |

## La laïcité
En 1905, une loi sépare les Églises et l’État. L’État ne favorise aucune religion. Chacun est libre de croire ou de ne pas croire.

% frise ${F2}

!> Ne confonds pas : Napoléon III est le neveu de Napoléon Ier, pas son fils.

> Sous la IIIe République, l’école devient gratuite, laïque et obligatoire, et l’Église est séparée de l’État.`,
          },
          questions: [
            ['Qui est élu président de la IIe République en 1848 ?', ['Louis-Napoléon Bonaparte', 'Louis-Philippe d’Orléans', 'Napoléon Ier Bonaparte', 'Charles X de Bourbon'], 0, 'Louis-Napoléon Bonaparte est élu en 1848, puis devient Napoléon III.'],
            ['En 1848, tous les hommes peuvent voter.', ['Vrai', 'Faux'], 0, 'C’est le suffrage universel masculin.'],
            ['Que veut dire « école laïque » ?', ['Elle n’enseigne aucune religion', 'Elle est réservée aux garçons', 'Elle ne coûte rien aux familles', 'Elle ouvre aussi le dimanche'], 0, 'Dans une école laïque, on n’enseigne pas de religion.'],
            [`Quel événement a lieu en premier ?\n% frise ${F2}`, ['La IIe République', 'Le Second Empire', 'La IIIe République', 'L’école obligatoire'], 0, '1848 est la date la plus ancienne de la frise.'],
            ['Sous la IIe République, les femmes votent.', ['Vrai', 'Faux'], 1, 'Seuls les hommes votent : les femmes voteront bien plus tard.'],
            ['Quand tous les hommes peuvent voter, on parle de suffrage ___.', ['universel', 'restreint', 'familial', 'régional'], 0, 'Le suffrage est universel quand tous les citoyens ont le droit de voter.', 'cm2-hg-republiques-suffrage'],
            ['À quel âge l’école est-elle obligatoire sous Jules Ferry ?', ['De 6 à 13 ans', 'De 3 à 10 ans', 'De 8 à 16 ans', 'De 6 à 18 ans'], 0, 'Depuis 1882, tous les enfants vont à l’école de 6 à 13 ans.'],
            [`Combien d’années séparent la IIIe République de la loi de 1905 ?\n% frise ${F2}`, ['35 ans', '25 ans', '45 ans', '33 ans'], 0, '1905 − 1870 = 35 ans.'],
            ['La loi de 1905 sépare les Églises et l’État.', ['Vrai', 'Faux'], 0, 'C’est la loi de séparation, qui fonde la laïcité.'],
            ['Pourquoi Napoléon III perd-il le pouvoir en 1870 ?', ['Il perd la guerre contre la Prusse', 'Il est battu par les Anglais', 'Le peuple le rejette par un vote', 'Il meurt pendant la guerre'], 0, 'Vaincu par la Prusse, il tombe et la IIIe République est proclamée.'],
            ['Jules Ferry est le neveu de Napoléon Ier.', ['Vrai', 'Faux'], 1, 'Le neveu de Napoléon Ier est Napoléon III. Jules Ferry est un ministre.'],
            ['Que fait l’État avec la loi de 1905 ?', ['Il ne favorise aucune religion', 'Il choisit la religion de tous', 'Il paie le salaire des prêtres', 'Il ferme tous les lieux de culte'], 0, 'L’État est neutre : chacun est libre de croire ou non.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’âge industriel',
          axe: 'Histoire',
          fiche: {
            accroche: 'Vapeur, usines et trains : le monde accélère.',
            retenir: [
              'Au XIXe siècle, les machines à vapeur et les usines se multiplient.',
              'Le train et l’exode rural transforment les campagnes et les villes.',
              'Les ouvriers travaillent dur et forment des syndicats.',
            ],
            image: 'an old black steam locomotive with white smoke on a white background',
          },
          lecon: {
            titre: 'Des machines et des usines',
            cours: `Noé visite un musée du train. Devant lui, une vieille locomotive à vapeur, noire et brillante. Au XIXe siècle, cette machine a changé la vie de millions de personnes.

## Des machines et du charbon
Au XIXe siècle, on invente des machines qui marchent à la **vapeur**. Elles brûlent du **charbon**. Dans les **usines**, elles fabriquent beaucoup plus vite que les artisans. Cette période s’appelle la **révolution industrielle**.

~ Charbon → machine à vapeur → usine → produits

## Le train et les villes
Les premiers chemins de fer français apparaissent vers 1830. Le train va plus vite que le cheval : on voyage et on transporte les marchandises plus loin. Les usines attirent les paysans. Ils quittent les campagnes pour la ville : c’est l’**exode rural**.

## La vie des ouvriers
Les **ouvriers** travaillent de longues journées pour un petit salaire. Des enfants travaillent aussi. Pour se défendre, les ouvriers forment des **syndicats**, autorisés en 1884.

## Inventions et expositions
À la fin du siècle, on invente l’électricité à la maison, le téléphone, le cinéma. En 1889, pour l’Exposition universelle de Paris, l’ingénieur Gustave Eiffel construit la **tour Eiffel**.

% frise ${F3}

!> Les machines ne travaillent pas seules : les ouvriers y passent des journées entières.

> Au XIXe siècle, les machines, le train et les usines transforment le travail et les villes.`,
          },
          questions: [
            ['Quel combustible fait marcher les machines à vapeur ?', ['Le charbon', 'Le pétrole', 'Le gaz', 'Le bois'], 0, 'On brûle du charbon pour chauffer l’eau et produire de la vapeur.'],
            ['Dans une usine, les machines fabriquent plus vite que les artisans.', ['Vrai', 'Faux'], 0, 'Les machines produisent beaucoup plus et bien plus vite.'],
            ['Qu’est-ce que l’exode rural ?', ['Le départ des paysans vers les villes', 'Le retour des ouvriers à la campagne', 'L’arrivée des touristes à la montagne', 'Le départ des marins vers l’Amérique'], 0, 'Les paysans quittent la campagne pour travailler en ville.'],
            [`Quel événement est le plus récent ?\n% frise ${F3}`, ['Le cinéma des frères Lumière', 'La tour Eiffel', 'Les premiers chemins de fer', 'Les syndicats autorisés'], 0, '1895, le cinéma, est la date la plus récente de la frise.'],
            ['Au XIXe siècle, les enfants ne travaillent jamais dans les usines.', ['Vrai', 'Faux'], 1, 'Des enfants travaillaient dans les usines, comme les adultes.'],
            ['Pour se défendre, les ouvriers forment des ___.', ['syndicats', 'corporations', 'confréries', 'assemblées'], 0, 'Un syndicat réunit des travailleurs pour défendre leurs droits.', 'cm2-hg-industriel-syndicats'],
            ['Quel ingénieur donne son nom à la tour construite en 1889 ?', ['Gustave Eiffel', 'Louis Pasteur', 'Louis Lumière', 'Auguste Rodin'], 0, 'La tour Eiffel est construite pour l’Exposition universelle de 1889.'],
            [`Combien d’années séparent les syndicats autorisés de la tour Eiffel ?\n% frise ${F3}`, ['5 ans', '15 ans', '10 ans', '4 ans'], 0, '1889 − 1884 = 5 ans.'],
            ['Le train permet de transporter des marchandises plus loin.', ['Vrai', 'Faux'], 0, 'Le chemin de fer transporte vite et loin voyageurs et marchandises.'],
            ['Pourquoi des paysans partent-ils vers les villes ?', ['Ils espèrent trouver un travail en usine', 'Ils veulent apprendre le métier de forgeron', 'Ils cherchent de meilleures terres à cultiver', 'Ils sont obligés de rejoindre l’armée'], 0, 'Les usines offrent du travail : les villes grandissent.'],
            ['Les frères Lumière inventent le téléphone.', ['Vrai', 'Faux'], 1, 'Les frères Lumière inventent le cinéma, en 1895.'],
            ['Comment s’appelle la période où usines et machines se multiplient ?', ['La révolution industrielle', 'La Renaissance', 'La Révolution française', 'La conquête coloniale'], 0, 'On l’appelle la révolution industrielle.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La Première Guerre mondiale',
          axe: 'Histoire',
          fiche: {
            accroche: 'Quatre ans de guerre, de 1914 à 1918, et le souvenir des poilus.',
            retenir: [
              'La Première Guerre mondiale dure de 1914 à 1918.',
              'Les poilus vivent dans les tranchées ; Verdun est une bataille terrible.',
              'Le 11 novembre 1918, l’armistice met fin aux combats.',
            ],
            image: 'a French soldier’s old blue helmet on a white background',
          },
          lecon: {
            titre: '1914-1918, la Grande Guerre',
            cours: `Dans le village de Tom, un monument porte une longue liste de noms. Ce sont des habitants morts pendant la guerre de 1914-1918. Presque chaque village de France en a un.

## Comment la guerre commence
Le 28 juin 1914, l’héritier du trône d’Autriche-Hongrie est tué à Sarajevo. Peu à peu, des pays alliés entrent dans la guerre : c’est la **Première Guerre mondiale**.

| Camp | Parmi les pays |
| Les Alliés | France, Royaume-Uni, Russie |
| Leurs adversaires | Allemagne, Autriche-Hongrie |

En août 1914, les hommes français sont **mobilisés** : ils partent à la guerre. On les appelle les **poilus**.

## Dans les tranchées
Les armées s’enterrent dans des **tranchées**, de longs fossés. Les soldats y vivent des mois, dans la boue et le froid. En 1916, la bataille de **Verdun** est l’une des plus terribles.

## À l’arrière
Pendant que les hommes se battent, les femmes travaillent dans les champs et dans les usines.

## La fin de la guerre
Le **11 novembre 1918**, l’**armistice** est signé : les combats s’arrêtent. Plus d’un million de soldats français sont morts, et des millions d’autres dans le monde. Chaque 11 novembre, on se souvient d’eux.

% frise ${F4}

!> Armistice et paix, ce n’est pas pareil : les combats cessent en 1918, la paix est signée en 1919.

> De 1914 à 1918, la Grande Guerre fait des millions de morts ; on s’en souvient le 11 novembre.`,
          },
          questions: [
            ['En quelle année commence la Première Guerre mondiale ?', ['1914', '1918', '1939', '1870'], 0, 'La guerre commence en 1914 et se termine en 1918.'],
            ['Les soldats français de 1914-1918 s’appellent les poilus.', ['Vrai', 'Faux'], 0, 'Les poilus sont les soldats français de la Grande Guerre.'],
            ['Qu’est-ce qu’une tranchée ?', ['Un long fossé où les soldats vivent', 'Un grand bateau de guerre', 'Un fort construit en pierre', 'Un tunnel sous une montagne'], 0, 'Les soldats s’abritent et vivent dans les tranchées.'],
            [`Quel événement a lieu en premier ?\n% frise ${F4}`, ['Le début de la guerre', 'La bataille de Verdun', 'L’armistice', 'Le traité de Versailles'], 0, '1914 est la date la plus ancienne de la frise.'],
            ['La guerre de 1914-1918 se termine en 1939.', ['Vrai', 'Faux'], 1, 'Elle se termine en 1918. En 1939 commence une autre guerre.'],
            ['Le 11 novembre 1918, l’___ met fin aux combats.', ['armistice', 'invasion', 'mobilisation', 'révolution'], 0, 'Un armistice arrête les combats. Le 11 novembre est férié.', 'cm2-hg-guerre1-armistice'],
            ['Que font beaucoup de femmes pendant la guerre ?', ['Elles travaillent aux champs et en usine', 'Elles partent combattre dans les tranchées', 'Elles commandent les armées du pays', 'Elles restent sans travail à la maison'], 0, 'Les hommes sont partis : les femmes les remplacent au travail.'],
            [`Combien d’années séparent le début de la guerre et l’armistice ?\n% frise ${F4}`, ['4 ans', '5 ans', '3 ans', '6 ans'], 0, '1918 − 1914 = 4 ans.'],
            ['La bataille de Verdun a lieu en 1916.', ['Vrai', 'Faux'], 0, 'Verdun est l’une des batailles les plus terribles, en 1916.'],
            ['Pourquoi le 11 novembre est-il un jour de mémoire ?', ['On y rappelle l’armistice de 1918', 'On y rappelle le début de la guerre', 'On y rappelle la bataille de Verdun', 'On y rappelle le traité de Versailles'], 0, 'Le 11 novembre 1918, les combats s’arrêtent : on se souvient.'],
            ['La guerre de 1914-1918 n’a touché que la France et l’Allemagne.', ['Vrai', 'Faux'], 1, 'Beaucoup de pays y participent : c’est une guerre mondiale.'],
            ['Pendant la guerre de 1914-1918, dans quel camp est le Royaume-Uni ?', ['avec la France', 'avec l’Allemagne', 'avec l’Autriche-Hongrie', 'dans aucun camp'], 0, 'La France, le Royaume-Uni et la Russie sont alliés.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La Seconde Guerre mondiale',
          axe: 'Histoire',
          fiche: {
            accroche: 'Une guerre plus vaste encore, et un crime contre les Juifs.',
            retenir: [
              'La guerre commence en 1939 ; la France est battue et occupée en 1940.',
              'Les nazis exterminent environ six millions de Juifs : c’est la Shoah.',
              'Paris est libérée en août 1944 ; la guerre finit en Europe le 8 mai 1945.',
            ],
            image: 'a simple old wooden radio with a round dial on a white background',
          },
          lecon: {
            titre: '1939-1945, le monde en guerre',
            cours: `Lou feuillette l’album de son arrière-grand-mère. Une photo en noir et blanc montre une foule qui chante dans la rue, des drapeaux à la main. C’est la Libération. La Seconde Guerre mondiale a laissé des traces partout.

## Une nouvelle guerre
En Allemagne, Hitler dirige une dictature, le **nazisme**. Il persécute les Juifs. Le 1er septembre 1939, il envahit la Pologne. La France et le Royaume-Uni déclarent la guerre.

## La défaite et l’Occupation
En 1940, l’armée allemande bat l’armée française. Le maréchal **Pétain** demande l’armistice. Il dirige ensuite l’État français depuis **Vichy**. Une partie de la France est occupée par les Allemands.

## Un crime immense
Les nazis ont voulu faire disparaître tous les Juifs d’Europe : c’est un **génocide**, la **Shoah**. Hommes, femmes et enfants sont arrêtés seulement parce qu’ils sont juifs. Environ six millions de personnes sont assassinées.

## La Libération
Le 6 juin 1944, les Alliés débarquent en Normandie. Paris est libérée en août 1944. Le 8 mai 1945, l’Allemagne capitule : la guerre est finie en Europe.

% frise ${F5}

!> Ne confonds pas : la guerre de 1914 et celle de 1939 sont deux guerres différentes.

> De 1939 à 1945, la guerre fait des dizaines de millions de morts ; la Shoah est un crime contre l’humanité.`,
          },
          questions: [
            ['En quelle année commence la Seconde Guerre mondiale ?', ['1939', '1914', '1945', '1940'], 0, 'La guerre commence en 1939, avec l’invasion de la Pologne.'],
            ['En 1940, l’armée française est battue par l’armée allemande.', ['Vrai', 'Faux'], 0, 'La France est vaincue en 1940 et en partie occupée.'],
            ['Qui dirige l’Allemagne nazie ?', ['Adolf Hitler', 'Philippe Pétain', 'Benito Mussolini', 'Guillaume II'], 0, 'Adolf Hitler dirige l’Allemagne nazie à partir de 1933.'],
            [`Quel événement a lieu juste avant la fin de la guerre en Europe ?\n% frise ${F5}`, ['Le débarquement en Normandie', 'La défaite de la France', 'Le début de la guerre', 'L’armistice de 1918'], 0, '1944, le débarquement, précède 1945, la fin de la guerre en Europe.'],
            ['Pendant l’Occupation, les Allemands sont absents de France.', ['Vrai', 'Faux'], 1, 'Les Allemands occupent une grande partie de la France.'],
            ['Le 6 juin 1944, les Alliés débarquent en ___.', ['Normandie', 'Bretagne', 'Provence', 'Corse'], 0, 'Le débarquement a lieu sur les plages de Normandie.', 'cm2-hg-guerre2-normandie'],
            ['Qu’est-ce que le débarquement du 6 juin 1944 ?', ['Des soldats alliés arrivent par la mer', 'Des soldats allemands arrivent par la mer', 'Des avions alliés larguent des vivres', 'Un armistice est signé avec l’Allemagne'], 0, 'Les soldats alliés arrivent par la mer et libèrent peu à peu la France.'],
            [`Combien d’années séparent le début de la guerre et sa fin en Europe ?\n% frise ${F5}`, ['6 ans', '5 ans', '4 ans', '7 ans'], 0, '1945 − 1939 = 6 ans.'],
            ['Les nazis ont exterminé environ six millions de Juifs.', ['Vrai', 'Faux'], 0, 'C’est un génocide : la Shoah.'],
            ['Comment appelle-t-on l’extermination des Juifs d’Europe ?', ['La Shoah', 'La Résistance', 'La Libération', 'L’Occupation'], 0, 'La Shoah est le génocide des Juifs d’Europe par les nazis.'],
            ['Le 8 mai 1945, la guerre prend fin dans le monde entier.', ['Vrai', 'Faux'], 1, 'Le 8 mai 1945, elle finit en Europe ; elle continue ailleurs jusqu’en septembre.'],
            ['Qui dirige le régime de Vichy après la défaite de 1940 ?', ['Le maréchal Pétain', 'Charles de Gaulle', 'Jean Moulin', 'Léon Blum'], 0, 'Le maréchal Pétain dirige l’État français installé à Vichy.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Résister, se souvenir',
          axe: 'Histoire',
          fiche: {
            accroche: 'Dire non à l’occupant, sauver des vies, ne jamais oublier.',
            retenir: [
              'Dès le 18 juin 1940, de Gaulle appelle à continuer le combat.',
              'Des résistants et des Justes risquent leur vie pour les autres.',
              'On se souvient de la Shoah pour que cela ne recommence jamais.',
            ],
            image: 'a single lit candle in a small glass holder on a white background',
          },
          lecon: {
            titre: 'Ne pas oublier',
            cours: `Adam passe devant une plaque près de son école : « Ici, des enfants juifs ont été arrêtés en 1942. Ils ne sont pas revenus. » Il demande à sa maîtresse pourquoi on garde ces souvenirs.

## Dire non : la Résistance
Le 18 juin 1940, le général de Gaulle appelle depuis Londres à continuer le combat. Des hommes et des femmes refusent la défaite et l’Occupation : ce sont des **résistants**. Ils impriment des journaux interdits et cachent des personnes menacées. Certains vivent dans le **maquis**. Jean Moulin unit les mouvements de résistance en 1943 ; arrêté la même année, il meurt peu après.

## Sauver des vies
Des Français cachent des familles juives, au risque de leur vie. On les appelle les **Justes**.

## La Shoah
Les nazis ont voulu faire disparaître les Juifs d’Europe. Les arrestations se font partout, même en France : en juillet 1942, à Paris, plus de douze mille personnes sont arrêtées lors de la rafle du Vél’ d’Hiv. Les victimes sont **déportées** dans des camps. Auschwitz est libéré le 27 janvier 1945.

% frise ${F6}

## Se souvenir
On construit des monuments et des musées. Le 8 mai, on commémore la victoire de 1945. Le 27 janvier est la journée du souvenir de la Shoah.

!> Résister, ce n’est pas seulement se battre. Cacher un enfant ou imprimer un journal interdit, c’est résister.

> Résister et se souvenir : on n’oublie pas les victimes, pour que cela ne recommence jamais.`,
          },
          questions: [
            ['Qui lance l’appel du 18 juin 1940 ?', ['Le général de Gaulle', 'Le maréchal Pétain', 'Jean Moulin', 'Léon Blum'], 0, 'Depuis Londres, de Gaulle appelle à continuer la lutte.'],
            ['Les résistants refusent la défaite et l’Occupation.', ['Vrai', 'Faux'], 0, 'Ils s’opposent aux occupants et à ceux qui les aident.'],
            ['Comment appelle-t-on les Français qui ont caché des Juifs au risque de leur vie ?', ['Les Justes', 'Les poilus', 'Les mobilisés', 'Les alliés'], 0, 'On les appelle les Justes parmi les nations.'],
            [`Quel événement de la frise a lieu en dernier ?\n% frise ${F6}`, ['La libération d’Auschwitz', 'L’appel du 18 juin', 'La rafle du Vél’ d’Hiv', 'La mort de Jean Moulin'], 0, 'Auschwitz est libéré le 27 janvier 1945, après les autres dates.'],
            ['La Shoah est une guerre entre deux armées.', ['Vrai', 'Faux'], 1, 'La Shoah est le génocide des Juifs, assassinés parce qu’ils étaient juifs.'],
            ['Un crime qui vise à faire disparaître tout un peuple s’appelle un ___.', ['génocide', 'armistice', 'blocus', 'siège'], 0, 'Un génocide vise à détruire tout un peuple.', 'cm2-hg-memoire-genocide'],
            ['Parmi ces actions, laquelle est celle d’un résistant ?', ['Il cache des personnes menacées', 'Il livre des noms à l’occupant', 'Il dirige un camp de prisonniers', 'Il applique les ordres de Vichy'], 0, 'Les résistants aident les personnes menacées et luttent contre l’occupant.'],
            [`Combien d’événements de la frise ont lieu avant 1945 ?\n% frise ${F6}`, ['Trois', 'Deux', 'Quatre', 'Un'], 0, '1940, 1942 et 1943 sont avant 1945 : trois événements.'],
            ['Environ six millions de Juifs ont été assassinés pendant la Shoah.', ['Vrai', 'Faux'], 0, 'C’est le nombre estimé des victimes juives de la Shoah.'],
            ['Pourquoi commémore-t-on la libération d’Auschwitz ?', ['Pour se souvenir des victimes de la Shoah', 'Pour fêter la fin de la guerre à Paris', 'Pour célébrer l’appel du général de Gaulle', 'Pour rappeler l’armistice de 1918'], 0, 'Le 27 janvier, on pense aux victimes de la Shoah.'],
            ['Jean Moulin dirige l’État de Vichy.', ['Vrai', 'Faux'], 1, 'Jean Moulin est un grand résistant, pas un chef de Vichy.'],
            ['Quel jour fête-t-on en France la victoire de 1945 ?', ['Le 8 mai', 'Le 11 novembre', 'Le 14 juillet', 'Le 18 juin'], 0, 'Le 8 mai 1945, l’Allemagne capitule : on commémore la victoire.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La France depuis 1945',
          axe: 'Histoire',
          fiche: {
            accroche: 'Le vote des femmes, la Ve République, l’euro : la France change.',
            retenir: [
              'En 1945, les Françaises votent pour la première fois.',
              'La Ve République naît en 1958 ; le président est élu par tous depuis 1962.',
              'En 1981, la peine de mort est abolie ; en 2002, l’euro arrive.',
            ],
            image: 'a French voting booth with a blue curtain and a ballot box on a white background',
          },
          lecon: {
            titre: 'Une France qui change',
            cours: `Awa regarde une vieille photo de son arrière-grand-mère devant un bureau de vote. C’était en 1945 : pour la première fois, les femmes françaises votaient.

## Reconstruire la France
Après la guerre, il faut tout reconstruire. De 1945 à 1975, l’économie grandit vite : ce sont les **Trente Glorieuses**. On construit des logements, les familles ont une voiture, un frigo, une télévision. La Sécurité sociale naît en 1945.

## La Ve République
En 1958, le général de Gaulle fait écrire une nouvelle Constitution : c’est la **Ve République**, toujours la nôtre. Depuis 1962, le président de la République est élu par tous les électeurs.

## La fin des colonies
Dans les années 1950 et 1960, des colonies deviennent indépendantes. L’Algérie le devient en 1962.

## Des droits qui avancent
En 1981, le ministre Robert Badinter fait voter la fin de la **peine de mort** : plus personne ne peut être condamné à mort en France. En 2002, l’**euro** remplace le franc, en pièces et en billets.

% frise ${F7}

!> Les Trente Glorieuses ne durent pas trente ans de guerre : c’est une période de croissance.

> Depuis 1945, la France vote pour tous, change de République, s’ouvre à l’Europe et fait avancer les droits.`,
          },
          questions: [
            ['En quelle année les Françaises votent-elles pour la première fois ?', ['1945', '1848', '1958', '1789'], 0, 'Les femmes votent pour la première fois en 1945.'],
            ['La Ve République commence en 1958.', ['Vrai', 'Faux'], 0, 'Elle naît en 1958 et existe encore aujourd’hui.'],
            ['Quel général fait écrire la Constitution de la Ve République ?', ['Charles de Gaulle', 'Philippe Pétain', 'Georges Clemenceau', 'Jean Moulin'], 0, 'Charles de Gaulle est à l’origine de la Constitution de 1958.'],
            [`Quel événement a lieu en premier ?\n% frise ${F7}`, ['Les femmes votent', 'La Ve République', 'L’euro en pièces et billets', 'La fin de la peine de mort'], 0, '1945 est la date la plus ancienne de la frise.'],
            ['Les Françaises ont toujours eu le droit de voter.', ['Vrai', 'Faux'], 1, 'Elles ne votent qu’à partir de 1945.'],
            ['Les années de forte croissance après 1945 s’appellent les Trente ___.', ['Glorieuses', 'Merveilleuses', 'Prospères', 'Heureuses'], 0, 'Les Trente Glorieuses vont de 1945 à 1975.', 'cm2-hg-depuis1945-glorieuses'],
            ['Que devient l’Algérie en 1962 ?', ['Un pays indépendant', 'Un département français', 'Un pays de l’Union européenne', 'Une monarchie'], 0, 'En 1962, l’Algérie devient indépendante.'],
            [`Combien d’années séparent la Ve République de la fin de la peine de mort ?\n% frise ${F7}`, ['23 ans', '13 ans', '33 ans', '21 ans'], 0, '1981 − 1958 = 23 ans.'],
            ['L’euro circule en pièces et en billets depuis 2002.', ['Vrai', 'Faux'], 0, 'Le franc est remplacé par l’euro en 2002.'],
            ['Qui élit le président de la République depuis 1962 ?', ['Tous les électeurs', 'Seulement les députés', 'Seulement les maires', 'Seulement le Parlement'], 0, 'Depuis 1962, le président est élu par tous les électeurs.'],
            ['La peine de mort est abolie en France en 1881.', ['Vrai', 'Faux'], 1, 'Elle est abolie en 1981, grâce à Robert Badinter.'],
            ['Quel ministre fait voter la fin de la peine de mort en 1981 ?', ['Robert Badinter', 'Simone Veil', 'Charles de Gaulle', 'Jules Ferry'], 0, 'Robert Badinter, ministre de la Justice, fait voter l’abolition.'],
          ],
        },
      ],
    },
  ],
}
