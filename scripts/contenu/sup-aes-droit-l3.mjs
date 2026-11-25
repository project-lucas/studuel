// DROIT PUBLIC ET PRIVÉ — L3 AES (licence d’administration économique et sociale, 3e année).
// Matière `aes-droit`, classe « L3 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-droit',
  nom: 'Droit public et privé',

  titreMigration: 'DROIT PUBLIC ET PRIVÉ L3 AES — SOCIÉTÉS, DROIT FISCAL, DROIT DE L’UNION EUROPÉENNE (3 chapitres)',

  motif: `Contenu de la matière aes-droit de la licence AES,
troisième année (classe « L3 aes »).

Trois chapitres : le droit des sociétés ; le droit fiscal ; le droit de l’Union européenne.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le droit des sociétés',
          axe: 'Droit public et privé — 3e année',
          lecon: {
            titre: 'Formes sociales, décisions collectives et responsabilité des dirigeants',
            cours: `Le **droit des sociétés** organise l’exercice collectif (ou, depuis la loi, individuel) d’une activité économique. Ses règles communes sont dans le Code civil (articles 1832 et suivants) ; les règles propres aux sociétés commerciales figurent dans le Code de commerce (articles L. 210-1 et suivants).

## Le contrat de société
Selon l’article 1832 du Code civil, la société est instituée par deux ou plusieurs personnes qui conviennent d’affecter à une entreprise des biens ou leur industrie, **en vue de partager le bénéfice ou de profiter de l’économie** qui pourra en résulter. Elle peut aussi être instituée, dans les cas prévus par la loi, par l’acte de volonté d’une seule personne (EURL, SASU). Trois éléments la caractérisent :
- des **apports** (en numéraire, en nature ou en industrie) ;
- la **vocation aux bénéfices et la contribution aux pertes** (art. 1832 et 1844-1) : la clause qui attribue à un associé la totalité du profit ou l’exonère de toute perte est dite **léonine** et réputée non écrite (art. 1844-1) ;
- l’**affectio societatis**, volonté de collaborer sur un pied d’égalité à la réalisation d’un projet commun (critère dégagé par la jurisprudence).

La société jouit de la **personnalité morale à compter de son immatriculation** au registre du commerce et des sociétés (art. 1842), ce qui lui donne un patrimoine, un nom, un siège et la capacité d’agir en justice.

## Les principales formes sociales
| Forme | Associés | Responsabilité | Particularités |
| **SNC** | Au moins deux, tous commerçants | Indéfinie et solidaire (L. 221-1) | Société de personnes |
| **SARL** | De un à cent | Limitée aux apports | Parts sociales, gérant, apports en industrie possibles |
| **SA** | Au moins deux (sept si cotée) | Limitée aux apports | Capital minimum de 37 000 euros, conseil d’administration ou directoire |
| **SAS** | Au moins un | Limitée aux apports | Grande liberté statutaire (L. 227-1), président obligatoire |

## Les décisions collectives
Dans la **SARL**, les associés approuvent les comptes dans les **six mois** de la clôture de l’exercice (L. 223-26). Les décisions ordinaires sont adoptées à la majorité **de plus de la moitié des parts** ; à défaut, une seconde consultation tranche à la majorité des votes émis. Les **modifications statutaires** exigent la majorité des **trois quarts des parts** (L. 223-30) ; l’**unanimité** est nécessaire pour augmenter les engagements des associés.

Dans la **SA**, l’assemblée générale ordinaire statue à la majorité des voix exprimées, avec un quorum d’un cinquième des actions sur première convocation. L’assemblée extraordinaire statue à la majorité des **deux tiers** des voix, avec un quorum du quart sur première convocation et du cinquième sur seconde convocation.

## Responsabilité des dirigeants
- **Responsabilité civile** : les dirigeants répondent des infractions aux règles de la société, des violations des statuts et des **fautes de gestion** (L. 223-22 pour la SARL, L. 225-251 pour la SA), envers la société (action sociale) ou envers les tiers (action individuelle, si la faute est séparable des fonctions).
- **Comblement de passif** (L. 651-2) : en liquidation judiciaire, le dirigeant dont la **faute de gestion a contribué à l’insuffisance d’actif** peut être condamné à supporter tout ou partie des dettes.
- **Responsabilité pénale** : l’**abus de biens sociaux** (L. 241-3 pour la SARL, L. 242-6 pour la SA) consiste à faire, de mauvaise foi, un usage des biens ou du crédit de la société contraire à son intérêt, à des fins personnelles. Il est puni de **cinq ans d’emprisonnement et de 375 000 euros d’amende**.

## Pertes et dissolution
L’article 1844-7 énumère les causes de dissolution (arrivée du terme, réalisation de l’objet, décision des associés, décision judiciaire…). Si les **capitaux propres deviennent inférieurs à la moitié du capital social**, les dirigeants doivent, dans les **quatre mois** de l’approbation des comptes, convoquer une assemblée pour décider s’il y a lieu de dissoudre la société (L. 223-42 et L. 225-248).

> Retenir : la société naît d’un contrat mais n’a la personnalité morale qu’à l’immatriculation ; la forme choisie détermine la responsabilité des associés et les majorités.

!> L’erreur classique : croire que la responsabilité d’un associé de SARL est illimitée. Elle est limitée aux apports, sauf faute personnelle de l’associé gérant.

## Cas pratique
*Situation.* Une SARL compte trois associés : Anna (50 % des parts), Boris (30 %) et Clara (20 %). Anna et Boris veulent modifier les statuts pour changer l’objet social ; Clara s’y oppose.

*Analyse.* Une modification statutaire exige la majorité des trois quarts des parts (L. 223-30), soit 75 %. Anna et Boris réunissent 50 % + 30 % = 80 % des parts : la majorité est atteinte, la décision est valablement adoptée malgré l’opposition de Clara. Si c’était Anna et Clara (70 %), elle n’aurait pas été atteinte. Il ne s’agit pas d’augmenter les engagements des associés : l’unanimité n’est pas requise.

*Conclusion.* La modification est adoptée à 80 % des parts, sans unanimité.`,
          },
          questions: [
            ['Quel texte du Code civil définit le contrat de société ?', ['L’article 1832', 'L’article 1103', 'L’article 1240', 'L’article 2224'], 0, 'L’article 1832 définit la société : apports, en vue de partager le bénéfice ou de profiter de l’économie.'],
            ['À partir de quel moment une société a-t-elle la personnalité morale (article 1842) ?', ['De la signature des statuts', 'De son immatriculation au registre du commerce et des sociétés', 'De la première assemblée', 'De son premier bénéfice'], 1, 'L’immatriculation donne naissance à la personnalité morale.'],
            ['Une clause attribue à un associé la totalité du bénéfice. Comment la qualifie-t-on ?', ['Clause pénale', 'Clause léonine', 'Clause résolutoire', 'Clause compromissoire'], 1, 'La clause léonine est réputée non écrite (article 1844-1).'],
            ['Quel est le capital minimum d’une société anonyme ?', ['1 euro', '4 000 euros', '37 000 euros', '100 000 euros'], 2, 'Le capital minimum de la SA est de 37 000 euros (article L. 224-2 du Code de commerce).'],
            ['Quelle est la responsabilité des associés d’une SNC ?', ['Limitée aux apports', 'Indéfinie et solidaire', 'Nulle', 'Limitée au double des apports'], 1, 'Les associés en nom collectif répondent indéfiniment et solidairement des dettes sociales (L. 221-1).'],
            ['Quel est le nombre maximal d’associés d’une SARL ?', ['Dix', 'Cinquante', 'Cent', 'Il n’y en a pas'], 2, 'Une SARL compte au plus cent associés (L. 223-3).'],
            ['Quelle majorité faut-il pour modifier les statuts d’une SARL ?', ['La moitié des parts', 'Les deux tiers des parts', 'Les trois quarts des parts', 'Un seul associé suffit'], 2, 'L’article L. 223-30 exige les trois quarts des parts sociales.'],
            ['Dans une SARL, l’associé A détient 40 %, B 35 % et C 25 % des parts. A et B votent pour une modification statutaire. Que se passe-t-il ?', ['Elle est adoptée à 75 %, majorité atteinte', 'Elle est rejetée', 'Elle exige l’unanimité', 'Elle est adoptée à la majorité simple seulement'], 0, 'A et B réunissent 75 % des parts, ce qui atteint la majorité des trois quarts.'],
            ['Dans la SARL, dans quel délai les comptes sont-ils approuvés après la clôture de l’exercice ?', ['Un mois', 'Trois mois', 'Six mois', 'Un an'], 2, 'Les associés statuent dans les six mois de la clôture (L. 223-26).'],
            ['Quel est le quorum de l’assemblée générale extraordinaire d’une SA sur première convocation ?', ['Un cinquième des actions', 'Un quart des actions', 'La moitié des actions', 'Aucun quorum'], 1, 'Le quorum est du quart sur première convocation et du cinquième sur seconde.'],
            ['Quelle peine encourt l’auteur d’un abus de biens sociaux dans une SA ?', ['Un an et 15 000 euros', 'Trois ans et 45 000 euros', 'Cinq ans et 375 000 euros', 'Dix ans et un million d’euros'], 2, 'L’abus de biens sociaux est puni de cinq ans d’emprisonnement et de 375 000 euros d’amende (L. 242-6).'],
            ['Que doivent faire les dirigeants quand les capitaux propres deviennent inférieurs à la moitié du capital social ?', ['Dissoudre la société aussitôt', 'Convoquer dans les quatre mois une assemblée sur la dissolution anticipée', 'Ne rien faire', 'Augmenter le capital sans consulter les associés'], 1, 'L’assemblée doit se prononcer sur la poursuite de l’activité (L. 223-42 et L. 225-248).'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le droit fiscal',
          axe: 'Droit public et privé — 3e année',
          lecon: {
            titre: 'Principes de l’impôt, IR, IS, TVA et contrôle fiscal',
            cours: `Le **droit fiscal** régit la création, le calcul, le recouvrement et le contentieux des impôts. Il repose sur le **principe de légalité de l’impôt** : seul le Parlement vote l’impôt (article 34 de la Constitution, article 14 de la Déclaration de 1789), et sur l’**égalité devant l’impôt** : la contribution commune est répartie en raison des facultés de chacun (article 13 de la Déclaration).

## Les grands impôts
**L’impôt sur le revenu (IR)** frappe le revenu net global d’un foyer fiscal, réparti en catégories : traitements et salaires, bénéfices industriels et commerciaux (BIC), bénéfices non commerciaux (BNC), bénéfices agricoles (BA), revenus fonciers, revenus de capitaux mobiliers, plus-values. Le barème est **progressif par tranches** : chaque taux ne s’applique qu’à la fraction du revenu comprise dans sa tranche. Le **quotient familial** tient compte des charges de famille : le revenu est divisé par le nombre de parts, le barème est appliqué au quotient, puis l’impôt est multiplié par le nombre de parts, avec un **plafonnement** de l’avantage procuré par chaque demi-part. Depuis le 1er janvier 2019, l’impôt est prélevé à la source. Les revenus du capital sont en principe soumis au **prélèvement forfaitaire unique**, dont la part d’impôt sur le revenu est de 12,8 %.

**L’impôt sur les sociétés (IS)** frappe le bénéfice des sociétés de capitaux. Le taux normal est de **25 %** ; les PME (chiffre d’affaires inférieur à 10 millions d’euros, capital entièrement libéré et détenu à 75 % au moins par des personnes physiques) bénéficient d’un taux de **15 % sur les 42 500 premiers euros** de bénéfice.

**La taxe sur la valeur ajoutée (TVA)** est un impôt indirect sur la consommation, supporté par le consommateur final et collecté par les entreprises. Les taux sont de 20 % (normal), 10 %, 5,5 % et 2,1 %. Chaque entreprise reverse la **TVA collectée moins la TVA déductible** sur ses achats : la TVA est neutre pour l’assujetti. Pour les ventes de biens, elle devient exigible à la livraison ; pour les prestations de services, à l’encaissement, sauf option pour les débits.

## Optimisation, évasion et fraude
| Notion | Définition | Sanction |
| **Optimisation** | Choisir la voie fiscalement la moins lourde prévue par la loi | Aucune |
| **Abus de droit** (L. 64 du Livre des procédures fiscales) | Acte fictif ou acte à but exclusivement fiscal | Rectification, majoration de 80 % |
| **Fraude fiscale** | Dissimulation volontaire de sommes imposables | Pénale (article 1741 du CGI) et fiscale |

## Le contrôle fiscal
L’administration dispose du droit de **communication**, du contrôle sur pièces et de la **vérification de comptabilité**, encadrée par la Charte du contribuable : avis préalable, possibilité de se faire assister, débat oral et contradictoire. Le **droit de reprise** s’exerce jusqu’à la fin de la **troisième année** suivant celle de l’imposition, et dix ans en cas d’activité occulte. Les rappels sont assortis d’un **intérêt de retard** de 0,2 % par mois et de **majorations** : 10 % pour retard ou défaut de déclaration, 40 % en cas de manquement délibéré, 80 % pour manœuvres frauduleuses ou abus de droit.

## Le contentieux
Le contribuable doit d’abord adresser une **réclamation** à l’administration, jusqu’au 31 décembre de la deuxième année suivant la mise en recouvrement. En cas de rejet, il saisit le tribunal administratif pour les impôts sur les revenus et sur les sociétés.

> Retenir : l’impôt obéit à la légalité, l’administration contrôle dans un cadre contradictoire, et le contribuable peut choisir la voie la moins imposée tant qu’il ne tombe pas dans l’abus de droit.

!> L’erreur classique : appliquer le taux marginal à tout le revenu. Dans un barème par tranches, chaque taux ne concerne que la fraction située dans la tranche.

## Cas pratique
*Situation.* Une SAS qui remplit les conditions de PME réalise un bénéfice fiscal de 100 000 euros.

*Analyse.* Première tranche : 42 500 × 15 % = 6 375 euros. Reste : 100 000 − 42 500 = 57 500 euros, taxés à 25 %, soit 14 375 euros. Impôt total : 6 375 + 14 375 = **20 750 euros**, soit un taux moyen de 20,75 %.

*Conclusion.* L’impôt sur les sociétés dû est de 20 750 euros.`,
          },
          questions: [
            ['Selon quel principe seul le Parlement peut-il voter l’impôt ?', ['Le principe de légalité de l’impôt', 'Le principe de subsidiarité', 'Le principe de non-rétroactivité des peines', 'Le principe de continuité'], 0, 'L’article 34 de la Constitution réserve la loi la fixation de l’assiette et du taux des impositions.'],
            ['Que signifie un barème progressif par tranches ?', ['Chaque taux s’applique à la fraction du revenu comprise dans sa tranche', 'Le taux le plus élevé s’applique à tout le revenu', 'Le taux est identique pour tous', 'L’impôt est indépendant du revenu'], 0, 'Seule la fraction du revenu située dans une tranche est taxée au taux de cette tranche.'],
            ['Quel est le taux normal de l’impôt sur les sociétés ?', ['15 %', '20 %', '25 %', '33 %'], 2, 'Le taux normal de l’IS est de 25 % depuis 2022.'],
            ['Quel impôt est un impôt indirect sur la consommation ?', ['L’impôt sur le revenu', 'La TVA', 'L’impôt sur les sociétés', 'L’impôt sur la fortune immobilière'], 1, 'La TVA est supportée par le consommateur final et collectée par les entreprises.'],
            ['Une entreprise a collecté 5 000 euros de TVA sur ses ventes et supporté 3 200 euros de TVA sur ses achats. Combien doit-elle reverser ?', ['1 800 euros', '3 200 euros', '5 000 euros', '8 200 euros'], 0, 'TVA à reverser = collectée moins déductible : 5 000 − 3 200 = 1 800 euros.'],
            ['Pour une prestation de services, à quel moment la TVA est-elle en principe exigible ?', ['À la livraison', 'À l’encaissement', 'À la commande', 'À la clôture de l’exercice'], 1, 'Pour les services, l’exigibilité intervient à l’encaissement, sauf option pour les débits.'],
            ['Qu’est-ce que l’abus de droit au sens de l’article L. 64 du Livre des procédures fiscales ?', ['Un acte fictif ou à but exclusivement fiscal', 'Un choix d’un régime fiscal prévu par la loi', 'Un retard de déclaration', 'Une erreur de calcul involontaire'], 0, 'L’administration peut écarter l’acte et appliquer une majoration de 80 %.'],
            ['Quelle majoration s’applique en cas de manquement délibéré ?', ['10 %', '40 %', '80 %', '100 %'], 1, 'Le manquement délibéré entraîne une majoration de 40 % (article 1729 du CGI).'],
            ['Jusqu’à quand s’exerce en principe le droit de reprise de l’administration ?', ['Fin de la première année suivante', 'Fin de la troisième année suivant celle de l’imposition', 'Dix ans dans tous les cas', 'Il n’y a pas de limite'], 1, 'Le délai de reprise est de trois ans, et de dix ans en cas d’activité occulte.'],
            ['Quel est le taux de l’intérêt de retard en matière fiscale ?', ['0,2 % par mois', '2 % par mois', '5 % par an seulement', '10 % par trimestre'], 0, 'L’intérêt de retard est de 0,2 % par mois de retard (article 1727 du CGI).'],
            ['Une PME remplissant les conditions réalise 60 000 euros de bénéfice. Quel est son impôt sur les sociétés ?', ['9 000 euros', '10 750 euros', '15 000 euros', '17 500 euros'], 1, 'Première tranche : 42 500 × 15 % = 6 375 ; reste : 17 500 × 25 % = 4 375 ; total 10 750 euros.'],
            ['Quelle démarche précède en principe la saisine du tribunal administratif en matière d’impôt sur le revenu ?', ['Une réclamation auprès de l’administration fiscale', 'Un recours devant le Conseil constitutionnel', 'Une demande au ministère de la Justice', 'Aucune démarche'], 0, 'La réclamation préalable est obligatoire avant le contentieux.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le droit de l’Union européenne',
          axe: 'Droit public et privé — 3e année',
          lecon: {
            titre: 'Institutions, sources, primauté et marché intérieur',
            cours: `Le **droit de l’Union européenne** (DUE) est un ordre juridique propre, intégré aux ordres juridiques des États membres. Il repose sur le **traité sur l’Union européenne (TUE)** et le **traité sur le fonctionnement de l’Union européenne (TFUE)**, dans leur version issue du **traité de Lisbonne**, entré en vigueur le 1er décembre 2009.

## Les institutions
L’article 13 du TUE énumère les institutions de l’Union :
| Institution | Rôle principal |
| **Parlement européen** | Élu au suffrage universel direct ; colégislateur et pouvoir budgétaire |
| **Conseil européen** | Chefs d’État ou de gouvernement ; impulsion politique, sans pouvoir législatif |
| **Conseil** | Représente les gouvernements ; colégislateur |
| **Commission européenne** | Droit d’initiative législative, gardienne des traités, exécutif |
| **Cour de justice de l’Union européenne** | Assure le respect du droit dans l’interprétation et l’application des traités |
| **Banque centrale européenne** | Politique monétaire de la zone euro |
| **Cour des comptes** | Contrôle des comptes de l’Union |

## Les sources du droit
- Le **droit primaire** : les traités et la Charte des droits fondamentaux.
- Le **droit dérivé**, défini à l’article 288 du TFUE : le **règlement** est obligatoire dans tous ses éléments et directement applicable dans tout État membre ; la **directive** lie les États quant au résultat à atteindre, en leur laissant le choix de la forme et des moyens, ce qui impose une **transposition** dans un délai fixé ; la **décision** est obligatoire pour ses destinataires ; les **recommandations et avis** ne lient pas.
- La **procédure législative ordinaire** (article 294 du TFUE) : la Commission propose, le Parlement et le Conseil adoptent conjointement.

## L’articulation avec les droits nationaux
La Cour de justice a posé deux principes fondateurs :
1. l’**effet direct** (arrêt Van Gend en Loos, 1963) : les particuliers peuvent invoquer devant leur juge une norme européenne claire, précise et inconditionnelle ;
2. la **primauté** (arrêt Costa contre ENEL, 1964) : le droit de l’Union l’emporte sur le droit national contraire, même postérieur. L’arrêt Simmenthal (1978) impose au juge national de laisser inappliquée la loi contraire.

En France, la Cour de cassation (Jacques Vabre, 1975) puis le Conseil d’État (Nicolo, 1989) ont accepté de contrôler la conformité de la loi aux traités.

Une **directive non transposée** dans le délai peut être invoquée par un particulier contre l’État (effet direct **vertical**), mais pas contre un autre particulier : les directives n’ont pas d’effet direct horizontal. L’État fautif engage sa responsabilité envers les victimes (arrêt Francovich, 1991).

## Les recours
- Le **recours en manquement** (article 258 du TFUE) : la Commission poursuit l’État qui manque à ses obligations.
- Le **renvoi préjudiciel** (article 267) : le juge national interroge la Cour sur l’interprétation ou la validité du droit de l’Union.
- Le **recours en annulation** (article 263) contre les actes des institutions.

## Le marché intérieur et la concurrence
Le marché intérieur repose sur quatre libertés : circulation des **marchandises**, des **personnes** (dont les travailleurs), des **services** et des **capitaux**. L’arrêt Cassis de Dijon (1979) a posé la **reconnaissance mutuelle** : un produit légalement fabriqué dans un État peut être vendu dans les autres. Le droit de la concurrence interdit les **ententes** (article 101 du TFUE), l’**abus de position dominante** (article 102) et, sauf exception, les **aides d’État** (article 107).

> Retenir : le droit de l’Union s’impose aux États par son effet direct et sa primauté ; les directives doivent être transposées, les règlements s’appliquent tels quels.

!> L’erreur classique : confondre règlement et directive. Seul le règlement est directement applicable ; la directive passe par une loi ou un règlement de transposition.

## Cas pratique
*Situation.* Une directive protégeant les salariés devait être transposée avant le 1er janvier. La France ne l’a pas fait. Une salariée, Julie, en invoque les dispositions claires et précises contre son employeur, une société privée.

*Analyse.* La directive n’a pas d’effet direct horizontal : Julie ne peut pas l’opposer à un particulier. En revanche, le juge doit interpréter le droit national à la lumière de la directive, et Julie peut engager la responsabilité de l’État français pour défaut de transposition (arrêt Francovich).

*Conclusion.* La directive ne s’applique pas directement contre l’employeur, mais l’État peut être condamné à réparer.`,
          },
          questions: [
            ['Quel traité a profondément modifié les traités européens et est entré en vigueur le 1er décembre 2009 ?', ['Le traité de Rome', 'Le traité de Maastricht', 'Le traité de Lisbonne', 'Le traité de Nice'], 2, 'Le traité de Lisbonne a donné leur forme actuelle au TUE et au TFUE.'],
            ['Quelle institution détient en principe le droit d’initiative législative ?', ['Le Parlement européen', 'La Commission européenne', 'La Cour de justice', 'Le Conseil européen'], 1, 'La Commission propose les actes législatifs de l’Union.'],
            ['Quel texte du droit dérivé est obligatoire dans tous ses éléments et directement applicable ?', ['La directive', 'Le règlement', 'La recommandation', 'L’avis'], 1, 'L’article 288 du TFUE le précise pour le règlement.'],
            ['Que doit faire un État membre d’une directive ?', ['L’appliquer sans rien faire', 'La transposer dans le délai fixé', 'La refuser', 'L’adapter librement sans respecter le résultat'], 1, 'La directive lie quant au résultat ; l’État choisit les moyens mais doit transposer.'],
            ['Quel arrêt a consacré l’effet direct du droit de l’Union ?', ['Van Gend en Loos', 'Cassis de Dijon', 'Francovich', 'Nicolo'], 0, 'L’arrêt Van Gend en Loos de 1963 reconnaît aux particuliers des droits tirés du droit de l’Union.'],
            ['Quel arrêt de 1964 a consacré la primauté du droit de l’Union ?', ['Costa contre ENEL', 'Jacques Vabre', 'Blanco', 'Benjamin'], 0, 'L’arrêt Costa contre ENEL affirme la primauté sur le droit national contraire.'],
            ['Quelle décision du Conseil d’État de 1989 a accepté de contrôler la conformité de la loi postérieure aux traités ?', ['L’arrêt Nicolo', 'L’arrêt Blanco', 'L’arrêt Benjamin', 'L’arrêt Simmenthal'], 0, 'L’arrêt Nicolo a mis fin à la jurisprudence qui refusait ce contrôle.'],
            ['Un particulier peut-il invoquer une directive non transposée, claire et précise, contre un autre particulier ?', ['Oui, toujours', 'Non, les directives n’ont pas d’effet direct horizontal', 'Oui, mais seulement devant la Cour des comptes', 'Oui, contre toute entreprise cotée'], 1, 'Seul l’effet direct vertical, contre l’État, est reconnu.'],
            ['Quel recours permet à la Commission de poursuivre un État qui manque à ses obligations ?', ['Le recours en manquement (article 258)', 'Le référé-liberté', 'Le recours pour excès de pouvoir', 'La question prioritaire de constitutionnalité'], 0, 'L’article 258 du TFUE organise le recours en manquement.'],
            ['Quel mécanisme permet à un juge national d’interroger la Cour de justice sur l’interprétation du droit de l’Union ?', ['Le renvoi préjudiciel (article 267)', 'L’appel', 'Le pourvoi en cassation', 'Le recours en carence'], 0, 'Le renvoi préjudiciel assure l’application uniforme du droit de l’Union.'],
            ['Quelle règle a posé l’arrêt Cassis de Dijon (1979) ?', ['La reconnaissance mutuelle des produits légalement fabriqués', 'L’interdiction des aides d’État', 'La primauté sur la Constitution', 'La libre circulation des capitaux'], 0, 'Un produit licite dans un État membre peut en principe circuler dans les autres.'],
            ['Quel article du TFUE interdit l’abus de position dominante ?', ['L’article 101', 'L’article 102', 'L’article 107', 'L’article 258'], 1, 'L’article 101 vise les ententes, l’article 102 l’abus de position dominante.'],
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
