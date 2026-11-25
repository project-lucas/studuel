// DROIT PUBLIC ET PRIVÉ — L1 AES (licence d’administration économique et sociale, 1re année).
// Matière `aes-droit`, classe « L1 aes ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-droit',
  nom: 'Droit public et privé',

  titreMigration: 'DROIT PUBLIC ET PRIVÉ L1 AES — SOURCES DU DROIT, Ve RÉPUBLIQUE, PERSONNES ET FAMILLE, JURIDICTIONS (4 chapitres)',

  motif: `Contenu de la matière aes-droit de la licence AES,
première année (classe « L1 aes »).

Quatre chapitres : l’introduction au droit et les sources du droit ; le droit constitutionnel
et la Ve République ; le droit des personnes et de la famille ; l’organisation juridictionnelle.
Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’introduction au droit et les sources du droit',
          axe: 'Droit public et privé — 1re année',
          lecon: {
            titre: 'La règle de droit et la hiérarchie des normes',
            cours: `Le **droit** est l’ensemble des règles qui organisent la vie en société et dont le respect est assuré, au besoin, par la contrainte de l’État. On distingue le **droit objectif** (l’ensemble des règles en vigueur) et les **droits subjectifs** (les prérogatives qu’une règle reconnaît à une personne : le droit de propriété, le droit à une créance).

## La règle de droit
Une règle de droit est **générale** (elle vise une catégorie de personnes et non un individu), **abstraite** (elle s’applique à des situations types), **obligatoire** et **sanctionnée** par la puissance publique. Elle se distingue de la morale (sanction sociale ou de conscience) et de la politesse.

## Droit public et droit privé
| Branche | Objet | Exemples |
| **Droit privé** | Rapports entre particuliers | Droit civil, droit commercial, droit du travail |
| **Droit public** | Organisation de l’État et rapports avec la puissance publique | Droit constitutionnel, droit administratif, droit fiscal |

La distinction n’est pas étanche : le droit pénal ou le droit du travail empruntent aux deux.

## Les sources du droit
- **La Constitution** et le **bloc de constitutionnalité** : le texte du 4 octobre 1958, la Déclaration des droits de l’homme et du citoyen de 1789, le Préambule de la Constitution de 1946 et la Charte de l’environnement de 2004.
- **Les traités internationaux** et le **droit de l’Union européenne**. Selon l’article 55 de la Constitution, un traité régulièrement ratifié a, dès sa publication, une autorité supérieure à celle des lois, sous réserve de son application par l’autre partie (réciprocité).
- **La loi** : votée par le Parlement. L’article 34 énumère son domaine ; l’article 37 réserve au pouvoir réglementaire tout ce qui n’en relève pas. Le Gouvernement peut, sur habilitation du Parlement, prendre des **ordonnances** dans le domaine de la loi (article 38).
- **Les règlements** : décrets du Président de la République ou du Premier ministre, arrêtés des ministres, des préfets ou des maires.
- **La jurisprudence** : l’ensemble des décisions des juges. Elle n’est pas une source formelle au sens strict, mais elle interprète et complète les textes.
- **La coutume** et la **doctrine** (les travaux des juristes) jouent un rôle secondaire.

## La hiérarchie des normes
Inspirée de Hans Kelsen, elle ordonne les règles de la plus élevée à la plus basse : bloc de constitutionnalité, traités et droit de l’Union, lois, règlements. Une norme inférieure doit respecter la norme supérieure, sous peine d’annulation ou d’inapplication. Deux contrôles la garantissent :
1. le **contrôle de constitutionnalité** de la loi, exercé par le Conseil constitutionnel ;
2. le **contrôle de conventionnalité**, exercé par les juges ordinaires, qui vérifient qu’une loi respecte un traité (arrêt Jacques Vabre de la Cour de cassation en 1975, arrêt Nicolo du Conseil d’État en 1989).

> Retenir l’échelle : Constitution, traités, lois, règlements. Toute règle doit se justifier par celle qui la surplombe.

!> L’erreur classique : placer la loi au-dessus des traités. Depuis l’article 55 et le contrôle de conventionnalité, un traité régulier l’emporte sur la loi, même postérieure.

## Cas pratique
*Situation.* Un décret du Premier ministre impose aux commerçants une obligation que la loi interdit expressément.

*Analyse.* Le décret est un règlement, norme inférieure à la loi. Il contredit la loi : il est donc illégal. Un commerçant peut saisir le juge administratif d’un recours pour excès de pouvoir pour obtenir son annulation, ou invoquer son illégalité par voie d’exception devant un juge.

*Conclusion.* Le règlement ne peut ni contredire la loi ni empiéter sur son domaine : la hiérarchie des normes protège les citoyens contre l’arbitraire de l’administration.`,
          },
          questions: [
            ['Quels sont les caractères essentiels d’une règle de droit ?', ['Générale, abstraite, obligatoire et sanctionnée', 'Individuelle, concrète et facultative', 'Morale, religieuse et coutumière', 'Locale, temporaire et gratuite'], 0, 'La règle de droit s’adresse à tous de manière abstraite et est assortie d’une sanction publique.'],
            ['Quelle norme se situe au sommet de la hiérarchie des normes interne ?', ['Le décret', 'La loi ordinaire', 'Le bloc de constitutionnalité', 'La circulaire'], 2, 'La Constitution et les textes auxquels elle renvoie dominent l’ordre juridique interne.'],
            ['Le droit de propriété d’une personne sur son appartement est…', ['Un droit objectif', 'Un droit subjectif', 'Une source du droit', 'Une règle coutumière'], 1, 'Un droit subjectif est une prérogative reconnue à une personne par le droit objectif.'],
            ['Un bail conclu entre deux particuliers relève…', ['Du droit privé', 'Du droit constitutionnel', 'Du droit administratif', 'Du droit fiscal'], 0, 'Le droit privé régit les rapports entre particuliers.'],
            ['Selon l’article 55 de la Constitution, un traité régulièrement ratifié et publié a une autorité…', ['Inférieure à celle des lois', 'Égale à celle des décrets', 'Supérieure à celle des lois, sous réserve de réciprocité', 'Supérieure à celle de la Constitution'], 2, 'L’article 55 place les traités au-dessus des lois, sous condition de réciprocité.'],
            ['Quel article de la Constitution énumère le domaine de la loi ?', ['L’article 34', 'L’article 16', 'L’article 49', 'L’article 89'], 0, 'L’article 34 définit le domaine de la loi, l’article 37 celui du règlement.'],
            ['Un décret contredit une loi en vigueur. Que peut-on obtenir ?', ['L’abrogation de la loi', 'L’annulation du décret par le juge administratif', 'La modification de la Constitution', 'Rien, le décret l’emporte'], 1, 'Le règlement est inférieur à la loi : le juge administratif peut annuler le décret illégal.'],
            ['La jurisprudence est une loi votée par le Parlement.', ['Vrai', 'Faux'], 1, 'La jurisprudence est constituée par les décisions des juges, non par la loi.'],
            ['Qui exerce le contrôle de constitutionnalité des lois ?', ['Le Conseil constitutionnel', 'La Cour de cassation', 'Le tribunal judiciaire', 'Le Sénat'], 0, 'Le Conseil constitutionnel contrôle la conformité des lois à la Constitution.'],
            ['Que vérifie le contrôle de conventionnalité ?', ['La conformité d’une loi à un traité ou au droit de l’Union', 'La conformité d’un contrat à un règlement', 'La conformité d’un décret à une circulaire', 'La régularité d’une élection'], 0, 'Les juges ordinaires écartent la loi contraire à un engagement international.'],
            ['Quel texte ne fait PAS partie du bloc de constitutionnalité ?', ['La Déclaration de 1789', 'Le Préambule de 1946', 'La Charte de l’environnement de 2004', 'Le Code civil de 1804'], 3, 'Le Code civil est une loi ordinaire, non un texte de valeur constitutionnelle.'],
            ['Que permettent les ordonnances de l’article 38 ?', ['Au Gouvernement d’intervenir dans le domaine de la loi sur habilitation du Parlement', 'Au Président de dissoudre l’Assemblée', 'Au juge de créer des lois', 'Au Sénat de voter seul la loi'], 0, 'Le Parlement autorise le Gouvernement, pour un temps limité, à agir par ordonnances.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le droit constitutionnel : la Ve République',
          axe: 'Droit public et privé — 1re année',
          lecon: {
            titre: 'Les institutions de la Ve République : un régime parlementaire rationalisé',
            cours: `La **Constitution du 4 octobre 1958** fonde la Ve République. Elle renforce l’exécutif par rapport aux Républiques précédentes, tout en maintenant la responsabilité du Gouvernement devant le Parlement : on parle de régime **parlementaire rationalisé** ou, depuis la révision de 1962, de régime à tendance **semi-présidentielle**.

## Le Président de la République
Depuis la révision de 1962, il est élu au **suffrage universel direct**. Son mandat est de **cinq ans** depuis la révision de 2000 (le quinquennat) ; depuis 2008, nul ne peut exercer plus de deux mandats consécutifs. Ses pouvoirs :
- **nommer le Premier ministre** (article 8) et, sur sa proposition, les ministres ;
- **dissoudre l’Assemblée nationale** (article 12), après consultation du Premier ministre et des présidents des assemblées ;
- soumettre certains projets au **référendum** (article 11) ;
- **promulguer les lois** dans un délai de quinze jours (article 10) ;
- exercer des **pouvoirs exceptionnels** en cas de menace grave et immédiate pesant sur les institutions, l’indépendance de la Nation, l’intégrité du territoire ou l’exécution des engagements internationaux, lorsque le fonctionnement régulier des pouvoirs publics est interrompu (article 16).

## Le Gouvernement
Dirigé par le **Premier ministre**, il « détermine et conduit la politique de la Nation » (article 20) et dispose de l’administration. Il est **responsable devant l’Assemblée nationale**.

## Le Parlement
Il est bicaméral : l’**Assemblée nationale** (577 députés, élus au suffrage universel direct pour cinq ans) et le **Sénat** (348 sénateurs, élus au suffrage universel indirect par des grands électeurs, renouvelé par moitié tous les trois ans). Il vote la loi et contrôle le Gouvernement. L’Assemblée nationale a le dernier mot en cas de désaccord persistant.

## Les moyens de responsabilité (article 49)
| Alinéa | Mécanisme |
| 49, alinéa 1 | Le Premier ministre engage la responsabilité du Gouvernement sur son programme ou une déclaration de politique générale |
| 49, alinéa 2 | Motion de censure déposée par au moins un dixième des députés ; adoptée à la majorité absolue des membres de l’Assemblée |
| 49, alinéa 3 | Le Premier ministre engage la responsabilité du Gouvernement sur un texte : il est adopté sauf motion de censure adoptée |

Depuis 2008, l’alinéa 3 est limité aux lois de finances, aux lois de financement de la sécurité sociale, et à un autre texte par session.

## Le Conseil constitutionnel
Il compte **neuf membres** nommés pour **neuf ans non renouvelables** (trois par le Président de la République, trois par le président de l’Assemblée nationale, trois par celui du Sénat), plus les anciens présidents de la République. Il contrôle :
- **a priori** les lois avant promulgation (article 61), sur saisine du Président de la République, du Premier ministre, des présidents des assemblées ou de **soixante députés ou sénateurs** ;
- **a posteriori**, par la **question prioritaire de constitutionnalité** (QPC, article 61-1, depuis 2008), soulevée par un justiciable à l’occasion d’un procès contre une loi déjà promulguée qui porterait atteinte aux droits et libertés garantis par la Constitution.

## La révision
La Constitution se révise selon l’article 89 : initiative du Président sur proposition du Premier ministre ou des parlementaires, vote identique des deux assemblées, puis référendum ou Congrès (majorité des trois cinquièmes).

> Le Président incarne l’autorité de l’État ; le Gouvernement gouverne ; le Parlement vote la loi : un équilibre qui dépend du fait majoritaire.

!> L’erreur classique : croire que le Président gouverne seul. Le Premier ministre dirige le Gouvernement et reste responsable devant l’Assemblée nationale, ce qui explique les périodes de cohabitation (1986, 1993, 1997).

## Cas pratique
*Situation.* Une loi vient d’être adoptée. Soixante députés estiment qu’elle porte atteinte à une liberté fondamentale.

*Analyse.* Ils peuvent saisir le Conseil constitutionnel avant la promulgation (article 61), qui statue en principe dans le délai d’un mois. Une disposition déclarée contraire à la Constitution ne peut être ni promulguée ni appliquée. Si la saisine n’a pas eu lieu, un justiciable pourra plus tard soulever une QPC.

*Conclusion.* Le contrôle a priori protège avant l’entrée en vigueur ; la QPC, elle, permet de contester une loi déjà appliquée.`,
          },
          questions: [
            ['Quelle date fonde la Ve République ?', ['4 octobre 1958', '14 juillet 1789', '27 octobre 1946', '5 décembre 1962'], 0, 'La Constitution de la Ve République date du 4 octobre 1958.'],
            ['Depuis quelle réforme le mandat présidentiel est-il de cinq ans ?', ['La révision de 2000', 'La révision de 1962', 'La révision de 2008', 'La Constitution de 1946'], 0, 'Le quinquennat est issu de la révision constitutionnelle de 2000.'],
            ['Qui nomme le Premier ministre ?', ['Le Président de la République', 'L’Assemblée nationale', 'Le Sénat', 'Le Conseil constitutionnel'], 0, 'L’article 8 donne cette compétence au Président de la République.'],
            ['Combien de députés siègent à l’Assemblée nationale ?', ['348', '577', '650', '435'], 1, 'L’Assemblée compte 577 députés ; le Sénat en compte 348.'],
            ['Quelle institution peut être dissoute par le Président de la République ?', ['Le Sénat', 'L’Assemblée nationale', 'Le Conseil constitutionnel', 'Le Conseil d’État'], 1, 'L’article 12 vise la dissolution de l’Assemblée nationale seule.'],
            ['Quelle majorité faut-il pour adopter une motion de censure (article 49, alinéa 2) ?', ['La majorité absolue des membres composant l’Assemblée', 'La majorité simple des présents', 'Les deux tiers des députés', 'L’unanimité'], 0, 'Seuls les votes favorables comptent : la majorité absolue des membres est requise.'],
            ['Quelle est la durée du mandat d’un membre du Conseil constitutionnel ?', ['Cinq ans renouvelables', 'Six ans renouvelables', 'Neuf ans non renouvelables', 'À vie'], 2, 'Les neuf membres sont nommés pour neuf ans, sans renouvellement.'],
            ['Que permet la question prioritaire de constitutionnalité (QPC) ?', ['De contester devant le juge la constitutionnalité d’une loi déjà promulguée', 'De dissoudre l’Assemblée', 'De réviser la Constitution', 'D’annuler un décret du maire'], 0, 'La QPC est soulevée à l’occasion d’un procès, contre une loi applicable au litige.'],
            ['Soixante députés saisissent le Conseil constitutionnel d’une loi votée mais pas encore promulguée. De quel contrôle s’agit-il ?', ['Contrôle a priori (article 61)', 'Contrôle a posteriori', 'Contrôle de conventionnalité', 'Contrôle administratif'], 0, 'La saisine intervient avant la promulgation : c’est le contrôle a priori.'],
            ['Le Sénat peut être dissous par le Président de la République.', ['Vrai', 'Faux'], 1, 'Seule l’Assemblée nationale peut être dissoute ; le Sénat est renouvelé par moitié.'],
            ['L’article 16 de la Constitution permet au Président de…', ['Prendre des pouvoirs exceptionnels en cas de crise grave interrompant le fonctionnement des pouvoirs publics', 'Nommer les juges', 'Dissoudre le Sénat', 'Réviser seul la Constitution'], 0, 'C’est le régime des pouvoirs exceptionnels, soumis à des conditions strictes.'],
            ['Comment sont élus les sénateurs ?', ['Au suffrage universel direct', 'Au suffrage universel indirect, par des grands électeurs', 'Par tirage au sort', 'Par le Président de la République'], 1, 'Les grands électeurs (élus locaux notamment) désignent les sénateurs.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le droit des personnes et de la famille',
          axe: 'Droit public et privé — 1re année',
          lecon: {
            titre: 'Personnalité, capacité, couple et filiation',
            cours: `Le droit des personnes détermine **qui peut être titulaire de droits et d’obligations**. Il distingue les **personnes physiques** (les êtres humains) et les **personnes morales** (les groupements dotés de la personnalité juridique : sociétés, associations, syndicats).

## La personnalité juridique
La personne physique acquiert la personnalité juridique à la **naissance**, à condition d’être née vivante et viable, et la perd à son **décès**. La personnalité morale s’acquiert, pour une société, par l’immatriculation au registre du commerce et des sociétés ; pour une association déclarée (loi du 1er juillet 1901), par la déclaration en préfecture.

## Capacité de jouissance et capacité d’exercice
- La **capacité de jouissance** est l’aptitude à être titulaire de droits : toute personne en dispose.
- La **capacité d’exercice** est l’aptitude à exercer soi-même ses droits. Elle peut être limitée pour protéger la personne.

La **majorité** est fixée à **dix-huit ans** (article 414 du Code civil). Le **mineur** est représenté par ses parents ; il peut accomplir seul les actes de la vie courante.

## Les majeurs protégés
Un majeur dont les facultés sont altérées peut être protégé par :
| Mesure | Principe |
| **Sauvegarde de justice** | Protection provisoire ; le majeur conserve sa capacité |
| **Curatelle** | Le majeur est **assisté** pour les actes importants (actes de disposition) |
| **Tutelle** | Le majeur est **représenté** de manière continue par un tuteur |
| **Habilitation familiale** | Un proche est habilité à représenter ou assister la personne |

## Le couple
- Le **mariage** suppose le consentement des époux et un âge minimal de dix-huit ans (article 144). Il est célébré par un officier d’état civil et ouvre aux couples de sexe différent comme de même sexe.
- Le **pacte civil de solidarité (PACS)** est un contrat conclu entre deux personnes majeures pour organiser leur vie commune (article 515-1).
- Le **concubinage** est une union de fait, sans formalité (article 515-8).

## Le divorce
L’article 229 du Code civil retient **quatre cas** : le consentement mutuel, l’acceptation du principe de la rupture, l’altération définitive du lien conjugal et la faute. Le divorce par **consentement mutuel** ne passe plus par le juge dans le cas général : il résulte d’une convention contresignée par les avocats des époux et déposée au rang des minutes d’un notaire. L’**altération définitive du lien conjugal** est établie lorsque les époux vivent séparés depuis un an.

## Les régimes matrimoniaux et la filiation
À défaut de contrat de mariage, le régime légal est celui de la **communauté réduite aux acquêts** : les biens acquis pendant le mariage sont communs, les biens possédés avant le mariage ou reçus par donation ou succession restent propres. Les époux peuvent opter pour la **séparation de biens** ou d’autres régimes devant notaire. La **filiation** se prouve par l’acte de naissance, la présomption de paternité dans le mariage ou la reconnaissance. L’**autorité parentale** est un ensemble de droits et de devoirs qui a pour finalité l’intérêt de l’enfant (article 371-1).

> La capacité est la règle, l’incapacité l’exception : toute protection doit être nécessaire, subsidiaire et proportionnée.

!> L’erreur classique : confondre curatelle et tutelle. En curatelle, le majeur agit lui-même avec l’assistance du curateur ; en tutelle, le tuteur agit à sa place.

## Cas pratique
*Situation.* Mme Lambert est placée sous curatelle simple. Elle souhaite vendre un bien immobilier lui appartenant.

*Analyse.* La vente d’un immeuble est un acte de disposition, grave pour son patrimoine. La personne en curatelle ne peut l’accomplir seule : elle doit être **assistée** de son curateur, qui cosigne l’acte. Sans cette assistance, l’acte est susceptible d’être annulé.

*Conclusion.* Mme Lambert conserve sa capacité pour les actes de gestion courante, mais pas pour les actes de disposition sans assistance.`,
          },
          questions: [
            ['À quel âge acquiert-on la majorité civile ?', ['16 ans', '18 ans', '21 ans', '25 ans'], 1, 'L’article 414 du Code civil fixe la majorité à dix-huit ans accomplis.'],
            ['Qu’est-ce que la capacité d’exercice ?', ['L’aptitude à exercer soi-même ses droits', 'L’aptitude à naître', 'Le droit de voter', 'Le pouvoir de contraindre autrui'], 0, 'La capacité d’exercice permet d’agir seul, à la différence de la capacité de jouissance.'],
            ['Une société commerciale acquiert la personnalité morale par…', ['Son immatriculation au registre du commerce et des sociétés', 'La signature d’un bail', 'Un vote de l’Assemblée nationale', 'Le versement de dividendes'], 0, 'L’immatriculation donne naissance à la personne morale.'],
            ['Quelle mesure de protection représente le majeur de façon continue ?', ['La sauvegarde de justice', 'La curatelle simple', 'La tutelle', 'Le PACS'], 2, 'En tutelle, le tuteur agit pour le majeur protégé.'],
            ['Un majeur en curatelle simple souhaite vendre un appartement. Que lui faut-il ?', ['Rien de plus', 'L’assistance de son curateur', 'L’accord du préfet', 'Le consentement du maire'], 1, 'La vente est un acte de disposition : le curateur doit assister la personne.'],
            ['Combien de cas de divorce l’article 229 du Code civil prévoit-il ?', ['Deux', 'Trois', 'Quatre', 'Six'], 2, 'Consentement mutuel, acceptation du principe de la rupture, altération définitive du lien conjugal, faute.'],
            ['Après quelle durée de séparation l’altération définitive du lien conjugal est-elle établie ?', ['Six mois', 'Un an', 'Cinq ans', 'Dix ans'], 1, 'Le divorce peut être demandé lorsque les époux vivent séparés depuis un an.'],
            ['Quel est le régime matrimonial applicable à défaut de contrat de mariage ?', ['La séparation de biens', 'La communauté universelle', 'La communauté réduite aux acquêts', 'La participation aux acquêts'], 2, 'C’est le régime légal : les acquêts sont communs, les biens antérieurs restent propres.'],
            ['Le PACS est un contrat conclu entre…', ['Deux personnes majeures', 'Un majeur et un mineur', 'Toute personne morale', 'Deux familles'], 0, 'L’article 515-1 vise deux personnes physiques majeures.'],
            ['Le concubinage suppose un acte devant l’officier d’état civil.', ['Vrai', 'Faux'], 1, 'Le concubinage est une union de fait, sans formalité (article 515-8).'],
            ['Comment se réalise le divorce par consentement mutuel dans le cas général ?', ['Par un jugement après audience', 'Par une convention contresignée par avocats et déposée chez un notaire', 'Par simple lettre au maire', 'Par un vote du conseil de famille'], 1, 'Depuis 2017, le juge n’intervient plus dans le cas général.'],
            ['Quelle est la finalité de l’autorité parentale ?', ['L’intérêt de l’enfant', 'L’intérêt des parents', 'L’intérêt de l’État', 'L’intérêt du patrimoine familial'], 0, 'L’article 371-1 du Code civil le prévoit expressément.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'L’organisation juridictionnelle',
          axe: 'Droit public et privé — 1re année',
          lecon: {
            titre: 'Ordre judiciaire, ordre administratif : qui juge quoi ?',
            cours: `Les juridictions françaises sont réparties entre deux ordres, selon le principe de la **dualité juridictionnelle** : l’**ordre judiciaire** (litiges entre particuliers et répression pénale) et l’**ordre administratif** (litiges avec l’administration). Le **Tribunal des conflits** départage les deux ordres en cas de conflit de compétence.

## L’ordre judiciaire
Il juge en matière **civile** et **pénale**. Deux principes l’organisent : le **double degré de juridiction** (appel possible) et la **cassation**.

### En matière civile
| Juridiction | Compétence |
| **Tribunal judiciaire** | Juridiction de droit commun en première instance (issue de la fusion, le 1er janvier 2020, des tribunaux d’instance et de grande instance) |
| **Conseil de prud’hommes** | Litiges individuels entre salariés et employeurs |
| **Tribunal de commerce** | Litiges entre commerçants, procédures collectives |
| **Cour d’appel** | Réexamine en fait et en droit les jugements de première instance |
| **Cour de cassation** | Juridiction suprême : elle vérifie que la règle de droit a bien été appliquée |

### En matière pénale
- **Tribunal de police** : les **contraventions** (infractions les moins graves) ;
- **Tribunal correctionnel** : les **délits** ;
- **Cour d’assises** : les **crimes** (les plus graves), avec un jury populaire ; certaines infractions criminelles sont désormais jugées par une cour criminelle départementale ;
- puis la **cour d’appel** et la **Cour de cassation**.

La Cour de cassation est **juge du droit et non du fait** : elle ne rejuge pas l’affaire. Elle rend un arrêt de **rejet** ou de **cassation** ; dans ce dernier cas, l’affaire est renvoyée devant une autre juridiction.

## L’ordre administratif
Il juge les litiges où l’administration est partie (refus de permis, sanction d’un fonctionnaire, responsabilité d’une collectivité).
- **Tribunal administratif** : juridiction de droit commun en première instance ;
- **Cour administrative d’appel** : juge d’appel ;
- **Conseil d’État** : juge de cassation et, pour certains litiges, juge en premier et dernier ressort ; il est aussi le conseiller juridique du Gouvernement.

Le **recours pour excès de pouvoir** vise l’annulation d’une décision administrative illégale ; il doit en principe être introduit dans un délai de **deux mois** à compter de la notification ou de la publication de la décision.

## Les autres juridictions
Le **Conseil constitutionnel** juge la conformité des lois à la Constitution. La **Cour européenne des droits de l’homme** (Strasbourg) examine les violations de la Convention européenne des droits de l’homme ; la **Cour de justice de l’Union européenne** (Luxembourg) assure l’application uniforme du droit de l’Union.

## Les principes du procès
Indépendance et impartialité des juges, publicité des audiences, droits de la défense, **délai raisonnable** : ils sont garantis par la Constitution et par l’article 6 de la Convention européenne des droits de l’homme.

> Pour trouver le juge compétent, on se pose deux questions : de quelle nature est le litige (civil, pénal, administratif) et quelle est sa gravité ou son objet.

!> L’erreur classique : saisir le tribunal judiciaire pour contester une décision d’une administration. Un litige contre un acte administratif relève, en principe, du juge administratif.

## Cas pratique
*Situation.* Marc est licencié par son employeur ; par ailleurs, le maire de sa commune refuse un permis de construire qu’il a demandé.

*Analyse.* Le licenciement est un litige individuel entre un salarié et son employeur : conseil de prud’hommes, puis appel devant la cour d’appel, puis pourvoi en cassation. Le refus de permis est une décision administrative : recours pour excès de pouvoir devant le tribunal administratif dans les deux mois, puis appel devant la cour administrative d’appel, puis cassation devant le Conseil d’État.

*Conclusion.* Deux litiges, deux ordres de juridiction, deux hiérarchies distinctes.`,
          },
          questions: [
            ['Quelle juridiction est au sommet de l’ordre judiciaire ?', ['Le Conseil d’État', 'La Cour de cassation', 'Le Conseil constitutionnel', 'Le Tribunal des conflits'], 1, 'La Cour de cassation est la juridiction suprême de l’ordre judiciaire.'],
            ['Quelle juridiction est au sommet de l’ordre administratif ?', ['Le Conseil d’État', 'La Cour de cassation', 'La Cour d’appel', 'Le tribunal administratif'], 0, 'Le Conseil d’État est la juridiction administrative suprême.'],
            ['Quelle juridiction juge un litige individuel entre un salarié et son employeur ?', ['Le tribunal de commerce', 'Le conseil de prud’hommes', 'Le tribunal de police', 'La cour d’assises'], 1, 'Les prud’hommes sont compétents pour les litiges individuels du travail.'],
            ['Quelle juridiction juge les contraventions ?', ['Le tribunal de police', 'Le tribunal correctionnel', 'La cour d’assises', 'Le tribunal de commerce'], 0, 'Les contraventions relèvent du tribunal de police.'],
            ['Quelle juridiction juge les délits ?', ['Le tribunal de police', 'La cour d’assises', 'Le tribunal correctionnel', 'Le Conseil d’État'], 2, 'Le tribunal correctionnel juge les délits.'],
            ['La Cour de cassation est juge…', ['Du fait et du droit', 'Du fait seulement', 'Du droit et non du fait', 'Ni de l’un ni de l’autre'], 2, 'Elle contrôle la bonne application de la règle de droit sans rejuger l’affaire.'],
            ['Deux commerçants s’opposent sur l’exécution d’un contrat commercial. Quelle juridiction est compétente en première instance ?', ['Le conseil de prud’hommes', 'Le tribunal de commerce', 'Le tribunal administratif', 'Le tribunal de police'], 1, 'Le tribunal de commerce traite les litiges entre commerçants.'],
            ['Un maire refuse un permis de construire. Quel juge saisir ?', ['Le tribunal administratif', 'Le tribunal judiciaire', 'Le conseil de prud’hommes', 'La cour d’assises'], 0, 'La décision d’une autorité administrative relève du juge administratif.'],
            ['Quelle institution tranche les conflits de compétence entre les deux ordres ?', ['Le Conseil constitutionnel', 'Le Tribunal des conflits', 'La Cour des comptes', 'Le Sénat'], 1, 'Le Tribunal des conflits désigne l’ordre compétent.'],
            ['Quel est, en principe, le délai du recours pour excès de pouvoir ?', ['Quinze jours', 'Deux mois', 'Un an', 'Dix ans'], 1, 'Le délai de droit commun est de deux mois à compter de la notification ou de la publication.'],
            ['Le tribunal judiciaire est issu de la fusion des tribunaux d’instance et de grande instance.', ['Vrai', 'Faux'], 0, 'Cette fusion a eu lieu le 1er janvier 2020.'],
            ['Que signifie le principe du double degré de juridiction ?', ['Possibilité de faire appel d’un jugement', 'Obligation de saisir deux tribunaux en même temps', 'Existence de deux juges par affaire', 'Interdiction de recourir en cassation'], 0, 'Une affaire peut être réexaminée en fait et en droit par une juridiction supérieure.'],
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
