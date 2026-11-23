// MANAGEMENT ET ENJEUX PROFESSIONNELS — L1 SPORTBIZ (bachelor 1re année, école de commerce, Sport Business).
// Matière `sb-management-enjeux-pro`, classe « L1 sportbiz ». Les cinq titres de chapitres
// sont la clé en base : un titre modifié dans le cursus doit l’être ici à l’identique.
//
// Droit à jour de 2026 : Code du sport (fédérations délégataires, sociétés sportives,
// droit d’exploitation de l’organisateur, CDD spécifique issu de la loi du 27 novembre 2015),
// Code civil (art. 9, 1101, 1128, 1833 modifié par la loi PACTE de 2019), loi du 9 juin 2023
// sur l’influence commerciale. RSE : ISO 26000 (2010), CSRD (directive de 2022) présentée
// sans calendrier d’application. Les calculs des outils quantitatifs ont été refaits.

const brut = {
  slug: 'sb-management-enjeux-pro',
  nom: 'Management et enjeux professionnels',

  titreMigration: 'MANAGEMENT ET ENJEUX PROFESSIONNELS L1 SPORTBIZ — DROIT, RSE, CHIFFRES, CARRIÈRE, MARQUE PERSONNELLE (5 chapitres)',

  motif: `Contenu de la matière sb-management-enjeux-pro du bachelor Sport Business,
première année (classe « L1 sportbiz »).

Cinq chapitres : culture juridique appliquée au sport, culture écologique et RSE,
outils quantitatifs, gestion de carrière et personal branding. Chaque chapitre : une
leçon rédigée au niveau bachelor, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 sportbiz'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Culture juridique',
          axe: 'Management et enjeux professionnels — 1re année',
          lecon: {
            titre: 'Le droit, outil quotidien du sport business',
            cours: `Signer un sponsor, recruter un joueur, filmer un tournoi, déposer un logo : chaque décision d’un manager du sport a une traduction juridique. Il ne s’agit pas de devenir juriste, mais de **repérer le risque** et de savoir quand appeler un avocat.

## Les sources du droit applicables au sport
Le droit français est organisé selon une **hiérarchie des normes** : une règle inférieure doit respecter la règle supérieure. Le sport y ajoute une couche propre, les **règlements des fédérations**, qui s’imposent à leurs licenciés.

| Source | Exemple dans le sport |
| Constitution | Liberté d’association, liberté d’entreprendre |
| Traités et droit de l’Union européenne | Libre circulation des travailleurs (arrêt Bosman de la CJCE, 1995) |
| Loi et Code du sport | Organisation des fédérations, statut du sportif professionnel |
| Règlements (décrets, arrêtés) | Seuils imposant à un club de créer une société |
| Jurisprudence | Décisions des tribunaux sur les contrats de joueurs |
| Règlements fédéraux | Règles du jeu, qualification des joueurs, contrôle de gestion |

## Association, société sportive, SAS
La plupart des clubs naissent en **association loi 1901** : un groupement à **but non lucratif**, qui peut dégager un excédent mais ne le partage pas entre ses membres. Lorsque le club dépasse certains seuils fixés par décret (recettes des manifestations payantes ou rémunérations versées), le **Code du sport** l’oblige à créer une **société sportive**, dont la forme la plus répandue est la **SASP** (société anonyme sportive professionnelle). L’association support reste affiliée à la fédération et une convention organise leurs relations.

Hors des clubs, les entreprises du sport business (agences, organisateurs privés, marques, start-up) choisissent souvent la **SAS** : une société commerciale aux statuts très libres, prisée pour accueillir des investisseurs.

## Fédérations et Code du sport
Une fédération **agréée** par le ministère chargé des sports participe à une mission de service public. Une seule fédération par discipline reçoit en plus la **délégation** : la fédération **délégataire** organise les compétitions qui délivrent les **titres nationaux** et fixe les règles techniques. C’est elle aussi qui délivre la licence d’**agent sportif** dans sa discipline.

## Les contrats du sport
Selon l’**article 1101 du Code civil**, le contrat est un accord de volontés destiné à créer, modifier, transmettre ou éteindre des obligations. L’**article 1128** pose trois conditions de validité : le **consentement** des parties, leur **capacité** de contracter et un **contenu licite et certain**.

Le sportif professionnel salarié signe un **CDD spécifique**, créé par la **loi du 27 novembre 2015** et inscrit au Code du sport : sa durée va de **12 mois minimum à 5 ans maximum**, sauf exceptions prévues par le texte (contrat conclu en cours de saison notamment). Ce CDD ne se transforme pas en CDI par sa répétition, contrairement au CDD de droit commun. Autour de lui gravitent le **contrat de parrainage** (sponsoring), le **contrat de prestation** et la **cession de droits audiovisuels**.

## Image, marque et droits d’exploitation
Le **droit à l’image** découle de l’**article 9 du Code civil** (respect de la vie privée) : utiliser l’image d’un sportif à des fins commerciales exige son **autorisation**, idéalement écrite, précisant les supports, la durée et le territoire.

L’**article L333-1 du Code du sport** rend les fédérations et **organisateurs** propriétaires du **droit d’exploitation** des manifestations qu’ils organisent : filmer et diffuser un match, ou bâtir une offre de paris dessus, suppose leur accord.

Une **marque** (nom de club, logo d’événement) se dépose à l’**INPI** ; la protection dure **10 ans, renouvelable indéfiniment**.

> Trois réflexes avant toute opération : qui organise (droit d’exploitation) ? qui apparaît (droit à l’image) ? quel signe est utilisé (marque) ?

!> L’erreur classique : croire qu’un joueur sous contrat avec un club cède automatiquement son image pour toute publicité. Le contrat de travail ne vaut pas autorisation générale : l’usage commercial individuel se négocie à part.

## Cas pratique
*Situation.* Une marque de boisson énergisante veut filmer l’Open de padel organisé par une SAS lyonnaise, diffuser les images sur ses réseaux et utiliser la photo du vainqueur sur ses canettes.

*Analyse.* Trois droits sont en jeu. Le **droit d’exploitation** de l’événement appartient à l’organisateur (L333-1) : la marque doit obtenir son accord. La photo du joueur touche son **droit à l’image** : il faut son consentement écrit pour un usage précis. Enfin, citer le nom du tournoi, s’il est déposé, touche la **marque** de l’organisateur.

*Recommandation.* Conclure un **contrat de partenariat** avec l’organisateur (droits de captation et d’usage du nom), puis un **contrat d’image** séparé avec le joueur, rémunéré, limité dans la durée, le territoire et les supports.`,
          },
          questions: [
            ['Quelle condition n’est PAS exigée par l’article 1128 du Code civil pour la validité d’un contrat ?', ['Le consentement des parties', 'La capacité de contracter', 'Un contenu licite et certain', 'Un écrit signé devant notaire'], 3, 'L’article 1128 exige consentement, capacité et contenu licite et certain ; l’acte notarié n’est requis que dans des cas particuliers.'],
            ['Une association loi 1901 peut-elle dégager un excédent budgétaire ?', ['Non, jamais', 'Oui, mais elle ne peut pas le partager entre ses membres', 'Oui, et elle doit le distribuer à ses membres', 'Seulement si elle devient une SASP'], 1, 'Le but non lucratif interdit le partage des bénéfices, pas la réalisation d’un excédent.'],
            ['Quelle fédération organise les compétitions délivrant les titres nationaux d’une discipline ?', ['Toute fédération agréée', 'La fédération délégataire', 'Le Comité national olympique et sportif français', 'La ligue régionale'], 1, 'La délégation ministérielle, accordée à une seule fédération par discipline, lui confie les compétitions à titres nationaux.'],
            ['Quelle forme de société sportive est la plus répandue dans le sport professionnel français ?', ['La SASP', 'La SCOP', 'La SNC', 'Le GIE'], 0, 'La société anonyme sportive professionnelle est la forme la plus courante prévue par le Code du sport.'],
            ['Quelle est la durée maximale du CDD spécifique du sportif professionnel ?', ['18 mois', '3 ans', '5 ans', '10 ans'], 2, 'Le Code du sport fixe ce CDD entre 12 mois et 5 ans, sauf exceptions.'],
            ['Le CDD spécifique du sportif professionnel se transforme en CDI après deux renouvellements.', ['Vrai', 'Faux'], 1, 'Contrairement au CDD de droit commun, le CDD spécifique peut se succéder sans requalification automatique en CDI.'],
            ['Sur quel fondement repose le droit à l’image d’un sportif ?', ['L’article 9 du Code civil sur la vie privée', 'Le Code de la route', 'Le règlement de la fédération uniquement', 'Le droit des marques'], 0, 'Le droit à l’image est rattaché par les juges au droit au respect de la vie privée de l’article 9.'],
            ['Qui est propriétaire du droit d’exploitation d’une manifestation sportive ?', ['Les spectateurs', 'Les sportifs participants', 'L’organisateur ou la fédération', 'Le diffuseur qui filme'], 2, 'L’article L333-1 du Code du sport attribue ce droit aux fédérations et organisateurs.'],
            ['Combien de temps dure la protection d’une marque déposée à l’INPI ?', ['5 ans, non renouvelable', '10 ans, renouvelable indéfiniment', '20 ans, non renouvelable', 'Toute la vie du créateur plus 70 ans'], 1, 'La marque est protégée 10 ans et le dépôt peut être renouvelé sans limite.'],
            ['Une agence de marketing sportif créée par deux associés qui veulent accueillir des investisseurs choisit le plus souvent…', ['Une association loi 1901', 'Une SAS', 'Une fédération agréée', 'Un CDD spécifique'], 1, 'La SAS, société commerciale aux statuts souples, facilite l’entrée d’investisseurs.'],
            ['Quelle affaire jugée en 1995 par la CJCE a appliqué la libre circulation des travailleurs aux footballeurs ?', ['L’arrêt Bosman', 'L’arrêt Perruche', 'L’arrêt Costa', 'L’arrêt Blanco'], 0, 'L’arrêt Bosman a mis fin aux indemnités de transfert en fin de contrat et aux quotas de joueurs communautaires.'],
            ['Un joueur salarié d’un club a automatiquement cédé son image pour toute campagne publicitaire du club.', ['Vrai', 'Faux'], 1, 'Le contrat de travail ne vaut pas autorisation générale : l’exploitation commerciale individuelle de l’image exige un accord spécifique.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Culture écologique et RSE',
          axe: 'Management et enjeux professionnels — 1re année',
          lecon: {
            titre: 'Le sport face à sa responsabilité sociale et environnementale',
            cours: `Le sport vit du climat (neige, chaleur, inondations des terrains) et pèse sur lui (déplacements, construction, merchandising). Les sponsors, les collectivités et les fans demandent désormais des preuves. La **RSE** est devenue une compétence de manager, pas une option de communication.

## Définir la RSE
La Commission européenne définit en 2011 la **responsabilité sociétale des entreprises** comme la responsabilité des entreprises vis-à-vis des **effets qu’elles exercent sur la société**. Concrètement, une organisation intègre volontairement des préoccupations **sociales**, **environnementales** et de **gouvernance** dans sa stratégie et ses relations avec ses **parties prenantes** : salariés, clients, fournisseurs, collectivités, riverains.

En France, la **loi PACTE de 2019** a modifié l’**article 1833 du Code civil** : toute société est gérée dans son intérêt social en prenant en considération les **enjeux sociaux et environnementaux** de son activité. La même loi permet de se doter d’une **raison d’être** et de devenir **société à mission**.

## La triple performance
L’auteur britannique **John Elkington** a popularisé dans les années 1990 la **triple bottom line** : une entreprise se juge sur trois résultats, pas un seul.

| Pilier | Question posée | Exemple dans un club |
| People (social) | Comment traite-t-on les personnes ? | Accessibilité des tribunes, sport féminin, conditions des bénévoles |
| Planet (environnement) | Quel impact sur la nature ? | Gestion de l’eau des pelouses, déchets, énergie du stade |
| Profit (économie) | La structure est-elle viable ? | Budget équilibré, emplois locaux créés |

## Les référentiels : ISO 26000 et CSRD
La norme **ISO 26000** (2010) donne des **lignes directrices** : elle **n’est pas certifiable**. Elle organise la démarche autour de **sept questions centrales** : gouvernance, droits de l’Homme, relations et conditions de travail, environnement, loyauté des pratiques, questions relatives aux consommateurs, communautés et développement local.

La **CSRD**, directive européenne adoptée en 2022, impose aux entreprises concernées un **rapport de durabilité** selon des normes communes, les **ESRS**. Elle repose sur la **double matérialité** : l’impact de l’entreprise sur l’environnement et la société, et l’impact des enjeux de durabilité sur l’entreprise. Son champ et son calendrier ont été réaménagés par l’Union : il faut vérifier, au cas par cas, si une organisation y est soumise.

## L’empreinte carbone d’un événement
Le bilan carbone répartit les émissions en trois **scopes** : 1, les émissions directes (chaudière, véhicules du club) ; 2, l’énergie achetée (électricité de l’éclairage) ; 3, toutes les émissions indirectes (achats, restauration, **déplacements des spectateurs et des équipes**). Pour un grand événement, le **transport des spectateurs** est souvent le **premier poste** d’émissions, loin devant l’éclairage du stade.

~ Mesurer → Réduire → Compenser ce qui reste → Rendre compte

Paris 2024 avait annoncé l’objectif de **diviser par deux les émissions** par rapport à la moyenne des Jeux de Londres 2012 et Rio 2016, notamment en utilisant environ **95 % de sites existants ou temporaires**. L’**éco-conception** suit la même logique : penser l’impact dès la conception (réutiliser plutôt que construire, louer plutôt qu’acheter, choisir des matériaux recyclables).

> La première tonne de CO2 à éviter est celle qu’on n’émet pas : réduire passe avant compenser.

## Le greenwashing
Le **greenwashing** (écoblanchiment) consiste à se présenter comme plus vertueux qu’on ne l’est : slogan vague, chiffre invérifiable, action marginale mise en avant. En France, la **loi Climat et résilience de 2021** encadre les allégations de **neutralité carbone** dans la publicité.

!> L’erreur classique : annoncer un « événement neutre en carbone » parce qu’on a acheté des crédits de compensation, sans avoir réduit les émissions ni pouvoir le prouver. C’est exactement ce que les autorités et le public sanctionnent.

## Cas pratique
*Situation.* Tu organises un tournoi régional de basket 3x3 attirant 3 000 spectateurs sur un week-end, en périphérie d’une ville. Un sponsor exige un « plan vert » et propose d’afficher « tournoi zéro carbone ».

*Analyse.* Le premier poste d’émissions sera le **déplacement des spectateurs** (scope 3), venus majoritairement en voiture. L’affichage « zéro carbone » serait du **greenwashing** : invérifiable et juridiquement risqué.

*Recommandation.* Mesurer d’abord (questionnaire de billetterie sur le mode de transport). Réduire ensuite : navette depuis la gare, billet couplé au transport en commun, parking vélo, gobelets réutilisables consignés, buvette locale. Communiquer enfin des **actions et des chiffres vérifiables** (« 40 % des spectateurs venus sans voiture ») plutôt qu’une promesse globale.`,
          },
          questions: [
            ['Que désignent les trois piliers de la triple bottom line ?', ['Prix, produit, promotion', 'People, Planet, Profit', 'Sport, santé, solidarité', 'Scope 1, scope 2, scope 3'], 1, 'La triple bottom line évalue l’entreprise sur ses résultats social, environnemental et économique.'],
            ['La norme ISO 26000 peut faire l’objet d’une certification.', ['Vrai', 'Faux'], 1, 'ISO 26000 fournit des lignes directrices et n’est pas une norme certifiable.'],
            ['Combien de questions centrales compte la norme ISO 26000 ?', ['Trois', 'Cinq', 'Sept', 'Dix-sept'], 2, 'ISO 26000 s’organise autour de sept questions centrales, de la gouvernance aux communautés locales.'],
            ['Sur quel principe repose la CSRD ?', ['La double matérialité', 'Le seul profit des actionnaires', 'La compensation obligatoire', 'La certification ISO 26000'], 0, 'La CSRD demande de rendre compte de l’impact de l’entreprise et de l’impact des enjeux de durabilité sur l’entreprise.'],
            ['Quelle loi de 2019 a introduit la raison d’être et la société à mission ?', ['La loi PACTE', 'La loi Évin', 'La loi Climat et résilience', 'La loi Braillard'], 0, 'La loi PACTE a aussi modifié l’article 1833 du Code civil pour intégrer les enjeux sociaux et environnementaux.'],
            ['Dans quel scope classe-t-on les déplacements des spectateurs d’un match ?', ['Scope 1', 'Scope 2', 'Scope 3', 'Hors bilan carbone'], 2, 'Les déplacements des spectateurs sont des émissions indirectes, rangées dans le scope 3.'],
            ['Pour un grand événement sportif, quel poste pèse souvent le plus dans l’empreinte carbone ?', ['L’éclairage du stade', 'L’impression des billets', 'Le transport des spectateurs', 'L’arrosage de la pelouse'], 2, 'Les déplacements du public, surtout en voiture et en avion, dominent généralement le bilan d’un événement.'],
            ['Quel objectif climatique Paris 2024 avait-il annoncé ?', ['Diviser par deux les émissions par rapport à la moyenne de Londres 2012 et Rio 2016', 'Supprimer toute émission de CO2', 'Construire uniquement des stades neufs à énergie positive', 'Interdire les spectateurs étrangers'], 0, 'Le comité d’organisation visait une division par deux, appuyée sur environ 95 % de sites existants ou temporaires.'],
            ['Quel ordre suit une démarche carbone crédible ?', ['Compenser, communiquer, mesurer', 'Mesurer, réduire, compenser le reste', 'Communiquer, compenser, réduire', 'Réduire, communiquer, ne jamais mesurer'], 1, 'On mesure pour savoir où agir, on réduit en priorité, et on ne compense que les émissions résiduelles.'],
            ['Un club affiche « match neutre en carbone » après avoir seulement acheté des crédits de compensation. De quoi s’agit-il ?', ['D’éco-conception', 'De greenwashing', 'De double matérialité', 'De mécénat de compétences'], 1, 'Mettre en avant une neutralité invérifiable sans réduction réelle est typique de l’écoblanchiment.'],
            ['Qu’est-ce que l’éco-conception d’un événement ?', ['Peindre la signalétique en vert', 'Intégrer la réduction des impacts dès la conception', 'Compenser après coup toutes les émissions', 'Organiser l’événement uniquement en ligne'], 1, 'L’éco-conception pense l’impact dès le départ : réutiliser, louer, choisir des matériaux recyclables.'],
            ['La loi PACTE impose à toute société de prendre en considération les enjeux sociaux et environnementaux de son activité.', ['Vrai', 'Faux'], 0, 'L’article 1833 du Code civil, modifié en 2019, l’exige de toute société dans la gestion de son intérêt social.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Outils quantitatifs',
          axe: 'Management et enjeux professionnels — 1re année',
          lecon: {
            titre: 'Calculer et lire les chiffres du sport business',
            cours: `Billetterie, audiences, abonnés, chiffre d’affaires d’un sponsor : un manager du sport passe ses journées à comparer des chiffres. Quelques outils simples suffisent, à condition de **ne pas se tromper de calcul**.

## Pourcentages et taux d’évolution
Une part se calcule ainsi : **Part = Partie / Total × 100**. Pour comparer deux dates, on calcule le **taux d’évolution** :

= Taux d’évolution = (Valeur finale − Valeur initiale) / Valeur initiale × 100

Une recette de billetterie qui passe de 2,4 M€ à 3 M€ progresse de (3 − 2,4) / 2,4 × 100 = **+25 %**.

Le **coefficient multiplicateur** vaut 1 + t (t écrit en décimal) : une hausse de 25 % revient à multiplier par **1,25**, une baisse de 20 % à multiplier par **0,8**. Les évolutions successives se **multiplient**, elles ne s’additionnent pas : +20 % puis −20 % donnent 1,2 × 0,8 = 0,96, soit **−4 %**.

!> L’erreur classique : additionner les pourcentages, ou confondre **points** et **pourcentage**. Un taux de remplissage qui passe de 60 % à 75 % gagne **15 points**, mais progresse de **25 %** (15 / 60 × 100).

## Les indices base 100
Un indice compare une série à une année de référence :

= Indice = Valeur de l’année / Valeur de l’année de base × 100

Un club comptait 8 000 abonnés en 2022 (base 100) et 10 400 en 2025 : indice 2025 = 10 400 / 8 000 × 100 = **130**, soit +30 % depuis 2022. L’indice permet de comparer sur un même graphique des séries d’échelles très différentes (abonnés, recettes, prix).

## Moyenne, médiane, écart-type
La **moyenne** est la somme des valeurs divisée par leur nombre. La **médiane** partage la série ordonnée en deux moitiés. L’**écart-type** mesure la **dispersion** autour de la moyenne : plus il est grand, plus les valeurs sont éloignées les unes des autres.

| Série | Valeurs | Moyenne | Médiane |
| Affluence de 5 matchs | 4 000 ; 4 500 ; 5 000 ; 5 500 ; 16 000 | 7 000 | 5 000 |

La moyenne (35 000 / 5 = 7 000) est tirée vers le haut par le derby à 16 000 spectateurs ; la médiane (5 000) décrit mieux un match ordinaire.

> La médiane résiste aux valeurs extrêmes, la moyenne non : quand une valeur sort du lot, regarde les deux.

Exemple d’écart-type : buts marqués sur 8 matchs, 2, 4, 4, 4, 5, 5, 7, 9. Moyenne 40 / 8 = 5. Écarts au carré : 9, 1, 1, 1, 0, 0, 4, 16, soit 32 ; variance 32 / 8 = 4 ; **écart-type = racine de 4 = 2**.

## Lire un tableau croisé
Un tableau croisé répartit un effectif selon deux critères. Avant toute phrase, demande-toi : **pourcentage de quoi ?** « 40 % des abonnés sont des femmes » (part dans la colonne des abonnés) n’est pas « 40 % des femmes sont abonnées » (part dans la ligne des femmes).

## Le tableur au quotidien
- **SOMME(B2:B13)** additionne une plage, **MOYENNE** et **MEDIANE** donnent les indicateurs centraux, **ECARTYPE.P** l’écart-type d’une population entière.
- **RECHERCHEV(valeur ; tableau ; n° de colonne ; FAUX)** va chercher une information dans la première colonne d’un tableau (le prix d’un billet à partir de son code). FAUX impose une **correspondance exacte**.
- **RECHERCHEX** (XLOOKUP en anglais) fait la même chose sans numéro de colonne et peut chercher dans n’importe quelle colonne.
- Le **tableau croisé dynamique** résume en quelques clics des milliers de lignes : ventes par tribune et par match, par exemple.

## Cas pratique
*Situation.* Un club de handball joue 12 matchs à domicile dans une salle de 4 000 places. Saison 1 : 30 000 spectateurs, 450 000 € de recettes. Saison 2 : 36 000 spectateurs, 576 000 €. Le président affirme : « Le public a augmenté de 20 %, donc les recettes aussi. »

*Analyse.*
1. Affluence : (36 000 − 30 000) / 30 000 × 100 = **+20 %**.
2. Recettes : (576 000 − 450 000) / 450 000 × 100 = **+28 %**.
3. Prix moyen payé : 450 000 / 30 000 = 15 € puis 576 000 / 36 000 = 16 €, soit **+6,7 %** environ.
4. Vérification : 1,2 × 1,0667 ≈ 1,28, cohérent avec +28 %.
5. Affluence moyenne : 2 500 puis 3 000 par match ; remplissage 62,5 % puis 75 %, soit **+12,5 points**.

*Réponse.* Le président se trompe : les recettes progressent plus vite que le public (+28 % contre +20 %), parce que le **prix moyen** a aussi augmenté. Avec 25 % de places encore vides, la marge de croissance passe d’abord par le remplissage.`,
          },
          questions: [
            ['Une recette passe de 80 000 € à 100 000 €. Quel est le taux d’évolution ?', ['+20 %', '+25 %', '+80 %', '+125 %'], 1, '(100 000 − 80 000) / 80 000 × 100 = +25 %.'],
            ['Un prix augmente de 10 % puis baisse de 10 %. Quelle est l’évolution globale ?', ['0 %', '−1 %', '+1 %', '−10 %'], 1, '1,1 × 0,9 = 0,99, soit une baisse de 1 %.'],
            ['Quel coefficient multiplicateur correspond à une baisse de 15 % ?', ['0,15', '0,85', '1,15', '−1,15'], 1, 'Le coefficient vaut 1 − 0,15 = 0,85.'],
            ['Le taux de remplissage passe de 50 % à 60 %. Quelle phrase est juste ?', ['Il a augmenté de 10 % et de 10 points', 'Il a augmenté de 10 points, soit +20 %', 'Il a augmenté de 20 points', 'Il a augmenté de 60 %'], 1, 'L’écart est de 10 points, et 10 / 50 × 100 = +20 %.'],
            ['Les abonnés passent de 5 000 (base 100 en 2023) à 6 500 en 2025. Quel est l’indice 2025 ?', ['65', '115', '130', '150'], 2, '6 500 / 5 000 × 100 = 130.'],
            ['Quelle est la médiane de la série 3 ; 8 ; 5 ; 12 ; 7 ?', ['5', '7', '7,5', '8'], 1, 'Série ordonnée : 3, 5, 7, 8, 12 ; la valeur centrale est 7.'],
            ['Quelle est la moyenne des affluences 2 000 ; 3 000 ; 4 000 ; 11 000 ?', ['3 500', '4 000', '5 000', '5 500'], 2, '20 000 / 4 = 5 000.'],
            ['Une valeur extrême influence davantage la moyenne que la médiane.', ['Vrai', 'Faux'], 0, 'La moyenne intègre chaque valeur dans la somme ; la médiane ne dépend que du rang.'],
            ['Que mesure l’écart-type ?', ['La valeur centrale d’une série', 'La dispersion des valeurs autour de la moyenne', 'L’écart entre le maximum et le minimum', 'Le nombre de valeurs'], 1, 'Plus l’écart-type est grand, plus les valeurs sont éloignées de la moyenne.'],
            ['Dans RECHERCHEV, à quoi sert le dernier argument FAUX ?', ['À ignorer les erreurs', 'À imposer une correspondance exacte', 'À trier le tableau', 'À chercher de droite à gauche'], 1, 'FAUX force la fonction à ne retenir que la valeur exactement identique.'],
            ['Quel outil du tableur résume des milliers de lignes de ventes par tribune et par match en quelques clics ?', ['La fonction SOMME', 'Le tableau croisé dynamique', 'La fonction ARRONDI', 'La mise en forme conditionnelle'], 1, 'Le tableau croisé dynamique regroupe et agrège les données selon les critères choisis.'],
            ['Un club vend 24 000 billets pour 432 000 €. Quel est le prix moyen d’un billet ?', ['16 €', '18 €', '20 €', '24 €'], 1, '432 000 / 24 000 = 18 €.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Gestion de carrière',
          axe: 'Management et enjeux professionnels — 1re année',
          lecon: {
            titre: 'Construire son parcours dans le sport business',
            cours: `Le sport business attire beaucoup de candidats passionnés pour un nombre de postes limité. La passion ne suffit pas : ce qui fait la différence, ce sont les **expériences concrètes**, une **candidature ciblée** et un **réseau** entretenu dès la première année.

## Les métiers du sport business
| Famille | Exemples de postes | Employeurs types |
| Marketing et partenariats | Chargé de partenariats, chef de produit | Clubs, équipementiers, marques |
| Événementiel | Chef de projet événement, chargé de logistique | Organisateurs, agences |
| Billetterie et expérience fan | Chargé de billetterie, responsable hospitalités | Clubs, salles, stades |
| Digital et contenu | Community manager, chargé de contenus | Clubs, médias, ligues |
| Représentation | Agent sportif (licence fédérale obligatoire) | Agences de joueurs |
| Institutions | Chargé de mission, développement des pratiques | Fédérations, collectivités |

Les **fédérations**, **ligues**, **clubs**, **équipementiers**, **agences** et **collectivités** recrutent avec des logiques différentes : une collectivité valorise la connaissance des politiques publiques, une agence la capacité à vendre.

## Stage et alternance
Le **stage** fait l’objet d’une **convention tripartite** (étudiant, école, organisme d’accueil). Il dure au plus **6 mois** par année d’enseignement dans un même organisme et ouvre droit à une **gratification** obligatoire au-delà de **deux mois**.

L’**alternance** associe école et entreprise sous **contrat de travail** : contrat d’**apprentissage** ou de **professionnalisation**. L’alternant est **salarié**, rémunéré, et ses frais de formation sont pris en charge. Dans le sport, beaucoup de premiers emplois naissent d’une alternance réussie.

## CV, lettre et LinkedIn
Un CV de bachelor tient sur **une page**, avec un titre clair (« Alternance chargé de partenariats — septembre »), des expériences décrites par des **verbes d’action et des résultats chiffrés** (« 12 partenaires locaux démarchés, 3 signés »), puis formation, compétences et engagements (bénévolat en club, arbitrage, capitanat).

La **lettre de motivation** suit le schéma **vous, moi, nous** : ce que je sais de vous, ce que je vous apporte, ce que nous ferons ensemble. Elle est **unique pour chaque employeur**.

Le profil **LinkedIn** prolonge le CV : photo professionnelle, titre explicite, section « Infos » rédigée, expériences détaillées, **recommandations** de tuteurs. Un recruteur le consulte presque toujours avant un entretien.

!> L’erreur classique : envoyer la même lettre à cinquante clubs en changeant seulement le nom. Un recruteur repère en quelques secondes une lettre générique, et le « je suis passionné de sport » ne distingue personne dans ce secteur.

## L’entretien : la méthode STAR
Pour répondre à une question comportementale (« Parlez-moi d’une situation difficile »), la méthode **STAR** structure une réponse courte et prouvée :

~ Situation → Tâche → Action → Résultat

1. **Situation** : le contexte en une phrase.
2. **Tâche** : ce qui t’était demandé.
3. **Action** : ce que **tu** as fait (« je », pas « on »).
4. **Résultat** : l’effet, chiffré si possible, et ce que tu en retiens.

> Prépare cinq histoires STAR avant tout entretien : elles répondent à la plupart des questions comportementales.

## Le réseau
Le **réseau** se construit avant d’en avoir besoin : anciens élèves, intervenants, tuteurs, bénévolat sur des événements, salons professionnels. Une **demande d’échange de vingt minutes** pour comprendre un métier obtient plus de réponses qu’une demande d’emploi directe. Remercier après chaque échange et donner des nouvelles quelques mois plus tard entretient la relation.

## Cas pratique
*Situation.* Inès, en 1re année, vise une alternance en partenariats dans un club de rugby de Pro D2. Elle a été bénévole deux saisons sur un tournoi de jeunes et a aidé à trouver des sponsors pour son club amateur.

*Analyse.* Son atout est concret : elle a déjà **vendu** des partenariats. Il faut le rendre visible et prouvé.

*Recommandation.*
- CV d’une page titré « Alternance chargée de partenariats », avec le résultat chiffré de sa prospection.
- Lettre ciblée par club, citant leurs partenaires actuels et une idée d’activation.
- LinkedIn à jour, puis trois échanges avec d’anciens élèves travaillant en club.
- Une réponse STAR prête : *situation*, le club amateur manquait de budget ; *tâche*, trouver des partenaires ; *action*, elle a démarché vingt commerçants avec une offre à trois niveaux ; *résultat*, quatre contrats signés et un maillot financé.`,
          },
          questions: [
            ['Que signifie l’acronyme STAR en entretien ?', ['Savoir, Talent, Ambition, Réussite', 'Situation, Tâche, Action, Résultat', 'Stratégie, Tactique, Analyse, Rapport', 'Style, Ton, Attitude, Regard'], 1, 'La méthode STAR structure une réponse en partant du contexte jusqu’au résultat obtenu.'],
            ['Dans la méthode STAR, quelle étape doit décrire ce que le candidat a fait personnellement ?', ['Situation', 'Tâche', 'Action', 'Résultat'], 2, 'L’étape Action détaille les gestes du candidat, au « je » et non au « on ».'],
            ['Combien de parties signent une convention de stage ?', ['Une', 'Deux', 'Trois', 'Quatre'], 2, 'La convention est tripartite : étudiant, établissement d’enseignement et organisme d’accueil.'],
            ['Au-delà de quelle durée la gratification d’un stage devient-elle obligatoire ?', ['Deux semaines', 'Un mois', 'Deux mois', 'Six mois'], 2, 'La gratification est obligatoire pour un stage de plus de deux mois.'],
            ['Quelle est la durée maximale d’un stage dans un même organisme par année d’enseignement ?', ['2 mois', '4 mois', '6 mois', '12 mois'], 2, 'Le Code de l’éducation limite le stage à six mois par année d’enseignement dans un même organisme.'],
            ['Un alternant en contrat d’apprentissage est salarié de l’entreprise.', ['Vrai', 'Faux'], 0, 'Le contrat d’apprentissage est un contrat de travail : l’alternant est salarié et rémunéré.'],
            ['Quel schéma structure classiquement une lettre de motivation ?', ['Moi, moi, moi', 'Vous, moi, nous', 'Passé, présent, futur', 'Problème, solution, prix'], 1, 'On montre ce qu’on sait de l’employeur, ce qu’on apporte, puis le projet commun.'],
            ['Quelle ligne de CV est la plus convaincante ?', ['Passionné de sport depuis toujours', 'Bon relationnel et dynamique', '12 partenaires démarchés, 3 contrats signés', 'Maîtrise des réseaux sociaux'], 2, 'Une expérience décrite par une action et un résultat chiffré prouve la compétence.'],
            ['Que faut-il pour exercer comme agent sportif en France ?', ['Un simple statut d’auto-entrepreneur', 'Une licence délivrée par la fédération délégataire', 'Un diplôme de STAPS uniquement', 'L’accord écrit du joueur seulement'], 1, 'L’activité d’agent sportif est réservée aux titulaires d’une licence fédérale obtenue après examen.'],
            ['Quelle approche du réseau obtient le plus souvent une réponse ?', ['Demander directement un emploi', 'Demander un échange court pour comprendre un métier', 'Envoyer son CV sans message', 'Relancer chaque jour'], 1, 'Une demande d’échange ciblée est plus facile à accepter qu’une demande d’emploi.'],
            ['Quelle longueur viser pour le CV d’un étudiant de bachelor ?', ['Une page', 'Deux pages', 'Trois pages', 'Aucune limite'], 0, 'Un profil junior tient sur une page, lisible en quelques secondes.'],
            ['Envoyer la même lettre de motivation à tous les clubs, en changeant seulement le nom, est une stratégie efficace.', ['Vrai', 'Faux'], 1, 'Les recruteurs repèrent les lettres génériques : chaque lettre doit être ciblée.'],
          ],
        },

        // ---------------------------------------------------------------- 5
        {
          titre: 'Personal branding',
          axe: 'Management et enjeux professionnels — 1re année',
          lecon: {
            titre: 'Se construire une marque personnelle crédible',
            cours: `Avant de te rencontrer, un recruteur, un sponsor ou un partenaire te cherche en ligne. Ce qu’il trouve forme une première impression : c’est ta **marque personnelle**. L’expression est popularisée en 1997 par **Tom Peters** dans l’article *The Brand Called You*. Le principe : appliquer à une personne les outils du marketing, **sans jamais inventer** ce qu’elle n’est pas.

## L’identité : partir de soi
Le personal branding commence par un diagnostic honnête :
- **Valeurs** : ce qui guide tes choix (exigence, collectif, transmission).
- **Compétences** : ce que tu sais faire et peux prouver.
- **Passions et singularités** : ce qui te rend différent des autres profils.
- **Cible** : qui doit te connaître (recruteurs d’un secteur, sponsors, fans).

Les athlètes l’ont compris tôt : **Michael Jordan** est devenu une marque avec Nike, dont la ligne **Air Jordan** est lancée en 1985 ; en France, **Teddy Riner** ou **Tony Parker** ont construit une image qui dépasse leurs résultats sportifs.

## La proposition de valeur personnelle
La **proposition de valeur personnelle** résume en une phrase ce que tu apportes et à qui :

= J’aide [cible] à [résultat] grâce à [compétence ou singularité]

Exemple : « J’aide les clubs amateurs à trouver des partenaires locaux grâce à mon expérience de prospection et ma connaissance du tissu commercial de ma région. » Elle doit être **spécifique**, **crédible** et **prouvable**.

## La cohérence en ligne
Une marque forte est **cohérente** : même photo, même titre, même ton et mêmes thèmes sur chaque plateforme, adaptés à leur usage.

| Plateforme | Rôle dans ta marque | Bon réflexe |
| LinkedIn | Vitrine professionnelle | Titre explicite, publications sur ton secteur |
| Instagram | Coulisses, personnalité | Compte public cohérent ou compte privé assumé |
| TikTok | Visibilité, format court | Contenu utile ou divertissant lié à ton thème |
| Site ou portfolio | Preuves de ton travail | Projets, résultats, contact |

> Ta marque n’est pas ce que tu dis de toi, c’est ce que les autres retiennent de toi : chaque publication la renforce ou l’abîme.

## Le storytelling
Le **storytelling** transforme un parcours en récit mémorable. Un bon récit a un **personnage** (toi), un **enjeu**, un **obstacle** et une **transformation**. « J’ai arrêté le basket après une blessure, j’ai découvert l’envers du décor en devenant bénévole, et j’ai décidé d’en faire mon métier » se retient mieux qu’une liste de diplômes. L’histoire doit rester **vraie** : un récit enjolivé se vérifie vite.

## L’e-réputation
L’**e-réputation** est l’image que renvoient les résultats de recherche et les réseaux. Tape ton nom dans un moteur de recherche régulièrement, nettoie les anciens contenus gênants et paramètre la confidentialité de tes comptes. En cas de contenu injustifié, le **RGPD** prévoit un **droit à l’effacement**.

Un sportif ou un créateur qui fait la promotion d’un produit contre rémunération est soumis à la **loi du 9 juin 2023** sur l’influence commerciale : il doit signaler clairement la **publicité** ou la **collaboration commerciale**.

!> L’erreur classique : construire une image « parfaite » et artificielle, ou publier sur un coup de colère. Un seul message déplacé, retrouvé des années plus tard, peut coûter un contrat de sponsoring ou un recrutement.

## Cas pratique
*Situation.* Léa, 19 ans, joue en équipe de France jeunes de handball et compte 3 000 abonnés sur Instagram, surtout des proches. Elle veut attirer un premier sponsor local et préparer son après-carrière dans le marketing sportif.

*Analyse.* Son identité est forte (sportive de haut niveau, étudiante), mais sa présence est **incohérente** : compte personnel mélangé, pas de LinkedIn, aucune ligne éditoriale.

*Recommandation.*
1. Écrire sa proposition de valeur : « Handballeuse de haut niveau, je montre aux jeunes filles qu’on peut concilier sport et études. »
2. Choisir trois thèmes de publication : entraînement, études, engagement auprès des jeunes.
3. Créer un profil LinkedIn cohérent avec Instagram (même photo, même accroche).
4. Préparer un dossier de présentation pour un sponsor local : audience, valeurs, contreparties.
5. Signaler toute collaboration rémunérée comme l’exige la loi de 2023, et faire relire tout contrat d’image.`,
          },
          questions: [
            ['Qui a popularisé l’expression de marque personnelle avec l’article The Brand Called You en 1997 ?', ['Philip Kotler', 'Tom Peters', 'John Elkington', 'Peter Drucker'], 1, 'Tom Peters a publié cet article fondateur en 1997.'],
            ['Quelle est la première étape d’une démarche de personal branding ?', ['Acheter des abonnés', 'Faire le diagnostic de son identité : valeurs, compétences, singularités', 'Publier tous les jours sur tous les réseaux', 'Changer de nom'], 1, 'On part de ce qu’on est réellement avant de choisir comment le montrer.'],
            ['Quelle proposition de valeur personnelle est la plus efficace ?', ['Je suis motivé et dynamique', 'J’aime le sport', 'J’aide les clubs amateurs à trouver des sponsors locaux grâce à mon expérience de prospection', 'Je cherche un emploi'], 2, 'Une bonne proposition de valeur précise la cible, le résultat et la preuve.'],
            ['Que signifie la cohérence d’une marque personnelle en ligne ?', ['Publier exactement le même contenu partout', 'Garder la même identité (photo, titre, ton, thèmes) en adaptant le format à chaque plateforme', 'N’être présent que sur un seul réseau', 'Changer de style chaque mois'], 1, 'La cohérence porte sur l’identité, le format s’adapte à l’usage de chaque plateforme.'],
            ['Quels éléments composent un bon storytelling ?', ['Un personnage, un enjeu, un obstacle, une transformation', 'Un slogan, un logo, un prix', 'Une liste de diplômes', 'Des chiffres sans contexte'], 0, 'Un récit mémorable suit un personnage confronté à un obstacle qui le transforme.'],
            ['Un storytelling efficace peut enjoliver les faits, car personne ne vérifie.', ['Vrai', 'Faux'], 1, 'Un récit faux se vérifie vite en ligne et détruit la crédibilité de la marque.'],
            ['Qu’est-ce que l’e-réputation ?', ['Le nombre d’abonnés d’un compte', 'L’image d’une personne telle qu’elle ressort des recherches et des réseaux', 'Un label délivré par l’État', 'Le classement Google d’un club'], 1, 'L’e-réputation est la perception construite par tout ce qu’on trouve en ligne sur soi.'],
            ['Que doit faire un sportif rémunéré pour promouvoir un produit sur Instagram ?', ['Rien, s’il est connu', 'Signaler clairement la publicité ou la collaboration commerciale', 'Publier uniquement en story', 'Demander l’accord de sa fédération'], 1, 'La loi du 9 juin 2023 sur l’influence commerciale impose de mentionner clairement le caractère commercial.'],
            ['Quelle marque de chaussures est associée à Michael Jordan depuis 1985 ?', ['Adidas', 'Puma', 'Nike', 'Reebok'], 2, 'La ligne Air Jordan de Nike est lancée en 1985.'],
            ['Quel texte européen prévoit un droit à l’effacement de données personnelles ?', ['La CSRD', 'Le RGPD', 'La norme ISO 26000', 'Le Code du sport'], 1, 'Le règlement général sur la protection des données reconnaît un droit à l’effacement.'],
            ['Quel réflexe protège le mieux son e-réputation ?', ['Publier à chaud pour réagir vite', 'Rechercher régulièrement son nom et paramétrer la confidentialité de ses comptes', 'Supprimer tous ses comptes', 'Acheter des avis positifs'], 1, 'Surveiller ce qui apparaît et maîtriser la visibilité de ses comptes limite les mauvaises surprises.'],
            ['Pour un sponsor, la marque personnelle d’un athlète compte autant que ses seuls résultats sportifs.', ['Vrai', 'Faux'], 0, 'Un sponsor achète une image et une audience associées à des valeurs, pas seulement des performances.'],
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
