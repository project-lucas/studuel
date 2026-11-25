// BIOCHIMIE STRUCTURALE ET MÉTABOLIQUE — L2 BIO (licence Sciences de la vie, 2e année).
// Matière `bio-biochimie`, classe « L2 bio ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.

const brut = {
  slug: 'bio-biochimie',
  nom: 'Biochimie structurale et métabolique',

  titreMigration: 'BIOCHIMIE L2 BIO — ENZYMOLOGIE, GLYCOLYSE ET KREBS, CHAÎNE RESPIRATOIRE, LIPIDES (4 chapitres)',

  motif: `Contenu de la matière bio-biochimie de la licence Sciences de la vie,
deuxième année (classe « L2 bio »).

Quatre chapitres : l’enzymologie et la cinétique de Michaelis-Menten, la glycolyse et le cycle de Krebs,
la chaîne respiratoire et l’ATP, le métabolisme des lipides. Chaque chapitre : une leçon rédigée
au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 bio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’enzymologie et la cinétique de Michaelis-Menten',
          axe: 'Biochimie — 2e année',
          lecon: {
            titre: 'Mesurer et comprendre l’action d’une enzyme',
            cours: `Une **enzyme** est un catalyseur biologique, presque toujours une protéine. Elle abaisse l’**énergie d’activation** d’une réaction sans modifier sa constante d’équilibre ni la variation d’énergie libre ΔG : elle accélère l’établissement de l’équilibre. Elle se lie au **substrat** par son **site actif**, formant le complexe enzyme-substrat ES, puis libère le produit : E + S ⇌ ES → E + P.

## L’équation de Michaelis-Menten
Pour une enzyme à un substrat, en régime stationnaire, la vitesse initiale v en fonction de la concentration en substrat [S] s’écrit :

v = Vmax × [S] / (Km + [S])

- **Vmax** est la vitesse quand l’enzyme est saturée : Vmax = kcat × [E]total. Elle dépend de la quantité d’enzyme.
- **kcat** (nombre de renouvellement) est le nombre de molécules de substrat transformées par site actif et par seconde.
- **Km** est la concentration en substrat pour laquelle v = Vmax / 2. Un Km faible indique une forte affinité apparente.
- À [S] très inférieure à Km, la vitesse est proportionnelle à [S] (ordre 1) ; à [S] très supérieure à Km, elle plafonne à Vmax (ordre 0).
- L’**efficacité catalytique** est le rapport kcat / Km, en M−1 s−1. Les enzymes les plus efficaces approchent la limite de diffusion (10^8 à 10^9 M−1 s−1).

## La représentation de Lineweaver-Burk
L’inverse de l’équation donne une droite : 1/v = (Km/Vmax) × (1/[S]) + 1/Vmax. En portant 1/v en fonction de 1/[S] : la pente vaut Km/Vmax, l’ordonnée à l’origine 1/Vmax, l’abscisse à l’origine −1/Km. Cette représentation a l’avantage de la linéarité mais amplifie les erreurs sur les faibles concentrations de substrat.

## Les inhibiteurs réversibles
| Type | Se fixe sur | Vmax apparente | Km apparent | Contournement |
| Compétitif | E libre, au site actif | Inchangée | Augmente | Oui, en augmentant [S] |
| Non compétitif | E et ES, hors du site actif | Diminue | Inchangé | Non |
| Incompétitif | ES seulement | Diminue | Diminue | Non |

Pour un inhibiteur compétitif de constante Ki : Km apparent = Km × (1 + [I]/Ki). Exemple : le **méthotrexate** (analogue de l’acide folique) inhibe de façon compétitive la dihydrofolate réductase ; l’**aspirine** acétyle de façon irréversible la cyclooxygénase.

## Facteurs de la vitesse et mécanismes
Une enzyme a un **pH optimal** et une **température optimale** (courbe en cloche, dénaturation au-delà). Le site actif stabilise l’état de transition : catalyse acido-basique, covalente, par ions métalliques, par effet de proximité. Des **coenzymes** (NAD+, FAD, coenzyme A, dérivés de vitamines) et des cofacteurs (Mg2+, Zn2+) interviennent dans beaucoup de réactions.

## Les enzymes allostériques
Elles ont plusieurs sous-unités et ne suivent pas Michaelis-Menten : la courbe v = f([S]) est **sigmoïde** en raison de la **coopérativité**. Des effecteurs allostériques, fixés en dehors du site actif, stabilisent la forme active (activateurs) ou inactive (inhibiteurs). Le modèle concerté (MWC) et le modèle séquentiel les décrivent. L’exemple type est la phosphofructokinase-1 de la glycolyse.

> Km et Vmax ne mesurent pas la même chose : Vmax dépend de la quantité d’enzyme, Km de son affinité apparente pour le substrat.

!> L’erreur classique : croire que Km est la vitesse à demi-saturation. Km est une concentration (en mol/L), et la vitesse correspondante est Vmax / 2.

## Cas pratique
*Situation.* Une enzyme a une Vmax de 100 µmol/min et un Km de 2 mmol/L. On mesure la vitesse à [S] = 6 mmol/L, puis en présence d’un inhibiteur compétitif à 2 mmol/L (Ki = 1 mmol/L).

*Analyse.* Sans inhibiteur : v = 100 × 6 / (2 + 6) = 600 / 8 = **75 µmol/min**. Avec l’inhibiteur : Km apparent = 2 × (1 + 2/1) = 6 mmol/L ; Vmax inchangée, v = 100 × 6 / (6 + 6) = **50 µmol/min**.

*Conclusion.* L’inhibiteur compétitif réduit la vitesse en augmentant le Km apparent. En portant [S] à une valeur très grande, on retrouverait Vmax : le substrat peut déplacer l’inhibiteur du site actif.`,
          },
          questions: [
            ['Que représente Km dans l’équation de Michaelis-Menten ?', ['La vitesse maximale', 'La concentration en substrat pour laquelle v = Vmax / 2', 'La constante de dissociation de l’inhibiteur', 'Le nombre de renouvellement'], 1, 'Km est une concentration : celle où la vitesse vaut la moitié de Vmax.'],
            ['De quoi dépend Vmax ?', ['Uniquement de Km', 'De kcat et de la quantité totale d’enzyme', 'Du pH seulement', 'De la concentration de l’inhibiteur compétitif'], 1, 'Vmax = kcat × [E] total.'],
            ['Une enzyme de Vmax = 80 µmol/min et de Km = 4 mmol/L est étudiée à [S] = 4 mmol/L. Quelle est la vitesse ?', ['20 µmol/min', '40 µmol/min', '60 µmol/min', '80 µmol/min'], 1, 'Quand [S] = Km, v = Vmax / 2.'],
            ['Un inhibiteur compétitif modifie les paramètres apparents de la façon suivante :', ['Vmax diminue, Km inchangé', 'Vmax inchangée, Km augmente', 'Vmax et Km diminuent', 'Vmax augmente, Km diminue'], 1, 'Il entre en compétition avec le substrat au site actif : l’affinité apparente baisse, Vmax est conservée.'],
            ['Un inhibiteur non compétitif pur…', ['Augmente Km sans changer Vmax', 'Diminue Vmax sans changer Km', 'Diminue Vmax et Km', 'N’a aucun effet'], 1, 'Il diminue la quantité d’enzyme fonctionnelle : Vmax baisse, Km est inchangé.'],
            ['Dans la représentation de Lineweaver-Burk, l’ordonnée à l’origine vaut…', ['Km', 'Vmax', '1/Vmax', '−1/Km'], 2, 'Elle correspond à 1/[S] = 0, soit 1/v = 1/Vmax.'],
            ['Dans la représentation de Lineweaver-Burk, l’abscisse à l’origine vaut…', ['−1/Km', '1/Vmax', 'Km/Vmax', 'Km'], 0, 'Elle correspond à 1/v = 0, soit 1/[S] = −1/Km.'],
            ['Calcul : Vmax = 100, Km = 2 mmol/L, inhibiteur compétitif à 2 mmol/L (Ki = 1 mmol/L). Quel est Km apparent ?', ['2 mmol/L', '4 mmol/L', '6 mmol/L', '3 mmol/L'], 2, 'Km apparent = 2 × (1 + 2/1) = 6 mmol/L.'],
            ['Quelle grandeur mesure l’efficacité catalytique ?', ['Vmax seul', 'kcat / Km', 'Km seul', 'pH optimal'], 1, 'Le rapport kcat/Km, en M−1 s−1, compare les enzymes sur leur substrat.'],
            ['Une enzyme allostérique présente typiquement une courbe v = f([S])…', ['Hyperbolique', 'Sigmoïde', 'Linéaire', 'Décroissante'], 1, 'La coopérativité entre sous-unités donne une courbe en S.'],
            ['Une enzyme abaisse…', ['La variation d’énergie libre ΔG de la réaction', 'La constante d’équilibre', 'L’énergie d’activation', 'La concentration à l’équilibre du produit'], 2, 'Le catalyseur accélère la réaction sans changer ΔG ni l’équilibre.'],
            ['Pour une [S] très inférieure à Km, la vitesse est…', ['Maximale', 'Proportionnelle à [S]', 'Nulle', 'Indépendante de [S]'], 1, 'Quand [S] est très inférieure à Km, v est voisine de (Vmax/Km) × [S] : ordre 1.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La glycolyse et le cycle de Krebs',
          axe: 'Biochimie — 2e année',
          lecon: {
            titre: 'Du glucose au CO2 : glycolyse, pyruvate déshydrogénase, cycle de Krebs',
            cours: `Le glucose est dégradé en deux temps : la **glycolyse** (cytosol, sans oxygène) le transforme en pyruvate ; le pyruvate est ensuite oxydé dans la **mitochondrie** (pyruvate déshydrogénase, cycle de Krebs), puis les coenzymes réduits cèdent leurs électrons à la chaîne respiratoire.

## La glycolyse : dix réactions
**Phase d’investissement** (2 ATP consommés) :
1. **Hexokinase** : glucose + ATP, glucose-6-phosphate (irréversible, régulée).
2. Isomérisation en fructose-6-phosphate.
3. **Phosphofructokinase-1 (PFK-1)** : fructose-6-P + ATP, fructose-1,6-bisphosphate (irréversible, **enzyme clé**).
4. **Aldolase** : coupe en dihydroxyacétone phosphate (DHAP) et glycéraldéhyde-3-phosphate (G3P) ; la triose phosphate isomérase interconvertit les deux : 2 G3P par glucose.

**Phase de rendement** (par G3P) :
5. **G3P déshydrogénase** : oxydation avec formation de **NADH** et de 1,3-bisphosphoglycérate.
6. **Phosphoglycérate kinase** : 1 ATP (phosphorylation au niveau du substrat).
7 à 9. Mutase, énolase : phosphoénolpyruvate (PEP).
10. **Pyruvate kinase** : PEP, pyruvate + 1 ATP (irréversible).

**Bilan par glucose** : glucose + 2 NAD+ + 2 ADP + 2 Pi donne 2 pyruvate + 2 NADH + 2 ATP nets (4 produits moins 2 consommés).

## Régulation
- **PFK-1** : inhibée par l’ATP et le citrate (cellule riche en énergie), activée par l’AMP et le **fructose-2,6-bisphosphate**.
- **Hexokinase** : inhibée par son produit, le glucose-6-phosphate (la glucokinase du foie, Km élevé, n’est pas inhibée de la même façon).
- **Pyruvate kinase** : activée par le fructose-1,6-bisphosphate, inhibée par l’ATP et l’alanine.

## Devenir du pyruvate
- **Sans oxygène** : le NADH est réoxydé en NAD+ par la **fermentation lactique** (lactate déshydrogénase) chez l’animal, alcoolique chez la levure. Cette régénération de NAD+ permet à la glycolyse de continuer.
- **Avec oxygène** : le pyruvate entre dans la mitochondrie. Le complexe **pyruvate déshydrogénase** (PDH) catalyse pyruvate + CoA + NAD+, donne acétyl-CoA + CO2 + NADH (réaction irréversible, cofacteurs : thiamine pyrophosphate, lipoate, CoA, FAD, NAD+).

## Le cycle de Krebs (matrice mitochondriale)
L’acétyl-CoA (2 C) se condense avec l’**oxaloacétate** (4 C) pour former le **citrate** (6 C) (citrate synthase). Puis :
- **Isocitrate déshydrogénase** : isocitrate, α-cétoglutarate + CO2 + NADH (étape de régulation).
- **α-cétoglutarate déshydrogénase** : succinyl-CoA + CO2 + NADH.
- **Succinyl-CoA synthétase** : succinate + **GTP** (équivalent ATP).
- **Succinate déshydrogénase** : fumarate + FADH2 (enzyme liée à la membrane interne, c’est le complexe II de la chaîne respiratoire).
- Fumarase, **malate déshydrogénase** : oxaloacétate + NADH, le cycle est refermé.

**Un tour** : 3 NADH, 1 FADH2, 1 GTP, 2 CO2. Le cycle n’oxyde pas l’acétyl-CoA par l’oxygène : il le fait par des déshydrogénations, l’oxygène n’intervenant que plus loin, dans la chaîne respiratoire. Il est inhibé par l’ATP, le NADH et le succinyl-CoA, activé par l’ADP.

## Bilan énergétique
Par glucose (2 pyruvate, 2 acétyl-CoA), en comptant 2,5 ATP par NADH mitochondrial et 1,5 par FADH2 :
- glycolyse : 2 ATP + 2 NADH cytosoliques (1,5 à 2,5 ATP chacun selon la navette) ;
- PDH : 2 NADH ;
- Krebs : 6 NADH, 2 FADH2, 2 GTP.

Total : environ **30 à 32 ATP** par glucose, contre 2 ATP en fermentation.

> Le cycle de Krebs est un carrefour : il oxyde l’acétyl-CoA, mais fournit aussi des précurseurs (citrate, oxaloacétate, α-cétoglutarate) à d’autres voies.

!> L’erreur classique : écrire que la glycolyse produit 4 ATP par glucose. Elle en produit 4 mais en consomme 2 : le gain net est de 2.

## Cas pratique
*Situation.* Un muscle fournit un effort intense avec un apport en oxygène insuffisant. Quel est le destin du pyruvate et quel est le gain énergétique ?

*Analyse.* Le NADH formé à l’étape de la G3P déshydrogénase doit être réoxydé pour que la glycolyse continue. En anaérobiose, la lactate déshydrogénase transforme le pyruvate en lactate et régénère NAD+. Le gain reste de 2 ATP par glucose.

*Conclusion.* Le muscle produit du lactate, exporté vers le foie qui le reconvertit en glucose (cycle de Cori). Le rendement est environ quinze fois plus faible que celui de l’oxydation complète (2 contre 30 à 32 ATP).`,
          },
          questions: [
            ['Quelle enzyme est l’étape clé de la régulation de la glycolyse ?', ['L’hexokinase seule', 'La phosphofructokinase-1', 'L’aldolase', 'L’énolase'], 1, 'La PFK-1 catalyse l’étape irréversible engageant le fructose-6-P vers la voie.'],
            ['Quel est le gain net en ATP de la glycolyse par molécule de glucose ?', ['0', '2', '4', '36'], 1, 'Deux ATP sont consommés, quatre sont produits.'],
            ['Quelle molécule active la PFK-1 de façon très puissante ?', ['Le citrate', 'L’ATP', 'Le fructose-2,6-bisphosphate', 'Le NADH'], 2, 'Le fructose-2,6-bisphosphate est l’activateur majeur de la PFK-1.'],
            ['Que fait la lactate déshydrogénase en anaérobiose ?', ['Elle produit de l’ATP', 'Elle régénère NAD+ à partir du NADH', 'Elle oxyde l’acétyl-CoA', 'Elle fabrique du glucose'], 1, 'La régénération du NAD+ permet à la glycolyse de se poursuivre.'],
            ['La PDH catalyse…', ['Pyruvate en lactate', 'Pyruvate en acétyl-CoA, CO2 et NADH', 'Glucose en pyruvate', 'Citrate en isocitrate'], 1, 'C’est la décarboxylation oxydative du pyruvate, irréversible.'],
            ['Quelle réaction du cycle de Krebs produit directement un GTP ?', ['Citrate synthase', 'Isocitrate déshydrogénase', 'Succinyl-CoA synthétase', 'Malate déshydrogénase'], 2, 'La succinyl-CoA synthétase forme un GTP par phosphorylation au niveau du substrat.'],
            ['Combien de NADH, FADH2 et GTP un tour de cycle de Krebs produit-il ?', ['1 NADH, 3 FADH2, 1 GTP', '3 NADH, 1 FADH2, 1 GTP', '2 NADH, 2 FADH2, 2 GTP', '3 NADH, 3 FADH2, 0 GTP'], 1, 'Trois NADH, un FADH2, un GTP et deux CO2 par acétyl-CoA.'],
            ['Quelle enzyme du cycle de Krebs est aussi un complexe de la chaîne respiratoire ?', ['Citrate synthase', 'Succinate déshydrogénase', 'Fumarase', 'Aconitase'], 1, 'La succinate déshydrogénase, liée à la membrane interne, est le complexe II.'],
            ['Combien de tours de cycle de Krebs complète une molécule de glucose ?', ['1', '2', '3', '4'], 1, 'Un glucose donne deux acétyl-CoA, donc deux tours.'],
            ['Combien de NADH le cycle de Krebs fournit-il pour un glucose (hors glycolyse et PDH) ?', ['3', '6', '8', '10'], 1, '2 tours × 3 NADH = 6 NADH.'],
            ['Où se déroule la glycolyse ?', ['Dans la matrice mitochondriale', 'Dans le cytosol', 'Dans le noyau', 'Dans le lysosome'], 1, 'La glycolyse est une voie cytosolique.'],
            ['Quel est approximativement le rendement de l’oxydation complète d’un glucose en conditions aérobies ?', ['2 ATP', '8 ATP', '30 à 32 ATP', '100 ATP'], 2, 'Environ 30 à 32 ATP avec les valeurs 2,5 et 1,5 ATP par NADH et FADH2.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La chaîne respiratoire et l’ATP',
          axe: 'Biochimie — 2e année',
          lecon: {
            titre: 'Du gradient de protons à l’ATP : la phosphorylation oxydative',
            cours: `Les coenzymes réduits (NADH, FADH2) formés dans la glycolyse, la β-oxydation et le cycle de Krebs transmettent leurs électrons à la **chaîne respiratoire** de la **membrane interne** de la mitochondrie. Le transfert libère de l’énergie, qui sert à pomper des protons de la matrice vers l’espace intermembranaire ; le retour de ces protons à travers l’**ATP synthase** fabrique l’ATP : c’est la **phosphorylation oxydative**.

## Les complexes
| Complexe | Nom | Substrat électronique | Protons pompés (par 2 e−) |
| I | NADH-ubiquinone oxydoréductase | NADH | 4 |
| II | Succinate déshydrogénase | Succinate (FADH2) | 0 |
| III | Cytochrome bc1 (cycle Q) | Ubiquinol | 4 |
| IV | Cytochrome c oxydase | Cytochrome c | 2 |

Les électrons circulent des composés de potentiel redox bas vers l’**oxygène**, accepteur final (potentiel élevé), qui est réduit en **eau** par le complexe IV. Des transporteurs mobiles assurent la liaison : l’**ubiquinone (coenzyme Q)**, liposoluble, entre les complexes I ou II et III ; le **cytochrome c**, soluble dans l’espace intermembranaire, entre III et IV.

## La théorie chimio-osmotique
Proposée par **Peter Mitchell** (1961, prix Nobel 1978) : l’énergie du transfert d’électrons est conservée sous forme de **force proton-motrice**, somme d’un gradient de charge (ΔΨ, côté matrice négatif, environ −150 à −180 mV) et d’un gradient de pH (ΔpH, matrice plus basique d’environ 0,5 à 1 unité). Ce gradient est exploité par l’ATP synthase.

## L’ATP synthase
Elle comporte une partie **F0** transmembranaire (canal à protons, anneau de sous-unités c) et une partie **F1** dans la matrice (trois paires αβ). Le flux de protons fait **tourner** l’anneau c et l’axe γ ; la rotation provoque dans les trois sites catalytiques des changements de conformation (modèle de **Boyer**) qui forment l’ATP. Il faut environ 4 H+ par ATP (environ 3 pour la synthèse, 1 pour l’import du phosphate et l’échange ADP/ATP).

## Rendements
- Un NADH apporte ses électrons au complexe I : 4 + 4 + 2 = 10 H+ pompés, soit 10 / 4 ≈ **2,5 ATP**.
- Un FADH2 (par le complexe II, qui ne pompe pas) : 4 + 2 = 6 H+, soit **1,5 ATP**.
Le **rapport P/O** (ATP par atome d’oxygène consommé) vaut donc environ 2,5 pour le NADH et 1,5 pour le succinate.

## Inhibiteurs et découplants
| Agent | Cible | Effet |
| Roténone | Complexe I | Bloque le transfert d’électrons |
| Antimycine A | Complexe III | Bloque le transfert d’électrons |
| Cyanure, CO, azoture | Complexe IV | Bloque la réduction de O2 |
| Oligomycine | F0 de l’ATP synthase | Bloque le flux de protons et la synthèse d’ATP |
| FCCP, DNP | Membrane (protonophore) | Découple : l’O2 est consommé sans synthèse d’ATP |

Le **découplage** naturel : la protéine **UCP1** de la graisse brune laisse fuir les protons, l’énergie est libérée sous forme de chaleur (thermogenèse du nouveau-né).

## Contrôle respiratoire
La consommation d’oxygène dépend de la disponibilité en ADP : sans ADP, l’ATP synthase s’arrête, le gradient augmente et ralentit la chaîne (contrôle respiratoire). Une activité accrue (effort) augmente l’ADP et accélère l’ensemble.

> Sans oxygène la chaîne s’arrête, et avec elle le recyclage de NADH en NAD+ : tout le métabolisme oxydatif est paralysé.

!> L’erreur classique : dire que l’oxygène est consommé pour produire l’ATP directement. L’oxygène est l’accepteur final d’électrons, qui forme l’eau ; l’ATP est produit par la rotation de l’ATP synthase, grâce au gradient.

## Cas pratique
*Situation.* Des mitochondries isolées, en présence de succinate, d’ADP et de phosphate, consomment de l’oxygène. On ajoute successivement de l’oligomycine, puis du FCCP, et on suit la consommation d’O2.

*Analyse.* Avec l’ADP, la respiration est rapide et couplée à la synthèse d’ATP. L’**oligomycine** bloque le canal F0 : le gradient n’est plus dissipé, il monte, et la consommation d’oxygène **chute**. Le **FCCP**, protonophore, rend la membrane perméable aux protons : le gradient s’effondre, la chaîne n’est plus freinée et la consommation d’oxygène **repart** à un niveau maximal, sans ATP.

*Conclusion.* Cette expérience illustre le **couplage** entre le transfert d’électrons et la synthèse d’ATP par le gradient de protons, ainsi que l’effet d’un découplant.`,
          },
          questions: [
            ['Quel est l’accepteur final des électrons de la chaîne respiratoire ?', ['Le NAD+', 'L’oxygène', 'Le cytochrome c', 'Le CO2'], 1, 'Le complexe IV réduit O2 en eau.'],
            ['Quel complexe ne pompe aucun proton ?', ['I', 'II', 'III', 'IV'], 1, 'Le complexe II (succinate déshydrogénase) ne transloque pas de protons.'],
            ['Combien de protons sont pompés au total pour deux électrons issus du NADH ?', ['4', '6', '10', '12'], 2, '4 (I) + 4 (III) + 2 (IV) = 10.'],
            ['Pourquoi un FADH2 donne-t-il moins d’ATP qu’un NADH ?', ['Il entre au complexe II, qui ne pompe pas de protons', 'Il ne donne pas d’électrons', 'Il passe par le noyau', 'Il est dégradé avant la chaîne'], 0, 'Il contourne le complexe I : 6 H+ au lieu de 10, soit 1,5 ATP au lieu de 2,5.'],
            ['Quel agent bloque le canal F0 de l’ATP synthase ?', ['Roténone', 'Oligomycine', 'FCCP', 'Cyanure'], 1, 'L’oligomycine empêche le retour des protons par F0.'],
            ['Quel est l’effet du FCCP sur des mitochondries respirantes ?', ['Il arrête la consommation d’O2', 'Il augmente la consommation d’O2 sans production d’ATP', 'Il accroît le gradient de protons', 'Il inhibe le complexe IV'], 1, 'Il dissipe le gradient : la chaîne s’emballe sans que l’énergie soit conservée en ATP.'],
            ['Quelle molécule transporte les électrons dans l’espace intermembranaire entre III et IV ?', ['L’ubiquinone', 'Le cytochrome c', 'Le NADH', 'La lamine'], 1, 'Le cytochrome c est un petit transporteur soluble.'],
            ['La théorie chimio-osmotique a été proposée par…', ['Mitchell', 'Krebs', 'Meselson', 'Michaelis'], 0, 'Peter Mitchell, prix Nobel de chimie 1978.'],
            ['Le cyanure est un poison car il…', ['Inhibe la glycolyse', 'Bloque le complexe IV', 'Détruit l’ATP', 'Rend la membrane perméable'], 1, 'Il se fixe sur la cytochrome c oxydase et arrête la respiration.'],
            ['La protéine UCP1 de la graisse brune…', ['Produit de l’ATP', 'Laisse fuir les protons et dégage de la chaleur', 'Pompe des protons', 'Réduit l’oxygène'], 1, 'Elle découple la respiration de la synthèse d’ATP, d’où la thermogenèse.'],
            ['Avec un rapport d’environ 4 H+ par ATP, combien d’ATP produit un NADH (10 H+) ?', ['1', '2,5', '4', '10'], 1, '10 / 4 = 2,5 ATP.'],
            ['Où se situe la partie F1 de l’ATP synthase ?', ['Dans l’espace intermembranaire', 'Dans la matrice', 'Dans le cytosol', 'Dans le noyau'], 1, 'F1 porte les sites catalytiques, du côté matriciel ; F0 est transmembranaire.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Le métabolisme des lipides',
          axe: 'Biochimie — 2e année',
          lecon: {
            titre: 'Stocker, oxyder et synthétiser les acides gras',
            cours: `Les lipides sont la réserve d’énergie la plus dense : environ 9 kcal par gramme contre 4 pour les glucides, et ils sont stockés sans eau sous forme de **triglycérides** dans les adipocytes. Leur métabolisme s’articule autour de la **lipolyse**, de la **β-oxydation** et de la **synthèse des acides gras**.

## Mobilisation des réserves
Lors du jeûne ou de l’effort, le glucagon et l’adrénaline (via l’AMPc et la PKA) activent la **lipase hormono-sensible (HSL)** et l’**ATGL** de l’adipocyte : les triglycérides sont hydrolysés en **acides gras libres** (transportés dans le sang par l’albumine) et **glycérol** (repris par le foie, qui le convertit en intermédiaire de la glycolyse ou de la néoglucogenèse). L’insuline fait l’inverse : elle inhibe la lipolyse.

## L’entrée dans la mitochondrie
1. Dans le cytosol, l’**acyl-CoA synthétase** active l’acide gras en acyl-CoA, avec consommation de 2 liaisons riches en énergie (ATP donne AMP + PPi).
2. L’acyl-CoA traverse la membrane interne grâce à la **navette carnitine** : **CPT-I** (membrane externe) transfère l’acyle sur la carnitine, un transporteur l’importe, **CPT-II** (matrice) refait l’acyl-CoA.
CPT-I est le point de contrôle : elle est inhibée par le **malonyl-CoA**, premier intermédiaire de la synthèse des acides gras.

## La β-oxydation
Dans la matrice, chaque cycle de quatre réactions raccourcit l’acyl-CoA de 2 carbones :
1. **Acyl-CoA déshydrogénase** : produit un FADH2.
2. **Énoyl-CoA hydratase** : ajoute de l’eau.
3. **3-hydroxyacyl-CoA déshydrogénase** : produit un NADH.
4. **Thiolase** : libère un **acétyl-CoA** et un acyl-CoA raccourci.

Les acides gras à nombre impair de carbones donnent un propionyl-CoA ; les acides gras à très longue chaîne sont d’abord raccourcis dans les peroxysomes.

**Bilan du palmitate (C16)** : 7 cycles, 8 acétyl-CoA, 7 FADH2, 7 NADH.
- 8 acétyl-CoA × 10 ATP (un tour de Krebs : 3 NADH × 2,5 + 1 FADH2 × 1,5 + 1 GTP) = 80 ATP
- 7 FADH2 × 1,5 = 10,5 ATP
- 7 NADH × 2,5 = 17,5 ATP
- Total 108 ATP, moins 2 pour l’activation : **106 ATP nets** (contre 30 à 32 pour un glucose, mais pour une masse bien supérieure).

## Les corps cétoniques
Quand l’acétyl-CoA hépatique dépasse la capacité du cycle de Krebs (jeûne prolongé, diabète non traité, où l’oxaloacétate est détourné vers la néoglucogenèse), il est converti dans la matrice du foie en **acétoacétate** et **3-hydroxybutyrate** (via l’HMG-CoA synthase), le troisième, l’**acétone**, étant exhalé. Le foie ne peut pas les utiliser ; le cerveau, le muscle et le cœur les oxydent, ce qui épargne le glucose. Leur excès acidifie le sang (**acidocétose**).

## La synthèse des acides gras
Elle a lieu dans le **cytosol**, surtout dans le foie et le tissu adipeux, quand l’énergie est abondante (insuline).
- Le citrate sort de la mitochondrie et est coupé en acétyl-CoA par l’ATP-citrate lyase.
- L’**acétyl-CoA carboxylase (ACC)**, enzyme à **biotine** et étape de régulation, forme le **malonyl-CoA** à partir de l’acétyl-CoA, CO2 et ATP. Elle est activée par le citrate et l’insuline, inhibée par l’AMPK et le palmitoyl-CoA.
- L’**acide gras synthase** allonge de 2 carbones à chaque cycle, en utilisant le **NADPH** (fourni par la voie des pentoses phosphates) comme réducteur. Le produit est le **palmitate** (C16).
La β-oxydation et la synthèse sont ainsi séparées (matrice et cytosol) et réglées en sens opposés.

## Le cholestérol
Il est synthétisé à partir de l’acétyl-CoA, avec comme étape limitante l’**HMG-CoA réductase**, cible des **statines** (inhibiteurs compétitifs). Il est précurseur des hormones stéroïdes, des acides biliaires et de la vitamine D.

> Dans la cellule, une voie de synthèse et sa voie de dégradation ne sont jamais actives en même temps : la régulation les oppose.

!> L’erreur classique : croire que les animaux peuvent transformer les acides gras en glucose. L’acétyl-CoA ne peut pas redonner de l’oxaloacétate net ; seul le glycérol (et les acides gras impairs, par le propionyl-CoA) peut alimenter la néoglucogenèse.

## Cas pratique
*Situation.* Combien d’ATP produit la dégradation complète du myristate, acide gras saturé à 14 carbones ?

*Analyse.* Nombre de cycles : 14 / 2 − 1 = 6, donnant 7 acétyl-CoA, 6 FADH2 et 6 NADH. ATP : 7 × 10 = 70 ; 6 × 1,5 = 9 ; 6 × 2,5 = 15 ; total 94 ; moins 2 pour l’activation : **92 ATP**.

*Conclusion.* La règle générale pour un acide gras saturé à 2n carbones est n acétyl-CoA, n − 1 cycles, soit 14 × n − 6 ATP nets avec ces valeurs (pour n = 8, 106 ; pour n = 7, 92).`,
          },
          questions: [
            ['Quelle enzyme libère les acides gras des triglycérides de l’adipocyte en réponse au glucagon ?', ['La lipoprotéine lipase', 'La lipase hormono-sensible', 'L’amylase', 'La lipase pancréatique'], 1, 'La HSL est activée par phosphorylation (AMPc, PKA).'],
            ['Quelle navette permet à l’acyl-CoA d’entrer dans la matrice mitochondriale ?', ['La navette malate-aspartate', 'La navette carnitine', 'La navette citrate', 'La navette glycérol-phosphate'], 1, 'CPT-I et CPT-II assurent l’échange avec la carnitine.'],
            ['Quelle molécule inhibe CPT-I ?', ['Le malonyl-CoA', 'L’acétyl-CoA', 'Le glucagon', 'Le NAD+'], 0, 'Elle évite que les acides gras synthétisés soient aussitôt oxydés.'],
            ['Combien de cycles de β-oxydation faut-il pour dégrader le palmitate (C16) ?', ['6', '7', '8', '16'], 1, '16 / 2 − 1 = 7 cycles ; le dernier cycle donne deux acétyl-CoA.'],
            ['Quels coenzymes un cycle de β-oxydation produit-il ?', ['1 NADH et 1 FADH2', '2 NADH', '1 NADPH et 1 FADH2', '3 NADH'], 0, 'L’acyl-CoA déshydrogénase donne le FADH2, la 3-hydroxyacyl-CoA déshydrogénase le NADH.'],
            ['Quel est le rendement net en ATP de la dégradation complète du palmitate ?', ['16 ATP', '36 ATP', '106 ATP', '300 ATP'], 2, '108 ATP produits moins 2 pour l’activation.'],
            ['Où a lieu la synthèse des acides gras ?', ['Dans la matrice mitochondriale', 'Dans le cytosol', 'Dans le lysosome', 'Dans le noyau'], 1, 'Le cytosol héberge l’acide gras synthase, tandis que la β-oxydation est matricielle.'],
            ['Quelle enzyme, à biotine, catalyse l’étape régulée de la synthèse des acides gras ?', ['Acétyl-CoA carboxylase', 'HMG-CoA réductase', 'Thiolase', 'Citrate synthase'], 0, 'Elle forme le malonyl-CoA à partir de l’acétyl-CoA.'],
            ['Quel coenzyme réducteur utilise surtout l’acide gras synthase ?', ['NADH', 'FADH2', 'NADPH', 'GTP'], 2, 'La biosynthèse réductrice emploie le NADPH.'],
            ['Quels sont les corps cétoniques ?', ['Acétoacétate, 3-hydroxybutyrate et acétone', 'Pyruvate, lactate et glycérol', 'Citrate, malate et fumarate', 'Cholestérol, glucose et alanine'], 0, 'Ils sont produits par le foie à partir d’un excès d’acétyl-CoA.'],
            ['Quelle enzyme est la cible des statines ?', ['L’acétyl-CoA carboxylase', 'L’HMG-CoA réductase', 'La lipase pancréatique', 'La CPT-I'], 1, 'Elle catalyse l’étape limitante de la synthèse du cholestérol.'],
            ['Calcul : combien d’ATP nets produit la dégradation d’un acide gras saturé à 12 carbones (6 acétyl-CoA, 5 cycles ; 10 ATP par acétyl-CoA, 1,5 par FADH2, 2,5 par NADH, 2 ATP d’activation) ?', ['60', '78', '98', '106'], 1, '6 × 10 + 5 × 1,5 + 5 × 2,5 − 2 = 60 + 7,5 + 12,5 − 2 = 78.'],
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
