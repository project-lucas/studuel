// Français — CM2, lot C : la conjugaison, le vocabulaire et l’orthographe, la lecture (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-cm2-c.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CM2 (C)',

  motif: 'Le primaire, lot CM2 : temps de l’indicatif, radicaux, sens des mots, familles de mots, orthographe, compréhension de texte.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 15,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Présent, imparfait, futur',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Hier, aujourd’hui, demain : trois temps à ne pas mélanger.',
            retenir: [
              'Le présent dit ce qui se passe maintenant : il joue.',
              'L’imparfait raconte le passé : il jouait. Le futur annonce : il jouera.',
              'Au futur, le r de l’infinitif reste : tu joueras.',
            ],
            image: 'a small calendar page with a yellow sticky note next to a wooden hourglass, on a white background',
          },
          lecon: {
            titre: 'Hier, aujourd’hui, demain',
            cours: `Hier, Tom jouait au foot. Aujourd’hui, il joue. Demain, il jouera. Le même verbe change de forme selon le moment !

## Trois moments, trois temps
| Temps | Quand ? | Exemple |
| présent | maintenant | il joue |
| imparfait | avant, une habitude | il jouait |
| futur | plus tard | il jouera |

## Le présent
Au présent, les verbes en **-er** se terminent par **-e, -es, -e, -ons, -ez, -ent**.

= je joue, tu joues, nous jouons, ils jouent

## L’imparfait
À l’imparfait, on trouve **-ais, -ais, -ait, -ions, -iez, -aient**.

= nous jouions, vous jouiez

## Le futur
Au futur, on garde l’infinitif et on ajoute **-ai, -as, -a, -ons, -ez, -ont**.

% phrase [Tom|sujet] [jouera|verbe] [demain|CC].

= je finirai, tu joueras, ils chanteront

!> Au futur, le r de l’infinitif reste : tu joueras, et non « tu jouras ».

> Je repère le moment : maintenant, avant ou plus tard. Puis je choisis la bonne terminaison.`,
          },
          questions: [
            ['Quel verbe est au futur ?', ['Il chantera', 'Il chantait', 'Il chante', 'Il a chanté'], 0, 'Le futur annonce ce qui va arriver. « Il chantera » vient de l’infinitif « chanter » plus -a.'],
            ['« Nous jouions » est à l’imparfait.', ['Vrai', 'Faux'], 0, 'La terminaison -ions est celle de l’imparfait.'],
            ['Demain, Inès ___ ses devoirs.', ['finira', 'finit', 'finissait', 'finissent'], 0, 'Demain annonce le futur : « finir » devient « finira ».', 'cm2-futur-finira'],
            ['Au présent, quelle terminaison pour « ils » avec un verbe en -er ?', ['-ent', '-ont', '-ant', '-ents'], 0, 'Ils jouent, ils chantent : -ent. La terminaison -ont est celle du futur.'],
            ['Quel est le futur de « je chante » ?', ['je chanterai', 'je chantais', 'je chante', 'je chantera'], 0, 'On garde « chanter » et on ajoute -ai : je chanterai.'],
            ['« Tu mangeais » est à quel temps ?', ['À l’imparfait', 'Au présent', 'Au futur', 'Au passé composé'], 0, 'Les terminaisons -ais, -ait, -aient sont celles de l’imparfait.'],
            ['Quand j’étais petit, nous ___ au parc tous les jours.', ['jouions', 'jouons', 'jouerons', 'jouiez'], 0, 'Une habitude du passé se dit à l’imparfait. Avec « nous », on écrit -ions.', 'cm2-imparfait-jouions'],
            ['Quelle phrase est bien écrite ?', ['Demain, tu joueras au tennis.', 'Demain, tu jouras au tennis.', 'Demain, tu jouera au tennis.', 'Demain, tu joueres au tennis.'], 0, 'Au futur, on garde le r : tu joueras, avec -as.'],
            ['« Vous jouiez » est au présent.', ['Vrai', 'Faux'], 1, '« Vous jouiez » est à l’imparfait. Au présent, on dit « vous jouez ».'],
            ['Dans « Avant, Sami prenait le bus. Maintenant, il vient à vélo. », « vient » est au…', ['présent', 'imparfait', 'futur', 'passé composé'], 0, '« Maintenant » montre que l’action a lieu aujourd’hui : c’est le présent.'],
            ['Quel est le futur de « vous finissez » ?', ['vous finirez', 'vous finissiez', 'vous finissez', 'vous finirai'], 0, 'On part de « finir » et on ajoute -ez : vous finirez.'],
            ['Quelle phrase est à l’imparfait ?', ['Quand il pleuvait, nous restions au chaud.', 'Quand il pleut, nous restons au chaud.', 'Quand il pleuvra, nous resterons au chaud.', 'Quand il a plu, nous sommes restés au chaud.'], 0, '« Pleuvait » et « restions » ont les terminaisons de l’imparfait.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le passé simple',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Le temps des histoires écrites : il entra, ils partirent.',
            retenir: [
              'Le passé simple s’emploie surtout dans les récits écrits.',
              'Verbes en -er : il chanta, ils chantèrent. Autres : il finit, ils finirent.',
              'Il raconte les actions. L’imparfait décrit le décor.',
            ],
            image: 'an old open storybook with a small wooden door drawn on the page, on a white background',
          },
          lecon: {
            titre: 'Le temps des histoires',
            cours: `« Il faisait nuit. Le loup entra dans la bergerie. » Dans les contes et les romans, on rencontre un temps qu’on n’emploie presque jamais à l’oral : le **passé simple**.

## Le temps des récits
Le passé simple raconte des actions **courtes** qui font avancer l’histoire.

% phrase [Le loup|sujet] [entra|verbe] [dans la bergerie|CC].

L’imparfait, lui, décrit le décor : « il faisait nuit ».

## À la 3e personne
On le lit surtout avec **il, elle, ils, elles**.
| Infinitif | il / elle | ils / elles |
| chanter | chanta | chantèrent |
| finir | finit | finirent |
| prendre | prit | prirent |
| faire | fit | firent |
| venir | vint | vinrent |

## Les verbes à retenir
Les verbes en **-er** ont **-a** et **-èrent**. Beaucoup d’autres ont **-it** et **-irent**.

= être : il fut, ils furent
= avoir : il eut, ils eurent

!> Attention à l’accent : « ils allèrent », et non « ils allerent ».

> Pour raconter une histoire écrite, j’utilise le passé simple pour les actions et l’imparfait pour le décor.`,
          },
          questions: [
            ['« Le loup entra » est à quel temps ?', ['Au passé simple', 'Au présent', 'À l’imparfait', 'Au futur'], 0, '« Entra » raconte une action courte dans un récit : c’est le passé simple.'],
            ['Le passé simple se rencontre surtout dans les récits écrits.', ['Vrai', 'Faux'], 0, 'On le lit dans les contes et les romans, rarement à l’oral.'],
            ['Quel est le passé simple de « il chante » ?', ['il chanta', 'il chantait', 'il chantera', 'il a chanté'], 0, 'Pour un verbe en -er, la terminaison est -a : il chanta.'],
            ['Quelle terminaison pour « ils » avec un verbe en -er au passé simple ?', ['-èrent', '-erent', '-èrens', '-èrant'], 0, 'Ils chantèrent, ils allèrent : -èrent, avec un accent grave.'],
            ['Quelle phrase est au passé simple ?', ['Léa ouvrit la boîte.', 'Léa ouvre la boîte.', 'Léa ouvrait la boîte.', 'Léa ouvrira la boîte.'], 0, '« Ouvrit » est une action courte dans un récit : c’est le passé simple.'],
            ['« Ils vinrent » est le passé simple de quel verbe ?', ['venir', 'vivre', 'vendre', 'viser'], 0, 'Vinrent vient de « venir » : il vint, ils vinrent.'],
            ['Il faisait nuit. Soudain, un cri ___.', ['retentit', 'retentissait', 'retentira', 'retentisse'], 0, '« Soudain » annonce une action brève. On écrit le passé simple : il retentit.', 'cm2-passe-simple-retentit'],
            ['Dans « Il faisait nuit. Le loup entra. », quel temps décrit le décor ?', ['L’imparfait', 'Le passé simple', 'Le présent', 'Le futur'], 0, '« Il faisait nuit » décrit la scène : c’est l’imparfait. « Entra » est l’action.'],
            ['« Il prit » est le passé simple du verbe « avoir ».', ['Vrai', 'Faux'], 1, '« Il prit » vient de « prendre ». Pour « avoir », on dit « il eut ».'],
            ['Quelle phrase est bien écrite ?', ['Ils allèrent au marché.', 'Ils allerent au marché.', 'Ils allèrant au marché.', 'Ils allait au marché.'], 0, 'Au passé simple, « ils » donne -èrent, avec l’accent grave.'],
            ['Quelle phrase contient le passé simple de « faire » ?', ['Il fit un gâteau.', 'Il fait un gâteau.', 'Il faisait un gâteau.', 'Il fera un gâteau.'], 0, '« Fit » est le passé simple de « faire ».'],
            ['« Ils eurent peur. » « Eurent » est le passé simple de quel verbe ?', ['avoir', 'être', 'aller', 'venir'], 0, 'Il eut, ils eurent : c’est le passé simple du verbe « avoir ».'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Passé composé et plus-que-parfait',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Deux morceaux : un auxiliaire et un participe passé.',
            retenir: [
              'Passé composé : avoir ou être au présent + participe passé.',
              'Plus-que-parfait : avoir ou être à l’imparfait + participe passé.',
              'Avec être, le participe s’accorde avec le sujet : elle est partie.',
            ],
            image: 'two small wooden building blocks stacked together, one red and one blue, on a white background',
          },
          lecon: {
            titre: 'Deux morceaux qui vont ensemble',
            cours: `Ce matin, Lina a mangé. Quand Tom est arrivé, elle avait déjà mangé. Ces deux verbes sont faits de **deux morceaux**.

## Deux morceaux
Le verbe est formé d’un **auxiliaire** (avoir ou être) et d’un **participe passé**.
| Temps | Auxiliaire | Exemple |
| passé composé | au présent | Lina a mangé |
| plus-que-parfait | à l’imparfait | Lina avait mangé |

## Avoir ou être ?
La plupart des verbes prennent **avoir**. Quelques-uns prennent **être** : aller, venir, arriver, partir, tomber, naître, mourir.

## L’accord
Avec **être**, le participe passé s’accorde avec le sujet.

% phrase [Awa|sujet] [est partie|verbe] [tôt|CC].

= Ils sont partis. Elle est arrivée.

Avec **avoir**, il ne s’accorde pas avec le sujet.

## Le plus-que-parfait
Il dit qu’une action s’est passée **avant** une autre.

~ Lina avait mangé → Tom est arrivé

!> Avec avoir, on ne dit pas « elles ont chantées » : on écrit « elles ont chanté ».

> Pour un temps composé, je cherche l’auxiliaire, puis le participe passé.`,
          },
          questions: [
            ['Quel est le passé composé de « je mange » ?', ['j’ai mangé', 'je mangeais', 'je mangerai', 'je mangeai'], 0, 'On écrit l’auxiliaire « avoir » au présent, puis le participe passé : j’ai mangé.'],
            ['Le passé composé se forme avec avoir ou être au présent et un participe passé.', ['Vrai', 'Faux'], 0, 'Passé composé = auxiliaire au présent + participe passé.'],
            ['Zoé ___ mangé une pomme.', ['a', 'est', 'ont', 'as'], 0, 'Le verbe « manger » prend « avoir ». Avec « Zoé », on écrit « a ».', 'cm2-auxiliaire-a-mange'],
            ['Quelle phrase est bien écrite ?', ['Il est parti tôt.', 'Il a parti tôt.', 'Il est partit tôt.', 'Il a partir tôt.'], 0, '« Partir » prend l’auxiliaire « être ». Le participe passé est « parti ».'],
            ['Quel est le participe passé du verbe « finir » ?', ['fini', 'finit', 'finis', 'finu'], 0, 'On écrit « fini », comme dans « j’ai fini ».'],
            ['Dans « Nous avons gagné », quel mot est l’auxiliaire ?', ['avons', 'gagné', 'Nous', 'gagner'], 0, 'L’auxiliaire est « avons ». « Gagné » est le participe passé.'],
            ['Quelle phrase est au plus-que-parfait ?', ['Léo avait fini ses devoirs.', 'Léo a fini ses devoirs.', 'Léo finissait ses devoirs.', 'Léo finira ses devoirs.'], 0, '« Avait fini » : l’auxiliaire est à l’imparfait.'],
            ['Les filles sont ___ au parc.', ['allées', 'allé', 'allés', 'allée'], 0, 'Avec « être », le participe s’accorde avec « filles » : féminin pluriel, donc « allées ».', 'cm2-accord-allees'],
            ['Laquelle de ces phrases accorde bien le participe passé ?', ['Awa est arrivée en retard.', 'Awa est arrivé en retard.', 'Awa a arrivée en retard.', 'Awa est arrivés en retard.'], 0, 'Avec « être », on accorde : Awa est féminin singulier, donc « arrivée ».'],
            ['« Elles ont chantées » est bien écrit.', ['Vrai', 'Faux'], 1, 'Avec avoir, on n’accorde pas avec le sujet : « elles ont chanté ».'],
            ['Quand Tom est arrivé, Lina avait déjà mangé. Qu’est-ce qui s’est passé en premier ?', ['Lina a mangé', 'Tom est arrivé', 'Les deux en même temps', 'On ne peut pas savoir'], 0, 'Le plus-que-parfait « avait mangé » dit que le repas a eu lieu avant l’arrivée de Tom.'],
            ['Quel est le plus-que-parfait de « il part » ?', ['il était parti', 'il est parti', 'il partait', 'il avait parti'], 0, '« Partir » prend être : on met « était » à l’imparfait, puis « parti ».'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les radicaux qui changent',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Mangeons, commençons : le radical bouge pour garder le son.',
            retenir: [
              'Manger : nous mangeons. Le e garde le son « j ».',
              'Commencer : nous commençons. Le ç garde le son « s ».',
              'Nettoyer : je nettoie. Appeler : j’appelle. Acheter : j’achète.',
            ],
            image: 'a pair of wooden puzzle pieces, one slightly different from the other, on a white background',
          },
          lecon: {
            titre: 'Le radical qui bouge',
            cours: `Inès mange à la cantine. Avec ses amis, nous mangeons. Pourquoi ce e apparaît-il ? Pour que le son ne change pas !

## Garder le son
Devant **-ons**, le **g** et le **c** auraient un autre son. On ajoute donc un **e** ou une **cédille**.
| Infinitif | je | nous |
| manger | mange | mangeons |
| commencer | commence | commençons |

% mot nous mang(e)ons ; nous commen[ç]ons

## Le y devient i
Avec les verbes en **-yer**, le y devient i devant un e muet.

= je nettoie, tu nettoies, nous nettoyons

## Doubler ou ajouter un accent
Certains verbes doublent la consonne, d’autres prennent un accent.

= j’appelle, nous appelons
= je jette, nous jetons
= j’achète, nous achetons

!> On écrit « nous mangeons », avec un e, et non « nous mangons ».

> Si le radical change, c’est pour garder le bon son. Je regarde bien la terminaison.`,
          },
          questions: [
            ['Nous ___ à la cantine.', ['mangeons', 'mangons', 'mangeont', 'mangeois'], 0, 'On garde le e après le g pour garder le son « j » : nous mangeons.', 'cm2-radical-mangeons'],
            ['Quelle phrase est bien écrite ?', ['Nous commençons à lire.', 'Nous commencons à lire.', 'Nous comencons à lire.', 'Nous commençont à lire.'], 0, 'Devant o, le c prend une cédille pour garder le son « s » : commençons.'],
            ['Devant o, le c de « commencer » devient…', ['ç', 'cc', 'qu', 's'], 0, 'On écrit ç, avec une cédille : nous commençons.'],
            ['Quelle est la bonne forme de « nettoyer » avec « je » ?', ['je nettoie', 'je nettoye', 'je nettoit', 'je nettoies'], 0, 'Devant un e muet, le y devient i : je nettoie.'],
            ['Laquelle de ces phrases a le bon accent ?', ['J’achète du pain.', 'J’achete du pain.', 'J’achéte du pain.', 'J’achette du pain.'], 0, 'Avec « acheter », on met un accent grave : j’achète.'],
            ['Quel verbe prend un e devant -ons ?', ['manger', 'finir', 'chanter', 'jouer'], 0, 'Manger : nous mangeons. Le e garde le son « j ».'],
            ['Elle ___ le chien dans le jardin.', ['appelle', 'appèle', 'apelle', 'appelles'], 0, 'Avec « appeler », on double le l à la 3e personne : elle appelle.', 'cm2-radical-appelle'],
            ['Au verbe « manger », on écrit « nous mangons ».', ['Vrai', 'Faux'], 1, 'On écrit « nous mangeons », avec un e, pour garder le son « j ».'],
            ['Quelle phrase écrit bien « employer » ?', ['Ils emploient un jardinier.', 'Ils employent un jardinier.', 'Ils emploie un jardinier.', 'Ils emploies un jardinier.'], 0, 'Avec « employer », le y devient i : ils emploient.'],
            ['Quelle phrase écrit bien « jeter » ?', ['Je jette un ballon.', 'Je jete un ballon.', 'Je jéte un ballon.', 'Je jetes un ballon.'], 0, 'Avec « jeter », on double le t : je jette.'],
            ['Pourquoi écrit-on « nous commençons » avec ç ?', ['Pour garder le son « s »', 'Pour faire joli', 'Parce que c’est un verbe du 3e groupe', 'Pour marquer le pluriel'], 0, 'Sans cédille, « co » se lirait « ko ». Le ç garde le son « s ».'],
            ['Dans « nous nettoyons », on garde le y.', ['Vrai', 'Faux'], 0, 'Devant -ons, le y reste : nous nettoyons.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les sens d’un mot',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'Un même mot peut cacher plusieurs sens.',
            retenir: [
              'Le contexte, c’est la phrase : il décide du sens du mot.',
              'Un synonyme a un sens proche. Un contraire a le sens opposé.',
              'Le sens figuré est une image : il dévore un livre.',
            ],
            image: 'a magnifying glass over an open dictionary, on a white background',
          },
          lecon: {
            titre: 'Un mot, plusieurs sens',
            cours: `Lina clique sur la **souris**. Dans la cave, une **souris** grignote du fromage. Le mot est le même, mais le sens change !

## Un mot, plusieurs sens
| Mot | Premier sens | Autre sens |
| souris | un animal | un objet d’ordinateur |
| carte | une carte à jouer | une carte de France |
| pièce | une monnaie | une salle |

C’est le **contexte**, c’est-à-dire la phrase, qui t’aide à choisir.

## Synonymes et contraires
Un **synonyme** a un sens proche : content et heureux.
Un **contraire** a un sens opposé : grand et petit.

= content = heureux
= grand ≠ petit

## Sens propre et sens figuré
Au **sens propre**, le mot dit ce qu’il dit. Au **sens figuré**, il fait une image.

% phrase [Tom|sujet] [dévore|verbe] [un livre|COD].

Tom ne mange pas son livre : il le lit très vite.

!> Deux synonymes ne se remplacent pas toujours : « un gros chagrin » se dit bien, « un gras chagrin » non.

> Je lis la phrase entière pour trouver le sens d’un mot.`,
          },
          questions: [
            ['Quel est le contraire de « grand » ?', ['petit', 'énorme', 'long', 'haut'], 0, 'Grand et petit ont des sens opposés.'],
            ['Quel mot est un synonyme de « content » ?', ['heureux', 'triste', 'fâché', 'pressé'], 0, 'Content et heureux ont un sens proche.'],
            ['Un même mot peut avoir plusieurs sens.', ['Vrai', 'Faux'], 0, 'Souris, carte, pièce… Le sens dépend de la phrase.'],
            ['Dans « Lina clique avec la souris. », « souris » désigne…', ['un objet d’ordinateur', 'un petit animal', 'un bruit', 'un jeu'], 0, 'On clique avec un objet d’ordinateur, pas avec un animal.'],
            ['Quel est le contraire de « monter » ?', ['descendre', 'grimper', 'courir', 'sauter'], 0, 'Monter et descendre vont dans des sens opposés.'],
            ['Le contraire de « joyeux » est ___.', ['triste', 'heureux', 'gai', 'content'], 0, 'Joyeux et triste sont des contraires. Les autres sont des synonymes.', 'cm2-sens-contraire-joyeux'],
            ['« Tom dévore un livre. » Cela veut dire que…', ['il le lit très vite', 'il le mange', 'il le déchire', 'il le range'], 0, 'C’est le sens figuré : il lit avec appétit.'],
            ['Dans « Cette pièce de deux euros est rare. », « pièce » désigne…', ['une monnaie', 'une salle', 'un élément de puzzle', 'un morceau de viande'], 0, 'Deux euros : on parle de monnaie.'],
            ['Un synonyme est un mot de sens contraire.', ['Vrai', 'Faux'], 1, 'Un synonyme a un sens proche. Le mot de sens opposé est un contraire.'],
            ['Quel mot peut remplacer « gentil » sans changer le sens ?', ['aimable', 'méchant', 'timide', 'bavard'], 0, 'Gentil et aimable ont un sens proche.'],
            ['Dans « Il a un cœur de pierre », cela veut dire qu’il…', ['est sans pitié', 'a un cœur en pierre', 'est malade', 'est courageux'], 0, 'C’est une image : on parle de quelqu’un de dur.'],
            ['Dans « Il fait la queue à la cantine », « queue » désigne…', ['une file de personnes', 'la queue d’un chat', 'le bout d’une casserole', 'la fin d’un livre'], 0, 'Faire la queue, c’est attendre en file.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Familles de mots, préfixes, suffixes',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'Un mot en cache toujours d’autres : dent, dentiste…',
            retenir: [
              'Les mots d’une même famille partagent le même radical.',
              'Le préfixe se place avant le radical : re-fait, dé-faire.',
              'Le suffixe se place après : chant-eur, mange-able.',
            ],
            image: 'a small wooden family tree with colorful leaves on its branches, on a white background',
          },
          lecon: {
            titre: 'Des mots qui se ressemblent',
            cours: `Au cabinet, Awa voit une dentiste. Elle se brosse les dents avec un dentifrice. Tous ces mots viennent de **dent** !

## La famille de mots
Les mots d’une même **famille** partagent le même **radical** et le même sens de base.

% famille dent : dentiste ; dentaire ; dentifrice

## Le préfixe, devant
Le **préfixe** se place **avant** le radical et change le sens.
| Préfixe | Sens | Exemple |
| re- | de nouveau | refaire |
| dé- | le contraire | défaire |
| in-, im- | le contraire | impossible |

## Le suffixe, derrière
Le **suffixe** se place **après** le radical.

= chant + eur = chanteur
= mange + able = mangeable (qu’on peut manger)

!> Un début identique ne veut pas dire même famille : « marteau » et « marché » ne sont pas parents.

> Pour trouver une famille, je cherche le radical, puis j’ajoute préfixes et suffixes.`,
          },
          questions: [
            ['Quel mot est de la famille de « dent » ?', ['dentiste', 'dedans', 'danse', 'dindon'], 0, 'Dentiste contient « dent » et parle des dents.'],
            ['« Refaire » commence par le préfixe re-.', ['Vrai', 'Faux'], 0, 'Re- se place devant « faire » et veut dire « de nouveau ».'],
            ['Quel est le préfixe de « défaire » ?', ['dé-', '-faire', 'déf-', 'fa-'], 0, 'On ajoute dé- devant « faire » pour dire le contraire.'],
            ['Quel est le radical de « chanteur » ?', ['chant', 'chanteu', 'chante', 'teur'], 0, 'On enlève le suffixe -eur : il reste « chant ».'],
            ['Quel mot est le contraire de « possible » ?', ['impossible', 'inpossible', 'dépossible', 'repossible'], 0, 'Devant p, le préfixe in- devient im- : impossible.'],
            ['Quel mot est de la famille de « terre » ?', ['terrain', 'tarte', 'théâtre', 'terrible'], 0, 'Terrain parle d’un morceau de terre.'],
            ['Que veut dire le préfixe « re- » ?', ['de nouveau', 'le contraire', 'très petit', 'sans'], 0, 'Refaire, c’est faire de nouveau.'],
            ['Quel mot n’est PAS de la famille de « lait » ?', ['lancer', 'laitier', 'laitage', 'allaiter'], 0, 'Lancer n’a pas le radical « lait ».'],
            ['« Marteau » et « marché » sont de la même famille.', ['Vrai', 'Faux'], 1, 'Ils commencent pareil, mais n’ont pas le même sens de base.'],
            ['Dans « mangeable », que veut dire le suffixe -able ?', ['qu’on peut manger', 'qui mange', 'qui a mangé', 'manger deux fois'], 0, '-able veut dire « qu’on peut » : mangeable, lisible.'],
            ['Quel mot est formé avec un suffixe ?', ['fleuriste', 'refaire', 'défaire', 'impossible'], 0, 'Fleuriste = fleur + -iste. Les autres ont un préfixe.'],
            ['Le contraire de « lisible » est ___.', ['illisible', 'inlisible', 'délisible', 'relisible'], 0, 'Devant l, le préfixe in- devient il- : illisible.', 'cm2-famille-illisible'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’orthographe des mots',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'a ou à ? on ou ont ? Quelques trucs infaillibles.',
            retenir: [
              'a = avait ; à ne se remplace pas. Et = et puis ; est = était.',
              'On = il ; ont = avaient. Son = mon ; sont = étaient.',
              'Certaines lettres sont muettes : chat, grand, lait.',
            ],
            image: 'a pencil and an eraser lying next to a small notebook, on a white background',
          },
          lecon: {
            titre: 'Les petits mots qui piègent',
            cours: `Lina a un chat. Elle va à l’école. Le même son, deux écritures ! Pour choisir, on essaie un mot de remplacement.

## Les trucs de remplacement
| Mot | Essai | Exemple |
| a | avait | Lina a un chat |
| à | rien ne marche | à l’école |
| et | et puis | Tom et Léo |
| est | était | Il est content |
| on | il | on joue |
| ont | avaient | ils ont faim |
| son | mon | son cartable |
| sont | étaient | ils sont gais |

## Ce ou se ?
**Ce** montre quelque chose : ce gâteau. **Se** va avec un verbe : il se lave.

## Les lettres muettes
On les écrit, mais on ne les entend pas.

% mot cha(t) ; gran(d) ; lai(t)

!> Les mots invariables ne changent jamais : toujours, souvent, pourtant. On les apprend par cœur.

> J’essaie le mot de remplacement : si la phrase reste juste, j’ai le bon mot.`,
          },
          questions: [
            ['Lina ___ un chat.', ['a', 'à', 'as', 'ha'], 0, 'On peut dire « Lina avait un chat » : c’est le verbe avoir.', 'cm2-orthographe-a-chat'],
            ['Quelle phrase est bien écrite ?', ['Ils ont faim.', 'Ils on faim.', 'Ils sont faim.', 'Ils ons faim.'], 0, '« Ils avaient faim » marche : on écrit « ont ».'],
            ['Dans « On joue », on peut remplacer « on » par « il ».', ['Vrai', 'Faux'], 0, '« Il joue » marche : c’est « on ».'],
            ['Quelle phrase écrit bien « sont » ?', ['Les enfants sont contents.', 'Les enfants son contents.', 'Les enfants sons contents.', 'Les enfants ont contents.'], 0, '« Étaient » marche : on écrit « sont ».'],
            ['Quel mot ne change jamais de forme ?', ['toujours', 'petit', 'chat', 'joli'], 0, 'Toujours est un mot invariable.'],
            ['Quelle lettre est muette dans « chat » ?', ['t', 'h', 'a', 'c'], 0, 'On ne prononce pas le t final, mais on l’écrit.'],
            ['Il ___ lave les mains.', ['se', 'ce', 'ses', 'c’est'], 0, '« Se » accompagne le verbe : il se lave.', 'cm2-orthographe-se-lave'],
            ['Quelle phrase écrit bien « est » et « à » ?', ['Mon frère est à la maison.', 'Mon frère est a la maison.', 'Mon frère et à la maison.', 'Mon frère et a la maison.'], 0, '« Était » marche pour est. Pour « à la maison », rien ne remplace.'],
            ['Dans « Il se lève », on peut écrire « ce ».', ['Vrai', 'Faux'], 1, '« Se » accompagne le verbe lever. « Ce » montre un objet.'],
            ['Quelle phrase écrit bien « ce » et « est » ?', ['Ce gâteau est délicieux.', 'Se gâteau est délicieux.', 'Ce gâteau et délicieux.', 'Se gâteau et délicieux.'], 0, '« Ce » montre le gâteau. « Est » peut devenir « était ».'],
            ['Quel mot est bien écrit ?', ['addition', 'adition', 'adittion', 'aditon'], 0, 'On écrit addition avec deux d.'],
            ['Quelle phrase écrit bien « a » et « à » ?', ['Il a mal à la tête.', 'Il à mal à la tête.', 'Il a mal a la tête.', 'Il à mal a la tête.'], 0, '« Il avait mal » marche pour le premier. Pour « à la tête », rien ne marche.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comprendre un texte',
          axe: 'La lecture',
          fiche: {
            accroche: 'Lire, c’est aussi deviner ce que le texte ne dit pas.',
            retenir: [
              'Je cherche qui, quoi, où, quand et pourquoi.',
              'Un pronom (il, elle) remplace un nom déjà cité.',
              'Un indice du texte peut montrer une émotion sans la nommer.',
            ],
            image: 'an open book with a small magnifying glass resting on the page, on a white background',
          },
          lecon: {
            titre: 'Lire entre les lignes',
            cours: `Tom claque la porte et serre les poings. Le texte ne dit pas « il est en colère », mais tu le devines. Bien lire, c’est trouver ce qui est écrit… et ce qui se cache !

## Les questions du lecteur
Pour comprendre un texte, pose-toi cinq questions : **qui ?** **quoi ?** **où ?** **quand ?** **pourquoi ?**

## Ce qui est écrit
La réponse est parfois dans une phrase. Il suffit de bien la repérer.

## Ce qui se devine
Parfois, la réponse n’est pas écrite. On la déduit avec des **indices**.

~ Tom claque la porte → Il serre les poings → Il est en colère

## Qui est « il » ?
Un **pronom** remplace un nom déjà cité.

« Awa offre un biscuit à Malo. Il la remercie. »

% phrase [Il|Malo] [la|Awa] [remercie|verbe].

Celui qui remercie, c’est celui qui reçoit : Malo.

!> Ne réponds pas avec ce que tu imagines. Appuie-toi sur le texte.

> Je lis avec attention, je cherche des indices, puis je choisis la réponse que le texte permet.`,
          },
          questions: [
            ['« Le vieux chat sauta du toit. L’animal retomba sur ses pattes. » Qui est « l’animal » ?', ['Le chat', 'Un chien', 'Le toit', 'On ne sait pas'], 0, 'L’auteur évite de répéter « le chat » : il l’appelle « l’animal ».'],
            ['« Léa ferma les yeux, fit un vœu et souffla les onze bougies. » Que fête-t-on ?', ['Son anniversaire', 'Noël', 'La rentrée', 'La fin de l’école'], 0, 'Onze bougies et un vœu : Léa fête ses onze ans.'],
            ['« Tous les élèves sont partis, sauf Hugo. » Hugo est encore là.', ['Vrai', 'Faux'], 0, '« Sauf » met Hugo à part : il n’est pas parti.'],
            ['« Le gardien ferma la grille. Au loin, les singes criaient encore. » Où est-on ?', ['Dans un zoo', 'Dans une école', 'Dans la jungle', 'Dans une gare'], 0, 'Un gardien, une grille et des singes : les indices mènent au zoo.'],
            ['« Paul prête un livre à sa sœur. Elle le lui rend abîmé. » Que remplace « le » ?', ['Le livre', 'Paul', 'Sa sœur', 'Le prêt'], 0, 'Elle rend quoi ? Le livre. « Lui » remplace Paul.'],
            ['« Ali ouvrit sa boîte et soupira : encore une pomme ! » Qu’apprend-on sur Ali ?', ['Il en a assez des pommes', 'Il adore les pommes', 'Il a déjà mangé', 'Il a perdu sa boîte'], 0, 'Il soupire et dit « encore » : il est lassé.'],
            ['« Le renard flatta le corbeau, qui ouvrit le bec. Le fromage tomba. » Que voulait le renard ?', ['Le fromage', 'Un ami', 'Une chanson', 'Une plume'], 0, 'Il flatte le corbeau pour qu’il ouvre le bec et lâche le fromage.'],
            ['« Malgré la tempête, le bateau rentra au port. » Que comprends-tu ?', ['La tempête ne l’a pas arrêté', 'La tempête l’a poussé', 'Il est rentré avant la tempête', 'Il n’est pas rentré'], 0, '« Malgré » : la tempête aurait pu l’empêcher, mais il est rentré.'],
            ['« Tom mélangea les œufs et le sucre. Avant, il s’était lavé les mains. » Que fit-il d’abord ?', ['Il se lava les mains', 'Il mélangea les œufs', 'Il pesa le sucre', 'Il mangea le gâteau'], 0, '« Avant » et le plus-que-parfait montrent la première action.'],
            ['« Nour vit enfin la mer, dont on lui parlait tant. » Nour avait déjà vu la mer.', ['Vrai', 'Faux'], 1, '« Enfin » montre qu’elle la voit pour la première fois.'],
            ['« L’eau montait. Il fallait grimper, vite. Il ne restait que le grenier. » Que se passe-t-il ?', ['Une inondation', 'Un incendie', 'Une tempête de neige', 'Une panne'], 0, 'L’eau monte et tout le monde se réfugie en haut : c’est une inondation.'],
            ['« Bravo, tu as encore renversé ton verre ! » dit papa. Que pense-t-il vraiment ?', ['Il n’est pas content', 'Il est très fier', 'Il est inquiet', 'Il a soif'], 0, 'On ne félicite pas pour un verre renversé : il dit le contraire de ce qu’il pense.'],
          ],
        },
      ],
    },
  ],
}
