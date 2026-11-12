// -----------------------------------------------------------------------------
// ARCHITECTURE DE CONVERSION STUDUEL+ (Inspirée de Duolingo, Shinobi & Supercell)
//
// Pourquoi ce module existe :
// L'audience de Studuel comporte deux segments clés :
//   1. Les MINEURS (collège / lycée, 11–17 ans) : ils n'ont souvent pas de carte
//      bancaire. Pour convertir, le paywall doit :
//      a) leur donner une envie irrésistible (projection de notes, Marcel 24h/24),
//      b) leur fournir l'argumentaire exact qui fait dire « OUI » aux parents
//         (1h de prof particulier classique = 35 € vs Marcel toute l'année =
//         0,92 €/semaine, ou 0,53 €/semaine avec l'offre unique -42 %).
//   2. Les ÉTUDIANTS DU SUPÉRIEUR (18–25 ans, L1–M2, PASS, Droit, Éco, Psycho,
//      STAPS) & les frustrés des concurrents (Kartable, SchoolMouv, Quizlet) :
//      ils ont un petit budget mais peuvent payer seuls si le prix hebdomadaire
//      est symbolique (< 1 €/semaine) et sans risque (essai 7 jours + rappel).
// -----------------------------------------------------------------------------

import type { AgeRange, Frustration, Goal, OnboardingAnswers } from '@/lib/welcome'
import { GRADE_LABELS } from '@/lib/welcome'

export type OffrePaywallId = 'annuel' | 'mensuel' | 'famille' | 'exit_42'

export type OffrePaywall = {
  id: OffrePaywallId
  titre: string
  sousTitre: string
  prixTotalLabel: string
  prixBarreLabel?: string
  prixSemaineLabel: string
  badgeReduction?: string
  essaiJours: number
  recommandee?: boolean
}

export const OFFRES_PAYWALL: readonly OffrePaywall[] = [
  {
    id: 'annuel',
    titre: 'Annuel · Élève & Étudiant',
    sousTitre: '47,99 €/an · facturé après 7 jours',
    prixTotalLabel: '47,99 €/an',
    prixBarreLabel: '119,88 €',
    prixSemaineLabel: '0,92 €',
    badgeReduction: '-60 %',
    essaiJours: 7,
    recommandee: true,
  },
  {
    id: 'mensuel',
    titre: 'Mensuel · Sans engagement',
    sousTitre: '9,99 €/mois · annulable en 1 clic',
    prixTotalLabel: '9,99 €/mois',
    prixSemaineLabel: '2,30 €',
    essaiJours: 7,
  },
  {
    id: 'famille',
    titre: 'Famille · Jusqu’à 3 enfants',
    sousTitre: '14,99 €/mois pour 3 comptes + suivi parent',
    prixTotalLabel: '14,99 €/mois',
    prixSemaineLabel: '1,15 € / enfant',
    badgeReduction: '3 comptes',
    essaiJours: 7,
  },
]

/** L'offre unique déclenchée au clic sur la croix (Exit-Intent Downsell -42 %, Image 4). */
export const OFFRE_UNIQUE_EXIT: OffrePaywall = {
  id: 'exit_42',
  titre: 'Annuel · Bourse Élève & Étudiant',
  sousTitre: '27,99 €/an au lieu de 47,99 €',
  prixTotalLabel: '27,99 €/an',
  prixBarreLabel: '47,99 €',
  prixSemaineLabel: '0,53 €',
  badgeReduction: '-42 %',
  essaiJours: 7,
  recommandee: true,
}

export type AvisEleveParent = {
  id: string
  auteur: string
  profil: string
  note: 5
  texte: string
}

export const AVIS_PAYWALL: readonly AvisEleveParent[] = [
  {
    id: 'avis-concurrent',
    auteur: 'Inès M.',
    profil: 'Élève de 1re · Ex-abonnée Kartable',
    note: 5,
    texte:
      '« Sur les autres applis je lisais des pavés de 15 pages sans rien retenir. Avec Marcel et les duels rapides, j’ai pris +3,5 points en 3 semaines. »',
  },
  {
    id: 'avis-parent',
    auteur: 'Sophie L.',
    profil: 'Maman de Lucas (3e) et Emma (2de)',
    note: 5,
    texte:
      '« Je payais 35 € de l’heure pour un prof particulier une fois par semaine. Là, Marcel lui réexplique ses cours tous les soirs pour moins d’1 € par semaine. »',
  },
  {
    id: 'avis-sup',
    auteur: 'Mehdi K.',
    profil: 'Étudiant en L1 Droit',
    note: 5,
    texte:
      '« Les modes de jeu sur mes matières de fac et le mode Voltaire en français m’ont sauvé mes partiels. Impossible de réviser autrement maintenant. »',
  },
]

/** Les 4 étapes d'analyse ("Labor Illusion", Image 1) affichées pendant que Marcel prépare le plan. */
export function etapesCreationPlan(answers: Partial<OnboardingAnswers>): string[] {
  const classe = answers.grade ? (GRADE_LABELS[answers.grade] ?? answers.grade) : 'ton niveau'
  return [
    `Analyse du programme officiel de ${classe}…`,
    'Diagnostic de ton point de blocage et de ton objectif…',
    `Calibrage de ta routine de ${answers.dailyGoalMinutes ?? 10} min/jour avec Marcel…`,
    'Projection de ta progression sur les 30 prochains jours…',
  ]
}

/** Date cible lisible dans 30 jours (ex. « d'ici le 9 déc. ») pour le graphique (Image 2). */
export function dateDans30JoursLabel(maintenant: Date = new Date()): string {
  const cible = new Date(maintenant.getTime() + 30 * 86_400_000)
  const mois = [
    'janv.',
    'févr.',
    'mars',
    'avr.',
    'mai',
    'juin',
    'juil.',
    'août',
    'sept.',
    'oct.',
    'nov.',
    'déc.',
  ]
  return `d’ici le ${cible.getDate()} ${mois[cible.getMonth()]}`
}

/**
 * Les 5 promesses concrètes affichées sous le graphique de progression (Image 2 :
 * « Avec 10 min/jour, tu seras capable de : »), adaptées au profil de l'élève.
 */
export function promessesProgramme(answers: Partial<OnboardingAnswers>): {
  icone: 'chat' | 'book' | 'star' | 'bolt' | 'shield'
  texte: string
}[] {
  const classe = answers.grade ? (GRADE_LABELS[answers.grade] ?? answers.grade) : 'ta classe'
  const frustration: Frustration = answers.frustration ?? 'procrastination'
  const goal: Goal = answers.goal ?? 'moyenne'

  const ligneFrustration: Record<Frustration, string> = {
    procrastination: 'Lancer tes révisions en 10 secondes sans jamais procrastiner',
    oubli: 'Retenir durablement tes cours grâce aux rappels intelligents avant l’oubli',
    stress: 'Arriver calme et sûr de toi devant chaque sujet de contrôle ou d’examen',
    methode: 'Comprendre chaque chapitre en 5 minutes grâce aux fiches claires de Marcel',
    temps: 'Boucler tout ton programme de la semaine en seulement quelques minutes par jour',
  }

  const ligneObjectif: Record<Goal, string> = {
    controles: 'Gagner +2 à +4 points dès tes prochains contrôles en classe',
    moyenne: 'Faire décoller ta moyenne générale dès ce trimestre',
    examen: 'Maîtriser 100 % des annales et sujets types avant le jour J',
    avance: 'Prendre un chapitre d’avance sur le cours sans effort',
    defi: 'Dominer le classement de ta classe tout en révisant',
  }

  return [
    {
      icone: 'chat',
      texte: 'Poser toutes tes questions à Marcel, ton prof particulier disponible 24h/24',
    },
    {
      icone: 'book',
      texte: ligneFrustration[frustration],
    },
    {
      icone: 'star',
      texte: ligneObjectif[goal],
    },
    {
      icone: 'bolt',
      texte: `Débloquer tous les cours, fiches et annales corrigées de ${classe}`,
    },
    {
      icone: 'shield',
      texte: 'Récolter 60 gemmes chaque semaine dans ton coffre Studuel+',
    },
  ]
}

/** Est-ce un profil mineur (collège / lycée < 18 ans) qui a besoin de convaincre ses parents ? */
export function estProfilMineur(answers: Partial<OnboardingAnswers>): boolean {
  const age: AgeRange | null | undefined = answers.age
  if (age === '18-20' || age === '21+') return false
  if (age === '11-13' || age === '14-15' || age === '16-17') return true
  const g = answers.grade ?? ''
  if (/^(L1|L2|L3|M1|M2|PASS)/i.test(g)) return false
  return true
}

/**
 * Génère le message prêt à envoyer aux parents (WhatsApp / SMS / partage natif)
 * pour qu'un mineur puisse convaincre ses parents en 1 clic.
 */
export function messagePourParents({
  grade,
  offre = 'annuel',
}: {
  grade?: string | null
  offre?: 'annuel' | 'exit_42'
}): { titre: string; texte: string } {
  const classe = grade ? (GRADE_LABELS[grade] ?? grade) : 'ma classe'
  const prix =
    offre === 'exit_42'
      ? '0,53 € par semaine (27,99 €/an avec la bourse élève -42 %)'
      : '0,92 € par semaine (avec 7 jours d’essai gratuit)'

  return {
    titre: 'Studuel+ · Marcel, mon prof particulier',
    texte: `Coucou ! J’utilise Studuel pour réviser tout mon programme de ${classe}. Au lieu d’un prof particulier à 35 € de l’heure, il y a Marcel (un prof particulier IA 24h/24 + toutes les annales corrigées et fiches de révision) pour ${prix}. On peut tester gratuitement pendant 7 jours sans engagement, vous pouvez regarder ?`,
  }
}
