// Français — CM1, lot C : l’accord du participe passé avec être et la conjugaison (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-cm1-c.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CM1 (C)',

  motif: 'Le primaire, lot CM1 : participe passé avec être, présent, imparfait, futur, passé composé, verbes à radical qui change.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 13,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Le participe passé avec être',
          axe: 'Les accords',
          fiche: {
            accroche: 'Lina est partie, Tom est parti : le verbe s’accorde.',
            retenir: [
              'Avec être, le participe passé s’accorde avec le sujet.',
              'Une fille : -e. Plusieurs : -s. Plusieurs filles : -es.',
              'Avec avoir, on n’accorde pas : Lina a chanté.',
            ],
            image: 'a pair of small red and blue running shoes side by side, on a white background',
          },
          lecon: {
            titre: 'Lina est partie, Tom est parti',
            cours: `Hier, Lina est arrivée la première à l’école. Tom et Yanis sont arrivés après elle. Le verbe est le même, mais il ne s’écrit pas pareil !

## Les verbes qui prennent être
Quelques verbes se conjuguent avec **être** au passé composé : aller, venir, arriver, partir, tomber, rester, entrer.

= Tom est parti. Nous sommes restés.

## Le participe passé s’accorde
Avec **être**, le **participe passé** s’accorde avec le **sujet**, comme un adjectif.
| Sujet | On ajoute | Exemple |
| Tom, un garçon | rien | Tom est tombé |
| Lina, une fille | -e | Lina est tombée |
| Tom et Yanis | -s | ils sont tombés |
| Lina et Awa | -es | elles sont tombées |

% phrase [Les filles|sujet] [sont arrivées|verbe] [en avance|CC].

## Des filles et des garçons
Quand le sujet mélange filles et garçons, on accorde au masculin pluriel : Lina et Tom sont partis.

!> Avec avoir, le participe passé ne s’accorde pas : « Lina a chanté », jamais « Lina a chantée ».

> Avec être, je trouve le sujet, je regarde s’il est féminin ou pluriel, puis j’accorde le participe passé.`,
          },
          questions: [
            ['« Lina est partie » : le participe passé s’accorde avec Lina.', ['Vrai', 'Faux'], 0, 'Avec être, on accorde avec le sujet. Lina est une fille : partie.'],
            ['Tom est ___ en retard.', ['arrivé', 'arrivée', 'arrivés', 'arriver'], 0, 'Tom est un garçon, au singulier : « arrivé », sans rien ajouter.', 'cm1-pp-etre-arrive'],
            ['Quelle phrase est bien écrite ?', ['Lina est tombée dans l’herbe.', 'Lina est tombé dans l’herbe.', 'Lina est tombés dans l’herbe.', 'Lina est tomber dans l’herbe.'], 0, 'Lina est une fille : on ajoute -e. Et après être, jamais l’infinitif.'],
            ['Dans « Les garçons sont partis », quel mot est l’auxiliaire ?', ['sont', 'partis', 'garçons', 'Les'], 0, 'L’auxiliaire est « sont », du verbe être. « Partis » est le participe passé.'],
            ['Pourquoi écrit-on « allées » ?\n% phrase [Awa et Inès|sujet] [sont allées|verbe] [au marché|CC].', ['Le sujet est féminin pluriel', 'Le sujet est féminin singulier', 'Le sujet est masculin pluriel', 'Le verbe est à l’imparfait'], 0, 'Awa et Inès sont plusieurs filles : -e pour le féminin, -s pour le pluriel.'],
            ['Quel verbe se conjugue avec être au passé composé ?', ['partir', 'chanter', 'manger', 'finir'], 0, 'On dit « il est parti ». Les trois autres prennent avoir.'],
            ['Dans quelle phrase le participe est-il bien accordé ?', ['Les chats sont restés dehors.', 'Les chats sont resté dehors.', 'Les chats sont restées dehors.', 'Les chats ont restés dehors.'], 0, 'Rester prend être, et « les chats » est masculin pluriel : restés.'],
            ['« Elles sont venus au match » est bien écrit.', ['Vrai', 'Faux'], 1, '« Elles » est féminin pluriel : on écrit « elles sont venues ».'],
            ['Mes sœurs sont ___ ce matin.', ['parties', 'partis', 'partie', 'parti'], 0, 'Mes sœurs : féminin pluriel, donc -es. On écrit « parties ».', 'cm1-pp-etre-parties'],
            ['Quel groupe de mots est bien écrit ?', ['Lina et Tom sont partis.', 'Lina et Tom sont parties.', 'Lina et Tom sont partie.', 'Lina et Tom sont parti.'], 0, 'Un groupe de filles et de garçons s’accorde au masculin pluriel : partis.'],
            ['Laquelle de ces phrases est juste ?', ['Awa a chanté une chanson.', 'Awa a chantée une chanson.', 'Awa est chanté une chanson.', 'Awa a chanter une chanson.'], 0, 'Chanter prend avoir, et avec avoir on n’accorde pas : « a chanté ».'],
            ['Quel sujet convient à « … sont arrivées » ?', ['Zoé et Jade', 'Tom et Yanis', 'Lina', 'Tom'], 0, 'Il faut un sujet féminin pluriel : Zoé et Jade, deux filles.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le présent',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Le présent dit ce qui se passe maintenant.',
            retenir: [
              'Verbes en -er : je joue, nous jouons, ils jouent.',
              'Verbes comme finir : je finis, nous finissons.',
              'Avec vous : vous faites, vous dites, vous êtes.',
            ],
            image: 'a wooden alarm clock with two small bells on top, on a white background',
          },
          lecon: {
            titre: 'Ce qui se passe maintenant',
            cours: `Chaque matin, Inès fait son lit, puis elle va à l’école. Le verbe dit ce qui se passe **maintenant** : c’est le présent.

## Les verbes en -er
Les verbes comme jouer ont les terminaisons **-e, -es, -e, -ons, -ez, -ent**.

= je joue, tu joues, nous jouons, ils jouent

## Les verbes comme finir
Ils ont **-is, -is, -it, -issons, -issez, -issent**.

= je finis, nous finissons, ils finissent

## Les verbes à connaître
| Verbe | je | nous | ils |
| être | suis | sommes | sont |
| avoir | ai | avons | ont |
| aller | vais | allons | vont |
| faire | fais | faisons | font |

% phrase [Inès|sujet] [fait|verbe] [son lit|COD].

D’autres verbes courants : **dire** (je dis), **venir** (je viens), **pouvoir** (je peux), **voir** (je vois), **vouloir** (je veux), **prendre** (je prends).

!> Avec « vous », faire, dire et être finissent par -tes : vous faites, vous dites, vous êtes.

> Je cherche le sujet, puis je choisis la terminaison qui va avec lui.`,
          },
          questions: [
            ['Tom ___ un gâteau.', ['fait', 'fais', 'faire', 'faites'], 0, 'Avec « Tom », on écrit « fait » : il fait, comme elle fait.', 'cm1-present-fait'],
            ['Quel est le présent de « finir » avec « je » ?', ['je finis', 'je finit', 'je finie', 'je finisse'], 0, 'Les verbes comme finir ont -is avec « je » : je finis.'],
            ['« Nous allons au cinéma » est au présent.', ['Vrai', 'Faux'], 0, '« Allons » est le verbe aller au présent, avec « nous ».'],
            ['Avec « ils », quel est le présent du verbe avoir ?', ['ont', 'sont', 'avent', 'on'], 0, 'Ils ont. « Sont » est le verbe être.'],
            ['Quelle phrase est bien écrite ?', ['Vous faites une pause.', 'Vous faisez une pause.', 'Vous faîtes une pause.', 'Vous faisent une pause.'], 0, 'Avec « vous », faire donne « faites », sans accent.'],
            ['Quelle écriture du verbe prendre est juste ?', ['Awa prend du pain.', 'Awa prends du pain.', 'Awa prent du pain.', 'Awa prennent du pain.'], 0, 'Avec un sujet à la 3e personne du singulier, prendre donne « prend ».'],
            ['Les élèves ___ leur cartable.', ['prennent', 'prend', 'prenent', 'prendent'], 0, 'Avec « ils », prendre donne « prennent », avec deux n.', 'cm1-present-prennent'],
            ['Laquelle de ces phrases est juste ?', ['Ils veulent un goûter.', 'Ils veulents un goûter.', 'Ils veut un goûter.', 'Ils voulent un goûter.'], 0, 'Avec « ils », vouloir donne « veulent ».'],
            ['« Tu veut un jus. » est bien écrit.', ['Vrai', 'Faux'], 1, 'Avec « tu », vouloir s’écrit « veux » : tu veux.'],
            ['Quelle est la forme de « voir » avec « nous » ?', ['nous voyons', 'nous voions', 'nous voyez', 'nous voient'], 0, 'On écrit « nous voyons », avec un y.'],
            ['Avec « vous », quel verbe se termine par -tes ?', ['dire', 'venir', 'pouvoir', 'voir'], 0, 'Vous dites. On dit aussi « vous venez », « vous pouvez », « vous voyez ».'],
            ['Dans quelle phrase le verbe est-il bien écrit ?', ['Mes amis viennent à la maison.', 'Mes amis vienent à la maison.', 'Mes amis viens à la maison.', 'Mes amis vient à la maison.'], 0, 'Avec « ils », venir donne « viennent », avec deux n.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’imparfait',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'L’imparfait raconte ce qu’on faisait avant.',
            retenir: [
              'Terminaisons : -ais, -ais, -ait, -ions, -iez, -aient.',
              'Je pars de « nous » : nous finissons → je finissais.',
              '-ais (imparfait) et -ai (futur) : je jouais, je jouerai.',
            ],
            image: 'an old black and white photograph in a small wooden frame, on a white background',
          },
          lecon: {
            titre: 'Quand on était petit',
            cours: `Quand Lou était petite, elle jouait chaque mercredi chez sa grand-mère. Ce temps du passé s’appelle l’**imparfait**.

## À quoi sert l’imparfait ?
Il dit ce qu’on faisait **souvent**, ou ce qu’on voyait au moment d’une histoire.

- une habitude : Chaque été, nous allions à la mer.
- un décor : Il faisait froid.

## Les terminaisons
Elles sont les mêmes pour tous les verbes : **-ais, -ais, -ait, -ions, -iez, -aient**.

## Le radical
On part de « nous » au présent, sans -ons : nous finissons, donc je **finiss**ais. Seul être fait exception : j’étais.
| Verbe | je | nous | ils |
| avoir | avais | avions | avaient |
| aller | allais | allions | allaient |
| faire | faisais | faisions | faisaient |
| être | étais | étions | étaient |

% phrase [Quand j’étais petit|CC] [je|sujet] [jouais|verbe] [dans la cour|CC].

!> Ne confonds pas -ais (imparfait) et -ai (futur) : je jouais hier, je jouerai demain.

> Pour l’imparfait, je pars de « nous », j’enlève -ons, puis j’ajoute -ais, -ait, -ions…`,
          },
          questions: [
            ['Quelle phrase est à l’imparfait ?', ['Chaque été, nous allions à la mer.', 'Chaque été, nous irons à la mer.', 'Chaque été, nous allons à la mer.', 'Chaque été, nous sommes allés à la mer.'], 0, '« Allions » a la terminaison -ions de l’imparfait.'],
            ['« Il finissait » est à l’imparfait.', ['Vrai', 'Faux'], 0, 'Finiss- plus -ait : c’est l’imparfait de « finir ».'],
            ['Avant, Inès ___ du judo le mardi.', ['faisait', 'faisais', 'fesait', 'faisaient'], 0, 'Avec « Inès », on écrit -ait : elle faisait.', 'cm1-imparfait-faisait'],
            ['Quelle terminaison à l’imparfait avec « nous » ?', ['-ions', '-ons', '-ais', '-aient'], 0, 'Nous jouions, nous allions : -ions. La terminaison -ons est celle du présent.'],
            ['Quel est l’imparfait de « je chante » ?', ['je chantais', 'je chanterai', 'je chante', 'je chantes'], 0, 'On part de « nous chantons » : chant- plus -ais, donc je chantais.'],
            ['Quel est l’imparfait de « il a » ?', ['il avait', 'il aura', 'il a eu', 'il avais'], 0, 'Av- plus -ait : il avait.'],
            ['Quand Lou était petite, ses frères ___ toujours ensemble.', ['étaient', 'était', 'étiez', 'étions'], 0, 'Ses frères : « ils », donc -aient. Ils étaient.', 'cm1-imparfait-etaient'],
            ['Quelle phrase est bien écrite ?', ['Vous finissiez vos devoirs.', 'Vous finisiez vos devoirs.', 'Vous finissié vos devoirs.', 'Vous finissaiez vos devoirs.'], 0, 'Radical « finiss- » plus -iez : vous finissiez, avec deux s.'],
            ['« Elle venait » est au présent.', ['Vrai', 'Faux'], 1, '« Venait » a la terminaison -ait : c’est l’imparfait. Au présent : elle vient.'],
            ['Dans « Chaque matin, Zoé prenait le bus. », que dit l’imparfait ?', ['Une habitude du passé', 'Une action qui va arriver', 'Une action de maintenant', 'Un ordre'], 0, 'Chaque matin : une habitude. L’imparfait dit ce qu’on faisait souvent.'],
            ['Quel est l’imparfait de « nous voyons » ?', ['nous voyions', 'nous voyons', 'nous voions', 'nous voyerons'], 0, 'On garde voy- et on ajoute -ions : nous voyions.'],
            ['Quel est l’imparfait de « vous dites » ?', ['vous disiez', 'vous ditiez', 'vous disez', 'vous diriez'], 0, 'On part de « nous disons » : dis- plus -iez, donc vous disiez.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le futur',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Le futur annonce ce qui va arriver.',
            retenir: [
              'On part de l’infinitif : -ai, -as, -a, -ons, -ez, -ont.',
              'Certains verbes changent : être → je serai, aller → j’irai.',
              'Avec ils, le futur finit par -ont : ils iront.',
            ],
            image: 'a small telescope pointing up toward a tiny paper star, on a white background',
          },
          lecon: {
            titre: 'Ce qui va arriver',
            cours: `Demain, Tom ira au zoo avec sa classe. Il verra les girafes et il prendra des photos. Pour parler de ce qui va arriver, on utilise le **futur**.

## Quand l’employer
Le futur annonce une action qui n’a pas encore eu lieu : demain, dans une semaine, plus tard.

## Les terminaisons
On part de l’**infinitif** et on ajoute **-ai, -as, -a, -ons, -ez, -ont**.

= je chanterai, tu finiras, nous dirons

Les verbes en -re perdent leur e : prendre, donc je prendrai.

## Les verbes à retenir
Certains verbes changent de radical.
| Verbe | je | nous |
| être | serai | serons |
| avoir | aurai | aurons |
| aller | irai | irons |
| faire | ferai | ferons |
| venir | viendrai | viendrons |
| voir | verrai | verrons |
| pouvoir | pourrai | pourrons |
| vouloir | voudrai | voudrons |

% phrase [Demain|CC] [nous|sujet] [irons|verbe] [au zoo|CC].

!> Le futur d’aller est « j’irai », jamais « j’allerai ».

> Pour le futur, je pars de l’infinitif, ou du radical à connaître, puis j’ajoute -ai, -as, -a, -ons, -ez, -ont.`,
          },
          questions: [
            ['Quel verbe est au futur ?', ['Il finira', 'Il finissait', 'Il finit', 'Il a fini'], 0, 'Fini- plus -ra : « il finira » annonce ce qui va arriver.'],
            ['« Tu joueras » est au futur.', ['Vrai', 'Faux'], 0, 'On part de « jouer » et on ajoute -as : tu joueras.'],
            ['Demain, nous ___ à la piscine.', ['irons', 'allons', 'allions', 'ira'], 0, 'Demain annonce le futur. Aller devient « irons » avec « nous ».', 'cm1-futur-irons'],
            ['Quel est le futur de « je mange » ?', ['je mangerai', 'je mangeais', 'je mange', 'je mangera'], 0, 'On garde « manger » et on ajoute -ai : je mangerai.'],
            ['Quelle terminaison au futur avec « ils » ?', ['-ont', '-ent', '-ons', '-ant'], 0, 'Ils iront, ils joueront : -ont. La terminaison -ent est celle du présent.'],
            ['Quel est le futur de « il est » ?', ['il sera', 'il était', 'il aura', 'il fera'], 0, 'Le futur du verbe être est « je serai, il sera ».'],
            ['Quelle phrase est bien écrite ?', ['Demain, tu prendras le train.', 'Demain, tu prandras le train.', 'Demain, tu prendra le train.', 'Demain, tu prenras le train.'], 0, 'Prendre perd son e : prendr- plus -as, donc tu prendras.'],
            ['Dans un an, je ___ plus grand.', ['serai', 'étais', 'suis', 'sera'], 0, 'Dans un an annonce le futur. Avec « je », être donne « serai ».', 'cm1-futur-serai'],
            ['« Elle voira » est bien écrit.', ['Vrai', 'Faux'], 1, 'Le futur de voir est « verra » : je verrai, elle verra.'],
            ['Quel est le futur de « vous faites » ?', ['vous ferez', 'vous ferrez', 'vous faisez', 'vous fairez'], 0, 'Faire change de radical : fer- plus -ez, donc vous ferez.'],
            ['Quelle phrase contient un verbe au futur ?', ['Lina pourra venir.', 'Lina peut venir.', 'Lina pouvait venir.', 'Lina a pu venir.'], 0, 'Pouvoir devient « pourra » au futur. Les autres sont au présent ou au passé.'],
            ['Quel est le futur de « tu veux » ?', ['tu voudras', 'tu voulas', 'tu veuras', 'tu vouleras'], 0, 'Vouloir change de radical : voudr- plus -as, donc tu voudras.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le passé composé',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Deux morceaux : l’auxiliaire et le participe passé.',
            retenir: [
              'Passé composé : avoir ou être au présent + participe passé.',
              'Chanter → chanté, finir → fini, prendre → pris, faire → fait.',
              'Sers-toi de « vendu » pour choisir entre -é et -er.',
            ],
            image: 'two small wooden train wagons linked together, on a white background',
          },
          lecon: {
            titre: 'Une action déjà finie',
            cours: `Ce matin, j’ai mangé une pomme. Puis Tom est parti à l’école. Ces deux verbes racontent quelque chose de **déjà fini** : c’est le **passé composé**.

## Deux morceaux
Le passé composé se fait avec **avoir** ou **être** au présent, suivi d’un **participe passé**.

% phrase [Inès|sujet] [a mangé|verbe] [une pomme|COD].

## Avoir ou être ?
Presque tous les verbes prennent **avoir**, et le participe ne s’accorde pas. Quelques-uns prennent **être** : aller, venir, arriver, partir, tomber, rester.

## Le participe passé
| Infinitif | Participe | Exemple |
| chanter | chanté | j’ai chanté |
| finir | fini | tu as fini |
| prendre | pris | elle a pris |
| faire | fait | il a fait |
| voir | vu | nous avons vu |
| venir | venu | il est venu |

= dire → dit, vouloir → voulu, pouvoir → pu

!> Tu hésites entre -é et -er ? Essaie « vendu » ou « vendre » : si « vendu » va, on écrit -é.

> Pour le passé composé, je choisis l’auxiliaire, puis j’écris le participe passé.`,
          },
          questions: [
            ['Quel est le passé composé de « je chante » ?', ['j’ai chanté', 'je chantais', 'je chanterai', 'j’ai chanter'], 0, 'L’auxiliaire avoir au présent, puis le participe passé : j’ai chanté.'],
            ['« Tom a fini ses devoirs » est au passé composé.', ['Vrai', 'Faux'], 0, '« A fini » : avoir au présent et le participe passé « fini ».'],
            ['Ce matin, Zoé a ___ un croissant.', ['mangé', 'manger', 'mangée', 'mangeait'], 0, 'Après « a », on écrit le participe passé : mangé. Avec avoir, il ne s’accorde pas.', 'cm1-pc-mange'],
            ['Quelle phrase est bien écrite ?', ['Lina est arrivée en retard.', 'Lina a arrivée en retard.', 'Lina est arriver en retard.', 'Lina a arriver en retard.'], 0, 'Arriver prend être : « est arrivée », accordé avec Lina.'],
            ['Quel est le participe passé de « prendre » ?', ['pris', 'prit', 'prendu', 'pri'], 0, 'Le participe passé de prendre est « pris » : j’ai pris.'],
            ['Dans « Ils ont fait un dessin », quel mot est le participe passé ?', ['fait', 'ont', 'Ils', 'dessin'], 0, '« Ont » est l’auxiliaire. « Fait » est le participe passé de faire.'],
            ['Quelle phrase écrit bien le participe passé ?', ['Elle a pris son sac.', 'Elle a prit son sac.', 'Elle a prendu son sac.', 'Elle a prise son sac.'], 0, 'Le participe de prendre est « pris », et il ne s’accorde pas avec avoir.'],
            ['Hier, Awa a ___ ses amis au parc.', ['vu', 'voit', 'vue', 'voir'], 0, 'Le participe passé de voir est « vu ». Avec avoir, on n’accorde pas.', 'cm1-pc-vu'],
            ['« Tom a tombé dans l’escalier » est bien écrit.', ['Vrai', 'Faux'], 1, 'Tomber prend être : « Tom est tombé dans l’escalier ».'],
            ['Quel est le passé composé de « il vient » ?', ['il est venu', 'il a venu', 'il venait', 'il viendra'], 0, 'Venir prend être : il est venu.'],
            ['Laquelle de ces phrases est juste ?', ['Elle a voulu manger.', 'Elle a voulu mangé.', 'Elle a vouler manger.', 'Elle a vouler mangé.'], 0, '« Voulu » est le participe passé de vouloir. Après lui, on garde l’infinitif : manger.'],
            ['Quelle phrase est au passé composé ?', ['Ils ont dit la vérité.', 'Ils disaient la vérité.', 'Ils disent la vérité.', 'Ils diront la vérité.'], 0, '« Ont dit » : avoir au présent et le participe passé de dire.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les verbes en -cer, -ger, -yer, -eler, -eter',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Le radical bouge pour garder le bon son.',
            retenir: [
              'Devant a ou o : lancer → nous lançons, nager → nous nageons.',
              'Verbes en -yer : j’envoie, mais nous envoyons.',
              'Appeler : j’appelle. Jeter : je jette. Acheter : j’achète.',
            ],
            image: 'a small wooden toy ball with a ribbon tied around it, on a white background',
          },
          lecon: {
            titre: 'Le radical qui bouge',
            cours: `Lou lance le ballon à Awa. Puis nous lançons tous les ballons. Pourquoi ce c prend-il une cédille ? Pour que le son ne change pas.

## Garder le son
Devant **a** et **o**, les verbes en **-cer** prennent **ç**, et ceux en **-ger** prennent un **e**.
| Verbe | je | nous |
| lancer | lance | lançons |
| voyager | voyage | voyageons |

% mot nous lan[ç]ons ; nous voyag(e)ons

## Les verbes en -yer
Devant un **e muet**, le **y** devient **i**. Il reste devant -ons et -ez.

= j’envoie, tu envoies, ils envoient, nous envoyons

Pour les verbes en -ayer, on peut écrire les deux : je paie ou je paye.

## Les verbes en -eler et -eter
Beaucoup doublent la consonne devant un e muet : j’appelle, je jette. Mais on écrit nous appelons, nous jetons. Quelques-uns prennent un accent : j’achète, elle gèle.

!> Devant i, pas de ç ni de e en plus : nous lancions, nous nagions.

> Je regarde la lettre qui suit : devant a ou o, je garde le son avec ç ou e.`,
          },
          questions: [
            ['Nous ___ le ballon.', ['lançons', 'lancons', 'lanceons', 'lançont'], 0, 'Devant o, le c prend une cédille pour garder le son « s » : lançons.', 'cm1-cer-lancons'],
            ['Quelle phrase est bien écrite ?', ['Nous voyageons en train.', 'Nous voyagons en train.', 'Nous voyageont en train.', 'Nous voyageon en train.'], 0, 'On garde le e après le g pour garder le son « j » : voyageons.'],
            ['« Il envoie une lettre » est bien écrit.', ['Vrai', 'Faux'], 0, 'Devant un e muet, le y devient i : il envoie.'],
            ['Quel verbe prend une cédille devant -ons ?', ['effacer', 'nager', 'jouer', 'aller'], 0, 'Effacer : nous effaçons. Nager prend un e : nous nageons.'],
            ['Dans quelle phrase le verbe jeter est-il bien écrit ?', ['Tu jettes ton papier.', 'Tu jetes ton papier.', 'Tu jètes ton papier.', 'Tu jettent ton papier.'], 0, 'Avec « jeter », on double le t devant un e muet : tu jettes.'],
            ['Quel est l’infinitif de « il nettoie » ?', ['nettoyer', 'nettoier', 'nettoir', 'nettoyir'], 0, 'Le i de « nettoie » vient d’un y : l’infinitif est nettoyer.'],
            ['Laquelle de ces phrases est juste ?', ['Nous plaçons les chaises.', 'Nous placons les chaises.', 'Nous placeons les chaises.', 'Nous plaççons les chaises.'], 0, 'Devant o, le c prend une cédille : nous plaçons.'],
            ['Les enfants ___ la table.', ['essuient', 'essuyent', 'essuie', 'essuies'], 0, 'Devant un e muet, le y devient i : ils essuient.', 'cm1-yer-essuient'],
            ['« Tu appeles ton frère » est bien écrit.', ['Vrai', 'Faux'], 1, 'Avec « appeler », on double le l : tu appelles.'],
            ['Quelle écriture d’« acheter » est juste ?', ['Nous achetons des fruits.', 'Nous achètons des fruits.', 'Nous achettons des fruits.', 'Nous achetont des fruits.'], 0, 'Devant -ons, il n’y a ni accent ni double t : nous achetons.'],
            ['Quel est l’imparfait de « je lance » ?', ['je lançais', 'je lancais', 'je lanceais', 'je lançeais'], 0, 'Devant a, le c prend une cédille : je lançais.'],
            ['Dans quelle phrase le verbe envoyer est-il bien écrit ?', ['Nous envoyons un colis.', 'Nous envoions un colis.', 'Nous envoyont un colis.', 'Nous envoyens un colis.'], 0, 'Devant -ons, le y reste : nous envoyons.'],
          ],
        },
      ],
    },
  ],
}
