// Qualification juridique — le jeu de Droit (L1 → M2).
// Un fait, un acte ou un litige s'affiche : quelle est la qualification exacte ?
// Gradué en 5 paliers :
//   · Palier 1 : Distinction crime / délit / contravention & personnes
//   · Palier 2 : Vices du consentement & responsabilité civile (L2)
//   · Palier 3 : Infractions pénales & droit administratif (L2–L3)
//   · Palier 4 : Droit des sociétés, travail & libertés (L3–M1)
//   · Palier 5 : Contentieux spécialisés, procédure & M2

import { seededRng, type ModeQuestion } from '@/lib/defi-modes'
import { DEFAULT_PALIER, clampPalier } from '@/lib/jeux/paliers'
import { shuffleWith } from '@/lib/jeux/shuffle'

export type QualificationItem = {
  id: string
  tier: 1 | 2 | 3 | 4 | 5
  prompt: string
  options: readonly [string, string, string, string]
  explanation: string
}

export const QUALIFICATIONS_JURIDIQUES: readonly QualificationItem[] = [
  // Palier 1 (L1)
  {
    id: 'vol-simple',
    tier: 1,
    prompt: 'Soustraire frauduleusement le téléphone d’autrui sans violence : quelle catégorie d’infraction ?',
    options: ['Un délit', 'Un crime', 'Une contravention', 'Une faute civile seule'],
    explanation: 'Le vol simple (art. 311-1 C. pén.) est puni de 3 ans d’emprisonnement : c’est un délit, jugé par le tribunal correctionnel.',
  },
  {
    id: 'stationnement-genant',
    tier: 1,
    prompt: 'Stationner son véhicule sur un emplacement interdit (amende forfaitaire de 35 €) :',
    options: ['Une contravention', 'Un délit routier', 'Un crime', 'Un acte administratif'],
    explanation: 'Les infractions punies d’une seule peine d’amende (jusqu’à 1 500 €) sont des contraventions (classes 1 à 5).',
  },
  {
    id: 'meurtre',
    tier: 1,
    prompt: 'Donner volontairement la mort à autrui sans préméditation (puni de 30 ans de réclusion) :',
    options: ['Un crime (meurtre)', 'Un assassinat', 'Un délit d’homicide', 'Des violences mortelles'],
    explanation: 'L’homicide volontaire sans préméditation est un meurtre (crime) ; avec préméditation, il devient un assassinat.',
  },
  {
    id: 'acte-authentique',
    tier: 1,
    prompt: 'Un contrat de vente immobilière reçu et signé par un notaire est :',
    options: ['Un acte authentique', 'Un acte sous signature privée', 'Un quasi-contrat', 'Un fait juridique'],
    explanation: 'Dressé par un officier public (notaire), l’acte authentique fait foi jusqu’à inscription de faux.',
  },
  {
    id: 'presomption-simple',
    tier: 1,
    prompt: 'Une présomption légale que l’on peut renverser en apportant la preuve contraire est :',
    options: ['Une présomption simple', 'Une présomption irréfragable', 'Un aveu judiciaire', 'Un serment décisoire'],
    explanation: 'La présomption simple (juris tantum) cède devant la preuve contraire, contrairement à la présomption irréfragable.',
  },

  // Palier 2 (L2 — Obligations & Responsabilité)
  {
    id: 'dol-vice',
    tier: 2,
    prompt: 'Un vendeur trafique le compteur kilométrique d’une voiture pour tromper l’acheteur :',
    options: ['Un dol', 'Une erreur sur la valeur', 'Une violence morale', 'Une lésion'],
    explanation: 'Les manœuvres frauduleuses destinées à provoquer une erreur déterminante constituent un dol (art. 1137 C. civ.).',
  },
  {
    id: 'erreur-substance',
    tier: 2,
    prompt: 'Acheter de bonne foi une copie en croyant acquérir une toile authentique de maître :',
    options: ['Une erreur sur les qualités essentielles', 'Une lésion', 'Une caducité', 'Une résolution'],
    explanation: 'L’erreur sur les qualités essentielles de la prestation (art. 1132 C. civ.) est une cause de nullité relative du contrat.',
  },
  {
    id: 'gestion-affaires',
    tier: 2,
    prompt: 'Réparer spontanément la toiture de son voisin absent après une tempête :',
    options: ['Une gestion d’affaires', 'Un enrichissement injustifié', 'Un paiement de l’indu', 'Un mandat tacite'],
    explanation: 'Agir volontairement et utilement pour le compte d’autrui sans mandat est le quasi-contrat de gestion d’affaires (art. 1301 C. civ.).',
  },
  {
    id: 'force-majeure',
    tier: 2,
    prompt: 'Un événement extérieur, imprévisible lors du contrat et irrésistible dans son exécution :',
    options: ['La force majeure', 'L’imprévision', 'L’exception d’inexécution', 'Le fait du prince'],
    explanation: 'La force majeure (art. 1218 C. civ.) exonère le débiteur de sa responsabilité contractuelle.',
  },
  {
    id: 'responsabilite-commettant',
    tier: 2,
    prompt: 'Un livreur salarié cause un accident pendant sa tournée : quel régime engage l’employeur ?',
    options: ['Responsabilité du commettant du fait du préposé', 'Responsabilité des parents', 'Responsabilité contractuelle', 'Garde de la chose seule'],
    explanation: 'Le commettant répond de plein droit des dommages causés par son préposé dans ses fonctions (art. 1242 al. 5 C. civ. ; jurisprudence Costedoat).',
  },

  // Palier 3 (L2–L3 — Pénal spécial & Administratif)
  {
    id: 'escroquerie-abus',
    tier: 3,
    prompt: 'Un comptable détourne des fonds qui lui avaient été remis à titre précaire pour sa mission :',
    options: ['Un abus de confiance', 'Une escroquerie', 'Un vol aggravé', 'Une extorsion'],
    explanation: 'Remise volontaire préalable suivie d’un détournement = abus de confiance (art. 314-1 C. pén.). L’escroquerie trompe pour obtenir la remise.',
  },
  {
    id: 'rep-plein-contentieux',
    tier: 3,
    prompt: 'Un administré demande au juge administratif d’annuler un arrêté municipal illégal :',
    options: ['Un recours pour excès de pouvoir (REP)', 'Un recours de plein contentieux', 'Une question préjudicielle', 'Un référé-provision'],
    explanation: 'Le recours pour excès de pouvoir (arrêt Dame Lamotte) est le procès fait à un acte administratif en vue de son annulation.',
  },
  {
    id: 'legitime-defense',
    tier: 3,
    prompt: 'Riposter immédiatement et de façon proportionnée à une agression injustifiée :',
    options: ['La légitime défense', 'L’état de nécessité', 'L’ordre de la loi', 'L’abolition du discernement'],
    explanation: 'Cause objective d’irresponsabilité pénale (art. 122-5 C. pén.) exigeant une atteinte actuelle et une riposte nécessaire et proportionnée.',
  },
  {
    id: 'service-public-spic',
    tier: 3,
    prompt: 'Un service public géré comme une entreprise privée et financé par les redevances des usagers :',
    options: ['Un SPIC', 'Un SPA', 'Une autorité administrative indépendante', 'Une régie directe'],
    explanation: 'Selon la jurisprudence Bac d’Eloka et Union syndicale des industries aéronautiques, c’est un Service Public Industriel et Commercial (SPIC).',
  },
  {
    id: 'assassinat-premeditation',
    tier: 3,
    prompt: 'Un homicide volontaire commis avec préméditation ou guet-apens est qualifié de :',
    options: ['Assassinat', 'Meurtre aggravé', 'Empoisonnement', 'Violences ayant entraîné la mort'],
    explanation: 'L’article 221-3 du Code pénal qualifie d’assassinat le meurtre commis avec préméditation, puni de la réclusion criminelle à perpétuité.',
  },

  // Palier 4 (L3–M1 — Affaires, Travail, Libertés)
  {
    id: 'abus-biens-sociaux',
    tier: 4,
    prompt: 'Le gérant d’une SARL paie ses vacances personnelles avec la carte bancaire de la société :',
    options: ['Un abus de biens sociaux (ABS)', 'Une banqueroute', 'Un délit d’initié', 'Une concussion'],
    explanation: 'L’usage de mauvaise foi des biens ou du crédit d’une société commerciale à des fins personnelles constitue un ABS (art. L. 241-3 C. com.).',
  },
  {
    id: 'licenciement-faute-grave',
    tier: 4,
    prompt: 'Une faute du salarié qui rend impossible son maintien dans l’entreprise, même pendant le préavis :',
    options: ['Une faute grave', 'Une faute simple', 'Une insuffisance professionnelle', 'Un motif économique'],
    explanation: 'La faute grave prive le salarié de son préavis (contrairement à la faute simple) ; la faute lourde suppose en plus l’intention de nuire.',
  },
  {
    id: 'qpc-filtre',
    tier: 4,
    prompt: 'Contester au cours d’un procès la conformité d’une loi aux droits et libertés constitutionnels :',
    options: ['Une QPC (art. 61-1 Constitution)', 'Un contrôle a priori (art. 61)', 'Un recours en manquement', 'Une exception d’inconventionnalité'],
    explanation: 'La Question Prioritaire de Constitutionnalité (QPC) est filtrée par le Conseil d’État ou la Cour de cassation avant renvoi au Conseil constitutionnel.',
  },
  {
    id: 'action-paulienne',
    tier: 4,
    prompt: 'Un débiteur insolvable donne son appartement pour échapper à ses créanciers. Quelle action ?',
    options: ['L’action paulienne', 'L’action oblique', 'L’action directe', 'La subrogation'],
    explanation: 'L’action paulienne (art. 1341-2 C. civ.) permet au créancier de déclarer inopposable l’acte fait en fraude de ses droits.',
  },
  {
    id: 'refere-liberte',
    tier: 4,
    prompt: 'Saisir en 48 h le juge administratif face à une atteinte grave et manifestement illégale à une liberté :',
    options: ['Le référé-liberté (art. L. 521-2 CJA)', 'Le référé-suspension', 'Le référé-constat', 'Le recours gracieux'],
    explanation: 'Le référé-liberté oblige le juge des référés à statuer en 48 heures pour ordonner toute mesure de sauvegarde d’une liberté fondamentale.',
  },

  // Palier 5 (M1–M2 — Procédure, Fiscal, International & Contentieux)
  {
    id: 'abus-de-droit-fiscal',
    tier: 5,
    prompt: 'Montage juridique artificiel poursuivant un but exclusivement (art. L. 64 LPF) ou principalement fiscal :',
    options: ['Un abus de droit fiscal', 'Un acte anormal de gestion', 'Une erreur comptable', 'Une évasion légale'],
    explanation: 'L’abus de droit par fictivité ou fraude à la loi (art. L. 64 et L. 64 A du LPF) permet à l’administration d’écarter le montage.',
  },
  {
    id: 'fin-de-non-recevoir',
    tier: 5,
    prompt: 'En procédure civile, invoquer la prescription ou le défaut d’intérêt à agir sans examen au fond :',
    options: ['Une fin de non-recevoir', 'Une exception de procédure', 'Une défense au fond', 'Un incident d’instance'],
    explanation: 'Au sens de l’article 122 du CPC, la fin de non-recevoir tend à faire déclarer l’adversaire irrecevable en sa demande, en tout état de cause.',
  },
  {
    id: 'effet-direct-directive',
    tier: 5,
    prompt: 'Une directive européenne non transposée dans le délai est invoquée par un particulier contre l’État :',
    options: ['Effet direct vertical ascendant', 'Effet direct horizontal', 'Inapplicabilité absolue', 'Abrogation de la loi'],
    explanation: 'Une directive précise et inconditionnelle non transposée à temps a un effet direct vertical ascendant (contre l’État), mais pas horizontal (entre particuliers).',
  },
  {
    id: 'garantie-passif',
    tier: 5,
    prompt: 'Dans une cession d’actions (M&A), la clause couvrant une dette fiscale antérieure révélée après le closing :',
    options: ['Une garantie d’actif et de passif (GAP)', 'Une clause d’earn-out', 'Une clause de bad leaver', 'Un pacte de préférence'],
    explanation: 'La GAP indemnise le cessionnaire lorsque survient un passif supplémentaire ou une diminution d’actif dont la cause est antérieure à la cession.',
  },
  {
    id: 'acte-anormal-gestion',
    tier: 5,
    prompt: 'Une société renonce sans contrepartie à percevoir des intérêts sur un prêt consenti à un tiers :',
    options: ['Un acte anormal de gestion (AAG)', 'Un amortissement dérogatoire', 'Un report déficitaire', 'Une provision réglementée'],
    explanation: 'En droit fiscal des affaires, l’acte étranger à l’intérêt de l’entreprise constitue un AAG entraînant la réintégration du manque à gagner au résultat imposable.',
  },
]

export function buildQualificationPenalePool(
  seed: string,
  count = 25,
  tier: number = DEFAULT_PALIER,
): ModeQuestion[] {
  const palier = clampPalier(tier)
  const rng = seededRng(`qualification-penale:${seed}:p${palier}`)
  const proches = shuffleWith(
    rng,
    QUALIFICATIONS_JURIDIQUES.filter((q) => q.tier <= palier),
  )
  const suite = shuffleWith(
    rng,
    QUALIFICATIONS_JURIDIQUES.filter((q) => q.tier > palier),
  )
  const pool = [...proches, ...suite].slice(
    0,
    Math.min(count, QUALIFICATIONS_JURIDIQUES.length),
  )
  return pool.map((item) => {
    const bonne = item.options[0]
    const options = shuffleWith(rng, [...item.options])
    return {
      id: `jx-qualif-${item.id}`,
      prompt: item.prompt,
      options,
      correctIndex: options.indexOf(bonne),
      explanation: item.explanation,
      subject: 'Droit pénal',
    }
  })
}
