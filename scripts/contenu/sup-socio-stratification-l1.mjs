// CLASSES, INÉGALITÉS ET MOBILITÉ SOCIALE — L1 SOCIO (licence de sociologie, 1re année).
// Matière `socio-stratification`, classe « L1 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-stratification',
  nom: 'Classes, inégalités et mobilité sociale',

  titreMigration: 'CLASSES, INÉGALITÉS ET MOBILITÉ SOCIALE L1 SOCIO — PCS, INÉGALITÉS, MOBILITÉ (3 chapitres)',

  motif: `Contenu de la matière socio-stratification de la licence de sociologie,
première année (classe « L1 socio »).

Trois chapitres : les catégories socioprofessionnelles ; les inégalités économiques et
sociales ; la mobilité sociale. Chaque chapitre : une leçon rédigée au niveau L1, terminée
par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les catégories socioprofessionnelles',
          axe: 'Classes, inégalités et mobilité sociale — 1re année',
          lecon: {
            titre: 'La nomenclature des PCS de l’INSEE : construire, lire, critiquer',
            cours: `Pour étudier une société inégale, il faut la découper. En France, l’outil de référence est la nomenclature des **professions et catégories socioprofessionnelles (PCS)** de l’INSEE. Elle classe les personnes selon leur profession, et donc leur place dans la division du travail.

## Un peu d’histoire
Les **catégories socioprofessionnelles (CSP)** sont créées en **1954** par l’INSEE. Elles sont rénovées en **1982** sous le nom de **PCS**, puis une version révisée entre en vigueur en **2003**. La nomenclature est un compromis : elle s’inspire de la hiérarchie des qualifications, des conventions collectives et du statut d’emploi, plus que d’une théorie unique des classes. Alain Desrosières et Laurent Thévenot l’ont étudiée comme une construction sociale (*Les catégories socio-professionnelles*, 1988).

## Les critères de classement
Le classement croise :
- le **statut** : salarié ou non salarié (indépendant, employeur) ;
- le **niveau de qualification** et de responsabilité ;
- la **branche** ou le secteur d’activité (public/privé, industrie/services) ;
- parfois la **taille de l’entreprise**.

## Les huit groupes
| Code | Groupe |
| 1 | Agriculteurs exploitants |
| 2 | Artisans, commerçants et chefs d’entreprise |
| 3 | Cadres et professions intellectuelles supérieures |
| 4 | Professions intermédiaires |
| 5 | Employés |
| 6 | Ouvriers |
| 7 | Retraités |
| 8 | Autres personnes sans activité professionnelle |

Les groupes 1 à 6 regroupent les personnes en activité (ou, pour les chômeurs, leur dernière profession) ; les groupes 7 et 8 réunissent les personnes sans activité professionnelle. La nomenclature comporte plusieurs niveaux, du groupe (8 postes) jusqu’aux **professions** (plusieurs centaines).

## Exemples de classement
| Profession | Groupe |
| Boulanger artisan à son compte | 2 (artisans, commerçants, chefs d’entreprise) |
| Ingénieur d’études | 3 (cadres) |
| Médecin libéral | 3 (cadres et professions intellectuelles supérieures) |
| Infirmière, instituteur | 4 (professions intermédiaires) |
| Caissière | 5 (employés) |
| Maçon qualifié | 6 (ouvriers) |

## Lire des données par PCS
Les PCS servent à comparer des taux de chômage, des revenus, des pratiques culturelles ou des votes. Exemple fictif : dans une commune de 2 000 actifs, on dénombre 120 cadres, 500 professions intermédiaires, 600 employés, 700 ouvriers et 80 artisans, commerçants et chefs d’entreprise. Part des ouvriers : 700 ÷ 2 000 × 100 = **35 %** ; part des cadres : 120 ÷ 2 000 × 100 = **6 %**.

## Limites et critiques
- La nomenclature est **française** : les comparaisons internationales utilisent d’autres outils (ISCO, EGP, ESeC).
- Les groupes sont **hétérogènes** : un employé de commerce et un policier n’ont pas les mêmes conditions de travail.
- Elle sous-estime les **inégalités entre femmes et hommes** à l’intérieur d’un même groupe (les employés sont majoritairement des femmes).
- Elle ne dit rien directement de la **précarité** (CDI ou CDD), du **chômage** ni du **patrimoine**.
- La profession est une construction : le classement dépend de la déclaration de l’enquêté et du codage.

> Les PCS ne sont pas des « classes » au sens de Marx ou de Weber : ce sont des catégories statistiques qui permettent d’observer des différences sociales.

!> L’erreur classique : confondre PCS et niveau de revenu. Un artisan peut gagner moins qu’un employé ; une catégorie n’est pas un barème.

## Cas pratique
*Exemple fictif.* Un enquêteur doit coder cinq personnes : un professeur des écoles, un gérant de salon de coiffure employant deux salariés, une aide-soignante, un électricien salarié qualifié, une directrice commerciale d’une grande entreprise.

*Analyse.* Le professeur des écoles appartient aux professions intermédiaires (groupe 4). Le gérant d’un salon est un artisan ou commerçant à son compte, donc groupe 2. L’aide-soignante est employée (groupe 5). L’électricien qualifié est ouvrier (groupe 6). La directrice commerciale est cadre (groupe 3).

*Conclusion.* Le codage repose sur le statut et la qualification, pas sur le salaire ni sur le prestige.`,
          },
          questions: [
            ['Quel organisme élabore la nomenclature des PCS ?', ['L’INSEE', 'La CNIL', 'Le ministère de l’Intérieur', 'Pôle emploi'], 0, 'L’INSEE est responsable de la nomenclature.'],
            ['En quelle année sont créées les catégories socioprofessionnelles (CSP) ?', ['1954', '1946', '1982', '2003'], 0, 'Les CSP datent de 1954, rénovées en PCS en 1982.'],
            ['Combien de groupes comporte la nomenclature des PCS au niveau le plus agrégé ?', ['Huit', 'Six', 'Douze', 'Vingt-quatre'], 0, 'Huit groupes, des agriculteurs exploitants aux autres personnes sans activité professionnelle.'],
            ['Dans quel groupe classe-t-on un maçon salarié qualifié ?', ['Ouvriers', 'Employés', 'Professions intermédiaires', 'Cadres'], 0, 'C’est un ouvrier qualifié du bâtiment.'],
            ['Dans quel groupe classe-t-on une infirmière ?', ['Professions intermédiaires', 'Employés', 'Cadres et professions intellectuelles supérieures', 'Ouvriers'], 0, 'Les infirmières appartiennent aux professions intermédiaires de la santé.'],
            ['Dans quel groupe classe-t-on un boulanger artisan à son compte ?', ['Artisans, commerçants et chefs d’entreprise', 'Ouvriers', 'Employés', 'Cadres'], 0, 'Son statut est celui d’indépendant.'],
            ['Dans une commune de 1 000 actifs, on compte 280 employés. Quelle part représentent-ils ?', ['28 %', '2,8 %', '280 %', '72 %'], 0, '280 ÷ 1 000 × 100 = 28 %.'],
            ['Quel critère ne sert pas à classer une personne dans les PCS ?', ['Son niveau de revenu exact', 'Son statut salarié ou non salarié', 'Sa qualification', 'Son secteur d’activité'], 0, 'La nomenclature ne se fonde pas sur un barème de revenu.'],
            ['Qui a étudié la construction sociale des CSP dans un ouvrage de 1988 ?', ['Desrosières et Thévenot', 'Durkheim et Mauss', 'Weber et Marx', 'Bourdieu et Passeron'], 0, 'Leur ouvrage s’intitule Les catégories socio-professionnelles.'],
            ['Une limite des PCS est que…', ['Elles regroupent des situations très hétérogènes', 'Elles ne concernent que les agriculteurs', 'Elles datent de l’Antiquité', 'Elles sont universelles'], 0, 'Un groupe comme les employés réunit des conditions de travail très différentes.'],
            ['Les PCS sont identiques à la théorie marxiste des classes sociales.', ['Vrai', 'Faux'], 1, 'Ce sont des catégories statistiques, construites sur la profession, non sur la seule propriété des moyens de production.'],
            ['Un enquêteur classe une aide-soignante salariée d’un hôpital. Dans quel groupe la place-t-il ?', ['Employés', 'Cadres', 'Artisans', 'Ouvriers'], 0, 'Les aides-soignantes sont classées parmi les employés (personnels de services aux particuliers).'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les inégalités économiques et sociales',
          axe: 'Classes, inégalités et mobilité sociale — 1re année',
          lecon: {
            titre: 'Revenus, niveau de vie, pauvreté et justice sociale',
            cours: `Une **inégalité** est une différence d’accès à des ressources (revenu, patrimoine, éducation, santé, pouvoir) qui est jugée injuste, ou qui est associée à des positions sociales hiérarchisées. Toute différence n’est pas une inégalité : on appelle ainsi celles qui sont systématiques et produites socialement.

## Les formes d’inégalités
- **Économiques** : revenus et **patrimoine** (ce que l’on possède : logement, épargne). Le patrimoine est beaucoup plus concentré que les revenus.
- **Sociales et culturelles** : éducation, santé, logement, accès à la culture.
- **De genre, d’origine, de territoire** : elles croisent les précédentes.

## Revenu, niveau de vie, unités de consommation
Le **revenu disponible** d’un ménage est ce qui reste après impôts et prestations. Pour comparer des ménages de tailles différentes, on calcule le **niveau de vie** : revenu disponible ÷ nombre d’**unités de consommation (UC)**. L’échelle de l’OCDE modifiée, utilisée par l’INSEE, compte 1 UC pour le premier adulte, 0,5 UC pour chaque autre personne de 14 ans ou plus et 0,3 UC pour chaque enfant de moins de 14 ans.

Exemple fictif : un couple avec deux enfants de moins de 14 ans, revenu disponible de 3 900 euros par mois.
- UC = 1 + 0,5 + 0,3 + 0,3 = **2,1**.
- Niveau de vie = 3 900 ÷ 2,1 ≈ **1 857 euros** par mois et par UC.

## Mesurer les inégalités
| Indicateur | Définition |
| Rapport interdécile D9 ÷ D1 | Compare le seuil des 10 % les plus aisés à celui des 10 % les plus modestes |
| Coefficient de Gini | De 0 (égalité parfaite) à 1 (inégalité maximale) |
| Part des revenus des 10 % les plus riches | Concentration en haut |
| Taux de pauvreté | Part de la population sous le seuil de pauvreté |

## La pauvreté monétaire
En France et en Europe, le **seuil de pauvreté** est fixé à **60 % du niveau de vie médian** (le seuil à 50 % est aussi publié). Le **taux de pauvreté** est la part de la population dont le niveau de vie est inférieur à ce seuil.

Exemple fictif : si le niveau de vie médian est de 1 900 euros, le seuil à 60 % est 1 900 × 0,6 = **1 140 euros**. Une personne dont le niveau de vie est 1 100 euros est **pauvre** au sens monétaire. Le seuil est **relatif** : il dépend de la distribution, il n’est pas un minimum absolu.

## Les inégalités se cumulent
Dubet (*Les inégalités multiples*, 2000) insiste sur le fait que les inégalités se multiplient et se croisent : on est inégal selon plusieurs dimensions, et la **conscience** d’être inégal se joue dans des comparaisons proches. Piketty (*Le Capital au XXIe siècle*, 2013) souligne le rôle du patrimoine et de son accumulation.

## Quelle égalité ? Quelle justice ?
- **Égalité des droits** : les mêmes droits pour tous.
- **Égalité des chances** : les positions sont accessibles à tous selon le mérite, en corrigeant l’origine sociale.
- **Égalité des situations** : on réduit l’écart entre les positions elles-mêmes.
François Dubet (*Les places et les chances*, 2010) distingue la réduction des écarts entre les **places** de l’égalité des **chances** d’y accéder. **John Rawls** (*Théorie de la justice*, 1971) admet des inégalités seulement si elles profitent aux plus défavorisés (**principe de différence**).

> Les inégalités ne sont pas seulement affaire de revenu : elles se cumulent et se mesurent avec des indicateurs précis.

!> L’erreur classique : confondre revenu et niveau de vie, ou croire que le seuil de pauvreté est une somme fixe. Il est relatif à la distribution des niveaux de vie.

## Cas pratique
*Exemple fictif.* Une mère seule avec un enfant de 10 ans a un revenu disponible de 1 560 euros par mois. Le niveau de vie médian est de 1 900 euros.

*Analyse.* UC = 1 + 0,3 = 1,3. Niveau de vie = 1 560 ÷ 1,3 = **1 200 euros**. Seuil de pauvreté = 60 % de 1 900 = 1 140 euros. Elle se situe au-dessus du seuil (1 200 > 1 140), donc n’est pas pauvre au sens monétaire, bien que proche du seuil.

*Conclusion.* On compare toujours le niveau de vie par UC au seuil, jamais le revenu brut du ménage.`,
          },
          questions: [
            ['Que mesure le niveau de vie ?', ['Le revenu disponible ramené au nombre d’unités de consommation', 'Le salaire brut', 'Le patrimoine total', 'Le prix du logement'], 0, 'Il permet de comparer des ménages de tailles différentes.'],
            ['Combien d’unités de consommation compte un enfant de moins de 14 ans dans l’échelle de l’OCDE modifiée ?', ['0,3', '0,5', '1', '0,1'], 0, 'L’enfant de moins de 14 ans compte 0,3 UC.'],
            ['Combien d’UC compte un couple sans enfant ?', ['1,5', '2', '1', '1,3'], 0, '1 pour le premier adulte plus 0,5 pour le second.'],
            ['Un couple avec deux enfants de moins de 14 ans compte combien d’UC ?', ['2,1', '2,5', '3', '1,8'], 0, '1 + 0,5 + 0,3 + 0,3 = 2,1.'],
            ['À quelle fraction du niveau de vie médian le seuil de pauvreté européen est-il fixé le plus couramment ?', ['60 %', '30 %', '80 %', '100 %'], 0, 'Le seuil à 60 % est la référence ; celui à 50 % est aussi publié.'],
            ['Avec un niveau de vie médian de 2 000 euros, quel est le seuil de pauvreté à 60 % ?', ['1 200 euros', '1 000 euros', '1 400 euros', '1 600 euros'], 0, '2 000 × 0,6 = 1 200 euros.'],
            ['Une personne a un niveau de vie de 1 150 euros et le seuil est de 1 200 euros. Elle est…', ['Pauvre au sens monétaire', 'Non pauvre', 'Riche', 'Hors champ'], 0, 'Son niveau de vie est inférieur au seuil.'],
            ['Un ménage d’un adulte et d’un enfant de 8 ans a 1 300 euros de revenu disponible. Quel est son niveau de vie ?', ['1 000 euros', '1 300 euros', '650 euros', '1 690 euros'], 0, '1 300 ÷ 1,3 = 1 000 euros.'],
            ['Le coefficient de Gini est égal à 0 lorsque…', ['Tous les individus ont le même revenu', 'Un seul individu a tout le revenu', 'Le revenu est nul', 'Il n’y a pas d’impôts'], 0, 'Égalité parfaite.'],
            ['Qui a écrit Le Capital au XXIe siècle (2013) ?', ['Thomas Piketty', 'François Dubet', 'John Rawls', 'Pierre Bourdieu'], 0, 'Piketty y étudie notamment l’accumulation du patrimoine.'],
            ['Le seuil de pauvreté monétaire est absolu : il ne change jamais.', ['Vrai', 'Faux'], 1, 'Il est relatif : il est fixé à une part du niveau de vie médian.'],
            ['Quel principe de Rawls admet des inégalités si elles profitent aux plus défavorisés ?', ['Le principe de différence', 'Le principe de précaution', 'Le principe de subsidiarité', 'Le principe d’incertitude'], 0, 'Rawls l’énonce dans sa Théorie de la justice (1971).'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La mobilité sociale',
          axe: 'Classes, inégalités et mobilité sociale — 1re année',
          lecon: {
            titre: 'Tables de mobilité : destinée, recrutement et fluidité',
            cours: `La **mobilité sociale** désigne le changement de position sociale d’un individu, par rapport à ses parents ou au cours de sa vie. Elle mesure l’ouverture d’une société : quelle part des positions est héritée, quelle part est acquise ?

## Deux types de mobilité
- **Intergénérationnelle** : on compare la position sociale d’une personne à celle de ses parents (par exemple fils d’ouvrier devenu cadre).
- **Intragénérationnelle** : on compare la position d’une personne à différents moments de sa carrière.

On parle de mobilité **ascendante** (vers une position plus élevée), **descendante** (déclassement) ou d’**immobilité** (reproduction). Pitirim Sorokin a introduit l’étude systématique de la mobilité dans *Social Mobility* (1927).

## La table de mobilité
La **table de mobilité** croise l’origine sociale (en lignes) et la position actuelle (en colonnes).

Exemple fictif : 1 000 hommes, deux grandes catégories.
| Origine | Cadre | Employé ou ouvrier | Total |
| Père cadre | 200 | 100 | 300 |
| Père employé ou ouvrier | 140 | 560 | 700 |
| Total | 340 | 660 | 1 000 |

### Table de destinée (pourcentages en ligne)
Elle répond à : « Que deviennent les enfants d’une origine donnée ? »
- Fils de cadres devenus cadres : 200 ÷ 300 × 100 = **66,7 %**.
- Fils d’employés ou d’ouvriers devenus cadres : 140 ÷ 700 × 100 = **20 %**.

### Table de recrutement (pourcentages en colonne)
Elle répond à : « D’où viennent les membres d’une position donnée ? »
- Parmi les cadres, la part de fils de cadres : 200 ÷ 340 × 100 = **58,8 %**.
- Parmi les cadres, la part de fils d’employés ou d’ouvriers : 140 ÷ 340 × 100 = **41,2 %**.

### Taux de mobilité
- Mobilité totale : (100 + 140) ÷ 1 000 = **24 %** ; immobilité : 760 ÷ 1 000 = **76 %**.
- Mobilité ascendante : 140 ÷ 1 000 = 14 % ; descendante : 100 ÷ 1 000 = 10 %.

## Mobilité structurelle et fluidité
La **mobilité observée** a deux composantes :
- la **mobilité structurelle**, qui résulte du changement des structures : en France, le déclin du nombre d’agriculteurs et d’ouvriers et la hausse du nombre de cadres et de professions intermédiaires ont créé des places nouvelles en haut de la hiérarchie ;
- la **mobilité nette** (ou **fluidité sociale**), qui mesure l’égalité des chances d’accès aux positions une fois les effets de structure neutralisés. On l’estime avec des **rapports de chances** (*odds ratios*), notamment dans les travaux de **John Goldthorpe** ; en France, Louis-André Vallet a étudié la fluidité sociale.

L’enquête **Formation et qualification professionnelle (FQP)** de l’INSEE, réalisée à intervalles réguliers depuis 1964, est une source majeure pour mesurer la mobilité en France.

## Mobilité et école
L’école joue un rôle ambivalent : elle favorise la mobilité par le diplôme, mais reproduit aussi des inégalités d’origine. Bourdieu et Passeron (*Les Héritiers*, 1964) montrent que les étudiants issus de milieux favorisés sont avantagés par leur capital culturel. L’idée de **méritocratie** a été critiquée par Michael Young (*The Rise of the Meritocracy*, 1958), qui l’a présentée comme un régime inégalitaire.

> La mobilité observée ne dit pas à elle seule si une société est ouverte : il faut distinguer ce qui vient du changement des structures et ce qui vient de l’égalité des chances.

!> L’erreur classique : conclure à une société plus ouverte parce que beaucoup de personnes changent de catégorie. Si les emplois de cadres se multiplient, beaucoup deviennent cadres sans que les chances relatives soient égalisées.

## Cas pratique
*Exemple fictif.* Sur le tableau précédent, un journaliste écrit : « 140 enfants d’ouvriers sont devenus cadres, contre 100 enfants de cadres devenus employés ou ouvriers : l’ascenseur social fonctionne. »

*Analyse.* Il compare des effectifs sans tenir compte des tailles d’origine. Les chances relatives s’obtiennent en pourcentages de destinée : 20 % des fils d’employés ou d’ouvriers deviennent cadres, contre 66,7 % des fils de cadres. Le rapport de chances reste très favorable aux enfants de cadres.

*Conclusion.* Il faut lire la table de destinée et raisonner en chances relatives, non en effectifs bruts.`,
          },
          questions: [
            ['Que désigne la mobilité intergénérationnelle ?', ['Le changement de position entre parents et enfants', 'Le changement de poste au sein d’une carrière', 'Le déménagement', 'La mobilité géographique'], 0, 'On compare la position de l’enfant à celle de ses parents.'],
            ['Que désigne la mobilité intragénérationnelle ?', ['Le changement de position au cours de la carrière d’un individu', 'Le changement entre deux générations', 'La migration', 'Le changement de classe d’âge'], 0, 'On compare différentes positions d’une même personne.'],
            ['Dans une table de mobilité, que représentent les lignes en général ?', ['L’origine sociale', 'La position actuelle', 'Le revenu', 'L’âge'], 0, 'Les lignes donnent l’origine, les colonnes la position atteinte.'],
            ['Avec le tableau fictif, quelle est la part de fils de cadres qui sont cadres ?', ['66,7 %', '58,8 %', '20 %', '24 %'], 0, '200 ÷ 300 × 100 = 66,7 %.'],
            ['Avec le tableau fictif, quelle est la part de fils d’employés ou d’ouvriers devenus cadres ?', ['20 %', '14 %', '41,2 %', '66,7 %'], 0, '140 ÷ 700 × 100 = 20 %.'],
            ['Avec le tableau fictif, quelle part des cadres est issue d’un père cadre (table de recrutement) ?', ['58,8 %', '66,7 %', '20 %', '41,2 %'], 0, '200 ÷ 340 × 100 = 58,8 %.'],
            ['Avec le tableau fictif, quel est le taux de mobilité totale ?', ['24 %', '76 %', '14 %', '10 %'], 0, '(100 + 140) ÷ 1 000 = 24 %.'],
            ['Que résume la mobilité structurelle ?', ['L’effet du changement de la structure des emplois', 'L’égalité des chances nette', 'Le mérite individuel', 'Le niveau de diplôme'], 0, 'La hausse du nombre de cadres crée des places en haut sans changer les chances relatives.'],
            ['Quel auteur est associé à l’étude de la fluidité sociale par les rapports de chances ?', ['John Goldthorpe', 'Émile Durkheim', 'Karl Marx', 'Auguste Comte'], 0, 'Goldthorpe a popularisé l’analyse de la fluidité en sociologie de la mobilité.'],
            ['Quelle enquête de l’INSEE sert à mesurer la mobilité sociale en France ?', ['Formation et qualification professionnelle (FQP)', 'Le recensement des entreprises', 'Budget de famille', 'L’enquête Logement'], 0, 'L’enquête FQP est régulièrement réalisée depuis 1964.'],
            ['Si les emplois de cadres se multiplient, la mobilité observée augmente forcément l’égalité des chances.', ['Vrai', 'Faux'], 1, 'La mobilité peut augmenter sans que les chances relatives changent.'],
            ['Quel ouvrage de 1964 montre l’avantage des étudiants de milieux favorisés ?', ['Les Héritiers', 'La Distinction', 'Le Suicide', 'Street Corner Society'], 0, 'Bourdieu et Passeron y analysent le rôle du capital culturel.'],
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
