// Diagnostic & Physiologie — le jeu de Santé (PASS / LAS & Master Santé).
// Un mécanisme cellulaire, une voie biochimique, une hormone ou un signe
// physiopathologique s'affiche : identifie la cible ou l'organe exact.
// Gradué en 5 paliers.

import { seededRng, type ModeQuestion } from '@/lib/defi-modes'
import { DEFAULT_PALIER, clampPalier } from '@/lib/jeux/paliers'
import { shuffleWith } from '@/lib/jeux/shuffle'

export type DiagnosticItem = {
  id: string
  tier: 1 | 2 | 3 | 4 | 5
  prompt: string
  options: readonly [string, string, string, string]
  explanation: string
}

export const DIAGNOSTICS_SANTE: readonly DiagnosticItem[] = [
  // Palier 1 (Cellule & Anatomie fondamentale)
  {
    id: 'mitochondrie-atp',
    tier: 1,
    prompt: 'Quel organite à double membrane produit l’ATP par le cycle de Krebs et la chaîne respiratoire ?',
    options: ['La mitochondrie', 'L’appareil de Golgi', 'Le lysosome', 'Le réticulum lisse'],
    explanation: 'La matrice mitochondriale héberge le cycle de Krebs et la membrane interne porte la chaîne respiratoire (ATP synthase).',
  },
  {
    id: 'ventricule-gauche-aorte',
    tier: 1,
    prompt: 'Quelle cavité cardiaque propulse le sang oxygéné dans l’aorte à travers la valve aortique ?',
    options: ['Le ventricule gauche', 'Le ventricule droit', 'L’atrium gauche', 'L’atrium droit'],
    explanation: 'Le ventricule gauche, à la paroi myocardique épaisse, assure l’éjection systémique à haute pression.',
  },
  {
    id: 'insuline-hypoglycemiante',
    tier: 1,
    prompt: 'Quelle est la seule hormone hypoglycémiante de l’organisme, sécrétée par les cellules β des îlots de Langerhans ?',
    options: ['L’insuline', 'Le glucagon', 'Le cortisol', 'L’adrénaline'],
    explanation: 'L’insuline favorise l’entrée du glucose dans les cellules (GLUT4) et la glycogénogenèse ; le glucagon (cellules α) est hyperglycémiant.',
  },
  {
    id: 'transcription-arnm',
    tier: 1,
    prompt: 'En biologie moléculaire, la synthèse d’un ARN messager à partir d’un brin d’ADN matrice est :',
    options: ['La transcription', 'La traduction', 'La réplication', 'L’épissage alternatif'],
    explanation: 'Réalisée dans le noyau par l’ARN polymérase II, la transcription copie l’ADN en pré-ARNm (la traduction a lieu sur les ribosomes).',
  },
  {
    id: 'pompe-na-k',
    tier: 1,
    prompt: 'Quel est le bilan ionique de la pompe Na⁺/K⁺-ATPase à chaque cycle d’hydrolyse d’un ATP ?',
    options: ['3 Na⁺ sortent et 2 K⁺ entrent', '2 Na⁺ sortent et 3 K⁺ entrent', '3 Na⁺ entrent et 2 K⁺ sortent', '1 Na⁺ sort et 1 K⁺ entre'],
    explanation: 'La pompe Na⁺/K⁺ est électrogène : elle expulse 3 ions Na⁺ hors de la cellule et importe 2 ions K⁺ contre leurs gradients.',
  },

  // Palier 2 (Physiologie & Biochimie PASS)
  {
    id: 'noeud-sinusal',
    tier: 2,
    prompt: 'Quel tissu nodal impose le rythme cardiaque physiologique (pacemaker naturel à ~70 bpm) ?',
    options: ['Le nœud sinusal (Keith et Flack)', 'Le nœud atrio-ventriculaire', 'Le faisceau de His', 'Le réseau de Purkinje'],
    explanation: 'Situé dans la paroi de l’atrium droit, le nœud sinusal possède la fréquence de dépolarisation spontanée la plus rapide.',
  },
  {
    id: 'filtration-glomerulaire',
    tier: 2,
    prompt: 'Dans le néphron, où a lieu l’ultrafiltration du plasma formant l’urine primitive (~120 mL/min) ?',
    options: ['Le glomérule rénal (capsule de Bowman)', 'Le tube contourné proximal', 'L’anse de Henle', 'Le canal collecteur'],
    explanation: 'La barrière de filtration glomérulaire laisse passer l’eau et les petites molécules mais retient les cellules et l’albumine.',
  },
  {
    id: 'hemoglobine-effet-bohr',
    tier: 2,
    prompt: 'Comment évolue l’affinité de l’hémoglobine pour l’O₂ lorsque le pH diminue et la PCO₂ augmente dans un tissu actif ?',
    options: ['Elle diminue (libération accrue d’O₂ : effet Bohr)', 'Elle augmente fortement', 'Elle devient infinie', 'Elle ne dépend pas du pH'],
    explanation: 'L’effet Bohr déplace la courbe de dissociation de l’HbO₂ vers la droite en milieu acide et chaud, favorisant la délivrance d’O₂ aux muscles.',
  },
  {
    id: 'lysosome-ph-acide',
    tier: 2,
    prompt: 'Quel organite contient des hydrolases acides (pH ~4,5–5) chargées de la dégradation intracellulaire ?',
    options: ['Le lysosome', 'Le peroxysome', 'Le centrosome', 'Le nucléole'],
    explanation: 'Maintenu acide par une pompe à protons V-ATPase, le lysosome assure l’autophagie et l’hétérophagie.',
  },
  {
    id: 'potentiel-action-depolarisation',
    tier: 2,
    prompt: 'Dans un neurone, l’ouverture rapide des canaux voltage-dépendants au seuil (−55 mV) provoque une entrée massive de :',
    options: ['Na⁺ (phase de dépolarisation)', 'K⁺ (repolarisation)', 'Cl⁻ (hyperpolarisation)', 'Mg²⁺'],
    explanation: 'L’entrée rapide de Na⁺ fait monter le potentiel membranaire jusqu’à +30 mV ; la sortie différée de K⁺ assure ensuite la repolarisation.',
  },

  // Palier 3 (Pharmacologie, Histologie, Biostatistiques)
  {
    id: 'biodisponibilite-iv',
    tier: 3,
    prompt: 'En pharmacocinétique, quelle voie d’administration possède par définition une biodisponibilité absolue F = 100 % ?',
    options: ['La voie intraveineuse (IV)', 'La voie orale (per os)', 'La voie intramusculaire', 'La voie sous-cutanée'],
    explanation: 'Injecté directement dans la circulation systémique, le médicament IV évite toute étape de résorption et tout effet de premier passage hépatique.',
  },
  {
    id: 'premier-passage-hepatique',
    tier: 3,
    prompt: 'Par quel vaisseau un médicament absorbé par l’intestin grêle gagne-t-il directement le foie ?',
    options: ['La veine porte hépatique', 'L’artère hépatique propre', 'La veine cave inférieure', 'Le canal thoracique'],
    explanation: 'Le système porte draine le sang veineux mésentérique vers le foie, où les cytochromes P450 peuvent métaboliser le principe actif (effet de 1er passage).',
  },
  {
    id: 'sensibilite-specificite',
    tier: 3,
    prompt: 'En biostatistiques médicales, la probabilité qu’un test soit positif sachant que le patient est réellement malade est :',
    options: ['La sensibilité (Se)', 'La spécificité (Sp)', 'La valeur prédictive positive (VPP)', 'La prévalence'],
    explanation: 'Sensibilité = P(T+ | M+) ; Spécificité = P(T− | M−). Contrairement à la VPP, Se et Sp sont intrinsèques au test.',
  },
  {
    id: 'surfactant-pneumocyte2',
    tier: 3,
    prompt: 'Quelle cellule alvéolaire sécrète le surfactant pulmonaire qui empêche le collapsus des alvéoles à l’expiration ?',
    options: ['Le pneumocyte de type II', 'Le pneumocyte de type I', 'Le macrophage alvéolaire', 'La cellule caliciforme'],
    explanation: 'Les pneumocytes II synthétisent le surfactant (phospholipides) qui abaisse la tension superficielle alvéolaire (loi de Laplace).',
  },
  {
    id: 'michaelis-km',
    tier: 3,
    prompt: 'En enzymologie michaélienne, comment évolue Km en présence d’un inhibiteur compétitif réversible ?',
    options: ['Km apparent augmente et Vmax reste inchangée', 'Km diminue et Vmax diminue', 'Km reste constant et Vmax diminue', 'Vmax double'],
    explanation: 'L’inhibiteur compétitif se lie au site actif : il diminue l’affinité apparente (Km augmente), mais un excès de substrat permet d’atteindre la même Vmax.',
  },

  // Palier 4 (Physiopathologie, Immunologie, Sémiologie)
  {
    id: 'sraa-aldosterone',
    tier: 4,
    prompt: 'Dans le système rénine-angiotensine-aldostérone (SRAA), quel est l’effet rénal principal de l’aldostérone ?',
    options: ['Réabsorber le Na⁺ et l’eau tout en excrétant le K⁺', 'Excréter massivement le Na⁺ (natriurèse)', 'Diminuer la pression artérielle', 'Bloquer l’hormone antidiurétique'],
    explanation: 'Sécrétée par la corticosurrénale, l’aldostérone agit sur le tube collecteur pour retenir le sodium (et l’eau) et sécréter le potassium et les ions H⁺.',
  },
  {
    id: 'acidose-respiratoire',
    tier: 4,
    prompt: 'Gaz du sang : pH = 7,28 (< 7,38), PaCO₂ = 58 mmHg (> 42 mmHg), HCO₃⁻ = 26 mmol/L. Quel est le trouble ?',
    options: ['Une acidose respiratoire aiguë', 'Une acidose métabolique', 'Une alcalose respiratoire', 'Une alcalose métabolique'],
    explanation: 'Le pH est acide (< 7,38) et la cause primaire est l’hypercapnie (PaCO₂ élevée par hypoventilation alvéolaire) : c’est une acidose respiratoire.',
  },
  {
    id: 'antagoniste-competitif',
    tier: 4,
    prompt: 'En pharmacodynamie, quelle est l’activité intrinsèque (α) d’un antagoniste pur sur son récepteur ?',
    options: ['Nulle (α = 0) : il se lie sans activer le récepteur', 'Maximale (α = 1)', 'Partielle (0 < α < 1)', 'Négative uniquement'],
    explanation: 'Un antagoniste possède une affinité pour le récepteur mais une activité intrinsèque nulle (α = 0), empêchant la liaison de l’agoniste endogène.',
  },
  {
    id: 'immunite-cmh1',
    tier: 4,
    prompt: 'Quelle cellule immunitaire reconnaît les peptides antigéniques présentés par les molécules du CMH de classe I ?',
    options: ['Le lymphocyte T cytotoxique CD8⁺', 'Le lymphocyte T auxiliaire CD4⁺', 'Le plasmocyte sécréteur d’IgG', 'Le polynucléaire neutrophile'],
    explanation: 'Règle du produit de 8 : CD8 × CMH-I = 8 (présent sur toutes les cellules nucléées) ; CD4 × CMH-II = 8 (cellules présentatrices d’antigènes).',
  },
  {
    id: 'demi-vie-elimination',
    tier: 4,
    prompt: 'Au bout de combien de demi-vies (t½) considère-t-on qu’un médicament atteint son plateau d’équilibre (ou est éliminé à ~97 %) ?',
    options: ['Environ 5 demi-vies (96,9 %)', '1 demi-vie (50 %)', '2 demi-vies (75 %)', '20 demi-vies'],
    explanation: 'Après 5 demi-vies, il reste (1/2)⁵ = 1/32 ≈ 3,1 % de la dose initiale (soit ~97 % éliminé ou ~97 % du plateau atteint en perfusion).',
  },

  // Palier 5 (Master Santé, Pharmacologie clinique & Recherche biomédicale)
  {
    id: 'essai-clinique-phase3',
    tier: 5,
    prompt: 'Quel est le gold standard méthodologique d’un essai clinique de Phase III évaluant l’efficacité d’un traitement ?',
    options: ['Essai contrôlé, randomisé, en double aveugle en intention de traiter (ITT)', 'Étude cas-témoins rétrospective ouverte', 'Série de cas sur volontaires sains (Phase I)', 'Pharmacovigilance post-AMM (Phase IV)'],
    explanation: 'La randomisation assure la comparabilité initiale, le double aveugle prévient les biais de mesure et l’analyse ITT conserve le bénéfice de la randomisation.',
  },
  {
    id: 'cyp3a4-inducteur',
    tier: 5,
    prompt: 'Un patient reçoit un inducteur puissant du cytochrome CYP3A4 (ex. rifampicine). Quel est le risque sur un médicament co-prescrit substrat du CYP3A4 ?',
    options: ['Sous-dosage et perte d’efficacité (clairance accélérée)', 'Surdosage toxique immédiat', 'Doublement de la demi-vie', 'Blocage complet de l’excrétion rénale'],
    explanation: 'L’induction enzymatique augmente la synthèse du CYP3A4, accélère le métabolisme du substrat et fait chuter ses concentrations plasmatiques (ex. échec de contraception ou rejet de greffon).',
  },
  {
    id: 'epigenetique-methylation',
    tier: 5,
    prompt: 'En épigénétique, quel est l’effet habituel d’une hyperméthylation des îlots CpG du promoteur d’un gène suppresseur de tumeur ?',
    options: ['La répression transcriptionnelle (extinction du gène)', 'La surexpression massive du gène', 'La duplication du chromosome', 'L’épissage constitutif accéléré'],
    explanation: 'La méthylation des cytosines (îlots CpG) et la désacétylation des histones condensent la chromatine en hétérochromatine transcriptionnellement inactive.',
  },
  {
    id: 'odds-ratio-risque-relatif',
    tier: 5,
    prompt: 'Dans une étude épidémiologique cas-témoins rétrospective, quelle mesure d’association peut-on calculer directement ?',
    options: ['L’Odds Ratio (OR / rapport de cotes)', 'Le Risque Relatif (RR) direct', 'L’incidence cumulée annuelle', 'La létalité hospitalière'],
    explanation: 'Dans une enquête cas-témoins, la proportion de malades est fixée par l’investigateur : l’incidence et le RR ne sont pas observables directement, on estime l’Odds Ratio.',
  },
]

export function buildDiagnosticExpressPool(
  seed: string,
  count = 24,
  tier: number = DEFAULT_PALIER,
): ModeQuestion[] {
  const palier = clampPalier(tier)
  const rng = seededRng(`diagnostic-express:${seed}:p${palier}`)
  const proches = shuffleWith(
    rng,
    DIAGNOSTICS_SANTE.filter((q) => q.tier <= palier),
  )
  const suite = shuffleWith(
    rng,
    DIAGNOSTICS_SANTE.filter((q) => q.tier > palier),
  )
  const pool = [...proches, ...suite].slice(
    0,
    Math.min(count, DIAGNOSTICS_SANTE.length),
  )
  return pool.map((item) => {
    const bonne = item.options[0]
    const options = shuffleWith(rng, [...item.options])
    return {
      id: `jx-sante-${item.id}`,
      prompt: item.prompt,
      options,
      correctIndex: options.indexOf(bonne),
      explanation: item.explanation,
      subject: 'Physiologie',
    }
  })
}
