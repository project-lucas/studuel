// HISTOIRE ÉCONOMIQUE ET SOCIALE — L2 AES (licence d’administration économique et sociale, 2e année).
// Matière `aes-histoire-economique`, classe « L2 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-histoire-economique',
  nom: 'Histoire économique et sociale',

  titreMigration: 'HISTOIRE ÉCONOMIQUE ET SOCIALE L2 AES — MOUVEMENT OUVRIER, ÉTAT-PROVIDENCE, MONDIALISATION (3 chapitres)',

  motif: `Contenu de la matière aes-histoire-economique de la licence AES,
deuxième année (classe « L2 aes »).

Trois chapitres : l’histoire du mouvement ouvrier ; l’État-providence ; la mondialisation depuis
1945. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et
12 questions.`,

  blocs: [
    {
      niveaux: ['L2 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’histoire du mouvement ouvrier',
          axe: 'Histoire économique et sociale — 2e année',
          lecon: {
            titre: 'Des interdits du XIXe siècle aux conquêtes sociales',
            cours: `Le **mouvement ouvrier** est l’ensemble des organisations (syndicats, mutuelles, partis) et des luttes par lesquelles les travailleurs défendent leurs intérêts. Il naît de l’**industrialisation** : usines, concentration des ouvriers dans les villes, durée du travail très longue, bas salaires, travail des enfants.

## Un droit d’abord interdit
- **Loi Le Chapelier** (14 juin 1791) : interdit les corporations et les **coalitions** d’ouvriers et de patrons au nom de la liberté individuelle ; la grève est donc un délit.
- **Loi sur le travail des enfants** (1841) : première loi sociale ; elle interdit le travail des enfants de moins de huit ans dans les entreprises de plus de vingt ouvriers.
- Pendant le Second Empire, la **loi Ollivier** (25 mai 1864) supprime le **délit de coalition** et reconnaît de fait le droit de grève.
- Sur le plan international, la **Première Internationale** (Association internationale des travailleurs) est fondée à Londres en 1864.

## L’institutionnalisation du syndicalisme
| Date | Événement | Portée |
| 1871 | La Commune de Paris | Épisode insurrectionnel, réprimé |
| 21 mars 1884 | Loi **Waldeck-Rousseau** | Reconnaît la **liberté syndicale** |
| 1892 | Fédération des bourses du travail | Rôle d’éducation et de placement |
| 1895 | Création de la **CGT** (Limoges) | Premier grand syndicat national |
| 9 avril 1898 | Loi sur les accidents du travail | Responsabilité **sans faute** de l’employeur (risque professionnel) |
| 1905 | Création de la **SFIO** | Unification des socialistes |
| 1906 | **Charte d’Amiens** | Indépendance du syndicalisme à l’égard des partis |

Deux conceptions s’opposent alors : le **syndicalisme révolutionnaire** (action directe, grève générale) et le **réformisme** (négociation, amélioration progressive).

## Les divisions du XXe siècle
- **Congrès de Tours** (1920) : scission entre la SFIO et le **Parti communiste** ; la CGT se divise ensuite (CGTU, réunifiée en 1936).
- **Front populaire** (1936) : après une vague de grèves avec occupation d’usines, les **accords Matignon** (juin 1936) accordent des hausses de salaires, les délégués du personnel et la reconnaissance des conventions collectives ; les lois instituent les **congés payés** (deux semaines) et la **semaine de 40 heures**.
- **Libération** : Sécurité sociale (1945) ; **comités d’entreprise** (ordonnance du 22 février 1945). Création de **FO** en 1947 après scission de la CGT ; la **CFDT** naît en 1964 de la déconfessionnalisation de la CFTC.
- **Mai 1968** : mouvement étudiant puis grève générale ; les **accords de Grenelle** (27 mai 1968) augmentent fortement le salaire minimum et ouvrent la voie à la **section syndicale d’entreprise** (loi du 27 décembre 1968).

## Les mutations depuis les années 1970
La désindustrialisation, la montée du chômage, la tertiarisation, le développement des emplois précaires et l’individualisation du travail affaiblissent le syndicalisme : le **taux de syndicalisation** baisse fortement. Le dialogue social se déplace vers la **négociation d’entreprise** et se fonde sur la **représentativité** des syndicats, mesurée par les élections professionnelles (loi du 20 août 2008).

> Retenir : la reconnaissance du syndicat passe d’un interdit (1791) à une liberté (1884), puis à une institution du dialogue social (1945, 1968).

!> L’erreur classique : attribuer la liberté syndicale à la loi de 1864. La loi Ollivier supprime le délit de coalition, mais c’est la loi de 1884 qui reconnaît la liberté syndicale.

## Cas pratique
*Situation.* Un étudiant doit ordonner cinq événements : l’accord de Grenelle, la loi Waldeck-Rousseau, la loi Le Chapelier, la loi Ollivier, les accords Matignon.

*Analyse.* Ordre chronologique : loi Le Chapelier (1791) ; loi Ollivier (1864) ; loi Waldeck-Rousseau (1884) ; accords Matignon (1936) ; accord de Grenelle (1968). Chaque étape élargit les droits des salariés : d’abord le droit de s’associer et de faire grève, puis la reconnaissance du syndicat, puis la négociation collective et les droits dans l’entreprise.

*Conclusion.* Le mouvement ouvrier a progressivement conquis des droits individuels et collectifs.`,
          },
          questions: [
            ['Quelle loi de 1791 interdit les coalitions d’ouvriers et de patrons ?', ['La loi Le Chapelier', 'La loi Ollivier', 'La loi Waldeck-Rousseau', 'La loi Auroux'], 0, 'La loi Le Chapelier interdit corporations et coalitions au nom de la liberté individuelle.'],
            ['Quelle loi supprime le délit de coalition en 1864 ?', ['La loi Ollivier', 'La loi Waldeck-Rousseau', 'La loi Le Chapelier', 'La loi Veil'], 0, 'La loi Ollivier reconnaît de fait le droit de grève.'],
            ['Quelle loi reconnaît la liberté syndicale en France en 1884 ?', ['La loi Ollivier', 'La loi Waldeck-Rousseau', 'La loi Le Chapelier', 'La loi Boutin'], 1, 'La loi du 21 mars 1884 autorise la création de syndicats.'],
            ['Où est créée la CGT en 1895 ?', ['À Limoges', 'À Paris', 'À Lyon', 'À Marseille'], 0, 'Le congrès de Limoges fonde la Confédération générale du travail.'],
            ['Que proclame la Charte d’Amiens de 1906 ?', ['L’indépendance du syndicalisme à l’égard des partis politiques', 'La fusion du syndicat et du parti socialiste', 'L’interdiction de la grève', 'Le droit de vote des femmes'], 0, 'Elle affirme l’autonomie du syndicalisme.'],
            ['La loi de 1898 sur les accidents du travail instaure…', ['La responsabilité sans faute de l’employeur fondée sur le risque professionnel', 'La retraite à 60 ans', 'Le chômage partiel', 'La semaine de 35 heures'], 0, 'L’ouvrier victime d’un accident est indemnisé sans avoir à prouver une faute.'],
            ['Quelle scission marque le congrès de Tours de 1920 ?', ['Celle de la SFIO et du Parti communiste', 'Celle de la CGT et de FO', 'Celle de la CFTC et de la CFDT', 'Celle de l’Assemblée et du Sénat'], 0, 'La majorité socialiste rejoint la Troisième Internationale et fonde le Parti communiste.'],
            ['Quelles mesures sociales le Front populaire adopte-t-il en 1936 ?', ['Congés payés de deux semaines et semaine de 40 heures', 'Retraite à 60 ans et SMIC', 'Sécurité sociale et comités d’entreprise', 'Suppression du travail des enfants'], 0, 'Les accords Matignon et les lois de juin 1936 transforment la condition ouvrière.'],
            ['Quand sont créés les comités d’entreprise ?', ['En 1884', 'En 1936', 'En 1945', 'En 1982'], 2, 'Une ordonnance du 22 février 1945 les institue.'],
            ['La CFDT naît en 1964…', ['De la déconfessionnalisation de la CFTC', 'D’une scission de FO', 'De la fusion de la CGT et de FO', 'De la loi Le Chapelier'], 0, 'La majorité de la CFTC abandonne la référence chrétienne.'],
            ['Quel accord de mai 1968 augmente fortement le salaire minimum ?', ['Les accords de Grenelle', 'Les accords de Matignon', 'Les accords d’Évian', 'Les accords de Schengen'], 0, 'Les accords de Grenelle, du 27 mai 1968, répondent à la grève générale.'],
            ['La représentativité syndicale est aujourd’hui fondée notamment sur…', ['Les résultats aux élections professionnelles', 'L’âge du syndicat', 'Un tirage au sort', 'Le montant des cotisations versées'], 0, 'La loi du 20 août 2008 a lié la représentativité à l’audience électorale.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'L’État-providence',
          axe: 'Histoire économique et sociale — 2e année',
          lecon: {
            titre: 'Naissance, modèles et crise de l’État-providence',
            cours: `L’**État-providence** désigne l’ensemble des institutions par lesquelles l’État assure la protection des citoyens contre les **risques sociaux** (maladie, vieillesse, chômage, accidents du travail, charges de famille) et redistribue les revenus. Il couvre aussi l’éducation, la santé et le logement.

## Les origines
- **Bismarck** (Allemagne, années 1880) crée les premières assurances sociales obligatoires : maladie (1883), accidents du travail (1884), vieillesse et invalidité (1889). Le but est d’intégrer les ouvriers à l’État et de désamorcer le socialisme.
- En France, la **Troisième République** adopte des lois d’assistance et d’assurance : loi sur les accidents du travail (1898), retraites ouvrières et paysannes (1910), assurances sociales (1928-1930).
- La **crise de 1929** montre les limites de la seule initiative privée ; la pensée de **Keynes** légitime l’intervention de l’État.

## Les deux modèles historiques
| Modèle | Inspirateur | Principes |
| **Bismarckien** (assurantiel) | Bismarck | Droits liés à l’**emploi**, financés par des **cotisations** sociales assises sur les salaires, gestion par les partenaires sociaux ; prestations proportionnelles aux revenus |
| **Beveridgien** (universaliste) | William Beveridge (rapport de 1942) | Protection **universelle** et uniforme pour tous les citoyens, financée par l’**impôt**, gérée par l’État (National Health Service au Royaume-Uni, 1948) |

Le sociologue **Gøsta Esping-Andersen** (1990) distingue trois régimes d’État-providence : **libéral** (protection minimale, sous conditions de ressources, comme aux États-Unis), **conservateur-corporatiste** (lié à l’emploi, comme l’Allemagne ou la France) et **social-démocrate** (universel et généreux, comme en Suède).

## Le système français
La **Sécurité sociale** est créée par les **ordonnances d’octobre 1945** (inspirées du plan de **Pierre Laroque**) : un régime unique, universel et géré par les intéressés. En pratique, la France a conservé plusieurs régimes professionnels et un modèle mixte. Elle comprend aujourd’hui des branches **maladie, accidents du travail et maladies professionnelles, famille, vieillesse** et, depuis 2020, **autonomie**. Le financement mêle cotisations et impôts : la **CSG** (contribution sociale généralisée, 1991) et la **CRDS** (1996) élargissent l’assiette aux revenus du capital et à d’autres revenus. L’assurance chômage est gérée par l’Unédic.

Évolutions principales : **RMI** (1988), remplacé par le **RSA** (2009) ; **couverture maladie universelle** (1999) puis protection universelle maladie (2016) ; relèvement progressif de l’**âge légal de départ en retraite** (de 62 ans à 64 ans par la loi du 14 avril 2023).

## La crise de l’État-providence
Dès les années 1970, l’État-providence est contesté :
- **Crise financière** : la montée du chômage réduit les cotisations alors que les dépenses augmentent ; le vieillissement alourdit retraites et santé.
- **Crise d’efficacité** : certains dénoncent des effets pervers (désincitation au travail), d’autres le **non-recours** et les inégalités subsistantes.
- **Crise de légitimité** : remise en cause de la solidarité, crainte d’un « assistanat » ; Pierre Rosanvallon publie *La crise de l’État-providence* (1981).

Les réponses combinent maîtrise des dépenses, ciblage des aides, activation (incitation à reprendre un emploi) et recherche de nouvelles ressources.

> Retenir : modèle bismarckien = cotisations, droits issus du travail ; modèle beveridgien = impôt, droits universels. La France combine les deux.

!> L’erreur classique : attribuer le plan de Sécurité sociale française à Beveridge. Le modèle de 1945 est mixte ; il s’inspire d’idées universalistes mais reste adossé aux cotisations du travail.

## Cas pratique
*Situation.* Un pays finance l’assurance maladie par l’impôt et soigne tous les résidents gratuitement dans des hôpitaux publics. Un autre finance par cotisations sur salaires des caisses gérées par les partenaires sociaux, et les droits dépendent de l’emploi.

*Analyse.* Le premier relève du modèle **beveridgien** (universel, impôt, État gestionnaire) ; le second du modèle **bismarckien** (assurance, cotisations, gestion paritaire).

*Conclusion.* Le mode de financement et la logique des droits distinguent les deux modèles.`,
          },
          questions: [
            ['Que désigne l’État-providence ?', ['L’ensemble des institutions de protection contre les risques sociaux et de redistribution', 'Un État sans impôts', 'Un régime militaire', 'L’Église catholique'], 0, 'Il assure maladie, vieillesse, famille, chômage, éducation et santé.'],
            ['Qui crée les premières assurances sociales obligatoires dans les années 1880 ?', ['Bismarck', 'Beveridge', 'Keynes', 'Laroque'], 0, 'Bismarck met en place les assurances maladie, accidents et vieillesse.'],
            ['Quel modèle repose sur des cotisations liées à l’emploi ?', ['Le modèle bismarckien', 'Le modèle beveridgien', 'Le modèle libéral pur', 'Aucun'], 0, 'Les droits sont liés au statut de salarié et financés par des cotisations.'],
            ['Quel modèle est financé principalement par l’impôt et vise l’universalité ?', ['Le modèle bismarckien', 'Le modèle beveridgien', 'Le modèle féodal', 'Le modèle corporatif'], 1, 'Beveridge propose une protection uniforme pour tous les citoyens.'],
            ['Quel rapport de 1942 inspire le modèle universaliste ?', ['Le rapport Beveridge', 'Le rapport Laroque', 'Le rapport Bismarck', 'Le rapport Keynes'], 0, 'Le rapport Beveridge, publié au Royaume-Uni, a inspiré le National Health Service.'],
            ['Que crée l’ordonnance d’octobre 1945 en France ?', ['La Sécurité sociale', 'L’assurance chômage', 'Les congés payés', 'Le RMI'], 0, 'Elle organise un système de protection sociale à vocation universelle, associé à Pierre Laroque.'],
            ['Quel régime d’État-providence selon Esping-Andersen est le plus universel et généreux ?', ['Libéral', 'Conservateur-corporatiste', 'Social-démocrate', 'Autoritaire'], 2, 'Il est caractéristique des pays nordiques comme la Suède.'],
            ['Que signifie CSG ?', ['Contribution sociale généralisée', 'Caisse sociale générale', 'Cotisation salariale globale', 'Complément de santé garanti'], 0, 'Créée en 1991, elle élargit l’assiette du financement aux revenus du capital et à d’autres revenus.'],
            ['Quel dispositif remplace le RMI en 2009 ?', ['Le RSA', 'La prime d’activité', 'La CMU', 'L’APL'], 0, 'Le revenu de solidarité active succède au revenu minimum d’insertion.'],
            ['La crise financière de l’État-providence s’explique notamment par…', ['La hausse du chômage et le vieillissement', 'La suppression des impôts', 'Une baisse du nombre de retraités', 'L’abolition de la Sécurité sociale'], 0, 'Les recettes de cotisations baissent quand le chômage monte, alors que les dépenses augmentent.'],
            ['Qui publie La crise de l’État-providence en 1981 ?', ['Pierre Rosanvallon', 'Pierre Bourdieu', 'Michel Crozier', 'Jean Fourastié'], 0, 'Rosanvallon analyse les limites financières, d’efficacité et de légitimité.'],
            ['La loi du 14 avril 2023 prévoit…', ['Le relèvement progressif de l’âge légal de départ en retraite à 64 ans', 'La suppression de la CSG', 'La retraite à 60 ans', 'La création de la Sécurité sociale'], 0, 'Elle relève progressivement l’âge légal de 62 à 64 ans.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La mondialisation depuis 1945',
          axe: 'Histoire économique et sociale — 2e année',
          lecon: {
            titre: 'Institutions, libéralisation et chaînes de valeur mondiales',
            cours: `La **mondialisation** désigne l’intensification des échanges de biens, de services, de capitaux, de personnes et d’informations à l’échelle mondiale. Elle s’appuie sur la baisse des coûts de transport (conteneur, aérien) et de communication (Internet), et sur la **libéralisation** des échanges.

## Les institutions de l’après-guerre (1944-1950)
- **Bretton Woods** (juillet 1944) : création du **Fonds monétaire international** (FMI) et de la **Banque mondiale** ; un système de **changes fixes** fondé sur le dollar convertible en or.
- **GATT** (1947) : accord général sur les tarifs douaniers et le commerce, pour réduire les droits de douane par cycles de négociations.
- **Plan Marshall** (1948-1951) : aide américaine à la reconstruction de l’Europe occidentale, qui renforce les échanges et ancre la zone dans l’alliance atlantique.
- **Intégration européenne** : CECA (1951), traité de Rome et **CEE** (1957), puis marché unique (1993) et traité de **Maastricht** (1992).

## Les ruptures des années 1970
- **15 août 1971** : le président Nixon met fin à la convertibilité du dollar en or ; les **accords de la Jamaïque** (1976) entérinent les **changes flottants**.
- **Chocs pétroliers** (1973 et 1979) : hausse du prix du pétrole, inflation, ralentissement.
- Développement des **marchés de capitaux** internationaux.

## Le tournant libéral (années 1980-1990)
Les « **3 D** » de la finance : **déréglementation**, **désintermédiation** (financement direct par les marchés) et **décloisonnement** (des marchés). La chute du **mur de Berlin** (1989) et la disparition de l’URSS (1991) élargissent l’économie de marché. Le cycle de l’**Uruguay Round** (1986-1994) aboutit à la création de l’**Organisation mondiale du commerce** (OMC) en 1995. La **Chine** y adhère en 2001.

## Les acteurs et les formes de la mondialisation
| Acteur ou phénomène | Rôle |
| **Firmes multinationales** | Implantation de filiales dans plusieurs pays, flux d’investissements directs étrangers |
| **Division internationale du processus productif (DIPP)** | Fragmentation de la production en étapes localisées selon les coûts et les compétences |
| **Chaînes de valeur mondiales** | Les composants circulent d’un pays à l’autre avant l’assemblage final |
| **Pays émergents** | Nouveaux pays industrialisés d’Asie (Corée du Sud, Taïwan, Hong Kong, Singapour), puis Chine, Inde, Brésil, regroupés sous le sigle **BRICS** |
| **Finance mondiale** | Marchés de capitaux interconnectés, crises contagieuses (1997 en Asie, 2008) |

Depuis 1945, le **commerce mondial** a progressé plus vite que la production : l’ouverture croît. La part de l’Asie dans la production mondiale a fortement augmenté, celle de l’Europe et des États-Unis a relativement diminué.

## Les effets et les critiques
Effets positifs : baisse des prix, accès à de nouveaux marchés, rattrapage de pays émergents, recul de la pauvreté dans plusieurs régions. Effets négatifs : **désindustrialisation** dans certains pays développés, inégalités au sein des pays, pression sur l’environnement, vulnérabilité des chaînes d’approvisionnement.

La crise de **2008**, les tensions commerciales à partir de 2018 et la **pandémie de 2020** ont relancé le débat sur la **démondialisation**, la relocalisation et la souveraineté économique, sans que le commerce mondial ne cesse pour autant de croître.

> Retenir : la mondialisation est portée par des institutions (FMI, GATT puis OMC), par la libéralisation des capitaux et par la fragmentation des chaînes de production.

!> L’erreur classique : dater la mondialisation de 1991. Elle s’inscrit dans une histoire plus longue, avec une première phase au XIXe siècle et une accélération après 1945.

## Cas pratique
*Situation.* Un smartphone est conçu aux États-Unis, ses puces fabriquées en Asie de l’Est, son écran en Corée, et il est assemblé en Chine avant d’être vendu en Europe.

*Analyse.* Chaque étape est localisée là où les coûts, les compétences ou les marchés sont les plus favorables : c’est une **chaîne de valeur mondiale** et une illustration de la **division internationale du processus productif**. La firme multinationale coordonne les étapes ; une rupture en un point (catastrophe, conflit) peut bloquer toute la chaîne.

*Conclusion.* La mondialisation productive crée de l’efficacité mais aussi des dépendances.`,
          },
          questions: [
            ['Quelles institutions naissent à Bretton Woods en 1944 ?', ['Le FMI et la Banque mondiale', 'L’OMC et l’ONU', 'L’OCDE et l’OTAN', 'La BCE et l’Union européenne'], 0, 'Les accords de Bretton Woods créent le FMI et la Banque mondiale.'],
            ['Quel accord de 1947 vise à réduire les droits de douane ?', ['Le GATT', 'Le plan Marshall', 'Le traité de Rome', 'Le traité de Maastricht'], 0, 'Le GATT est l’ancêtre de l’OMC.'],
            ['Que représente le plan Marshall ?', ['Une aide américaine à la reconstruction de l’Europe occidentale', 'Un traité de défense', 'Une taxe européenne', 'Un accord monétaire asiatique'], 0, 'Il a financé la reconstruction entre 1948 et 1951.'],
            ['Quel événement du 15 août 1971 transforme le système monétaire international ?', ['La fin de la convertibilité du dollar en or', 'La création de l’euro', 'La naissance de l’OMC', 'La chute du mur de Berlin'], 0, 'Nixon suspend la convertibilité du dollar en or.'],
            ['Quels accords de 1976 entérinent les changes flottants ?', ['Les accords de la Jamaïque', 'Les accords de Bretton Woods', 'Les accords de Matignon', 'Les accords de Schengen'], 0, 'Les accords de la Jamaïque légalisent le flottement des monnaies.'],
            ['Que désignent les « 3 D » de la finance des années 1980 ?', ['Déréglementation, désintermédiation, décloisonnement', 'Dette, déficit, dévaluation', 'Décroissance, démographie, développement', 'Dollar, devise, dividende'], 0, 'Ces trois mouvements ont créé un marché mondial des capitaux.'],
            ['En quelle année l’OMC est-elle créée ?', ['1947', '1971', '1995', '2008'], 2, 'L’OMC succède au GATT à la fin de l’Uruguay Round.'],
            ['Quand la Chine adhère-t-elle à l’OMC ?', ['1978', '1995', '2001', '2018'], 2, 'L’adhésion de 2001 accélère l’intégration chinoise au commerce mondial.'],
            ['Que désigne la DIPP ?', ['La fragmentation de la production en étapes localisées dans plusieurs pays', 'Un impôt sur les multinationales', 'Un accord de pêche', 'Un fonds d’investissement public'], 0, 'La division internationale du processus productif répartit les étapes selon les coûts et les compétences.'],
            ['Que désigne le sigle BRICS ?', ['Un groupe de grands pays émergents', 'Un traité commercial européen', 'Un organisme financier américain', 'Un indice boursier'], 0, 'À l’origine Brésil, Russie, Inde, Chine, puis Afrique du Sud.'],
            ['Quel traité de 1957 crée la CEE ?', ['Le traité de Rome', 'Le traité de Maastricht', 'Le traité de Lisbonne', 'Le traité de Versailles'], 0, 'Le traité de Rome institue la Communauté économique européenne.'],
            ['Depuis 1945, le commerce mondial a progressé…', ['Plus vite que la production mondiale', 'Moins vite que la production mondiale', 'Au même rythme exact', 'En se réduisant'], 0, 'Le degré d’ouverture des économies a augmenté.'],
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
