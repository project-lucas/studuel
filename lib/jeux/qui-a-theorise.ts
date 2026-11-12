// Qui a théorisé ? — le jeu de Psychologie (L1 → M2).
// Une expérience célèbre, un concept clinique, un biais cognitif ou un modèle
// neuropsychologique s'affiche : quel auteur ou quel mécanisme s'y rattache ?
// Gradué en 5 paliers de la L1 au Master 2.

import { seededRng, type ModeQuestion } from '@/lib/defi-modes'
import { DEFAULT_PALIER, clampPalier } from '@/lib/jeux/paliers'
import { shuffleWith } from '@/lib/jeux/shuffle'

export type PsychoTheorieItem = {
  id: string
  tier: 1 | 2 | 3 | 4 | 5
  prompt: string
  options: readonly [string, string, string, string]
  explanation: string
}

export const THEORIES_PSYCHO: readonly PsychoTheorieItem[] = [
  // Palier 1 (L1 — Grands fondateurs & Expériences classiques)
  {
    id: 'pavlov-conditionnement',
    tier: 1,
    prompt: 'Associer le son d’une cloche à la nourriture jusqu’à provoquer la salivation du chien :',
    options: ['Ivan Pavlov (conditionnement classique)', 'B. F. Skinner (conditionnement opérant)', 'Jean Piaget (constructivisme)', 'Sigmund Freud (psychanalyse)'],
    explanation: 'Pavlov démontre le réflexe conditionnel : un stimulus neutre associé au stimulus inconditionnel devient un stimulus conditionnel.',
  },
  {
    id: 'piaget-stades',
    tier: 1,
    prompt: 'La permanence de l’objet, l’assimilation et l’accommodation chez l’enfant sont théorisées par :',
    options: ['Jean Piaget', 'John Bowlby', 'Lev Vygotski', 'Erik Erikson'],
    explanation: 'Jean Piaget décrit le développement de l’intelligence en stades (sensori-moteur, préopératoire, opérations concrètes, formelles).',
  },
  {
    id: 'milgram-autorite',
    tier: 1,
    prompt: '65 % des sujets administrent un choc électrique fictif de 450 volts sur ordre d’un expérimentateur en blouse :',
    options: ['Stanley Milgram (soumission à l’autorité)', 'Solomon Asch (conformisme)', 'Philip Zimbardo (effet Lucifer)', 'Muzafer Sherif (normalisation)'],
    explanation: 'L’expérience de Milgram (1963) à Yale révèle la puissance de l’état agentique face à une autorité perçue comme légitime.',
  },
  {
    id: 'asch-lignes',
    tier: 1,
    prompt: 'Un sujet donne une réponse manifestement fausse sur la longueur d’une ligne pour suivre le groupe unanime :',
    options: ['Solomon Asch (conformisme)', 'Stanley Milgram (obéissance)', 'Kurt Lewin (leadership)', 'Leon Festinger (dissonance)'],
    explanation: 'Le paradigme des lignes d’Asch (1951) illustre l’influence normative du groupe majoritaire sur le jugement individuel.',
  },
  {
    id: 'skinner-boite',
    tier: 1,
    prompt: 'Un rat apprend à appuyer sur un levier grâce à une récompense alimentaire ou pour éviter un choc :',
    options: ['B. F. Skinner (conditionnement opérant)', 'John Watson (Petit Albert)', 'Edward Tolman (carte cognitive)', 'Noam Chomsky (innéisme)'],
    explanation: 'Dans la boîte de Skinner, le comportement est modulé par ses conséquences : renforcement positif, négatif ou punition.',
  },

  // Palier 2 (L2 — Cognitive, Sociale, Développement)
  {
    id: 'baddeley-memoire-travail',
    tier: 2,
    prompt: 'Boucle phonologique, calepin visuo-spatial, tampon épisodique et administrateur central :',
    options: ['Alan Baddeley (mémoire de travail)', 'Endel Tulving (mémoire épisodique)', 'Hermann Ebbinghaus (courbe de l’oubli)', 'George Miller (empan 7 ± 2)'],
    explanation: 'Baddeley et Hitch (1974, 2000) remplacent le stock court terme passif par un système dynamique à composantes multiples.',
  },
  {
    id: 'festinger-dissonance',
    tier: 2,
    prompt: 'Modifier ses attitudes après avoir agi contre ses convictions pour réduire un inconfort psychologique :',
    options: ['Leon Festinger (dissonance cognitive)', 'Albert Bandura (auto-efficacité)', 'Fritz Heider (attribution causale)', 'Henri Tajfel (identité sociale)'],
    explanation: 'Dans l’expérience à 1 $ vs 20 $ de Festinger et Carlsmith (1959), les sujets payés 1 $ changent d’attitude pour réduire leur dissonance.',
  },
  {
    id: 'bowlby-ainsworth-attachement',
    tier: 2,
    prompt: 'La « Situation étrange » distinguant l’attachement sécure, évitant et ambivalent-résistant :',
    options: ['John Bowlby & Mary Ainsworth', 'Donald Winnicott', 'René Spitz', 'Mélanie Klein'],
    explanation: 'Fondée sur la théorie de l’attachement de Bowlby, la Situation étrange d’Ainsworth observe la réaction de l’enfant à la séparation et aux retrouvailles.',
  },
  {
    id: 'vygotski-zpd',
    tier: 2,
    prompt: 'La « Zone Proximale de Développement » (ZPD) et l’étayage social de l’apprentissage :',
    options: ['Lev Vygotski & Jerome Bruner', 'Jean Piaget', 'Burrhus Skinner', 'Noam Chomsky'],
    explanation: 'Chez Vygotski, l’enfant réalise d’abord avec l’aide d’autrui (interpsychique) ce qu’il saura faire seul demain (intrapsychique).',
  },
  {
    id: 'stroop-interference',
    tier: 2,
    prompt: 'Mettre plus de temps à nommer l’encre bleue du mot « ROUGE » car la lecture est automatisée :',
    options: ['L’effet Stroop (inhibition cognitive)', 'L’effet Primauté-Récence', 'L’effet Pygmalion', 'L’effet Halo'],
    explanation: 'La tâche de Stroop (1935) mesure le contrôle exécutif et la capacité d’inhibition de la réponse automatique de lecture.',
  },

  // Palier 3 (L3 — Neurosciences, Clinique, Biais cognitifs)
  {
    id: 'kahneman-tversky-systemes',
    tier: 3,
    prompt: 'Système 1 (intuitif, rapide, heuristiques) vs Système 2 (analytique, lent) et aversion à la perte :',
    options: ['Daniel Kahneman & Amos Tversky', 'Herbert Simon', 'Antonio Damasio', 'Stanislas Dehaene'],
    explanation: 'Prix Nobel d’économie 2002, Kahneman formalise avec Tversky la théorie des perspectives et les biais des heuristiques de jugement.',
  },
  {
    id: 'broca-wernicke',
    tier: 3,
    prompt: 'Une lésion frontale inférieure gauche entraînant un discours non fluent, télégraphique, mais une compréhension préservée :',
    options: ['L’aphasie de Broca', 'L’aphasie de Wernicke', 'La prosopagnosie', 'L’héminégligence spatiale'],
    explanation: 'Paul Broca (1861) localise la production articulée du langage dans la 3e circonvolution frontale gauche (Wernicke = aphasie fluente sans compréhension).',
  },
  {
    id: 'bandura-bobo-auto-efficacite',
    tier: 3,
    prompt: 'L’apprentissage social vicariant (poupée Bobo) et le sentiment d’efficacité personnelle (SEP) :',
    options: ['Albert Bandura', 'Martin Seligman', 'Carl Rogers', 'Aaron Beck'],
    explanation: 'Bandura montre qu’on apprend en observant un modèle sans renforcement direct et que la croyance en sa capacité (SEP) prédit l’action.',
  },
  {
    id: 'beck-triade-cognitive',
    tier: 3,
    prompt: 'En TCC de la dépression, la vision négative de soi, du monde et de l’avenir forme :',
    options: ['La triade cognitive d’Aaron Beck', 'L’impuissance apprise de Seligman', 'Le clivage du Moi de Freud', 'La congruence de Carl Rogers'],
    explanation: 'Aaron Beck fonde la thérapie cognitive sur la restructuration des schémas dysfonctionnels et des distorsions cognitives.',
  },
  {
    id: 'erreur-fondamentale-attribution',
    tier: 3,
    prompt: 'Surestimer les causes internes (personnalité) et sous-estimer la situation pour expliquer le comportement d’autrui :',
    options: ['L’erreur fondamentale d’attribution (Ross)', 'Le biais d’autocomplaisance', 'La corrélation illusoire', 'La paresse sociale (Ringelmann)'],
    explanation: 'Lee Ross (1977) nomme erreur fondamentale d’attribution (ou biais d’internalité) cette tendance systématique chez l’observateur.',
  },

  // Palier 4 (M1 — Psychométrie, Psychopathologie, Neuropsychologie)
  {
    id: 'alpha-cronbach',
    tier: 4,
    prompt: 'En psychométrie, quel indice mesure la cohérence interne (homogénéité) des items d’une échelle ?',
    options: ['L’alpha de Cronbach (ou oméga de McDonald)', 'Le test t de Student', 'Le khi-deux d’indépendance', 'La validité prédictive'],
    explanation: 'L’alpha de Cronbach (souvent attendu ≥ 0,70) évalue la fidélité par consistance interne d’un questionnaire mesurant un construit.',
  },
  {
    id: 'patient-hm-hippocampe',
    tier: 4,
    prompt: 'Chez le patient H.M. (Scoville & Milner), la résection bilatérale hippocampique a provoqué :',
    options: ['Une amnésie antérograde déclarative avec mémoire procédurale intacte', 'Une perte totale du langage parlé', 'Une cécité corticale complète', 'Une disparition des réflexes moteurs'],
    explanation: 'Le cas H.M. a prouvé la dissociation entre mémoire épisodique/déclarative (dépendante de l’hippocampe) et mémoire procédurale implicite.',
  },
  {
    id: 'karasek-job-strain',
    tier: 4,
    prompt: 'En psychologie du travail, une forte demande psychologique combinée à une faible latitude décisionnelle :',
    options: ['Le modèle du « Job Strain » de Karasek', 'Le déséquilibre effort-récompense de Siegrist', 'Le burnout de Maslach', 'L’effet Hawthorne d’Elton Mayo'],
    explanation: 'Robert Karasek (1979) montre que la tension au travail (job strain) maximale survient quand de fortes exigences s’accompagnent d’une faible autonomie (modérée par le soutien social).',
  },
  {
    id: 'theorie-esprit-sally-anne',
    tier: 4,
    prompt: 'Que mesure la tâche de fausse croyance de « Sally et Anne » (Baron-Cohen, Leslie & Frith) ?',
    options: ['La Théorie de l’Esprit (ToM) de 1er ordre', 'La mémoire sémantique à long terme', 'L’empan visuo-spatial de Corsi', 'Le quotient intellectuel verbal'],
    explanation: 'Réussie vers 4–5 ans, la tâche teste la capacité à attribuer à autrui une croyance différente de la réalité connue par l’enfant.',
  },
  {
    id: 'dsm5-ptsd',
    tier: 4,
    prompt: 'Reviviscences intrusives, évitement, altérations négatives de l’humeur et hyperréactivité plus d’un mois après un trauma :',
    options: ['Le Trouble de Stress Post-Traumatique (TSPT)', 'L’état de stress aigu (< 1 mois)', 'Le trouble panique avec agoraphobie', 'Le trouble obsessionnel-compulsif'],
    explanation: 'Dans le DSM-5, la persistance de ces quatre clusters symptomatiques au-delà d’un mois signe le TSPT (en deçà d’un mois : stress aigu).',
  },

  // Palier 5 (M2 — Recherche, Clinique avancée, Neuropsychologie)
  {
    id: 'erreur-type-1-alpha',
    tier: 5,
    prompt: 'En statistiques inférentielles, rejeter l’hypothèse nulle H₀ alors qu’elle est vraie dans la population :',
    options: ['L’erreur de type I (risque α, faux positif)', 'L’erreur de type II (risque β, faux négatif)', 'La puissance statistique (1 − β)', 'La taille d’effet (d de Cohen)'],
    explanation: 'Le seuil α (souvent 0,05) borne la probabilité de conclure à tort à l’existence d’un effet (erreur de première espèce).',
  },
  {
    id: 'miyake-fonctions-executives',
    tier: 5,
    prompt: 'Quelles sont les trois fonctions exécutives de base du modèle factoriel de Miyake et al. (2000) ?',
    options: ['Inhibition, mise à jour (updating) et flexibilité mentale (shifting)', 'Attention soutenue, encodage et rappel libre', 'Praxies, gnosies et langage', 'Conditionnement, habituation et sensibilisation'],
    explanation: 'Miyake et al. (2000) démontrent l’unité et la diversité des trois fonctions exécutives : inhibition, mise à jour en mémoire de travail et flexibilité.',
  },
  {
    id: 'damasio-marqueurs-somatiques',
    tier: 5,
    prompt: 'À travers l’Iowa Gambling Task et le cas Phineas Gage, quel rôle des émotions dans la décision rationnelle est proposé ?',
    options: ['L’hypothèse des marqueurs somatiques d’Antonio Damasio', 'La théorie périphérique de James-Lange', 'Le modèle de l’évaluation cognitive de Lazarus', 'La loi de Yerkes-Dodson'],
    explanation: 'Damasio montre qu’une lésion du cortex préfrontal ventromédian prive le sujet des signaux corporels émotionnels nécessaires aux choix avantageux.',
  },
  {
    id: 'alliance-therapeutique-bordin',
    tier: 5,
    prompt: 'Selon Bordin (1979), quelles sont les trois composantes de l’alliance thérapeutique (facteur commun majeur d’efficacité) ?',
    options: ['Accord sur les buts, accord sur les tâches et lien affectif', 'Transfert, contre-transfert et interprétation', 'Exposition, désensibilisation et renforcement', 'Anamnèse, diagnostic et prescription'],
    explanation: 'La méta-analyse des psychothérapies montre que l’alliance de travail (buts, tâches, lien de confiance) prédit fortement l’issue thérapeutique.',
  },
]

export function buildQuiATheorisePool(
  seed: string,
  count = 24,
  tier: number = DEFAULT_PALIER,
): ModeQuestion[] {
  const palier = clampPalier(tier)
  const rng = seededRng(`qui-a-theorise:${seed}:p${palier}`)
  const proches = shuffleWith(
    rng,
    THEORIES_PSYCHO.filter((q) => q.tier <= palier),
  )
  const suite = shuffleWith(
    rng,
    THEORIES_PSYCHO.filter((q) => q.tier > palier),
  )
  const pool = [...proches, ...suite].slice(
    0,
    Math.min(count, THEORIES_PSYCHO.length),
  )
  return pool.map((item) => {
    const bonne = item.options[0]
    const options = shuffleWith(rng, [...item.options])
    return {
      id: `jx-psycho-${item.id}`,
      prompt: item.prompt,
      options,
      correctIndex: options.indexOf(bonne),
      explanation: item.explanation,
      subject: 'Psychologie cognitive',
    }
  })
}
