// SOCIOLOGIE DU TRAVAIL ET DES ORGANISATIONS — L3 SOCIO (licence de sociologie, 3e année).
// Matière `socio-travail-organisations`, classe « L3 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-travail-organisations',
  nom: 'Sociologie du travail et des organisations',

  titreMigration: 'SOCIOLOGIE DU TRAVAIL ET DES ORGANISATIONS L3 SOCIO — EMPLOI ET PRÉCARITÉ, RELATIONS PROFESSIONNELLES, NUMÉRIQUE (3 chapitres)',

  motif: `Contenu de la matière socio-travail-organisations de la licence de sociologie,
troisième année (classe « L3 socio »).

Trois chapitres : l’emploi, le chômage et la précarité ; les relations professionnelles et le
syndicalisme ; les transformations numériques du travail. Chaque chapitre : une leçon rédigée au
niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’emploi, le chômage et la précarité',
          axe: 'Sociologie du travail et des organisations — 3e année',
          lecon: {
            titre: 'Mesures du chômage, segmentation du marché du travail, précarité et désaffiliation',
            cours: `L’**emploi** n’est pas seulement un revenu : c’est un statut, des droits (protection sociale) et une place dans la société. Le **chômage** et la **précarité** sont donc des problèmes à la fois économiques et sociologiques.

## Mesurer le chômage
Le **BIT** (Bureau international du travail) définit le **chômeur** comme une personne de 15 ans ou plus qui remplit trois conditions : être **sans emploi** (pas même une heure travaillée dans la semaine de référence), être **disponible** dans les deux semaines, avoir **recherché activement** un emploi dans le mois précédent (ou en avoir trouvé un qui commence dans les trois mois). L’INSEE mesure ce chômage par l’enquête **Emploi**. À distinguer des **demandeurs d’emploi inscrits** à France Travail (ex-Pôle emploi, depuis 2024), dont les catégories administratives (A, B, C…) ne correspondent pas à la définition du BIT.

| Indicateur | Formule |
|---|---|
| **Taux de chômage** | Chômeurs / actifs (actifs occupés + chômeurs) |
| **Taux d’activité** | Actifs / population en âge de travailler |
| **Taux d’emploi** | Personnes en emploi / population en âge de travailler |

Le **halo du chômage** regroupe les personnes sans emploi qui souhaitent travailler mais ne remplissent pas toutes les conditions (non disponibles ou ne cherchant pas activement) : il montre que la frontière entre chômage et inactivité est floue.

## Les explications économiques
- **Chômage classique** (salaires trop élevés par rapport à la productivité, selon les néoclassiques).
- **Chômage keynésien** : insuffisance de la demande effective (Keynes, *Théorie générale*, 1936).
- **Chômage frictionnel** (délais d’appariement), **structurel** (inadéquation durable entre qualifications et emplois), **conjoncturel**.

## Le marché du travail segmenté
**Doeringer** et **Piore** (1971) distinguent un **marché primaire** (emplois stables, bien payés, perspectives de carrière) et un **marché secondaire** (emplois précaires, bas salaires, peu de mobilité). Les **marchés internes** des grandes organisations sont protégés. Les jeunes, les femmes, les immigrés et les peu diplômés sont surreprésentés dans le segment secondaire.

## La précarité
La **norme d’emploi** de l’après-guerre est le **CDI à temps plein**. Les **formes particulières d’emploi** (CDD, intérim, temps partiel, contrats aidés, stages) se sont développées depuis les années 1980 ; la grande majorité des salariés reste toutefois en CDI. La précarité est un cumul d’incertitudes (durée, revenu, droits) plutôt qu’un statut unique.

## Les grands auteurs
- **Robert Castel**, *Les Métamorphoses de la question sociale* (1995) : la société salariale a construit des protections attachées à l’emploi ; l’érosion de la norme fait apparaître des zones d’**intégration**, de **vulnérabilité** et de **désaffiliation** (rupture du lien de travail et des liens sociaux).
- **Serge Paugam** (*La Disqualification sociale*, 1991 ; *Le Salarié de la précarité*, 2000) distingue plusieurs formes d’intégration professionnelle.
- **Dominique Schnapper** (*L’Épreuve du chômage*, 1981) décrit les expériences du chômage et leur dépendance au milieu social.
- **Jahoda, Lazarsfeld et Zeisel**, *Les Chômeurs de Marienthal* (1933), montrent l’apathie et la désorganisation du temps dans un village d’Autriche touché par la fermeture d’une usine.

## Politiques
Assurance chômage, formation, contrats aidés, ou flexisécurité (pays nordiques : flexibilité de l’emploi et protection élevée du revenu).

!> L’erreur classique : confondre taux de chômage et taux d’emploi. Le premier se rapporte aux actifs, le second à la population en âge de travailler.

## Cas pratique
*Exemple fictif.* Dans une population de 1 000 personnes de 15 à 64 ans : 640 sont en emploi, 60 sont au chômage (BIT), 300 sont inactives.

*Analyse.* Actifs = 640 + 60 = 700. Taux de chômage = 60 / 700 ≈ 8,6 %. Taux d’activité = 700 / 1 000 = 70 %. Taux d’emploi = 640 / 1 000 = 64 %.

*Conclusion.* Si 40 inactifs entrent dans le halo et recherchent activement un emploi, ils passent en chômage : le taux de chômage monte (100 / 740 ≈ 13,5 % si les 40 viennent de l’inactivité), sans que l’emploi change, ce qui montre la sensibilité de l’indicateur aux définitions.`,
          },
          questions: [
            ['Quelles conditions définissent un chômeur au sens du BIT ?', ['Sans emploi, disponible et en recherche active', 'Inscrit à France Travail', 'Sans diplôme', 'Recevant des allocations'], 0, 'Les trois conditions sont cumulatives.'],
            ['Comment calcule-t-on le taux de chômage ?', ['Chômeurs divisés par actifs', 'Chômeurs divisés par la population totale', 'Inactifs divisés par actifs', 'Emplois divisés par chômeurs'], 0, 'Les actifs sont les actifs occupés plus les chômeurs.'],
            ['Dans l’exemple fictif de la leçon (640 emplois, 60 chômeurs, 300 inactifs), quel est le taux de chômage ?', ['Environ 8,6 %', 'Environ 6 %', 'Environ 9,4 %', 'Environ 30 %'], 0, '60 divisé par 700.'],
            ['Dans le même exemple, quel est le taux d’emploi ?', ['64 %', '70 %', '60 %', '94 %'], 0, '640 divisé par 1 000.'],
            ['Que désigne le halo du chômage ?', ['Des personnes sans emploi souhaitant travailler mais ne remplissant pas toutes les conditions du BIT', 'Les chômeurs de longue durée', 'Les retraités', 'Les salariés en CDD'], 0, 'Il illustre le flou entre chômage et inactivité.'],
            ['Quels auteurs ont distingué marché primaire et marché secondaire ?', ['Doeringer et Piore', 'Boltanski et Chiapello', 'Crozier et Friedberg', 'Beaud et Pialoux'], 0, 'La théorie de la segmentation date de 1971.'],
            ['Quel ouvrage de Castel (1995) analyse la désaffiliation ?', ['Les Métamorphoses de la question sociale', 'La Disqualification sociale', 'L’Épreuve du chômage', 'La Misère du monde'], 0, 'Il décrit les zones d’intégration, de vulnérabilité et de désaffiliation.'],
            ['Quelle étude de 1933 décrit l’apathie d’un village après la fermeture d’une usine ?', ['Les Chômeurs de Marienthal', 'Street Corner Society', 'Le Paysan polonais', 'Asiles'], 0, 'Jahoda, Lazarsfeld et Zeisel observent la désorganisation du temps.'],
            ['Quel auteur est celui de La Disqualification sociale (1991) ?', ['Serge Paugam', 'Dominique Schnapper', 'Robert Castel', 'Michel Crozier'], 0, 'Paugam étudie la pauvreté et le regard social sur les assistés.'],
            ['Un inscrit à France Travail est toujours un chômeur au sens du BIT.', ['Vrai', 'Faux'], 1, 'Les catégories administratives diffèrent de la définition du BIT.'],
            ['Quelle est la norme d’emploi de l’après-guerre ?', ['Le CDI à temps plein', 'Le CDD à temps partiel', 'L’intérim', 'Le travail indépendant'], 0, 'Les formes particulières d’emploi se sont développées ensuite.'],
            ['Quelle est la stratégie de la flexisécurité ?', ['Flexibilité de l’emploi et protection élevée du revenu', 'Interdiction des licenciements', 'Suppression de l’assurance chômage', 'Généralisation du CDD'], 0, 'Elle est associée aux pays nordiques.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les relations professionnelles et le syndicalisme',
          axe: 'Sociologie du travail et des organisations — 3e année',
          lecon: {
            titre: 'Acteurs, négociation collective, représentativité et crise syndicale',
            cours: `Les **relations professionnelles** désignent l’ensemble des rapports collectifs entre employeurs, salariés et leurs représentants, et avec l’État : négociation, conflits, représentation. Elles organisent la **régulation sociale** du travail.

## Les acteurs
- **Syndicats de salariés** : CGT (1895), CFTC (1919), CGT-FO (1947), CFE-CGC (1944), CFDT (1964, issue de la déconfessionnalisation de la CFTC), UNSA, Solidaires.
- **Organisations d’employeurs** : MEDEF, CPME, U2P.
- **L’État** : législateur, médiateur, parfois employeur.

## Quelques repères historiques
| Date | Événement |
|---|---|
| 1884 | Loi Waldeck-Rousseau : les syndicats deviennent légaux |
| 1906 | Charte d’Amiens : indépendance de la CGT vis-à-vis des partis |
| 1936 | Accords Matignon : délégués du personnel, congés payés, conventions collectives |
| 1968 | Accords de Grenelle puis section syndicale d’entreprise |
| 1982 | Lois Auroux : droit d’expression, obligation annuelle de négocier |
| 2008 | Loi sur la représentativité : l’audience électorale devient décisive |
| 2017 | Ordonnances : fusion des instances en un **comité social et économique** (CSE) |

## Les niveaux de négociation
La négociation collective s’exerce à trois niveaux : **interprofessionnel**, de **branche** et d’**entreprise**. Depuis les lois de 2016 et les ordonnances de 2017, l’**accord d’entreprise** prime davantage sur l’accord de branche, sauf matières réservées. Les **conventions collectives** couvrent l’immense majorité des salariés français, grâce à l’**extension** des accords par l’État.

## La représentativité
Depuis la loi de **2008**, un syndicat est représentatif en entreprise s’il obtient au moins **10 %** des suffrages au premier tour des élections professionnelles (8 % au niveau de la branche et au niveau interprofessionnel). Depuis 2018, un accord d’entreprise doit être signé par des syndicats représentant au moins **50 %** des suffrages exprimés (ou approuvé par référendum).

## L’« exception française »
La **syndicalisation** est faible en France (de l’ordre de 10 % des salariés) mais la **couverture conventionnelle** est très forte : les syndicats français ont une influence qui ne dépend pas du nombre d’adhérents, via les élections et la loi. Dans d’autres pays : **cogestion** allemande (représentants des salariés aux conseils de surveillance), **système de Gand** dans les pays nordiques (les syndicats participent à la gestion de l’assurance chômage, ce qui favorise l’adhésion).

## Explications théoriques
- **Mancur Olson**, *La Logique de l’action collective* (1965) : pour un bien collectif, chacun est tenté d’être un **passager clandestin** ; les organisations offrent des **incitations sélectives** pour inciter à l’adhésion.
- **Albert Hirschman**, *Exit, Voice, and Loyalty* (1970, traduit *Défection et prise de parole*) : face à une organisation en déclin, on peut partir (**exit**), protester (**voice**) ou rester loyal.
- **Jean-Daniel Reynaud** (*Les Règles du jeu*, 1989) : les relations professionnelles sont régulées par des règles produites par les acteurs eux-mêmes (**régulation conjointe**).

## Les conflits
La **grève** est le mode d’action le plus visible, mais les conflits prennent aussi des formes plus discrètes (absentéisme, retrait, ralentissement). Le déclin des grèves comptées ne signifie pas la fin des conflits.

!> L’erreur classique : mesurer le poids des syndicats par leur seul nombre d’adhérents. En France, l’audience électorale et le droit comptent autant.

## Cas pratique
*Exemple fictif.* Élections au CSE d’une entreprise : syndicat A 38 %, syndicat B 27 %, syndicat C 9 %, syndicat D 6 %, non-syndiqués 20 %.

*Analyse.* Seuil de représentativité : 10 %. A et B sont représentatifs ; C (9 %) et D (6 %) ne le sont pas. Un accord doit réunir des signataires représentant au moins 50 % des suffrages : A seul (38 %) ne suffit pas ; A et B ensemble recueillent 65 %, l’accord est valide. Si un accord n’était signé que par des syndicats pesant entre 30 % et 50 %, un référendum pourrait être demandé, dans les conditions prévues par la loi.

*Conclusion.* Représentativité et majorité d’accord reposent sur le **vote**, non sur le nombre d’adhérents.`,
          },
          questions: [
            ['Quelle loi de 1884 légalise les syndicats ?', ['La loi Waldeck-Rousseau', 'La loi Le Chapelier', 'La loi Auroux', 'La loi Veil'], 0, 'Elle autorise leur existence légale.'],
            ['Quel texte de 1906 affirme l’indépendance de la CGT vis-à-vis des partis ?', ['La Charte d’Amiens', 'Les accords Matignon', 'Le programme du CNR', 'La charte du travail'], 0, 'Elle marque le syndicalisme révolutionnaire.'],
            ['Quels accords de 1936 instituent notamment les délégués du personnel et les conventions collectives ?', ['Les accords Matignon', 'Les accords de Grenelle', 'Les accords d’Évian', 'Les accords de Schengen'], 0, 'Ils suivent la vague de grèves du Front populaire.'],
            ['Quelle instance fusionnée en 2017 remplace DP, comité d’entreprise et CHSCT ?', ['Le comité social et économique', 'Le conseil de prud’hommes', 'Le comité de groupe', 'Le conseil de surveillance'], 0, 'Les ordonnances de 2017 l’ont créé.'],
            ['Quel seuil de suffrages donne la représentativité à un syndicat en entreprise depuis 2008 ?', ['10 %', '5 %', '30 %', '50 %'], 0, 'C’est 10 % au premier tour des élections professionnelles.'],
            ['Quelle part des suffrages doit représenter l’ensemble des signataires d’un accord d’entreprise (depuis 2018) ?', ['Au moins 50 %', 'Au moins 30 %', 'Au moins 75 %', '100 %'], 0, 'Sinon un référendum est possible.'],
            ['Quelle est la particularité française évoquée dans la leçon ?', ['Une faible syndicalisation et une forte couverture conventionnelle', 'Une forte syndicalisation et aucune convention', 'L’absence de syndicats', 'L’obligation d’adhésion'], 0, 'L’influence syndicale passe par le droit et les élections.'],
            ['Quel auteur a décrit le passager clandestin dans La Logique de l’action collective (1965) ?', ['Mancur Olson', 'Albert Hirschman', 'Jean-Daniel Reynaud', 'Michel Crozier'], 0, 'Olson explique la difficulté de mobiliser pour un bien collectif.'],
            ['Que désignent exit, voice et loyalty chez Hirschman ?', ['Partir, protester ou rester loyal', 'Entrer, voter, obéir', 'Embaucher, former, licencier', 'Négocier, grever, signer'], 0, 'Ce sont trois réactions face au déclin d’une organisation.'],
            ['La régulation conjointe de Reynaud désigne la production de règles par les acteurs eux-mêmes.', ['Vrai', 'Faux'], 0, 'Elle est exposée dans Les Règles du jeu (1989).'],
            ['Quel système associe les syndicats à la gestion de l’assurance chômage ?', ['Le système de Gand', 'La cogestion allemande', 'Le modèle libéral', 'Le New Deal'], 0, 'Il est pratiqué notamment dans des pays nordiques.'],
            ['Dans l’exemple fictif (A 38 %, B 27 %, C 9 %, D 6 %), quels syndicats sont représentatifs ?', ['A et B', 'A seulement', 'A, B et C', 'Tous'], 0, 'Le seuil est de 10 % ; C et D ne l’atteignent pas.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les transformations numériques du travail',
          axe: 'Sociologie du travail et des organisations — 3e année',
          lecon: {
            titre: 'Plateformes, télétravail, algorithmes, automatisation et nouvelles inégalités',
            cours: `Le **numérique** (ordinateurs, réseaux, plateformes, algorithmes, intelligence artificielle) modifie le travail dans ses contenus, ses lieux, son contrôle et ses statuts. La sociologie du travail l’étudie en évitant deux écueils : le **déterminisme technologique** (la technique impose ses effets) et la **fin du travail** annoncée.

## Les plateformes numériques
Les **plateformes** (VTC, livraison de repas, micro-tâches) mettent en relation clients et prestataires, souvent **indépendants**. Elles posent la question du **statut** :
- la plateforme se présente comme intermédiaire, les travailleurs comme indépendants ;
- des juges ont **requalifié** le lien en **contrat de travail** s’il y a **subordination** (directives, contrôle, sanctions) : en France, la Cour de cassation l’a fait dans l’arrêt **Take Eat Easy** (28 novembre 2018) puis pour **Uber** (4 mars 2020) ;
- la **directive européenne** sur le travail via les plateformes, adoptée en 2024, établit une **présomption de salariat** réfutable ;
- en France, la loi d’orientation des mobilités (2019) et la création de l’**ARPE** (Autorité des relations sociales des plateformes d’emploi, 2021) organisent un dialogue social sectoriel.

## Le management algorithmique
Les algorithmes **distribuent** les tâches, **évaluent** (notes, taux d’acceptation), **sanctionnent** (désactivation de compte) : c’est une forme de **contrôle** à distance. On parle de **taylorisme numérique** : décomposition, mesure et standardisation du travail. Les travailleurs contournent, s’organisent, discutent entre eux (forums, collectifs).

## Le travail du clic
**Antonio Casilli** (*En attendant les robots*, 2019) montre que l’intelligence artificielle repose sur un **travail humain** massif et mal payé (annotation, modération, micro-tâches) : le **digital labor**.

## Le télétravail
Massivement étendu avec la crise sanitaire de 2020, il a donné lieu à l’**accord national interprofessionnel** du 26 novembre 2020. Effets observés : autonomie, gain de temps de trajet, mais aussi **isolement**, brouillage des frontières entre vie professionnelle et privée, inégalités selon les métiers (les cadres télétravaillent bien plus que les ouvriers). Le **droit à la déconnexion** (loi de 2016, en vigueur depuis 2017) est un garde-fou.

## Automatisation et emploi
- **Frey et Osborne** (2013) estiment que 47 % des emplois américains sont à haut risque d’automatisation ; l’**OCDE** (Arntz, Gregory et Zierahn, 2016) aboutit à environ 9 %, en raisonnant par **tâches** plutôt que par métiers : l’automatisation transforme plus qu’elle ne supprime.
- **Autor, Levy et Murnane** (2003) : la **polarisation** de l’emploi, avec le déclin des emplois intermédiaires fondés sur des tâches routinières et la croissance des emplois très qualifiés et peu qualifiés de services.

## Nouvelles inégalités
Fracture d’**usage** (au-delà de l’accès), compétences numériques inégales, surveillance (encadrée par le **RGPD**, 2018), dépendance à des plateformes qui fixent unilatéralement les règles.

!> L’erreur classique : voir dans la technologie la cause directe des évolutions du travail. Les choix d’organisation, les rapports de force et le droit médiatisent les effets de la technique.

## Cas pratique
*Exemple fictif.* Un livreur est connecté 40 heures dans la semaine, dont 28 heures de course effective. Il perçoit 540 euros bruts de la plateforme, avec 120 euros de frais (vélo, téléphone, forfait).

*Analyse.* Part du temps rémunéré : 28 / 40 = 70 %. Revenu brut par heure connectée : 540 / 40 = 13,5 euros ; après frais : (540 − 120) / 40 = 10,5 euros. Le temps d’attente n’est pas payé et les cotisations sociales, à la charge de l’indépendant, restent à déduire.

*Conclusion.* Le revenu horaire réel est inférieur au tarif affiché ; l’algorithme qui fixe prix et commandes est un indice de subordination discuté devant les juges.`,
          },
          questions: [
            ['Quelle décision de la Cour de cassation du 28 novembre 2018 requalifie le lien d’un livreur en contrat de travail ?', ['L’arrêt Take Eat Easy', 'L’arrêt Perruche', 'L’arrêt Blanco', 'L’arrêt Nicolo'], 0, 'Elle relève une subordination liée à la géolocalisation et au pouvoir de sanction.'],
            ['Que dit la directive européenne de 2024 sur les travailleurs de plateformes ?', ['Elle établit une présomption de salariat réfutable', 'Elle interdit les plateformes', 'Elle fixe un salaire unique', 'Elle supprime les statuts'], 0, 'C’est à la plateforme de prouver l’absence de subordination.'],
            ['Quelle autorité française a été créée en 2021 pour le dialogue social des plateformes ?', ['L’ARPE', 'La CNIL', 'L’INSEE', 'La HAS'], 0, 'L’Autorité des relations sociales des plateformes d’emploi.'],
            ['Qu’est-ce que le management algorithmique ?', ['Une distribution, évaluation et sanction du travail par des algorithmes', 'L’emploi de managers informaticiens', 'Une méthode de calcul de salaire', 'Une formation en ligne'], 0, 'Il opère un contrôle à distance via notes et désactivations.'],
            ['Quel auteur a écrit En attendant les robots (2019) sur le digital labor ?', ['Antonio Casilli', 'Dominique Méda', 'Robert Castel', 'Serge Paugam'], 0, 'Casilli montre le travail humain caché derrière l’IA.'],
            ['Que signifie la polarisation de l’emploi chez Autor, Levy et Murnane ?', ['Le déclin des emplois intermédiaires routiniers au profit des deux extrémités', 'La concentration des emplois dans une ville', 'L’opposition entre public et privé', 'La hausse uniforme de tous les emplois'], 0, 'Elle est liée à l’automatisation des tâches routinières.'],
            ['Quelle étude estime à 47 % la part d’emplois américains à haut risque d’automatisation ?', ['Frey et Osborne (2013)', 'L’OCDE (2016)', 'Autor (2003)', 'Casilli (2019)'], 0, 'L’OCDE aboutit à environ 9 % en raisonnant par tâches.'],
            ['Pourquoi l’OCDE obtient-elle un chiffre plus faible ?', ['Elle raisonne par tâches et non par métiers entiers', 'Elle exclut les services', 'Elle ignore le numérique', 'Elle compte seulement les cadres'], 0, 'Un métier mêle des tâches automatisables et non automatisables.'],
            ['Quel accord de novembre 2020 encadre le télétravail en France ?', ['L’accord national interprofessionnel du 26 novembre 2020', 'Les accords de Grenelle', 'Les accords de Bercy', 'Les accords de Matignon'], 0, 'Il fait suite à la généralisation du télétravail lors de la crise sanitaire.'],
            ['Le droit à la déconnexion est un garde-fou contre le brouillage entre vie privée et vie professionnelle.', ['Vrai', 'Faux'], 0, 'Il est inscrit dans la loi de 2016, appliqué depuis 2017.'],
            ['Dans l’exemple fictif du livreur (540 euros, 40 heures connectées), quel est le revenu brut par heure connectée ?', ['13,5 euros', '10,5 euros', '19,3 euros', '27 euros'], 0, '540 divisé par 40.'],
            ['Quel règlement européen de 2018 encadre la protection des données, notamment dans la surveillance au travail ?', ['Le RGPD', 'La directive Bolkestein', 'Le traité de Maastricht', 'Le règlement Rome I'], 0, 'Il s’applique aussi aux données des salariés.'],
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
