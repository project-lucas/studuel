// RESSOURCES HUMAINES ET DROIT SOCIAL — L3 AES (licence d’administration économique et sociale, 3e année).
// Matière `aes-rh-droit-social`, classe « L3 aes ». Les quatre titres de chapitres sont la clé en
// base : un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-rh-droit-social',
  nom: 'Ressources humaines et droit social',

  titreMigration: 'RESSOURCES HUMAINES ET DROIT SOCIAL L3 AES — RUPTURE, RELATIONS COLLECTIVES, RECRUTEMENT ET FORMATION, PAIE (4 chapitres)',

  motif: `Contenu de la matière aes-rh-droit-social de la licence AES,
troisième année (classe « L3 aes »).

Quatre chapitres : la rupture du contrat de travail ; les relations collectives de travail ; le
recrutement et la formation ; la paie. Chaque chapitre : une leçon rédigée au niveau L3, terminée par
un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La rupture du contrat de travail',
          axe: 'Ressources humaines et droit social — 3e année',
          lecon: {
            titre: 'Démission, licenciement, rupture conventionnelle et contentieux',
            cours: `Le **contrat à durée indéterminée (CDI)** peut prendre fin à l’initiative du salarié, de l’employeur ou d’un commun accord. Le Code du travail encadre strictement chaque voie, car la rupture affecte le droit à l’emploi.

## La démission
La **démission** est l’acte par lequel le salarié met fin au contrat. Elle doit résulter d’une **volonté claire et non équivoque** : elle ne se présume pas et ne peut être déduite d’un simple silence. Le salarié effectue en principe un préavis, dont la durée dépend de la convention collective ou des usages. Lorsque la démission est la conséquence de manquements graves de l’employeur, le salarié peut recourir à la **prise d’acte** de la rupture : si les manquements sont établis et suffisamment graves, elle produit les effets d’un licenciement sans cause réelle et sérieuse ; sinon, ceux d’une démission.

## Le licenciement pour motif personnel
Il doit reposer sur une **cause réelle et sérieuse** (article L. 1232-1). Il peut être :
- **disciplinaire**, fondé sur une faute : **faute simple** (cause réelle et sérieuse), **faute grave** (rend impossible le maintien dans l’entreprise : pas de préavis ni d’indemnité de licenciement), **faute lourde** (intention de nuire à l’employeur) ;
- **non disciplinaire** : insuffisance professionnelle, inaptitude physique constatée par le médecin du travail (avec obligation de reclassement), perturbation objective de l’entreprise.

**La procédure** :
1. **convocation à un entretien préalable** par lettre recommandée ou remise en main propre contre décharge ;
2. entretien **au moins cinq jours ouvrables** après la présentation de la lettre (L. 1232-2), avec assistance possible par un salarié de l’entreprise ou un conseiller extérieur ;
3. **notification du licenciement** par lettre recommandée avec accusé de réception, au moins **deux jours ouvrables** après l’entretien (L. 1232-6), avec l’énoncé précis des motifs.
En matière disciplinaire, la sanction intervient dans le **mois** qui suit l’entretien (L. 1332-2), et les faits fautifs se prescrivent par **deux mois** à compter de leur connaissance par l’employeur (L. 1332-4).

## Le licenciement pour motif économique
Il est prononcé pour une cause non inhérente à la personne du salarié, résultant de **difficultés économiques**, de **mutations technologiques**, d’une **réorganisation** nécessaire à la sauvegarde de la compétitivité ou d’une **cessation d’activité** (L. 1233-3). L’employeur doit **rechercher le reclassement** du salarié, respecter des **critères d’ordre des licenciements** et consulter le comité social et économique.

## Les indemnités
| Élément | Règle |
| **Préavis** (L. 1234-1) | Un mois de 6 mois à moins de 2 ans d’ancienneté ; deux mois à partir de 2 ans (sauf convention plus favorable) |
| **Indemnité légale de licenciement** (L. 1234-9) | Ancienneté d’au moins 8 mois ; **un quart de mois de salaire par année** jusqu’à 10 ans, **un tiers de mois** par année au-delà |
| **Indemnité compensatrice de congés payés** | Pour les congés non pris |
| **Dommages et intérêts** (L. 1235-3) | Si licenciement sans cause réelle et sérieuse : barème encadrant le montant selon l’ancienneté (jusqu’à 20 mois de salaire) |

## La rupture conventionnelle
Elle résulte d’une **convention de rupture** signée par l’employeur et le salarié après un ou plusieurs entretiens (L. 1237-11). Elle suit un **délai de rétractation de quinze jours calendaires**, puis une **homologation** de l’administration (délai d’instruction de quinze jours ouvrables). L’indemnité spécifique ne peut être inférieure à l’indemnité légale de licenciement.

## Le contentieux
Le **conseil de prud’hommes** est compétent. Le délai pour contester la rupture du contrat est de **douze mois** à compter de sa notification (L. 1471-1 ; pour la rupture conventionnelle, L. 1237-14).

> Retenir : un licenciement exige une cause réelle et sérieuse et une procédure ; la rupture conventionnelle suppose un accord libre et une homologation.

!> L’erreur classique : croire que la faute grave donne droit à un préavis. Elle prive le salarié de préavis et d’indemnité de licenciement.

## Cas pratique
*Situation.* Un salarié de 7 ans d’ancienneté, payé 2 400 euros brut par mois, est licencié pour insuffisance professionnelle.

*Analyse.* Il s’agit d’un licenciement non disciplinaire : le préavis est de deux mois (ancienneté de plus de 2 ans). Indemnité légale : 1/4 × 2 400 × 7 = **4 200 euros**. Si l’employeur n’établit pas l’insuffisance, le juge peut allouer des dommages et intérêts dans les limites du barème.

*Conclusion.* Le salarié a droit à deux mois de préavis et à 4 200 euros d’indemnité légale.`,
          },
          questions: [
            ['Quelle condition doit remplir une démission ?', ['Une volonté claire et non équivoque', 'Une homologation de l’administration', 'L’accord du juge', 'Un préavis de six mois'], 0, 'La démission ne se présume pas.'],
            ['Quelle cause doit justifier un licenciement pour motif personnel (article L. 1232-1) ?', ['Une cause réelle et sérieuse', 'Une cause quelconque', 'La seule volonté de l’employeur', 'Une décision du comité d’entreprise'], 0, 'Le licenciement sans cause réelle et sérieuse est sanctionné.'],
            ['Quelle faute prive le salarié de préavis et d’indemnité de licenciement ?', ['La faute grave', 'La faute simple', 'L’insuffisance de résultats', 'Aucune faute'], 0, 'La faute grave rend impossible le maintien du salarié dans l’entreprise.'],
            ['Qu’est-ce qui caractérise la faute lourde ?', ['L’intention de nuire à l’employeur', 'Un simple retard', 'Un désaccord sur la stratégie', 'Une absence maladie'], 0, 'C’est la forme la plus grave de faute.'],
            ['Quel délai minimal sépare la présentation de la convocation et l’entretien préalable ?', ['Deux jours ouvrables', 'Cinq jours ouvrables', 'Quinze jours', 'Un mois'], 1, 'L’article L. 1232-2 impose cinq jours ouvrables.'],
            ['Quel délai minimal sépare l’entretien préalable de la notification du licenciement ?', ['Aucun délai', 'Deux jours ouvrables', 'Cinq jours ouvrables', 'Un mois'], 1, 'L’article L. 1232-6 fixe un délai de deux jours ouvrables.'],
            ['Un employeur découvre une faute le 1er mars. Dans quel délai doit-il engager des poursuites disciplinaires ?', ['Quinze jours', 'Deux mois', 'Six mois', 'Deux ans'], 1, 'L’article L. 1332-4 pose une prescription de deux mois des faits fautifs.'],
            ['Quelle est la durée du préavis légal d’un salarié licencié avec 3 ans d’ancienneté (sans convention plus favorable) ?', ['Un mois', 'Deux mois', 'Trois mois', 'Aucun préavis'], 1, 'À partir de deux ans d’ancienneté, le préavis est de deux mois.'],
            ['Quel est le montant de l’indemnité légale pour 8 ans d’ancienneté et 3 000 euros de salaire de référence ?', ['3 000 euros', '6 000 euros', '8 000 euros', '24 000 euros'], 1, '1/4 × 3 000 × 8 = 6 000 euros.'],
            ['Salaire de référence de 3 000 euros, ancienneté de 12 ans. Quelle est l’indemnité légale de licenciement ?', ['9 000 euros', '9 500 euros', '12 000 euros', '10 000 euros'], 1, '10 ans à 1/4 : 7 500 ; 2 ans à 1/3 : 2 000 ; total 9 500 euros.'],
            ['Quel est le délai de rétractation de la rupture conventionnelle ?', ['Quinze jours calendaires', 'Quarante-huit heures', 'Un mois', 'Trois mois'], 0, 'Chaque partie peut se rétracter pendant quinze jours calendaires.'],
            ['Quel est le délai pour contester la rupture du contrat de travail devant le conseil de prud’hommes ?', ['Trois mois', 'Six mois', 'Douze mois', 'Cinq ans'], 2, 'L’article L. 1471-1 prévoit douze mois à compter de la notification.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les relations collectives de travail',
          axe: 'Ressources humaines et droit social — 3e année',
          lecon: {
            titre: 'CSE, syndicats, négociation collective et grève',
            cours: `Le **droit des relations collectives** organise la représentation des salariés, la négociation entre partenaires sociaux et les conflits collectifs. Il repose sur le Préambule de 1946 : tout travailleur participe, par l’intermédiaire de ses délégués, à la détermination collective des conditions de travail ; le droit de grève s’exerce dans le cadre des lois qui le réglementent.

## Le comité social et économique (CSE)
Le **CSE**, instauré par les ordonnances de 2017, remplace les délégués du personnel, le comité d’entreprise et le CHSCT. Il est obligatoire dans les entreprises d’**au moins 11 salariés**, effectif atteint pendant **douze mois consécutifs**. Il est composé de l’**employeur** (président) et d’une **délégation du personnel élue** pour quatre ans au plus (mandats successifs limités à trois en principe).
| Effectif | Attributions principales |
| **11 à 49 salariés** | Présenter les réclamations individuelles et collectives, promouvoir la santé et la sécurité |
| **50 salariés et plus** | Les précédentes, plus les **attributions économiques** : information et consultation sur la marche de l’entreprise (orientations stratégiques, situation économique et financière, politique sociale) |

Une **commission santé, sécurité et conditions de travail** (CSSCT) est obligatoire dans les entreprises d’**au moins 300 salariés**. Les élections ont un premier tour réservé aux listes présentées par les organisations syndicales ; si le **quorum** de la moitié des inscrits n’est pas atteint, un second tour est ouvert aux candidatures libres.

## Les syndicats
Pour être **représentatif** (loi du 20 août 2008), un syndicat doit respecter les valeurs républicaines, être indépendant, transparent financièrement, avoir deux ans d’ancienneté au moins, une influence réelle et une **audience** d’au moins **10 %** des suffrages exprimés au premier tour des élections du CSE dans l’entreprise (**8 %** au niveau de la branche et au niveau national interprofessionnel). Un syndicat représentatif peut désigner un **délégué syndical** dans les entreprises d’au moins **50 salariés**, qui négocie les accords collectifs.

## La négociation collective
Les accords s’articulent entre **niveaux** : interprofessionnel, branche, entreprise. L’accord de branche peut être **étendu** par arrêté du ministre du Travail ; les ordonnances de 2017 ont donné la **primauté à l’accord d’entreprise** dans de nombreux domaines. Un **accord d’entreprise** n’est valable que s’il est signé par des syndicats représentatifs ayant recueilli **plus de 50 %** des suffrages exprimés au premier tour des élections. Si les signataires dépassent **30 %** sans atteindre 50 %, ils peuvent demander une **consultation des salariés** : l’accord est valable s’il est approuvé à la majorité des suffrages exprimés. Dans les entreprises dotées de délégués syndicaux, une **négociation annuelle obligatoire** porte sur la rémunération, le temps de travail et le partage de la valeur ajoutée.

## La grève
La **grève** est la cessation collective et concertée du travail en vue d’appuyer des revendications professionnelles. Le droit de grève est reconnu par le Préambule de 1946. Dans le secteur privé, aucun préavis n’est exigé ; dans les services publics, un **préavis de cinq jours** est obligatoire. La grève **suspend** le contrat de travail (pas de rémunération) sans le rompre. Un licenciement prononcé pour fait de grève est **nul**, sauf **faute lourde** du salarié.

> Retenir : le CSE représente l’ensemble du personnel, les syndicats négocient les accords, et la validité d’un accord d’entreprise dépend du seuil de 50 % des suffrages.

!> L’erreur classique : croire qu’un salarié gréviste est en rupture de contrat. La grève suspend seulement le contrat de travail.

## Cas pratique
*Situation.* Dans une entreprise de 120 salariés, trois syndicats ont obtenu au premier tour des élections du CSE 35 % (A), 20 % (B) et 8 % (C) des suffrages. Une direction signe un accord avec A seul.

*Analyse.* Le CSE est obligatoire (au moins 11 salariés) et dispose des attributions économiques (au moins 50 salariés). C n’est pas représentatif (moins de 10 %). L’accord signé par A seul ne recueille que 35 % : il n’est pas majoritaire. Toutefois, A dépasse 30 % : il peut demander une consultation des salariés, qui validerait l’accord à la majorité. Une signature de A et B réunirait 55 % et rendrait l’accord valable sans consultation.

*Conclusion.* L’accord avec A seul n’est valable qu’après approbation à la majorité des salariés.`,
          },
          questions: [
            ['À partir de quel effectif le comité social et économique est-il obligatoire ?', ['5 salariés', '11 salariés', '50 salariés', '300 salariés'], 1, 'Le CSE est obligatoire pour au moins 11 salariés pendant douze mois consécutifs.'],
            ['Que remplace le CSE ?', ['Les délégués du personnel, le comité d’entreprise et le CHSCT', 'Les syndicats', 'Le conseil de prud’hommes', 'L’inspection du travail'], 0, 'Les ordonnances de 2017 ont fusionné ces trois instances.'],
            ['À partir de quel effectif le CSE a-t-il des attributions économiques ?', ['11 salariés', '25 salariés', '50 salariés', '300 salariés'], 2, 'Dès 50 salariés, il est informé et consulté sur la marche de l’entreprise.'],
            ['À partir de quel effectif une CSSCT est-elle obligatoire ?', ['50 salariés', '100 salariés', '300 salariés', '1 000 salariés'], 2, 'Dans les entreprises d’au moins 300 salariés.'],
            ['Quelle est la durée maximale du mandat d’un élu du CSE ?', ['Deux ans', 'Quatre ans', 'Six ans', 'Dix ans'], 1, 'Quatre ans au plus, selon l’accord, entre deux et quatre ans.'],
            ['Quelle audience minimale faut-il à un syndicat pour être représentatif dans l’entreprise ?', ['5 %', '8 %', '10 %', '30 %'], 2, 'Au moins 10 % des suffrages exprimés au premier tour (8 % en branche).'],
            ['À partir de quel effectif un syndicat représentatif peut-il désigner un délégué syndical ?', ['11 salariés', '25 salariés', '50 salariés', '300 salariés'], 2, 'Le délégué syndical est le négociateur des accords d’entreprise.'],
            ['Quelle règle de signature s’applique à un accord d’entreprise ?', ['Signature par des syndicats représentatifs ayant plus de 50 % des suffrages', 'Signature du seul employeur', 'Signature de tous les salariés', 'Signature du maire'], 0, 'C’est la règle de l’accord majoritaire.'],
            ['Des syndicats signataires pèsent 40 % des suffrages. Que peuvent-ils faire ?', ['Demander une consultation des salariés pour valider l’accord', 'Rien du tout', 'Faire appliquer l’accord sans condition', 'Saisir le Conseil constitutionnel'], 0, 'Entre 30 % et 50 %, une consultation à la majorité peut valider l’accord.'],
            ['Quel préavis s’applique à une grève dans un service public ?', ['Aucun', 'Cinq jours', 'Un mois', 'Trois mois'], 1, 'Le préavis de cinq jours est obligatoire dans les services publics.'],
            ['Que devient le contrat de travail d’un salarié gréviste ?', ['Il est suspendu', 'Il est rompu', 'Il est annulé', 'Il continue sans changement'], 0, 'Le salarié n’est pas payé pendant la grève.'],
            ['Un salarié est licencié pour avoir fait grève, sans faute lourde. Le licenciement est…', ['Nul', 'Régulier', 'Réputé justifié', 'Soumis à l’accord du maire'], 0, 'Seule la faute lourde peut justifier un licenciement d’un gréviste.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le recrutement et la formation',
          axe: 'Ressources humaines et droit social — 3e année',
          lecon: {
            titre: 'Recruter sans discriminer, contrats et formation professionnelle',
            cours: `Le **recrutement** consiste à identifier un besoin, attirer des candidats, les sélectionner et contractualiser l’embauche, dans le respect de règles qui protègent contre la discrimination. La **formation** maintient et développe l’employabilité des salariés.

## Les étapes du recrutement
1. **Définition du besoin** et **fiche de poste** (missions, compétences, conditions) ;
2. **diffusion de l’offre** (interne, annonces, réseaux, partenaires) ;
3. **sélection** : tri des candidatures, entretiens, tests ;
4. **décision** et **embauche** : promesse d’embauche, contrat, **déclaration préalable à l’embauche (DPAE)** adressée à l’URSSAF au plus tôt huit jours avant l’embauche.

Les informations demandées doivent avoir pour seule finalité d’**apprécier la capacité à occuper l’emploi** et présenter un lien direct avec lui (L. 1221-6). Le candidat doit être informé des méthodes d’évaluation (L. 1221-8) et ses données sont protégées par le RGPD.

## La non-discrimination
L’article L. 1132-1 interdit d’écarter une personne d’une procédure de recrutement en raison de critères prohibés : origine, sexe, mœurs, orientation sexuelle, âge, situation de famille, grossesse, appartenance ou non à une ethnie, une nation ou une prétendue race, opinions politiques, activités syndicales, convictions religieuses, apparence physique, nom de famille, lieu de résidence, état de santé, handicap, etc. La discrimination est un délit puni de **trois ans d’emprisonnement et 45 000 euros d’amende** (articles 225-1 et 225-2 du Code pénal). Une différence de traitement peut être admise si elle répond à une **exigence professionnelle essentielle et déterminante**.

## Les contrats
| Contrat | Règles essentielles |
| **CDI** | Forme normale de la relation de travail (L. 1221-2) |
| **CDD** | Ne peut avoir pour objet de pourvoir durablement un emploi lié à l’activité normale de l’entreprise (L. 1242-1) ; **cas de recours limités** (remplacement, accroissement temporaire d’activité, emplois saisonniers…) ; **écrit obligatoire** ; durée maximale de **18 mois** renouvellements compris, en principe ; **indemnité de fin de contrat de 10 %** de la rémunération brute totale (L. 1243-8) |
| **Intérim** | Trois parties : salarié, entreprise de travail temporaire, entreprise utilisatrice |

La **période d’essai** en CDI dure au plus **2 mois** (ouvriers et employés), **3 mois** (agents de maîtrise et techniciens) et **4 mois** (cadres) ; elle est renouvelable une fois si un accord de branche le permet et si le contrat le prévoit (L. 1221-19 et suivants). En CDD, elle est d’un jour par semaine dans la limite de **deux semaines** pour un contrat d’au plus six mois, et d’un mois au-delà (L. 1242-10).

## La formation professionnelle
- **Obligation d’adaptation** : l’employeur assure l’adaptation des salariés à leur poste et veille au maintien de leur capacité à occuper un emploi (L. 6321-1).
- **Plan de développement des compétences** : actions de formation décidées par l’employeur.
- **Compte personnel de formation (CPF)** : droit individuel, alimenté en euros (500 euros par an dans la limite de 5 000 euros ; 800 euros par an et 8 000 euros pour les salariés peu qualifiés), mobilisable à l’initiative du salarié.
- **Entretien professionnel** tous les **deux ans**, et **état des lieux récapitulatif tous les six ans** (L. 6315-1).
- **Alternance** : **contrat d’apprentissage** et **contrat de professionnalisation**.
- **Validation des acquis de l’expérience (VAE)** : obtenir une certification sur la base de l’expérience.
- **Financement** : contribution des employeurs, collectée par l’URSSAF et répartie entre les opérateurs de compétences (OPCO), France compétences et les régions.

> Retenir : on recrute sur des critères objectifs liés à l’emploi, par un contrat adapté, et l’employeur doit contribuer au maintien de l’employabilité par la formation.

!> L’erreur classique : conclure un CDD pour pourvoir durablement un emploi permanent. Le contrat est alors requalifié en CDI.

## Cas pratique
*Situation.* Une entreprise recrute en CDD de six mois pour un surcroît d’activité. La rémunération brute totale versée est de 12 000 euros.

*Analyse.* Le CDD est un cas de recours valable (accroissement temporaire d’activité), avec un écrit. L’indemnité de fin de contrat est de 10 % × 12 000 = **1 200 euros**, sauf si le contrat est suivi d’un CDI (elle n’est alors pas due). La période d’essai du CDD est d’au plus deux semaines (un jour par semaine, contrat d’au plus six mois). Si l’employeur avait embauché un technicien en CDI, la période d’essai aurait été de trois mois au plus.

*Conclusion.* Une indemnité de fin de contrat de 1 200 euros est due, sauf si le salarié est embauché ensuite en CDI.`,
          },
          questions: [
            ['Que doit viser toute information demandée à un candidat (L. 1221-6) ?', ['Apprécier sa capacité à occuper l’emploi', 'Connaître sa vie privée', 'Vérifier ses opinions', 'Préparer un fichier commercial'], 0, 'Les informations doivent être en lien direct avec l’emploi.'],
            ['À qui adresse-t-on la DPAE ?', ['L’URSSAF', 'Le tribunal judiciaire', 'Le CSE', 'La mairie'], 0, 'La déclaration préalable à l’embauche se fait auprès de l’URSSAF.'],
            ['Quelle sanction pénale vise la discrimination à l’embauche ?', ['Trois ans d’emprisonnement et 45 000 euros d’amende', 'Un simple avertissement', 'Six mois et 3 000 euros', 'Aucune sanction pénale'], 0, 'Articles 225-1 et 225-2 du Code pénal.'],
            ['Quelle est la forme normale de la relation de travail ?', ['Le CDI', 'Le CDD', 'L’intérim', 'Le contrat saisonnier'], 0, 'L’article L. 1221-2 pose le CDI comme règle.'],
            ['Quelle durée maximale en principe pour un CDD, renouvellements compris ?', ['6 mois', '12 mois', '18 mois', '36 mois'], 2, 'La durée maximale est de dix-huit mois, sous réserve d’exceptions.'],
            ['Que doit prévoir obligatoirement un CDD ?', ['Un écrit', 'Une clause de non-concurrence', 'L’accord du CSE', 'Un préavis de trois mois'], 0, 'À défaut d’écrit, le CDD est réputé conclu pour une durée indéterminée.'],
            ['Quelle est l’indemnité de fin de contrat d’un CDD en principe ?', ['10 % de la rémunération brute totale', '1 % de la rémunération', '25 % du salaire', 'Un mois de salaire'], 0, 'Elle compense la précarité de la situation.'],
            ['CDD de 6 mois, rémunération brute totale de 9 000 euros. Quelle est l’indemnité de fin de contrat ?', ['90 euros', '900 euros', '9 000 euros', '4 500 euros'], 1, '10 % de 9 000 = 900 euros.'],
            ['Quelle est la durée maximale de la période d’essai d’un cadre en CDI (avant renouvellement) ?', ['2 mois', '3 mois', '4 mois', '8 mois'], 2, 'Ouvriers et employés : 2 mois ; agents de maîtrise et techniciens : 3 mois ; cadres : 4 mois.'],
            ['Quelle est la périodicité de l’entretien professionnel ?', ['Tous les ans', 'Tous les deux ans', 'Tous les cinq ans', 'Une seule fois'], 1, 'L’entretien a lieu tous les deux ans, et un état des lieux tous les six ans.'],
            ['Que désigne le CPF ?', ['Un droit individuel à la formation alimenté en euros', 'Un contrat de travail', 'Un plan de licenciement', 'Une taxe'], 0, 'Le compte personnel de formation est mobilisé à l’initiative du salarié.'],
            ['Que permet la validation des acquis de l’expérience ?', ['Obtenir une certification grâce à son expérience', 'Éviter tout préavis', 'Passer en CDI automatiquement', 'Percevoir le CPF d’un autre salarié'], 0, 'La VAE reconnaît officiellement des compétences acquises par l’expérience.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'La paie',
          axe: 'Ressources humaines et droit social — 3e année',
          lecon: {
            titre: 'Bulletin de paie, cotisations, net à payer et coût employeur',
            cours: `La **paie** est l’ensemble des opérations qui permettent de déterminer et de verser la rémunération des salariés, en appliquant le droit du travail, les accords collectifs et les règles de la protection sociale.

## Le bulletin de paie
L’employeur remet un **bulletin de paie** à chaque versement (article L. 3243-2). Il est obligatoire et comporte des mentions précisées par le Code du travail : identité de l’employeur et du salarié, convention collective, période, **rémunération brute**, **cotisations salariales et patronales**, **net à payer**. L’employeur doit en **conserver un double pendant cinq ans** ; le salarié le garde sans limite de durée. Depuis 1978, la **mensualisation** lisse la paie : un salarié à 35 heures hebdomadaires est payé sur la base de **151,67 heures** par mois (35 × 52 / 12). L’action en paiement du salaire se prescrit par **trois ans** (L. 3245-1).

## Du brut au net
**Salaire brut** = salaire de base + heures supplémentaires majorées + primes + avantages en nature.
Les **heures supplémentaires** sont celles accomplies au-delà de 35 heures par semaine ; elles sont majorées de **25 %** pour les huit premières heures et de **50 %** au-delà (L. 3121-36), sauf accord collectif fixant un taux d’au moins 10 %.

**Cotisations sociales** : elles financent la protection sociale. On distingue :
- les cotisations **salariales**, retenues sur le brut (vieillesse, retraite complémentaire AGIRC-ARRCO, etc.) ;
- les cotisations **patronales**, à la charge de l’employeur (maladie, famille, accidents du travail, assurance chômage…).

**CSG et CRDS** : la **CSG** est de 9,2 % dont 6,8 % déductible de l’impôt, et la **CRDS** de 0,5 %. Elles sont calculées sur **98,25 % du salaire brut** (abattement de 1,75 % pour frais professionnels), dans la limite de quatre plafonds annuels de la sécurité sociale.

La séquence des calculs est la suivante :
| Étape | Formule |
| **Net avant impôt** | Brut − cotisations salariales (dont CSG et CRDS) |
| **Net imposable** | Net avant impôt + part de CSG non déductible et CRDS |
| **Prélèvement à la source** | Net imposable × taux personnalisé transmis par l’administration fiscale (depuis 2019) |
| **Net à payer après impôt** | Net avant impôt − prélèvement à la source |
| **Coût total employeur** | Brut + cotisations patronales (− allègements) |

## Les allègements et la déclaration
La **réduction générale des cotisations patronales** (ex « réduction Fillon ») diminue le coût des bas salaires, jusqu’à 1,6 SMIC. Les employeurs transmettent chaque mois les données de paie à la sécurité sociale et à l’administration fiscale par la **déclaration sociale nominative (DSN)**. Le **SMIC**, revalorisé chaque année au minimum, fixe le plancher légal de rémunération horaire.

## Les retenues et la protection du salaire
Le salaire est **partiellement insaisissable** : la part saisissable dépend d’un barème fixé par décret. Les retenues pour sanction pécuniaire sont interdites (L. 1331-2). L’employeur doit verser le salaire à la date convenue, et le retard peut donner lieu à des dommages et intérêts.

> Retenir : brut moins cotisations salariales donne le net avant impôt ; le coût employeur est le brut majoré des cotisations patronales.

!> L’erreur classique : confondre salaire brut et coût pour l’employeur. Le coût employeur inclut les cotisations patronales, qui s’ajoutent au brut.

## Cas pratique
*Situation.* Un salarié a un salaire de base de 2 000 euros, 150 euros de primes et 100 euros d’heures supplémentaires. Pour l’exercice, on suppose (taux fictifs) 22 % de cotisations salariales, un net imposable de 1 800 euros, un taux de prélèvement à la source de 10 % et 40 % de cotisations patronales.

*Analyse.* Brut : 2 000 + 150 + 100 = **2 250 euros**. Cotisations salariales : 22 % × 2 250 = 495 euros. Net avant impôt : 2 250 − 495 = **1 755 euros**. Prélèvement à la source : 10 % × 1 800 = 180 euros. Net à payer : 1 755 − 180 = **1 575 euros**. Cotisations patronales : 40 % × 2 250 = 900 euros ; coût employeur : 2 250 + 900 = **3 150 euros**.

*Conclusion.* Le salarié perçoit 1 575 euros, pour un coût de 3 150 euros pour l’employeur.`,
          },
          questions: [
            ['À quelle fréquence l’employeur doit-il remettre un bulletin de paie ?', ['À chaque paiement du salaire', 'Une fois par an', 'À la demande seulement', 'À la rupture du contrat'], 0, 'L’article L. 3243-2 impose la remise lors de chaque paie.'],
            ['Pendant combien de temps l’employeur doit-il conserver un double du bulletin ?', ['Un an', 'Cinq ans', 'Trente ans', 'Un mois'], 1, 'Le double est conservé cinq ans.'],
            ['Combien d’heures mensuelles correspond à un temps plein à 35 heures par semaine ?', ['140', '151,67', '169', '182'], 1, '35 × 52 / 12 = 151,67 heures.'],
            ['Quelle majoration s’applique aux huit premières heures supplémentaires ?', ['10 %', '25 %', '50 %', '100 %'], 1, 'Elles sont majorées de 25 %, puis de 50 % au-delà.'],
            ['Quelle majoration s’applique aux heures supplémentaires au-delà des huit premières heures supplémentaires de la semaine ?', ['10 %', '25 %', '50 %', '75 %'], 2, 'Le taux légal est de 50 %.'],
            ['Comment obtient-on le net avant impôt ?', ['Brut moins cotisations salariales', 'Brut plus cotisations patronales', 'Brut moins impôt', 'Brut divisé par 12'], 0, 'On retranche les cotisations salariales, CSG et CRDS comprises.'],
            ['Brut de 2 000 euros, cotisations salariales de 440 euros. Quel est le net avant impôt ?', ['1 560 euros', '1 440 euros', '2 440 euros', '1 760 euros'], 0, '2 000 − 440 = 1 560 euros.'],
            ['Quel est le taux de la CRDS ?', ['0,5 %', '2 %', '6,8 %', '9,2 %'], 0, 'La CRDS est de 0,5 %, la CSG de 9,2 %.'],
            ['Sur quelle part du brut la CSG est-elle calculée en principe ?', ['100 %', '98,25 %', '90 %', '75 %'], 1, 'Un abattement de 1,75 % pour frais professionnels s’applique.'],
            ['Comment calcule-t-on le coût total pour l’employeur ?', ['Brut plus cotisations patronales', 'Net à payer plus impôt', 'Brut moins cotisations patronales', 'Net imposable seulement'], 0, 'Les cotisations patronales s’ajoutent au brut.'],
            ['Brut de 2 500 euros et cotisations patronales de 40 %. Quel est le coût employeur ?', ['3 000 euros', '3 500 euros', '4 000 euros', '1 000 euros'], 1, '2 500 + 40 % × 2 500 = 3 500 euros.'],
            ['Quel est le délai de prescription de l’action en paiement du salaire (L. 3245-1) ?', ['Trois ans', 'Six mois', 'Un an', 'Trente ans'], 0, 'L’action se prescrit par trois ans à compter de la date d’exigibilité.'],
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
