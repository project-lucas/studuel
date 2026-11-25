// FAMILLE ET GENRE — L3 SOCIO (licence de sociologie, 3e année).
// Matière `socio-famille-genre`, classe « L3 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-famille-genre',
  nom: 'Famille et genre',

  titreMigration: 'FAMILLE ET GENRE L3 SOCIO — POLITIQUES FAMILIALES, GENRE ET TRAVAIL, SEXUALITÉS (3 chapitres)',

  motif: `Contenu de la matière socio-famille-genre de la licence de sociologie,
troisième année (classe « L3 socio »).

Trois chapitres : les politiques familiales ; genre et travail ; les sexualités.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les politiques familiales',
          axe: 'Famille et genre — 3e année',
          lecon: {
            titre: 'Natalisme, soutien aux revenus, conciliation et modèles d’État-providence',
            cours: `Les **politiques familiales** regroupent les mesures publiques qui visent les familles : prestations, fiscalité, congés, modes de garde, droit de la famille. Leur étude révèle les **représentations** de la famille, du rôle des femmes et de l’intervention de l’État.

## Une histoire en France
- Dès le XIXe siècle, des initiatives patronales (**allocations familiales** d’entreprise) apparaissent, puis la loi de **1932** les généralise pour les salariés.
- Après la défaite de 1940 puis la Libération, les textes de **1945** instaurent le **quotient familial** et la **Sécurité sociale**, dans un contexte **nataliste** (relever la natalité).
- Les années 1970-1980 voient monter l’**égalité entre hommes et femmes** : l’**allocation parentale d’éducation** (1985) encourage le retrait d’un parent (de fait, la mère) du marché du travail.
- Les réformes récentes encouragent le partage : la **PreParE** (2015) réserve une durée à chaque parent ; le **congé de paternité** est porté à 25 jours en 2021 (32 en cas de naissances multiples), dont une part obligatoire ; l’école devient obligatoire dès **3 ans** (2019).

## Les grands instruments
| Instrument | Logique |
|---|---|
| **Prestations familiales** (allocations, complément familial) | Soutien aux revenus des familles, parfois modulé par les ressources (depuis 2015, les allocations familiales sont modulées) |
| **Quotient familial** | Réduction de l’impôt selon la taille de la famille |
| **Congés** (maternité, paternité, parental) | Conciliation travail-famille |
| **Modes de garde** (crèches, assistantes maternelles) | Emploi des mères, égalité des chances |
| **École maternelle** | Prise en charge précoce |

## Les objectifs, parfois contradictoires
1. **Nataliste** : soutenir la fécondité.
2. **Redistributif** : réduire la pauvreté des familles avec enfants (**verticale**) ou compenser le coût des enfants entre ménages avec et sans enfants (**horizontale**).
3. **Égalitaire** : permettre aux femmes d’exercer un emploi.
4. **Éducatif** : égaliser les chances des enfants.

## Les modèles d’État-providence
**Gøsta Esping-Andersen**, dans *Les Trois Mondes de l’État-providence* (1990), distingue trois régimes : **libéral** (États-Unis : aides ciblées), **conservateur-corporatiste** (Allemagne : protection liée à l’emploi, familialisme) et **social-démocrate** (pays nordiques : universalisme). Il a été critiqué par les approches féministes pour avoir laissé de côté le rôle des **familles et des femmes** ; ces approches ont introduit la notion de **défamilialisation** (le degré auquel les services publics allègent la charge de la famille) et de **familialisme**. On compare ainsi la France (mixte, avec soutien fort à l’accueil des jeunes enfants) à l’Allemagne ou aux pays nordiques.

## Les effets
- La **fécondité** réagit en partie à l’accueil des enfants et à la conciliation, mais l’effet des seules aides financières est discuté.
- L’**emploi des femmes** dépend des modes de garde.
- Le **partage** des tâches reste inégal : les congés parentaux, quand ils ne sont pas incitatifs pour les pères, sont pris surtout par les mères.
- Les **familles monoparentales**, majoritairement dirigées par des femmes, sont plus exposées à la pauvreté.

!> L’erreur classique : réduire la politique familiale à une politique de natalité. Elle poursuit simultanément plusieurs buts, qui entrent parfois en tension.

## Cas pratique
*Exemple fictif.* Un couple a un revenu imposable de 60 000 euros. Le quotient familial divise le revenu par le nombre de parts : 2 parts sans enfant, 3 parts avec deux enfants (0,5 part par enfant pour les deux premiers).

*Analyse.* Sans enfant : 60 000 / 2 = 30 000 par part. Avec deux enfants : 60 000 / 3 = 20 000 par part. L’impôt est calculé sur 20 000 par part (barème progressif) puis multiplié par 3, d’où une baisse. L’avantage est toutefois **plafonné**.

*Conclusion.* Le quotient familial est une mesure de **redistribution horizontale** qui profite proportionnellement plus aux hauts revenus avant plafonnement : la politique familiale a des effets sociaux discutés.`,
          },
          questions: [
            ['Quels textes de 1945 instaurent le quotient familial ?', ['Les textes de 1945 réformant l’impôt sur le revenu','L’ordonnance de Villers-Cotterêts', 'La loi Veil', 'La loi Neuwirth'], 0, 'Le quotient familial est adopté en 1945, dans un contexte nataliste.'],
            ['Quelle loi de 1932 généralise les allocations familiales ?', ['La loi Landry', 'La loi Roudy', 'La loi Veil', 'La loi Naquet'], 0, 'Elle les étend à l’ensemble des salariés de l’industrie et du commerce.'],
            ['Quel dispositif de 1985 a favorisé le retrait d’un parent du marché du travail ?', ['L’allocation parentale d’éducation', 'Le complément familial', 'L’allocation de rentrée scolaire', 'La prime de naissance'], 0, 'Ce retrait concerne de fait surtout les mères.'],
            ['Quel dispositif réserve en 2015 une durée du congé parental à chaque parent ?', ['La PreParE', 'La PAJE', 'L’APE', 'L’ARE'], 0, 'Elle vise à encourager le partage entre parents.'],
            ['À partir de quel âge l’école est-elle obligatoire depuis 2019 ?', ['3 ans', '2 ans', '5 ans', '6 ans'], 0, 'L’instruction obligatoire a été abaissée à 3 ans.'],
            ['Quel auteur distingue trois mondes de l’État-providence ?', ['Gøsta Esping-Andersen', 'Raymond Boudon', 'Michel Crozier', 'Alain Touraine'], 0, 'Il publie Les Trois Mondes de l’État-providence en 1990.'],
            ['Quels sont les trois régimes d’Esping-Andersen ?', ['Libéral, conservateur-corporatiste, social-démocrate', 'Communiste, libéral, fasciste', 'Agraire, industriel, tertiaire', 'Républicain, monarchique, impérial'], 0, 'Ils diffèrent par la protection sociale et la place du marché et de la famille.'],
            ['Que désigne la défamilialisation ?', ['Le degré auquel les services publics allègent la charge de la famille', 'La disparition de la famille', 'La suppression du mariage', 'La baisse de la natalité'], 0, 'La notion vient des approches féministes de l’État-providence.'],
            ['Une politique familiale ne poursuit qu’un seul objectif : relever la natalité.', ['Vrai', 'Faux'], 1, 'Elle poursuit aussi des buts redistributifs, égalitaires et éducatifs.'],
            ['Un couple a un revenu imposable de 60 000 euros. Quel est le revenu par part avec 3 parts (exemple fictif) ?', ['20 000 euros', '30 000 euros', '15 000 euros', '60 000 euros'], 0, '60 000 divisé par 3 donne 20 000.'],
            ['Pourquoi le quotient familial relève-t-il d’une redistribution horizontale ?', ['Il compense le coût des enfants entre ménages avec et sans enfants', 'Il réduit l’écart entre riches et pauvres uniquement', 'Il s’adresse aux seuls célibataires', 'Il remplace les allocations'], 0, 'Elle compare des familles de même niveau de vie avec ou sans enfants.'],
            ['Quels ménages sont plus exposés à la pauvreté selon la leçon ?', ['Les familles monoparentales, souvent dirigées par des femmes', 'Les couples sans enfant', 'Les ménages de cadres', 'Les familles recomposées sans exception'], 0, 'Un seul revenu et des charges de garde les fragilisent.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Genre et travail',
          axe: 'Famille et genre — 3e année',
          lecon: {
            titre: 'Division sexuelle du travail, ségrégation, écarts de salaire et égalité professionnelle',
            cours: `La sociologie du genre au travail étudie comment les rapports sociaux de sexe organisent l’**emploi**, les **carrières** et la **répartition du travail** professionnel et domestique. Les femmes sont désormais très présentes sur le marché du travail, mais les inégalités persistent.

## La division sexuelle du travail
**Danièle Kergoat** la définit comme la forme de division du travail sociale issue des rapports sociaux de sexe, avec deux principes : la **séparation** (travaux d’hommes et travaux de femmes) et la **hiérarchie** (le travail d’homme « vaut » plus). Christine Delphy (*L’Ennemi principal*, 1970) analyse le travail domestique comme un **mode de production** domestique. **Arlie Hochschild** (*The Second Shift*, 1989) décrit la « **seconde journée** » des femmes : après l’emploi, le travail domestique.

## Les ségrégations
| Notion | Définition |
|---|---|
| **Ségrégation horizontale** | Concentration des femmes dans certains métiers ou secteurs (soin, éducation, secrétariat) |
| **Ségrégation verticale** | Sous-représentation des femmes aux échelons supérieurs |
| **Plafond de verre** | Barrière invisible qui freine l’accès aux postes de direction |
| **Plancher collant** | Difficulté à quitter les emplois bas de l’échelle |

**Rosabeth Moss Kanter** (*Men and Women of the Corporation*, 1977) montre qu’un groupe très minoritaire (*tokens*) subit visibilité et pression. **Joan Acker** (1990) propose la notion d’**organisation genrée** : la figure du « travailleur idéal » disponible sans contrainte familiale est masculine, ce qui désavantage les femmes.

## Le travail émotionnel
**Hochschild** (*The Managed Heart*, 1983) étudie le **travail émotionnel** (*emotional labor*) des hôtesses de l’air : gérer ses émotions pour produire un état chez autrui. Plusieurs métiers féminisés (soin, accueil, enseignement) mobilisent largement cette compétence peu reconnue : on parle aussi de **care**.

## Écarts de salaire et de carrière
Les écarts de rémunération entre femmes et hommes se décomposent :
- **temps de travail** : les femmes occupent une très grande majorité des emplois à **temps partiel** ;
- **secteurs et professions** : métiers féminisés moins bien rémunérés ;
- **carrière** : interruptions, moindre accès aux postes de direction ;
- **écart résiduel inexpliqué** : de quelques points, à poste et temps comparables, qui renvoie à la discrimination.

L’écart de **revenu salarial** annuel moyen est de l’ordre d’un cinquième, et il est plus faible en équivalent temps plein.

## L’égalité professionnelle : le droit
- Principe « à travail égal, salaire égal » inscrit dès 1972, puis **loi Roudy** (1983) sur l’égalité professionnelle ;
- **loi Copé-Zimmermann** (2011) : quotas de 40 % de chaque sexe dans les conseils d’administration ;
- **index de l’égalité professionnelle** (2019) pour les entreprises ;
- **loi Rixain** (2021) : objectifs de représentation dans les postes de direction.

La **parentalité** joue un rôle central : la naissance d’un enfant creuse généralement l’écart de carrière pour les mères (*child penalty*).

!> L’erreur classique : conclure que l’écart de salaire s’explique entièrement par des « choix ». Ces choix sont contraints (garde d’enfants, normes, offres d’emploi).

## Cas pratique
*Exemple fictif.* Dans une entreprise, le salaire moyen des hommes est de 2 400 euros et celui des femmes de 1 950 euros ; 40 % des femmes sont à temps partiel contre 8 % des hommes ; 12 % des cadres dirigeants sont des femmes.

*Analyse.* Écart relatif : (2 400 − 1 950) / 2 400 = 18,75 %. Il reflète le temps partiel (compositions différentes) et la ségrégation verticale (12 % des cadres dirigeants) ; on le compare ensuite à poste et temps de travail égaux pour isoler l’écart résiduel.

*Conclusion.* La mesure se fait en plusieurs temps (brut, en équivalent temps plein, à poste comparable) : seule la dernière isole la discrimination probable.`,
          },
          questions: [
            ['Quels sont les deux principes de la division sexuelle du travail selon Kergoat ?', ['La séparation et la hiérarchie', 'La spécialisation et la mobilité', 'L’intégration et la différenciation', 'La coopération et la compétition'], 0, 'Il y a des travaux d’hommes et de femmes, et le travail d’homme vaut plus.'],
            ['Que décrit la « seconde journée » chez Hochschild ?', ['Le travail domestique effectué après l’emploi, surtout par les femmes', 'Un deuxième emploi', 'Le travail de nuit', 'Le travail du week-end'], 0, 'The Second Shift paraît en 1989.'],
            ['Qu’est-ce que la ségrégation horizontale ?', ['La concentration des femmes dans certains métiers ou secteurs', 'La sous-représentation aux échelons supérieurs', 'Le temps partiel imposé', 'Le travail de nuit'], 0, 'Elle se lit dans la répartition par métiers.'],
            ['Qu’est-ce que le plafond de verre ?', ['Une barrière invisible freinant l’accès aux postes de direction', 'Un type de travail précaire', 'Une loi européenne', 'Un indicateur de salaire'], 0, 'Il désigne la ségrégation verticale dans les carrières.'],
            ['Quelle auteure a étudié la situation de groupes minoritaires (tokens) dans l’entreprise ?', ['Rosabeth Moss Kanter', 'Danièle Kergoat', 'Christine Delphy', 'Elsa Dorlin'], 0, 'Elle publie Men and Women of the Corporation en 1977.'],
            ['Quel concept de Joan Acker souligne que le travailleur idéal est un homme sans contraintes familiales ?', ['L’organisation genrée', 'Le plafond de verre', 'L’anomie', 'La cité industrielle'], 0, 'Les organisations incorporent une norme masculine de disponibilité.'],
            ['Que désigne le travail émotionnel chez Hochschild ?', ['La gestion de ses émotions pour produire un état chez autrui', 'La fatigue nerveuse', 'Le stress au travail', 'L’empathie spontanée'], 0, 'Elle l’observe chez des hôtesses de l’air dans The Managed Heart (1983).'],
            ['Quelle loi de 2011 impose des quotas de femmes dans les conseils d’administration ?', ['La loi Copé-Zimmermann', 'La loi Roudy', 'La loi Rixain', 'La loi Veil'], 0, 'Elle fixe un objectif de 40 % pour chaque sexe.'],
            ['Quelle loi de 1983 porte sur l’égalité professionnelle entre femmes et hommes ?', ['La loi Roudy', 'La loi Neuwirth', 'La loi Veil', 'La loi Weil'], 0, 'Elle est portée par Yvette Roudy.'],
            ['L’écart de salaire entre femmes et hommes s’explique uniquement par des choix individuels.', ['Vrai', 'Faux'], 1, 'Temps partiel, ségrégation et discrimination en sont aussi des composantes.'],
            ['Dans l’exemple fictif (2 400 et 1 950 euros), quel est l’écart relatif de salaire ?', ['18,75 %', '15 %', '23 %', '12 %'], 0, '(2 400 − 1 950) / 2 400 = 0,1875.'],
            ['Pourquoi compare-t-on les salaires à poste et temps de travail égaux ?', ['Pour isoler l’écart résiduel qui renvoie à la discrimination', 'Pour simplifier le calcul', 'Pour supprimer les écarts', 'Pour ne comparer que les cadres'], 0, 'Les écarts bruts contiennent des effets de composition.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les sexualités',
          axe: 'Famille et genre — 3e année',
          lecon: {
            titre: 'Scripts sexuels, enquêtes, normes, hétéronormativité et violences',
            cours: `La **sociologie de la sexualité** étudie la sexualité comme un fait **social** : ses pratiques, ses normes, son évolution et les rapports de pouvoir qui l’entourent. Elle s’est constituée tardivement, après les enquêtes de Kinsey et sous l’impulsion de la crise du sida.

## Des enquêtes à la théorie
- **Alfred Kinsey** publie ses rapports sur le comportement sexuel de l’homme (1948) et de la femme (1953) : premières enquêtes de grande ampleur, qui révèlent la diversité des pratiques.
- **Michel Foucault**, *Histoire de la sexualité I. La Volonté de savoir* (1976), montre que la sexualité est un dispositif historique de savoir et de pouvoir, produit par des discours (médecine, religion), non une nature à libérer.
- **John Gagnon** et **William Simon**, *Sexual Conduct* (1973), proposent la notion de **scripts sexuels** : la sexualité est apprise comme un scénario social à trois niveaux (culturel, interpersonnel, intrapsychique).
- En France, les enquêtes **ACSF** (1992, Nathalie Bajos, Alfred Spira), **CSF** (2006, Nathalie Bajos et Michel Bozon) et **CSF 2023** décrivent l’évolution des comportements ; **Michel Bozon** résume ces enjeux dans *Sociologie de la sexualité* (2002).

## Les évolutions observées
| Évolution | Tendance |
|---|---|
| Âge au premier rapport | Relativement stable depuis les années 1970 chez les jeunes générations |
| Nombre de partenaires | **Rapprochement** des comportements féminins et masculins |
| Orientation | Reconnaissance plus ouverte de l’homosexualité et de la bisexualité |
| Normes | Place accrue du **consentement**, rôle des rencontres en ligne |

Le **double standard** (une plus grande tolérance envers les expériences masculines) persiste cependant en partie.

## Hétéronormativité et théorie queer
**Adrienne Rich** (« L’hétérosexualité obligatoire », 1980) et **Monique Wittig** (*La Pensée straight*, 1992) critiquent l’**hétérosexualité** comme régime politique. **Judith Butler** (*Trouble dans le genre*, 1990) soutient que le genre est **performatif** : il se construit par la répétition d’actes. Les **études queer** (Eve Kosofsky Sedgwick, Gayle Rubin et son article « Thinking Sex », 1984) interrogent la hiérarchie sociale des sexualités. En France, **Didier Eribon** (*Réflexions sur la question gay*, 1999) analyse l’injure et la honte.

## L’orientation, l’identité, les pratiques
La sociologie distingue **pratiques**, **identités** et **attirances** : elles ne coïncident pas toujours. Une personne peut avoir des pratiques homosexuelles sans s’identifier comme homosexuelle.

## Violences sexuelles et consentement
L’enquête **VIRAGE** (INED, 2015) mesure les violences subies. La sociologie rappelle que ces violences sont majoritairement exercées par des proches, et que la **libération de la parole** (#MeToo, 2017) est un événement social qui modifie le seuil de ce qui est dénoncé. La notion de **consentement** a une place centrale dans le droit et les pratiques.

## Les limites des enquêtes
Les enquêtes sur la sexualité sont sensibles aux **biais de déclaration** (honte, désirabilité sociale) : les hommes tendent à déclarer plus de partenaires que les femmes, ce qui est mathématiquement impossible en population hétérosexuelle fermée aux effectifs d’hommes et de femmes comparables, signe de biais de mesure ou de définition.

!> L’erreur classique : voir dans la sexualité un domaine purement biologique ou privé. La sociologie montre qu’elle est structurée par des normes sociales, des rapports de genre et des politiques publiques.

## Cas pratique
*Exemple fictif.* Une enquête indique, en 1992, un nombre moyen de partenaires de 11 chez les hommes et 3 chez les femmes, puis, en 2020, 15 et 8.

*Analyse.* Rapports hommes/femmes : 11 / 3 ≈ 3,7 en 1992 ; 15 / 8 ≈ 1,9 en 2020. L’écart se réduit nettement ; la cause réside à la fois dans l’évolution des normes (le double standard) et dans des biais de déclaration plus faibles.

*Conclusion.* Il faut interpréter un chiffre moyen à la lumière du **mode de recueil** et des normes de déclaration.`,
          },
          questions: [
            ['Quel auteur publie en 1948 le premier grand rapport sur le comportement sexuel masculin ?', ['Alfred Kinsey', 'Michel Foucault', 'Michel Bozon', 'Erving Goffman'], 0, 'Le rapport sur la femme suit en 1953.'],
            ['Quel ouvrage de Foucault (1976) présente la sexualité comme un dispositif de savoir et de pouvoir ?', ['La Volonté de savoir', 'Surveiller et punir', 'Les Mots et les choses', 'Naissance de la clinique'], 0, 'C’est le premier tome de l’Histoire de la sexualité.'],
            ['Qui propose la notion de scripts sexuels ?', ['Gagnon et Simon', 'Bourdieu et Passeron', 'Boltanski et Thévenot', 'Beaud et Weber'], 0, 'Dans Sexual Conduct (1973).'],
            ['Quelle enquête française de 1992 porte sur les comportements sexuels ?', ['ACSF', 'VIRAGE', 'Familles et employeurs', 'Emploi du temps'], 0, 'L’Analyse des comportements sexuels en France fut dirigée par Alfred Spira et Nathalie Bajos.'],
            ['Quelle enquête de l’INED de 2015 mesure les violences subies ?', ['VIRAGE', 'ACSF', 'ERFI', 'ESPS'], 0, 'Elle porte sur les violences et rapports de genre.'],
            ['Qui publie Trouble dans le genre en 1990 ?', ['Judith Butler', 'Monique Wittig', 'Adrienne Rich', 'Gayle Rubin'], 0, 'Butler défend le caractère performatif du genre.'],
            ['Quel texte de Monique Wittig critique l’hétérosexualité comme régime politique ?', ['La Pensée straight', 'Le Deuxième Sexe', 'La Domination masculine', 'Les Mots, la mort, les sorts'], 0, 'Il paraît en 1992.'],
            ['Que désigne le double standard sexuel ?', ['Une tolérance plus grande envers les expériences masculines que féminines', 'La double nationalité', 'Un double emploi', 'La bisexualité'], 0, 'Il persiste en partie dans les représentations.'],
            ['Quelle évolution décrit-on pour le nombre de partenaires ?', ['Un rapprochement des comportements féminins et masculins', 'Une explosion chez les hommes seulement', 'Un recul chez toutes les générations', 'Une inversion complète'], 0, 'Les écarts se réduisent entre hommes et femmes.'],
            ['Pratiques, identités et attirances coïncident toujours.', ['Vrai', 'Faux'], 1, 'La sociologie les distingue précisément parce qu’elles peuvent diverger.'],
            ['Dans l’exemple fictif, quel est le rapport hommes/femmes en 1992 (11 contre 3) ?', ['Environ 3,7', 'Environ 1,9', 'Environ 8', 'Environ 0,27'], 0, '11 divisé par 3 donne environ 3,7.'],
            ['Pourquoi les moyennes de partenaires déclarés par les hommes et les femmes devraient-elles être proches dans une population hétérosexuelle fermée ?', ['Chaque rapport hétérosexuel implique un homme et une femme', 'Parce que tous les adultes ont le même nombre de partenaires','Parce que les enquêtes sont anonymes', 'Parce que le mariage est universel'], 0, 'Les écarts révèlent des biais de déclaration ou de définition.'],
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
