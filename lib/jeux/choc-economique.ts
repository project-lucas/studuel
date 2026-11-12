// Choc économique — le jeu d'Économie-gestion (L1 → M2).
// Un choc macroéconomique, une décision de marché ou une opération financière
// s'affiche : quel est l'effet ou le diagnostic exact ?
// Gradué en 5 paliers de la L1 au Master 2.

import { seededRng, type ModeQuestion } from '@/lib/defi-modes'
import { DEFAULT_PALIER, clampPalier } from '@/lib/jeux/paliers'
import { shuffleWith } from '@/lib/jeux/shuffle'

export type ChocEcoItem = {
  id: string
  tier: 1 | 2 | 3 | 4 | 5
  prompt: string
  options: readonly [string, string, string, string]
  explanation: string
}

export const CHOCS_ECONOMIQUES: readonly ChocEcoItem[] = [
  // Palier 1 (L1 — Offre, Demande, Comptabilité de base)
  {
    id: 'hausse-prix-substitut',
    tier: 1,
    prompt: 'Le prix du café flambe fortement. Que se passe-t-il sur la demande de thé (bien substituable) ?',
    options: ['Elle augmente', 'Elle baisse', 'Elle devient nulle', 'Rien ne bouge'],
    explanation: 'Deux biens substituables ont une élasticité-prix croisée positive : la hausse du prix du café reporte les consommateurs vers le thé.',
  },
  {
    id: 'pib-definition',
    tier: 1,
    prompt: 'Dans l’approche par la production, comment se calcule le PIB aux prix de base ?',
    options: ['Somme des valeurs ajoutées brutes', 'Somme des chiffres d’affaires', 'Somme des profits nets', 'Exportations − Importations'],
    explanation: 'Additionner les chiffres d’affaires compterait plusieurs fois les consommations intermédiaires : le PIB additionne les valeurs ajoutées.',
  },
  {
    id: 'bilan-equilibre',
    tier: 1,
    prompt: 'En comptabilité générale, quelle égalité fondamentale est toujours vérifiée au bilan ?',
    options: ['Total Actif = Total Passif', 'Produits = Charges', 'Trésorerie = Résultat', 'Capitaux propres = Dettes'],
    explanation: 'Chaque emploi (Actif) est financé par une ressource (Passif) : l’Actif est toujours égal au Passif.',
  },
  {
    id: 'bien-giffen',
    tier: 1,
    prompt: 'Pour un bien normal, lorsque son prix augmente, la quantité demandée :',
    options: ['Diminue', 'Augmente', 'Double', 'Reste constante'],
    explanation: 'Selon la loi de la demande, la quantité demandée d’un bien normal est une fonction décroissante de son prix.',
  },
  {
    id: 'amortissement-comptable',
    tier: 1,
    prompt: 'Constater comptablement la perte de valeur irréversible d’une machine par l’usure du temps :',
    options: ['Un amortissement', 'Une dépréciation', 'Une provision pour risque', 'Un dividende'],
    explanation: 'L’amortissement constate une dépréciation définitive et irréversible d’une immobilisation ; la dépréciation constate une perte réversible.',
  },

  // Palier 2 (L2 — Macro IS-LM, Monnaie, Micro concurrence)
  {
    id: 'taux-directeur-bce',
    tier: 2,
    prompt: 'La BCE relève ses taux directeurs de 150 points de base. Quel est l’objectif principal ?',
    options: ['Freiner l’inflation', 'Relancer le crédit immobilier', 'Déprécier l’euro', 'Augmenter le déficit public'],
    explanation: 'Une politique monétaire restrictive renchérit le crédit, ralentit la demande globale et ramène l’inflation vers la cible de 2 %.',
  },
  {
    id: 'multiplicateur-keynesien',
    tier: 2,
    prompt: 'Si la propension marginale à consommer vaut c = 0,8 (économie fermée sans impôt), le multiplicateur vaut :',
    options: ['5', '1,25', '0,8', '8'],
    explanation: 'Le multiplicateur keynésien simple vaut k = 1 / (1 − c) = 1 / 0,2 = 5.',
  },
  {
    id: 'monopole-recette-marginale',
    tier: 2,
    prompt: 'Pour un monopoleur, comment se situe la recette marginale (Rm) par rapport au prix (P) ?',
    options: ['Rm < P', 'Rm = P', 'Rm > P', 'Rm = Coût fixe'],
    explanation: 'Pour vendre une unité de plus, le monopole doit baisser le prix sur toutes les unités : sa recette marginale est donc inférieure au prix.',
  },
  {
    id: 'effet-eviction',
    tier: 2,
    prompt: 'Dans le modèle IS-LM, une relance budgétaire par l’emprunt fait monter le taux d’intérêt et réduit :',
    options: ['L’investissement privé (effet d’éviction)', 'Les dépenses publiques', 'La masse monétaire', 'Le taux d’imposition'],
    explanation: 'La hausse du taux d’intérêt induite par la demande de monnaie évince une partie de l’investissement privé.',
  },
  {
    id: 'bfr-signification',
    tier: 2,
    prompt: 'En analyse financière, que se passe-t-il si les clients paient à 60 jours et les fournisseurs à 30 jours ?',
    options: ['Un Besoin en Fonds de Roulement (BFR) positif', 'Une trésorerie excédentaire automatique', 'Un fonds de roulement négatif', 'Une perte nette'],
    explanation: 'Le décalage entre le décaissement rapide des fournisseurs et l’encaissement tardif des clients crée un BFR à financer.',
  },

  // Palier 3 (L3 — Finance, Économie internationale, Contrôle de gestion)
  {
    id: 'van-positive',
    tier: 3,
    prompt: 'Un projet d’investissement affiche une Valeur Actuelle Nette (VAN) strictement positive au coût du capital :',
    options: ['Le projet crée de la valeur (à accepter)', 'Le projet détruit de la valeur', 'Le TRI est inférieur au taux d’actualisation', 'Le projet est déficitaire'],
    explanation: 'Une VAN > 0 signifie que les flux de trésorerie actualisés dépassent la mise initiale : le TRI est supérieur au coût du capital.',
  },
  {
    id: 'avantage-comparatif',
    tier: 3,
    prompt: 'Selon David Ricardo, un pays moins productif dans TOUS les biens a-t-il intérêt à échanger ?',
    options: ['Oui, selon son avantage comparatif', 'Non, jamais (autarcie)', 'Seulement avec des droits de douane', 'Uniquement s’il dévalue sa monnaie'],
    explanation: 'Chaque pays gagne à se spécialiser dans le bien où son coût d’opportunité relatif est le plus faible (avantage comparatif).',
  },
  {
    id: 'seuil-rentabilite',
    tier: 3,
    prompt: 'En contrôle de gestion, le seuil de rentabilité (point mort) est atteint lorsque :',
    options: ['Marge sur coût variable = Charges fixes', 'Chiffre d’affaires = Coûts variables', 'Résultat = Chiffre d’affaires', 'Coût marginal = 0'],
    explanation: 'Au point mort, la marge sur coût variable couvre exactement les charges fixes : le résultat est nul (au-delà, l’entreprise est bénéficiaire).',
  },
  {
    id: 'dilemme-prisonnier',
    tier: 3,
    prompt: 'Dans le dilemme du prisonnier en théorie des jeux, l’équilibre de Nash en stratégies dominantes est :',
    options: ['Sous-optimal au sens de Pareto', 'Un optimum de Pareto', 'Impossible à atteindre', 'Un monopole naturel'],
    explanation: 'Chaque joueur a individuellement intérêt à trahir, ce qui conduit à un équilibre de Nash moins favorable que la coopération mutuelle.',
  },
  {
    id: 'selection-adverse',
    tier: 3,
    prompt: 'Sur le marché de l’occasion d’Akerlof (« Market for Lemons »), l’asymétrie d’information avant contrat crée :',
    options: ['L’anti-sélection (sélection adverse)', 'L’aléa moral', 'Un bien collectif pur', 'Une concurrence pure'],
    explanation: 'L’asymétrie d’information ex ante (avant la signature) chasse les bons produits du marché : c’est la sélection adverse (aléa moral = ex post).',
  },

  // Palier 4 (M1 — Économétrie, Finance d'entreprise & Marchés)
  {
    id: 'medaf-beta',
    tier: 4,
    prompt: 'Dans le MEDAF (CAPM), une action ayant un coefficient bêta (β) égal à 1,5 est :',
    options: ['Plus volatile que le marché (amplifie ses mouvements)', 'Sans risque comme un bon du Trésor', 'Décorrélée du marché', 'Contra-cyclique (β < 0)'],
    explanation: 'Un β > 1 qualifie un titre offensif qui amplifie les variations du portefeuille de marché et exige une prime de risque plus élevée.',
  },
  {
    id: 'mco-heteroscedasticite',
    tier: 4,
    prompt: 'En économétrie, si la variance des erreurs dépend de la variable explicative (hétéroscédasticité), l’estimateur MCO reste :',
    options: ['Sans biais mais non optimal (tests t faussés)', 'Biaisé et non convergent', 'Parfaitement efficace (BLUE)', 'Impossible à calculer'],
    explanation: 'Sous hétéroscédasticité, les MCO restent sans biais et convergents, mais perdent la variance minimale et biaisent les écarts-types (correction de White).',
  },
  {
    id: 'wacc-effet-levier',
    tier: 4,
    prompt: 'Pourquoi le coût de la dette entre-t-il après impôt kd × (1 − IS) dans le calcul du CMPC (WACC) ?',
    options: ['Les intérêts d’emprunt sont fiscalement déductibles', 'Les dividendes sont exonérés d’impôt', 'La dette n’a aucun risque', 'Le capital social est amortissable'],
    explanation: 'La déductibilité fiscale des charges d’intérêts crée un bouclier fiscal (tax shield) qui réduit le coût net de l’endettement.',
  },
  {
    id: 'triangle-incompatibilite',
    tier: 4,
    prompt: 'Selon le triangle de Mundell, un pays en changes fixes avec libre circulation des capitaux perd :',
    options: ['L’autonomie de sa politique monétaire', 'Sa politique budgétaire', 'Sa monnaie nationale', 'Son commerce extérieur'],
    explanation: 'On ne peut cumuler changes fixes, mobilité parfaite des capitaux et politique monétaire autonome : le taux d’intérêt doit défendre la parité.',
  },
  {
    id: 'prix-obligation-taux',
    tier: 4,
    prompt: 'Lorsque les taux d’intérêt du marché obligataire montent, le prix des obligations à taux fixe déjà émises :',
    options: ['Baisse mécaniquement', 'Augmente dans la même proportion', 'Reste égal au pair', 'Devient négatif'],
    explanation: 'Le prix d’une obligation est la somme actualisée de ses coupons fixes : si le taux d’actualisation monte, la valeur présente baisse.',
  },

  // Palier 5 (M2 — Corporate Finance, Économétrie avancée, Stratégie)
  {
    id: 'endogeneite-vi',
    tier: 5,
    prompt: 'En présence d’endogénéité (corrélation entre un régresseur X et le terme d’erreur u), quelle méthode corrige le biais ?',
    options: ['Les Variables Instrumentales (DMC / 2SLS)', 'Les Moindres Carrés Ordinaires (MCO)', 'Les écarts-types robustes de White', 'L’ajout d’une constante'],
    explanation: 'Un instrument Z pertinent (corrélé à X) et exogène (non corrélé à u) permet d’estimer l’effet causal par Doubles Moindres Carrés.',
  },
  {
    id: 'modigliani-miller',
    tier: 5,
    prompt: 'Dans un marché parfait sans impôt ni coûts de faillite (Modigliani-Miller 1958), la valeur de l’entreprise :',
    options: ['Est indépendante de sa structure financière', 'Est maximale avec 100 % de dette', 'Est maximale avec 0 % de dette', 'Dépend uniquement des dividendes'],
    explanation: 'Le théorème MM1 montre qu’en l’absence de frictions fiscales et de coûts de détresse, le partage dette/capitaux propres est neutre sur la valeur de l’actif.',
  },
  {
    id: 'difference-in-differences',
    tier: 5,
    prompt: 'Quelle est l’hypothèse clé d’identification d’une évaluation par Doubles Différences (Diff-in-Diff) ?',
    options: ['Les tendances parallèles en l’absence de traitement', 'L’homoscédasticité des résidus', 'La normalité de la variable dépendante', 'L’absence d’effet fixe temporel'],
    explanation: 'Pour que la Diff-in-Diff mesure l’effet causal, le groupe traité et le groupe de contrôle auraient dû suivre des trajectoires parallèles sans réforme.',
  },
  {
    id: 'option-call-couverture',
    tier: 5,
    prompt: 'En finance de marché, que donne le droit (sans obligation) d’une option d’achat (Call européen) à l’échéance ?',
    options: ['Acheter le sous-jacent au prix d’exercice (strike)', 'Vendre le sous-jacent au prix d’exercice', 'Recevoir un coupon fixe garanti', 'Annuler une dette bancaire'],
    explanation: 'Le détenteur d’un Call exerce son option si le cours spot ST dépasse le strike K, réalisant un payoff max(ST − K, 0).',
  },
  {
    id: 'free-cash-flow-firm',
    tier: 5,
    prompt: 'Dans une valorisation DCF, à quel taux actualise-t-on les Free Cash Flows to the Firm (FCFF) ?',
    options: ['Au WACC (coût moyen pondéré du capital)', 'Au coût des capitaux propres (Ke) seul', 'Au taux sans risque (Rf)', 'Au taux d’inflation'],
    explanation: 'Les FCFF reviennent à l’ensemble des apporteurs de fonds (actionnaires et prêteurs) et s’actualisent donc au WACC pour obtenir la Valeur d’Entreprise.',
  },
]

export function buildChocEconomiquePool(
  seed: string,
  count = 25,
  tier: number = DEFAULT_PALIER,
): ModeQuestion[] {
  const palier = clampPalier(tier)
  const rng = seededRng(`choc-economique:${seed}:p${palier}`)
  const proches = shuffleWith(
    rng,
    CHOCS_ECONOMIQUES.filter((q) => q.tier <= palier),
  )
  const suite = shuffleWith(
    rng,
    CHOCS_ECONOMIQUES.filter((q) => q.tier > palier),
  )
  const pool = [...proches, ...suite].slice(
    0,
    Math.min(count, CHOCS_ECONOMIQUES.length),
  )
  return pool.map((item) => {
    const bonne = item.options[0]
    const options = shuffleWith(rng, [...item.options])
    return {
      id: `jx-eco-${item.id}`,
      prompt: item.prompt,
      options,
      correctIndex: options.indexOf(bonne),
      explanation: item.explanation,
      subject: 'Macroéconomie',
    }
  })
}
