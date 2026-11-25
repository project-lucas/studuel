// PHYSIOLOGIE ANIMALE — L2 BIO (licence Sciences de la vie, 2e année).
// Matière `bio-physiologie-animale`, classe « L2 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-physiologie-animale',
  nom: 'Physiologie animale',

  titreMigration: 'PHYSIOLOGIE ANIMALE L2 BIO — NEURONE, ENDOCRINIEN, EXCRÉTION, MUSCLE (4 chapitres)',

  motif: `Contenu de la matière bio-physiologie-animale de la licence Sciences de la vie,
deuxième année (classe « L2 bio »).

Quatre chapitres : le neurone et le potentiel d’action, le système endocrinien, l’excrétion
et l’équilibre hydrique, le muscle et la contraction. Chaque chapitre : une leçon rédigée au niveau L2,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le neurone et le potentiel d’action',
          axe: 'Physiologie animale — 2e année',
          lecon: {
            titre: 'Une cellule excitable : potentiel de repos, potentiel d’action, synapse',
            cours: `Le **neurone** reçoit des signaux par ses **dendrites** et son corps cellulaire, les intègre au niveau du **cône d’implantation** de l’axone, et transmet un message électrique, le **potentiel d’action**, le long de l’**axone** jusqu’aux terminaisons synaptiques. Le message de l’information est codé par la **fréquence** des potentiels d’action, non par leur amplitude.

## Le potentiel de repos
La membrane neuronale est polarisée : l’intérieur est négatif d’environ **−70 mV** par rapport à l’extérieur. Deux facteurs en sont responsables :
- la **pompe Na+/K+-ATPase**, qui établit les gradients (K+ concentré à l’intérieur, Na+ à l’extérieur) ;
- la **perméabilité de repos** de la membrane, bien plus grande pour K+ (canaux de fuite) que pour Na+ : le potentiel de repos est proche du **potentiel d’équilibre du potassium**.

Le **potentiel d’équilibre** d’un ion se calcule avec l’équation de **Nernst** : E = (RT / zF) × ln([ion]ext / [ion]int), soit à 37 °C pour un ion monovalent E ≈ 61,5 × log10([ion]ext / [ion]int) en mV. Avec K+ = 4 mmol/L à l’extérieur et 140 à l’intérieur, EK ≈ −95 mV ; avec Na+ = 145 mmol/L dehors et 12 dedans, ENa ≈ +66 mV. Le potentiel de repos réel résulte de la pondération des perméabilités (équation de **Goldman**).

## Le potentiel d’action
C’est une inversion brève et brutale du potentiel membranaire, en **tout ou rien** :
1. **Dépolarisation** au-delà du **seuil** (environ −55 mV) : les **canaux Na+ voltage-dépendants** s’ouvrent, le Na+ entre (boucle de rétroaction positive), le potentiel monte jusqu’à environ **+30 à +40 mV**, tendant vers ENa.
2. **Repolarisation** : les canaux Na+ s’**inactivent** et les **canaux K+ voltage-dépendants** (plus lents) s’ouvrent : K+ sort.
3. **Hyperpolarisation** transitoire (post-potentiel), puis retour à −70 mV.

Après un potentiel d’action, la **période réfractaire absolue** (canaux Na+ inactivés) interdit tout nouveau potentiel d’action, ce qui garantit une propagation **à sens unique** ; la **période réfractaire relative** exige un stimulus plus fort. Les pompes ne sont pas indispensables pendant un potentiel d’action isolé : les quantités d’ions échangées sont faibles.

Pharmacologie : la **tétrodotoxine (TTX)** du poisson-globe bloque les canaux Na+ voltage-dépendants, le **tétraéthylammonium (TEA)** bloque les canaux K+, les anesthésiques locaux (lidocaïne) bloquent les canaux Na+.

## La propagation
Le potentiel d’action se régénère de proche en proche. La **vitesse** augmente avec le **diamètre** de l’axone et avec la **myéline** (gaine formée par les cellules de Schwann dans le système nerveux périphérique, les oligodendrocytes dans le central). Dans un axone myélinisé, la **conduction saltatoire** saute de nœud de Ranvier en nœud de Ranvier, où les canaux Na+ sont concentrés : jusqu’à environ **100 m/s**, contre environ 1 m/s pour un axone amyélinique fin. La destruction de la myéline dans la **sclérose en plaques** ralentit ou bloque la conduction.

## La synapse chimique
1. Le potentiel d’action arrive à la terminaison : des **canaux Ca2+ voltage-dépendants** s’ouvrent.
2. L’entrée de Ca2+ déclenche la fusion des vésicules synaptiques avec la membrane (complexe SNARE) et la libération du **neurotransmetteur** dans la fente (environ 20 nm).
3. Le neurotransmetteur se lie à des récepteurs postsynaptiques : **ionotropes** (canaux, réponse rapide : récepteur nicotinique, AMPA, NMDA, GABA-A) ou **métabotropes** (protéines G, réponse lente).
4. Le neurotransmetteur est éliminé (recapture, dégradation : acétylcholinestérase pour l’acétylcholine).

Un **PPSE** (potentiel postsynaptique excitateur, par exemple par le glutamate qui ouvre des canaux cationiques) rapproche du seuil ; un **PPSI** (inhibiteur, par le GABA ou la glycine qui ouvrent un canal Cl−) l’éloigne. Le neurone fait la **sommation** spatiale et temporelle de ces potentiels et décharge si le seuil est atteint au cône d’implantation. Le récepteur **NMDA** est bloqué par Mg2+ au potentiel de repos et exige à la fois du glutamate et une dépolarisation : base de la plasticité synaptique et de la mémoire.

> Le potentiel de repos stocke l’énergie sous forme de gradients ; le potentiel d’action la libère en tout ou rien ; la synapse transforme le signal électrique en signal chimique.

!> L’erreur classique : croire qu’un stimulus plus fort donne un potentiel d’action plus grand. L’amplitude est la même (tout ou rien) ; c’est la fréquence qui augmente.

## Cas pratique
*Situation.* Calculer les potentiels d’équilibre de K+ et de Na+ à 37 °C pour K+ : 4 mmol/L dehors, 140 dedans ; Na+ : 145 dehors, 12 dedans. Interpréter le potentiel de repos de −70 mV et le pic du potentiel d’action.

*Analyse.* EK = 61,5 × log10(4 / 140) = 61,5 × (−1,544) ≈ **−95 mV**. ENa = 61,5 × log10(145 / 12) = 61,5 × 1,082 ≈ **+66 mV**. Au repos, le potentiel (−70 mV) est proche de EK mais moins négatif, car la membrane est un peu perméable à Na+. Au pic du potentiel d’action, la perméabilité au Na+ domine : le potentiel tend vers ENa, atteignant environ +30 à +40 mV sans jamais l’égaler (les canaux s’inactivent, les canaux K+ s’ouvrent).

*Conclusion.* Le potentiel d’action est un déplacement du potentiel de EK vers ENa, puis retour : un empoisonnement par la TTX l’empêcherait en bloquant l’entrée de Na+.`,
          },
          questions: [
            ['Quelle valeur approximative a le potentiel de repos d’un neurone ?', ['+70 mV', '0 mV', '−70 mV', '−150 mV'], 2, 'L’intérieur est négatif d’environ 70 mV.'],
            ['Le potentiel de repos est proche du potentiel d’équilibre de quel ion ?', ['Na+', 'K+', 'Ca2+', 'H+'], 1, 'La membrane est bien plus perméable à K+ au repos.'],
            ['Calcul : Na+ à 145 mmol/L dehors, 12 dedans. ENa à 37 °C est environ…', ['−95 mV', '0 mV', '+66 mV', '+150 mV'], 2, '61,5 × log10(145/12) ≈ 61,5 × 1,08 ≈ +66 mV.'],
            ['Calcul : K+ à 4 mmol/L dehors, 140 dedans. EK à 37 °C est environ…', ['−95 mV', '+95 mV', '−12 mV', '−61 mV'], 0, '61,5 × log10(4/140) ≈ 61,5 × (−1,54) ≈ −95 mV.'],
            ['Quel canal est responsable de la phase de dépolarisation du potentiel d’action ?', ['Le canal K+ voltage-dépendant', 'Le canal Na+ voltage-dépendant', 'Le canal Ca2+ de fuite', 'Le canal Cl−'], 1, 'L’entrée de Na+ dépolarise la membrane.'],
            ['Que signifie « tout ou rien » ?', ['L’amplitude du potentiel d’action ne dépend pas de l’intensité du stimulus', 'Le potentiel d’action n’a pas de seuil', 'La vitesse est toujours la même', 'La fréquence est constante'], 0, 'Si le seuil est atteint, l’amplitude est toujours la même ; l’intensité est codée par la fréquence.'],
            ['Pourquoi le potentiel d’action se propage-t-il dans un seul sens ?', ['Les pompes sont orientées', 'La période réfractaire absolue empêche le retour', 'Les dendrites bloquent', 'L’axone est unidirectionnel par structure'], 1, 'Les canaux Na+ derrière le front sont inactivés.'],
            ['Que fait la tétrodotoxine ?', ['Elle bloque les canaux Na+ voltage-dépendants', 'Elle bloque la pompe Na+/K+', 'Elle ouvre les canaux K+', 'Elle détruit la myéline'], 0, 'Sans entrée de Na+, il n’y a plus de potentiel d’action.'],
            ['La conduction saltatoire a lieu…', ['Dans les axones amyéliniques', 'Entre les nœuds de Ranvier des axones myélinisés', 'Dans les dendrites', 'Dans la fente synaptique'], 1, 'Le courant saute d’un nœud à l’autre, ce qui accélère la propagation.'],
            ['Quel événement déclenche la libération de neurotransmetteur à la terminaison ?', ['L’entrée de Ca2+', 'La sortie de K+', 'L’entrée de Cl−', 'La fixation du neurotransmetteur'], 0, 'Les canaux Ca2+ voltage-dépendants s’ouvrent avec la dépolarisation.'],
            ['Quel neurotransmetteur est excitateur dans le cerveau ?', ['Le GABA', 'Le glutamate', 'La glycine', 'Le Mg2+'], 1, 'Le glutamate ouvre des canaux cationiques (AMPA, NMDA) et dépolarise.'],
            ['Quelle propriété du récepteur NMDA le rend sensible à la coïncidence ?', ['Il est bloqué par Mg2+ au repos, levé par la dépolarisation, et exige du glutamate', 'Il est inhibé par la TTX', 'Il est un canal potassique', 'Il ne fonctionne qu’au repos'], 0, 'Il détecte à la fois la libération présynaptique et la dépolarisation postsynaptique.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le système endocrinien',
          axe: 'Physiologie animale — 2e année',
          lecon: {
            titre: 'Hormones, axes de commande et rétrocontrôles',
            cours: `Le **système endocrinien** coordonne l’organisme par des **hormones** : des messagers chimiques sécrétés dans le sang par des glandes endocrines, qui agissent à distance sur des cellules cibles portant le récepteur adapté. Ses effets sont plus lents mais plus durables que ceux du système nerveux.

## Nature des hormones et mode d’action
| Famille | Exemples | Récepteur | Effet |
| Peptides et protéines | Insuline, glucagon, GH, ACTH | Membranaire, seconds messagers ou RTK | Rapide, modification d’activités |
| Amines dérivées de la tyrosine | Adrénaline, noradrénaline | Membranaire (RCPG) | Rapide |
| Stéroïdes | Cortisol, aldostérone, œstradiol, testostérone | Intracellulaire | Lent, changement d’expression des gènes |
| Hormones thyroïdiennes | T3, T4 | Nucléaire | Lent, métabolisme basal |

Les hormones peptidiques sont hydrosolubles et circulent libres ; les stéroïdes et les hormones thyroïdiennes, liposolubles, sont transportés par des protéines porteuses.

## L’axe hypothalamo-hypophysaire
L’**hypothalamus** relie le système nerveux au système endocrinien et commande l’**hypophyse** :
- **Neurohypophyse** (lobe postérieur) : stocke et libère l’**ocytocine** et l’**hormone antidiurétique (ADH, vasopressine)**, produites par des neurones hypothalamiques.
- **Adénohypophyse** (lobe antérieur) : sécrète **GH, prolactine, TSH, ACTH, FSH, LH**, sous le contrôle des hormones hypothalamiques (releasing hormones : CRH, TRH, GnRH, GHRH ; inhibiteurs : somatostatine, dopamine) acheminées par le **système porte hypothalamo-hypophysaire**.

## La régulation par rétrocontrôle
La plupart des axes sont régulés par **rétrocontrôle négatif** : l’hormone terminale freine l’hypothalamus et l’hypophyse.
- **Axe corticotrope** : CRH, puis ACTH, puis **cortisol** (corticosurrénale), qui freine CRH et ACTH. Cortisol : stress, néoglucogenèse, effet anti-inflammatoire.
- **Axe thyréotrope** : TRH, puis TSH, puis **T3/T4** (thyroïde), qui freinent TRH et TSH. La thyroïde capte l’iode et fabrique la **thyroglobuline**, iodée par la thyroperoxydase.
- **Axe gonadotrope** : GnRH, puis LH et FSH, puis hormones sexuelles.
Un rétrocontrôle **positif** est rare : le pic de LH avant l’ovulation en est un exemple (forte élévation d’œstradiol).

## La régulation de la glycémie
La glycémie est maintenue autour de **0,8 à 1,0 g/L** (4,4 à 5,5 mmol/L) à jeun.
- **Insuline** (cellules β des îlots de Langerhans) : abaisse la glycémie (captation par GLUT4 dans le muscle et l’adipocyte, synthèse de glycogène et de lipides).
- **Glucagon** (cellules α) : élève la glycémie (glycogénolyse, néoglucogenèse hépatique).
- Adrénaline, cortisol, GH : hyperglycémiants.
Le **diabète de type 1** est auto-immun (destruction des cellules β, déficit absolu en insuline) ; le **type 2** associe insulinorésistance et défaut de sécrétion.

## Autres glandes
- **Médullosurrénale** : adrénaline et noradrénaline (réponse rapide au stress). **Corticosurrénale** : aldostérone (réabsorption de Na+, système rénine-angiotensine-aldostérone), cortisol, androgènes.
- **Glandes parathyroïdes** : **PTH**, qui élève la calcémie (os, rein, activation de la vitamine D). **Thyroïde** : **calcitonine** (abaisse la calcémie, rôle mineur chez l’humain).
- **Épiphyse** : mélatonine, rythme circadien.

> Une hormone agit quand son récepteur est présent : la même hormone a des effets différents selon la cellule cible.

!> L’erreur classique : croire que TSH est produite par la thyroïde. La TSH vient de l’hypophyse ; la thyroïde sécrète T3 et T4.

## Cas pratique
*Situation.* Un patient fatigué, frileux, prenant du poids a un bilan : T4 libre basse, TSH élevée. Un autre patient maigre et nerveux présente : T4 libre élevée, TSH basse. Un troisième : T4 basse et TSH basse.

*Analyse.* Le premier : la thyroïde sécrète trop peu de T4, l’hypophyse, privée du rétrocontrôle, augmente la TSH : **hypothyroïdie primaire** (atteinte de la thyroïde, par exemple thyroïdite d’Hashimoto). Le deuxième : excès de T4 qui freine la TSH, la maladie est thyroïdienne (par exemple maladie de Basedow, auto-anticorps stimulant le récepteur de la TSH) : **hyperthyroïdie primaire**. Le troisième : T4 basse malgré une TSH basse, l’origine est **hypophysaire ou hypothalamique** (hypothyroïdie centrale).

*Conclusion.* Le dosage couplé TSH et T4 permet de localiser l’atteinte dans l’axe grâce à la logique du rétrocontrôle négatif.`,
          },
          questions: [
            ['Quelles hormones sont libérées par la neurohypophyse ?', ['GH et prolactine', 'Ocytocine et ADH', 'TSH et ACTH', 'FSH et LH'], 1, 'Elles sont synthétisées par des neurones hypothalamiques et libérées dans le lobe postérieur.'],
            ['Comment les hormones de l’hypothalamus atteignent-elles l’adénohypophyse ?', ['Par les nerfs', 'Par le système porte hypothalamo-hypophysaire', 'Par la circulation générale', 'Par le liquide cérébrospinal'], 1, 'Un petit réseau veineux porte les releasing hormones directement à l’hypophyse antérieure.'],
            ['Quelle hormone est sécrétée par la corticosurrénale sous contrôle de l’ACTH ?', ['L’adrénaline', 'Le cortisol', 'L’insuline', 'La PTH'], 1, 'L’axe corticotrope : CRH, ACTH, cortisol.'],
            ['Un patient a une T4 basse et une TSH élevée. Quel est le diagnostic le plus probable ?', ['Hyperthyroïdie primaire', 'Hypothyroïdie primaire', 'Hypothyroïdie centrale', 'Diabète'], 1, 'La thyroïde est défaillante ; l’hypophyse compense en augmentant la TSH.'],
            ['Un patient a une T4 élevée et une TSH basse. Quel est le diagnostic ?', ['Hyperthyroïdie primaire', 'Hypothyroïdie primaire', 'Adénome hypophysaire à TSH', 'Normal'], 0, 'L’excès de T4 freine l’hypophyse : la thyroïde est en cause.'],
            ['Quelle cellule du pancréas sécrète l’insuline ?', ['La cellule α', 'La cellule β', 'La cellule δ', 'L’acinus exocrine'], 1, 'Les cellules β des îlots de Langerhans.'],
            ['Quel effet a le glucagon ?', ['Il abaisse la glycémie', 'Il élève la glycémie', 'Il n’agit pas sur le foie', 'Il stimule la sécrétion d’insuline seulement'], 1, 'Il stimule la glycogénolyse et la néoglucogenèse hépatiques.'],
            ['Quel est le mode d’action d’une hormone stéroïde ?', ['Elle se lie à un récepteur intracellulaire et régule la transcription', 'Elle ouvre un canal ionique', 'Elle active une protéine G', 'Elle est dégradée dans la fente'], 0, 'Étant liposoluble, elle traverse la membrane.'],
            ['Quelle valeur est la glycémie normale à jeun ?', ['0,1 g/L', '0,8 à 1,0 g/L', '2,5 g/L', '5 g/L'], 1, 'Soit 4,4 à 5,5 mmol/L.'],
            ['Quel est le rétrocontrôle caractéristique des axes hormonaux ?', ['Positif', 'Négatif', 'Aucun', 'Cyclique uniquement'], 1, 'L’hormone terminale freine la sécrétion des hormones qui la commandent.'],
            ['Quelle hormone élève la calcémie ?', ['La calcitonine', 'La PTH', 'L’insuline', 'La mélatonine'], 1, 'La PTH agit sur l’os, le rein et la vitamine D.'],
            ['La maladie de Basedow est due à…', ['Des anticorps qui stimulent le récepteur de la TSH', 'Une destruction des cellules β', 'Un excès d’ADH', 'Un déficit en iode'], 0, 'Elle provoque une hyperthyroïdie, avec TSH basse.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’excrétion et l’équilibre hydrique',
          axe: 'Physiologie animale — 2e année',
          lecon: {
            titre: 'Le néphron : filtrer, réabsorber, concentrer',
            cours: `Le **rein** maintient le volume et la composition du milieu intérieur : il élimine les déchets azotés (urée, créatinine), règle l’eau, les ions et le pH, et sécrète des hormones (érythropoïétine, rénine). Chaque rein compte environ un million de **néphrons**, unités fonctionnelles.

## Le néphron
- **Corpuscule rénal** : glomérule (capillaires fenêtrés) et capsule de Bowman : **filtration** du plasma.
- **Tube contourné proximal** : réabsorption massive (environ 65 % du Na+ et de l’eau, 100 % du glucose et des acides aminés dans les conditions normales).
- **Anse de Henlé** : branche descendante perméable à l’eau, branche ascendante épaisse imperméable à l’eau, qui réabsorbe Na+ (cotransporteur Na+-K+-2Cl−, NKCC2).
- **Tube contourné distal** et **canal collecteur** : réabsorption modulée par les hormones, sécrétion de K+ et de H+.

## Les trois processus
1. **Filtration glomérulaire** : due à la pression hydrostatique. Le **débit de filtration glomérulaire (DFG)** est d’environ **125 mL/min**, soit environ 180 L par jour d’ultrafiltrat, alors que la diurèse est d’environ 1,5 L par jour : plus de 99 % de l’eau filtrée est réabsorbée.
2. **Réabsorption tubulaire** : de l’ultrafiltrat vers le sang.
3. **Sécrétion tubulaire** : du sang vers la lumière tubulaire (H+, K+, certains médicaments).
Excrétion = filtration − réabsorption + sécrétion.

## La clairance
La **clairance** d’une substance est le volume de plasma complètement épuré de cette substance par unité de temps : C = (U × V) / P, avec U la concentration urinaire, V le débit urinaire et P la concentration plasmatique. L’**inuline**, filtrée librement, ni réabsorbée ni sécrétée, donne le DFG. La **créatinine** en est une approximation clinique. La **clairance** de l’urée est inférieure au DFG, car l’urée est partiellement réabsorbée. Le **glucose** est entièrement réabsorbé jusqu’au **seuil rénal** (environ 1,8 g/L, soit 10 mmol/L) ; au-delà, il apparaît dans les urines : la **glycosurie** du diabète.

## Concentrer l’urine : le contre-courant
La médullaire rénale est hyperosmotique (jusqu’à environ **1 200 mOsm/L** au fond, contre environ 300 mOsm/L pour le plasma), grâce au **multiplicateur à contre-courant** de l’anse de Henlé et à l’urée. L’**ADH** (hormone antidiurétique) insère des **aquaporines 2** dans la membrane du canal collecteur : l’eau est réabsorbée par osmose vers la médullaire, l’urine devient concentrée (jusqu’à 1 200 mOsm/L). Sans ADH, l’urine est diluée et abondante. L’absence ou la résistance à l’ADH provoque le **diabète insipide** (polyurie importante).

## La régulation hormonale
- **ADH** : déclenchée par une augmentation de l’osmolarité plasmatique (osmorécepteurs hypothalamiques) ou une baisse du volume sanguin.
- **Système rénine-angiotensine-aldostérone (SRAA)** : une baisse de pression ou de Na+ fait libérer la **rénine**, qui conduit à l’**angiotensine II** (vasoconstriction) et à l’**aldostérone** (réabsorption de Na+ et excrétion de K+ dans le tube distal).
- **Peptide natriurétique auriculaire (ANP)** : libéré par l’étirement de l’oreillette, il favorise l’excrétion de Na+ et d’eau.

## Équilibre acido-basique
Le rein sécrète des H+ et régénère le bicarbonate HCO3− : il corrige les acidoses métaboliques, en synergie avec la respiration.

> Le rein ne fait pas que filtrer : sa puissance vient de la réabsorption, réglée par les hormones.

!> L’erreur classique : croire que l’urine se forme par sécrétion. Elle résulte surtout de la filtration, dont plus de 99 % est ensuite réabsorbée ; la sécrétion n’est qu’un complément.

## Cas pratique
*Situation.* Pour mesurer le DFG, on perfuse de l’inuline. Le plasma contient 0,5 mg/mL d’inuline ; l’urine en contient 50 mg/mL, pour un débit urinaire de 1,25 mL/min.

*Analyse.* C = (U × V) / P = (50 × 1,25) / 0,5 = 62,5 / 0,5 = **125 mL/min**.

*Conclusion.* Le DFG de 125 mL/min est normal. L’inuline est un marqueur idéal de filtration puisqu’elle n’est ni réabsorbée ni sécrétée. Un DFG abaissé signe une insuffisance rénale.`,
          },
          questions: [
            ['Quel est le DFG normal d’un adulte ?', ['12,5 mL/min', '125 mL/min', '1,25 L/min', '12,5 L/min'], 1, 'Environ 180 L d’ultrafiltrat par jour.'],
            ['Quelle partie du néphron réabsorbe la majorité de l’eau et du Na+ ?', ['Le tube contourné proximal', 'Le tube distal', 'Le canal collecteur', 'La capsule de Bowman'], 0, 'Environ 65 % de l’eau et du Na+ y sont réabsorbés.'],
            ['Calcul : U = 60 mg/mL, V = 2 mL/min, P = 0,8 mg/mL pour l’inuline. Quel est le DFG ?', ['96 mL/min', '120 mL/min', '150 mL/min', '60 mL/min'], 2, 'C = U × V / P = 60 × 2 / 0,8 = 150 mL/min.'],
            ['Quelle substance sert à mesurer précisément le DFG ?', ['Le glucose', 'L’inuline', 'L’urée', 'L’albumine'], 1, 'Librement filtrée, ni réabsorbée ni sécrétée.'],
            ['Quel est l’effet de l’ADH sur le canal collecteur ?', ['Insertion d’aquaporines 2 et réabsorption d’eau', 'Sécrétion de glucose', 'Fermeture des jonctions serrées', 'Augmentation de la filtration glomérulaire'], 0, 'L’urine devient plus concentrée.'],
            ['Quelle partie de l’anse de Henlé est imperméable à l’eau ?', ['La branche descendante', 'La branche ascendante épaisse', 'Les deux', 'Aucune'], 1, 'Elle réabsorbe le Na+ sans eau, ce qui dilue le liquide tubulaire et concentre la médullaire.'],
            ['Quelle valeur approxime l’osmolarité maximale de l’urine humaine ?', ['300 mOsm/L', '600 mOsm/L', '1 200 mOsm/L', '10 000 mOsm/L'], 2, 'Le fond de la médullaire est à environ 1 200 mOsm/L.'],
            ['Quelle hormone favorise la réabsorption de Na+ dans le tube distal ?', ['L’ANP', 'L’aldostérone', 'L’ADH', 'Le glucagon'], 1, 'L’aldostérone augmente les canaux Na+ et la pompe Na+/K+.'],
            ['La glycosurie apparaît quand…', ['La glycémie dépasse le seuil rénal d’environ 1,8 g/L', 'Le DFG est nul', 'L’ADH est élevée', 'La pression est basse'], 0, 'Les transporteurs SGLT sont saturés.'],
            ['Le diabète insipide est caractérisé par…', ['Une glycosurie', 'Une polyurie d’urine diluée par défaut d’action de l’ADH', 'Une oligurie', 'Une anurie'], 1, 'Sans ADH, l’eau n’est pas réabsorbée dans le canal collecteur.'],
            ['Qu’est-ce que la rénine déclenche ?', ['La cascade angiotensine II puis aldostérone', 'La sécrétion d’ADH', 'La libération d’ANP', 'La filtration seule'], 0, 'Le SRAA augmente la pression et la rétention de Na+.'],
            ['L’ANP a pour effet…', ['De retenir le sodium', 'D’augmenter l’excrétion de Na+ et d’eau', 'D’augmenter la rénine', 'De concentrer l’urine'], 1, 'Libéré par l’étirement de l’oreillette, il diminue le volume sanguin.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Le muscle et la contraction',
          axe: 'Physiologie animale — 2e année',
          lecon: {
            titre: 'Du potentiel d’action au raccourcissement : le muscle strié squelettique',
            cours: `Le **muscle strié squelettique** est formé de **fibres musculaires** : des cellules géantes multinucléées, de 10 à 100 µm de diamètre, remplies de **myofibrilles**. Chaque myofibrille est une chaîne de **sarcomères**, unité contractile.

## Le sarcomère
Le sarcomère, limité par deux **stries Z**, mesure environ **2,0 à 2,2 µm** au repos. Il comprend :
- les **filaments fins** d’**actine** (ancrés aux stries Z), associés à la **tropomyosine** et au complexe de **troponine** (TnC liant le Ca2+, TnI inhibitrice, TnT liée à la tropomyosine) ;
- les **filaments épais** de **myosine II** (têtes de myosine ayant une activité ATPase), ancrés à la ligne M.
Aspect strié : **bande A** (sombre, toute la longueur des filaments épais, constante), **bande I** (claire, filaments fins seuls, raccourcie à la contraction), **zone H** (filaments épais seuls, centre de la bande A, raccourcie à la contraction). Le sarcomère raccourcit sans que les filaments eux-mêmes changent de longueur : c’est la **théorie des filaments glissants** (Huxley, 1954).

## Le couplage excitation-contraction
1. Un motoneurone libère l’**acétylcholine** à la jonction neuromusculaire ; le récepteur nicotinique dépolarise la plaque motrice et génère un potentiel d’action musculaire.
2. Le potentiel d’action se propage dans les **tubules transverses (tubules T)**, qui détectent la dépolarisation par le récepteur aux dihydropyridines (Cav1.1).
3. Celui-ci active le **récepteur de la ryanodine (RyR1)** du **réticulum sarcoplasmique** : le Ca2+ est libéré dans le cytosol (de 10^-7 à environ 10^-5 mol/L).
4. Le Ca2+ se fixe sur la **troponine C** : la tropomyosine se déplace et démasque les sites de liaison de l’actine.
5. À la fin, le **Ca2+** est repompé par la pompe **SERCA** du réticulum sarcoplasmique : relaxation.

## Le cycle des ponts d’union
1. **Fixation** de la tête de myosine, chargée de ADP et Pi, sur l’actine.
2. **Coup de force** : libération de Pi puis de ADP, la tête bascule et fait glisser l’actine vers le centre du sarcomère.
3. **Détachement** : une nouvelle molécule d’**ATP** se fixe à la myosine et la détache de l’actine.
4. **Réarmement** : l’hydrolyse de l’ATP en ADP et Pi remet la tête en position armée.
Sans ATP, les têtes restent attachées : c’est la **rigidité cadavérique** (rigor mortis).

## Sources d’énergie
- **Phosphocréatine** (réserve immédiate, la créatine kinase régénère l’ATP, quelques secondes).
- **Glycolyse anaérobie** (rapide, produit du lactate, quelques dizaines de secondes à quelques minutes).
- **Phosphorylation oxydative** (glucose et acides gras, longue durée).
Les **fibres de type I** (lentes, oxydatives, riches en mitochondries et en myoglobine, résistantes à la fatigue), les **fibres IIa** (rapides, oxydo-glycolytiques) et les **fibres IIx** (rapides, glycolytiques, fatigables) sont réparties selon le muscle et l’entraînement.

## Force et sommation
Une secousse isolée répond à un potentiel d’action. Si les stimulations se rapprochent, les secousses s’additionnent (sommation temporelle) jusqu’au **tétanos** (contraction soutenue). La force dépend du **nombre d’unités motrices** recrutées (unité motrice : un motoneurone et les fibres qu’il innerve) et de la longueur du sarcomère (force maximale vers 2,0 à 2,2 µm, relation longueur-tension).

## Muscle lisse et cardiaque
Le **muscle lisse** n’a pas de sarcomères ; le Ca2+ se lie à la **calmoduline** et active la **kinase de la chaîne légère de la myosine (MLCK)**. Le **muscle cardiaque** est strié mais à contraction involontaire, avec un couplage dépendant d’un influx de Ca2+ extracellulaire (libération de Ca2+ induite par le Ca2+).

> Le muscle convertit l’énergie chimique de l’ATP en force : sans ATP, il ne peut pas se relâcher.

!> L’erreur classique : dire que les filaments raccourcissent. Ils glissent les uns sur les autres : la bande A reste constante, la bande I et la zone H raccourcissent.

## Cas pratique
*Situation.* Une fibre musculaire mesure 3 cm de long, ses sarcomères mesurant 2,5 µm avant la contraction. À la contraction, les sarcomères atteignent 2,0 µm. Combien de sarcomères en série, et de combien la fibre se raccourcit-elle ?

*Analyse.* 3 cm = 30 000 µm ; nombre de sarcomères en série = 30 000 / 2,5 = **12 000**. À 2,0 µm : longueur = 12 000 × 2,0 = 24 000 µm = 2,4 cm. Raccourcissement = 3 − 2,4 = 0,6 cm, soit **20 %**.

*Conclusion.* Le raccourcissement d’un muscle est la somme des raccourcissements de milliers de sarcomères en série ; chaque sarcomère ne se raccourcit que d’environ 20 %, avec des filaments de longueur constante.`,
          },
          questions: [
            ['Quelle protéine lie le Ca2+ et déclenche la contraction du muscle strié ?', ['La calmoduline', 'La troponine C', 'La tropomyosine', 'La myosine'], 1, 'La liaison du Ca2+ à la troponine C déplace la tropomyosine.'],
            ['Quelle bande du sarcomère reste de longueur constante à la contraction ?', ['La bande I', 'La zone H', 'La bande A', 'Aucune'], 2, 'La bande A correspond à la longueur des filaments épais, qui ne change pas.'],
            ['D’où vient le Ca2+ libéré lors de la contraction d’un muscle squelettique ?', ['Du liquide extracellulaire seul', 'Du réticulum sarcoplasmique', 'Du noyau', 'Des mitochondries seules'], 1, 'RyR1 libère le Ca2+ stocké dans le réticulum sarcoplasmique.'],
            ['Quel événement détache la tête de myosine de l’actine ?', ['La fixation d’un ATP', 'L’hydrolyse de l’ATP', 'Le départ du Ca2+ seul', 'La libération du Pi'], 0, 'La fixation d’un nouvel ATP détache la myosine.'],
            ['Quelle est la cause de la rigidité cadavérique ?', ['Un excès de Ca2+', 'L’absence d’ATP qui bloque les ponts actine-myosine', 'La dégradation de l’actine', 'La fermeture des canaux Na+'], 1, 'Sans ATP, les têtes de myosine ne se détachent pas.'],
            ['Quelle pompe assure la relaxation en recapturant le Ca2+ ?', ['SERCA', 'Na+/K+-ATPase', 'ATP synthase', 'RyR1'], 0, 'SERCA repompe le Ca2+ dans le réticulum sarcoplasmique.'],
            ['Calcul : une fibre de 2 cm a des sarcomères de 2,0 µm. Combien de sarcomères en série ?', ['1 000', '10 000', '100 000', '4 000'], 1, '20 000 µm / 2,0 µm = 10 000.'],
            ['À la contraction, que devient la zone H ?', ['Elle s’allonge', 'Elle raccourcit', 'Elle reste constante', 'Elle double'], 1, 'Les filaments fins se rapprochent du centre du sarcomère.'],
            ['Quelle source d’énergie régénère l’ATP le plus rapidement ?', ['La phosphocréatine', 'Les acides gras', 'La glycolyse', 'Le glycogène du foie'], 0, 'La créatine kinase transfère le phosphate de la phosphocréatine à l’ADP.'],
            ['Quelles fibres sont lentes, oxydatives et résistantes à la fatigue ?', ['Type I', 'Type IIx', 'Type IIa uniquement', 'Aucune'], 0, 'Elles sont riches en mitochondries et myoglobine.'],
            ['Un tétanos musculaire est…', ['Une secousse isolée', 'Une contraction soutenue par sommation de secousses', 'Une relaxation prolongée', 'Un blocage de la plaque motrice'], 1, 'Des stimulations rapprochées empêchent la relaxation entre elles.'],
            ['Dans le muscle lisse, le Ca2+ se lie à…', ['La troponine C', 'La calmoduline', 'La tubuline', 'La titine'], 1, 'Le complexe Ca2+-calmoduline active la MLCK.'],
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
