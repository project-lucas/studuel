// Filière de l'effort — le jeu de STAPS (L1 → M2).
// Un effort sportif, un geste biomécanique ou une adaptation à l'entraînement
// s'affiche : identifie la filière énergétique, le régime musculaire ou le
// mécanisme moteur exact. Gradué en 5 paliers.

import { seededRng, type ModeQuestion } from '@/lib/defi-modes'
import { DEFAULT_PALIER, clampPalier } from '@/lib/jeux/paliers'
import { shuffleWith } from '@/lib/jeux/shuffle'

export type FiliereEffortItem = {
  id: string
  tier: 1 | 2 | 3 | 4 | 5
  prompt: string
  options: readonly [string, string, string, string]
  explanation: string
}

export const FILIERES_EFFORT: readonly FiliereEffortItem[] = [
  // Palier 1 (L1 — Filières énergétiques & Anatomie fonctionnelle)
  {
    id: 'sprint-6s-alactique',
    tier: 1,
    prompt: 'Un haltérophile réalise un arraché explosif en 3 secondes. Quelle filière énergétique domine ?',
    options: ['Anaérobie alactique (ATP-PCr)', 'Anaérobie lactique (glycolyse)', 'Aérobie (oxydative)', 'Bêta-oxydation des lipides'],
    explanation: 'Pour un effort explosif très bref (< 7–10 s), le muscle hydrolyse immédiatement ses stocks d’ATP et de phosphocréatine sans O₂ ni lactate.',
  },
  {
    id: 'marathon-aerobie',
    tier: 1,
    prompt: 'Courir un marathon en 3 heures sollicite principalement quelle filière énergétique ?',
    options: ['La filière aérobie', 'La filière anaérobie alactique', 'La filière anaérobie lactique pure', 'La créatine kinase seule'],
    explanation: 'Au-delà de quelques minutes, la resynthèse d’ATP repose presque exclusivement sur l’oxydation des glucides et des lipides en présence d’O₂.',
  },
  {
    id: '400m-lactique',
    tier: 1,
    prompt: 'Un sprint prolongé de 45 secondes (400 m piste) sollicite au maximum quelle filière ?',
    options: ['Anaérobie lactique (glycolyse anaérobie)', 'Anaérobie alactique pure', 'Lipolyse aérobie', 'Néoglucogenèse hépatique'],
    explanation: 'Entre 15 s et ~1 min 30 d’effort maximal, la glycolyse anaérobie domine la puissance énergétique, accumulant des ions H⁺ et du lactate.',
  },
  {
    id: 'regime-isometrique',
    tier: 1,
    prompt: 'Maintenir la position de gainage (planche) ou de la chaise sans mouvement articulaire est une contraction :',
    options: ['Isométrique (statique)', 'Concentrique', 'Excentrique (pliométrique)', 'Isocinétique'],
    explanation: 'En régime isométrique, le muscle développe une force sans variation de sa longueur globale (travail mécanique externe nul).',
  },
  {
    id: 'regime-excentrique',
    tier: 1,
    prompt: 'Lors de la descente contrôlée d’un squat, les quadriceps freinent la charge tout en s’allongeant : quel régime ?',
    options: ['Excentrique', 'Concentrique', 'Isométrique', 'Passif relâché'],
    explanation: 'En contraction excentrique, les insertions musculaires s’éloignent pendant que le muscle résiste à l’étirement (régime produisant la tension maximale).',
  },

  // Palier 2 (L2 — Physiologie de l'exercice & Biomécanique)
  {
    id: 'debit-cardiaque-formule',
    tier: 2,
    prompt: 'Quelle est la relation fondamentale définissant le débit cardiaque (Qc) à l’exercice ?',
    options: ['Qc = Fréquence cardiaque (FC) × Volume d’éjection systolique (VES)', 'Qc = FC / VES', 'Qc = Pression artérielle × FC', 'Qc = VO₂max × FC'],
    explanation: 'Exprimé en L/min, le débit cardiaque est le produit de la fréquence cardiaque (batt/min) par le volume éjecté à chaque systole (L).',
  },
  {
    id: 'equation-fick',
    tier: 2,
    prompt: 'Selon l’équation de Fick, la consommation d’oxygène (VO₂) est égale au débit cardiaque multiplié par :',
    options: ['La différence artério-veineuse en O₂ (CaO₂ − CvO₂)', 'La ventilation minute (VE)', 'La lactatémie sanguine', 'La pression partielle alvéolaire'],
    explanation: 'VO₂ = Qc × (CaO₂ − CvO₂) : elle dépend du transport central d’O₂ (Qc) et de l’extraction périphérique par les muscles actifs.',
  },
  {
    id: 'fibres-type-1-2x',
    tier: 2,
    prompt: 'Quelles fibres musculaires sont lentes, très riches en mitochondries et en myoglobine, et résistantes à la fatigue ?',
    options: ['Les fibres de type I (oxydatives lentes)', 'Les fibres de type IIx (glycolytiques rapides)', 'Les fibres de type IIb pures', 'Les chondrocytes'],
    explanation: 'Les unités motrices de type I (slow-twitch) ont une vitesse de contraction lente mais une capacité oxydative et d’endurance très élevée.',
  },
  {
    id: 'moment-force-bras-levier',
    tier: 2,
    prompt: 'En biomécanique, comment se calcule le moment d’une force musculaire par rapport au centre articulaire ?',
    options: ['Force × bras de levier perpendiculaire (M = F × d⊥)', 'Force / vitesse angulaire', 'Masse × accélération linéaire', 'Force + longueur du segment'],
    explanation: 'Le moment articulaire (en N·m) dépend de l’intensité de la force et de la distance perpendiculaire entre l’axe de rotation et la ligne d’action du tendon.',
  },
  {
    id: 'pliometrie-cea',
    tier: 2,
    prompt: 'Enchaîner immédiatement une phase excentrique rapide et une phase concentrique (ex. drop jump) exploite :',
    options: ['Le cycle étirement-détente (pliométrie)', 'L’inhibition réciproque de Sherrington', 'L’hypertrophie sarcoplasmique', 'Le réflexe tendineux de Golgi'],
    explanation: 'Le cycle étirement-raccourcissement restitue l’énergie élastique emmagasinée dans les composantes élastiques série et active le réflexe myotatique.',
  },

  // Palier 3 (L3 — Entraînement, Contrôle moteur, Psychologie du sport)
  {
    id: 'surcompensation',
    tier: 3,
    prompt: 'Après une charge d’entraînement suivie d’une récupération adéquate, le niveau de performance dépasse le niveau initial :',
    options: ['Le principe de surcompensation', 'Le surentraînement chronique', 'Le désentraînement (detraining)', 'La dette d’oxygène'],
    explanation: 'La fatigue aiguë déclenche des adaptations biologiques anaboliques qui, après récupération, élèvent la capacité fonctionnelle (surcompensation).',
  },
  {
    id: 'vma-definition',
    tier: 3,
    prompt: 'En course à pied, comment appelle-t-on la plus petite vitesse de course permettant d’atteindre VO₂max ?',
    options: ['La Vitesse Maximale Aérobie (VMA)', 'Le premier seuil ventilatoire (SV1)', 'La vitesse critique anaérobie', 'La réserve de vitesse maximale'],
    explanation: 'La VMA dépend à la fois de VO₂max et de l’économie de course (coût énergétique par kilomètre) ; elle se maintient environ 4 à 8 minutes.',
  },
  {
    id: 'loi-fitts',
    tier: 3,
    prompt: 'En contrôle moteur, quelle loi énonce que le temps d’atteinte d’une cible augmente avec la distance et diminue avec la taille de la cible ?',
    options: ['La loi de Fitts (compromis vitesse-précision)', 'La loi de Hick-Hyman', 'La loi de Hill (force-vitesse)', 'La loi de Henneman'],
    explanation: 'La loi de Fitts formalise l’indice de difficulté ID = log₂(2D/W) liant la vitesse du mouvement à l’exigence de précision spatiale.',
  },
  {
    id: 'principe-henneman',
    tier: 3,
    prompt: 'Selon le principe de taille de Henneman, dans quel ordre les unités motrices sont-elles recrutées quand la force augmente ?',
    options: ['Des plus petites (type I) vers les plus grandes (type IIa puis IIx)', 'Des plus rapides (IIx) vers les plus lentes (I)', 'Toutes simultanément dès 10 % de force', 'De façon aléatoire à chaque essai'],
    explanation: 'Les petits motoneurones α (seuil d’excitabilité bas, fibres I) sont recrutés en premier ; les grands motoneurones (fibres II) s’ajoutent quand la force croît.',
  },
  {
    id: 'motivation-autodetermination',
    tier: 3,
    prompt: 'Chez Deci et Ryan (théorie de l’autodétermination), quels sont les trois besoins psychologiques fondamentaux ?',
    options: ['Autonomie, compétence et proximité sociale', 'Victoire, salaire et célébrité', 'Anxiété, éveil et agressivité', 'Imitation, obéissance et compétition'],
    explanation: 'La satisfaction des besoins d’autonomie, de compétence et d’affiliation nourrit la motivation intrinsèque et l’engagement durable en APSA.',
  },

  // Palier 4 (M1 — Biomécanique avancée, Physiologie & APA)
  {
    id: 'relation-hill',
    tier: 4,
    prompt: 'Selon la relation hyperbolique force-vitesse de Hill en régime concentrique, lorsque la vitesse de raccourcissement augmente :',
    options: ['La force maximale développée diminue', 'La force maximale augmente linéairement', 'La puissance reste toujours constante', 'La force dépasse la force excentrique'],
    explanation: 'En concentrique, moins de ponts d’actine-myosine ont le temps de se former à haute vitesse : la force décroît quand la vitesse croît (puissance maximale vers ~1/3 de Vmax).',
  },
  {
    id: 'seuil-ventilatoire-2',
    tier: 4,
    prompt: 'Lors d’une épreuve d’effort incrémentale, le second seuil ventilatoire (SV2 / seuil de décompensation) correspond à :',
    options: ['Une hyperventilation disproportionnée (↑ VE/VCO₂) face à l’acidose métabolique', 'L’arrêt complet de la production de lactate', 'La baisse de la fréquence cardiaque', 'Un quotient respiratoire inférieur à 0,70'],
    explanation: 'Au-delà de SV2, le tamponnage des ions H⁺ par les bicarbonates ne suffit plus : l’acidose stimule les chémorécepteurs et fait exploser VE/VCO₂.',
  },
  {
    id: 'boucle-ouverte-schmidt',
    tier: 4,
    prompt: 'Pour un geste balistique très rapide (< 150 ms, ex. frappe de balle), quel mode de contrôle moteur domine selon Schmidt ?',
    options: ['Le contrôle en boucle ouverte (programme moteur généralisé)', 'La rétroaction visuelle continue en boucle fermée', 'Le réflexe spinal isolé sans cortex', 'L’apprentissage par essai sans mémoire'],
    explanation: 'Sous 150–200 ms, le délai de traitement des rétroactions sensorielles est trop long : le mouvement s’exécute en boucle ouverte (feedforward).',
  },
  {
    id: 'apa-diabete-type2',
    tier: 4,
    prompt: 'En Activité Physique Adaptée (APA) chez le patient diabétique de type 2, comment la contraction musculaire capte-t-elle le glucose en aigu ?',
    options: ['Par translocation des transporteurs GLUT4 indépendamment de l’insuline (voie AMPK/Ca²⁺)', 'Uniquement en doublant la sécrétion pancréatique d’insuline', 'En bloquant la glycolyse musculaire', 'En transformant le glucose en corps cétoniques'],
    explanation: 'L’exercice active l’AMPK et le flux calcique, provoquant la translocation membranaire de GLUT4 même en cas d’insulinorésistance.',
  },

  // Palier 5 (M2 — Ingénierie de la performance, Neurophysiologie & Recherche)
  {
    id: 'affutage-tapering',
    tier: 5,
    prompt: 'En planification de la performance (Mujika & Padilla), quelle est la règle optimale d’un affûtage (tapering) pré-compétitif de 2 semaines ?',
    options: ['Réduire le volume de 40–60 % tout en maintenant l’intensité et la fréquence', 'Arrêter totalement l’entraînement pendant 14 jours', 'Doubler le volume à basse intensité', 'Réduire l’intensité de 50 % et augmenter le volume'],
    explanation: 'Maintenir l’intensité préserve les adaptations physiologiques tandis que la baisse du volume dissipe la fatigue accumulée (gain moyen de ~2–3 %).',
  },
  {
    id: 'fatigue-centrale-peripherique',
    tier: 5,
    prompt: 'Comment la technique de la secousse surimposée (interpolation de secousse par électrostimulation) distingue-t-elle la fatigue centrale ?',
    options: ['Une force additionnelle produite par le choc électrique pendant une contraction volontaire maximale (CVM)', 'Une disparition totale du signal EMG au repos', 'Une hausse isolée de la température cutanée', 'Une rupture mécanique du tendon d’Achille'],
    explanation: 'Si un stimulus électrique surimposé pendant une CVM augmente encore la force, c’est que le système nerveux central ne recrute pas 100 % des unités motrices (déficit d’activation centrale).',
  },
  {
    id: 'cinematique-inverse',
    tier: 5,
    prompt: 'En analyse biomécanique 3D sur plateforme de force, quelle méthode calcule les moments articulaires internes à partir des forces de réaction au sol et des accélérations segmentaires ?',
    options: ['La dynamique inverse (équations de Newton-Euler)', 'La seule goniométrie statique', 'La calorimétrie indirecte', 'Laspirométrie en circuit ouvert'],
    explanation: 'La dynamique inverse remonte de proche en proche (pied → cheville → genou → hanche) à partir des forces externes et des données anthropométriques et cinématiques.',
  },
  {
    id: 'hypoxie-lhth',
    tier: 5,
    prompt: 'Quel est le principe du protocole d’altitude « Live High – Train Low » (Levine & Stray-Gundersen) ?',
    options: ['Vivre en altitude (stimulation EPO/masse d’Hb) et s’entraîner en plaine (maintien des vitesses et flux d’O₂)', 'Vivre en plaine et dormir en caisson hyperbare', 'S’entraîner uniquement à 4 000 m sans descendre', 'Supprimer tous les glucides en altitude'],
    explanation: 'Séjourner vers 2 000–2 500 m active HIF-1α et l’érythropoïèse, tandis que redescendre pour les séances intenses évite la baisse de puissance mécanique liée à l’hypoxie.',
  },
]

export function buildFiliereEffortPool(
  seed: string,
  count = 24,
  tier: number = DEFAULT_PALIER,
): ModeQuestion[] {
  const palier = clampPalier(tier)
  const rng = seededRng(`filiere-effort:${seed}:p${palier}`)
  const proches = shuffleWith(
    rng,
    FILIERES_EFFORT.filter((q) => q.tier <= palier),
  )
  const suite = shuffleWith(
    rng,
    FILIERES_EFFORT.filter((q) => q.tier > palier),
  )
  const pool = [...proches, ...suite].slice(
    0,
    Math.min(count, FILIERES_EFFORT.length),
  )
  return pool.map((item) => {
    const bonne = item.options[0]
    const options = shuffleWith(rng, [...item.options])
    return {
      id: `jx-staps-${item.id}`,
      prompt: item.prompt,
      options,
      correctIndex: options.indexOf(bonne),
      explanation: item.explanation,
      subject: 'Physiologie de l’exercice',
    }
  })
}
