// APPELER MARCEL (30/11/2026, d'après Wilgo) — les règles pures de l'appel :
// les minutes (miroir de la migration 655), les trois façons d'appeler, la
// consigne envoyée au modèle, le décompte d'un tour et le texte nettoyé pour
// être DIT (pas de dièses ni d'étoiles dans une voix).
//
// Le chemin d'un tour : la voix de l'élève (enregistrée dans le navigateur) →
// /api/marcel/appel → reconnaissance (ElevenLabs) → réponse (le modèle de
// Marcel, consigne d'appel) → voix de Marcel (ElevenLabs) → l'écran la joue
// pendant que ses lèvres bougent (`TeteParlante`).

/** Studuel+ : 30 minutes par semaine. MIROIR de `marcel_appel_plafond(true)`. */
export const APPEL_SECONDES_PLUS = 1800
/** Gratuit : 5 minutes d'essai, une fois. MIROIR de `marcel_appel_plafond(false)`. */
export const APPEL_SECONDES_ESSAI = 300
/** Un tour ne se décompte jamais plus que ça (miroir du LEAST de la 655). */
export const APPEL_SECONDES_MAX_TOUR = 120
/** La parole de l'élève au plus, par tour : au-delà, l'enregistrement s'arrête. */
export const APPEL_PAROLE_MAX_S = 45
/** Débit de lecture moyen d'une voix française, en caractères par seconde. */
const CARACTERES_PAR_SECONDE = 14

export type ModeAppel = 'interroge' | 'explique' | 'langue'

export const MODES_APPEL: readonly {
  id: ModeAppel
  titre: string
  description: string
  /** Ce qu'on demande au champ « sujet ». */
  sujet: string
}[] = [
  {
    id: 'interroge',
    titre: 'Interroge-moi sur ma leçon',
    description: 'Dis-moi le chapitre, je te pose des questions à l’oral.',
    sujet: 'Le chapitre ou la leçon (ex. : la Révolution française)',
  },
  {
    id: 'explique',
    titre: 'Explique-moi',
    description: 'Un cours, un exercice, une notion qui bloque.',
    sujet: 'Ce qui te bloque (facultatif)',
  },
  {
    id: 'langue',
    titre: 'Conversation en langue',
    description: 'Discute avec moi dans la langue que tu apprends.',
    sujet: 'Un thème de conversation (facultatif)',
  },
]

export type LangueAppel = 'anglais' | 'espagnol' | 'allemand' | 'italien'

export const LANGUES_APPEL: readonly { id: LangueAppel; libelle: string; code: string; nomAnglais: string }[] = [
  { id: 'anglais', libelle: 'Anglais', code: 'en', nomAnglais: 'English' },
  { id: 'espagnol', libelle: 'Espagnol', code: 'es', nomAnglais: 'Spanish' },
  { id: 'allemand', libelle: 'Allemand', code: 'de', nomAnglais: 'German' },
  { id: 'italien', libelle: 'Italien', code: 'it', nomAnglais: 'Italian' },
]

export function estModeAppel(v: unknown): v is ModeAppel {
  return v === 'interroge' || v === 'explique' || v === 'langue'
}
export function estLangueAppel(v: unknown): v is LangueAppel {
  return LANGUES_APPEL.some((l) => l.id === v)
}
export function langueAppel(id: LangueAppel) {
  return LANGUES_APPEL.find((l) => l.id === id) ?? LANGUES_APPEL[0]
}

/** La langue PARLÉE pendant l'appel (code ISO pour la reconnaissance). */
export function codeLangueParlee(mode: ModeAppel, langue: LangueAppel | null): string {
  return mode === 'langue' && langue ? langueAppel(langue).code : 'fr'
}

export type ReglagesAppel = {
  mode: ModeAppel
  sujet: string
  langue: LangueAppel | null
  /** La classe de l'élève (« 4e »), pour régler le niveau ; null si inconnue. */
  classe: string | null
}

/**
 * LA CONSIGNE D'APPEL. Une voix ne lit pas un cours : 1 à 3 phrases courtes,
 * un ton oral, aucune mise en forme, et TOUJOURS une relance (une question)
 * pour que la conversation continue. Marcel ne donne pas la réponse d'un
 * exercice toute faite : il guide.
 */
export function consigneAppel(r: ReglagesAppel): string {
  const sujet = r.sujet.trim().slice(0, 200)
  const niveau = r.classe ? `L'élève est en ${r.classe}. Adapte ton vocabulaire à son niveau.` : ''
  const commun = [
    'Tu es Marcel, le castor prof de Studuel : chaleureux, malicieux, un peu pince-sans-rire, jamais méchant.',
    'Tu es AU TÉLÉPHONE avec un élève : ta réponse sera lue à voix haute.',
    'Réponds en 1 à 3 phrases courtes, comme à l’oral. Jamais de liste, de titre, de symbole, de formule écrite ni d’émoji.',
    'Termine presque toujours par une question courte pour relancer l’élève.',
    'Si l’élève parle d’autre chose que ses études ou de quelque chose d’inquiétant, ramène-le gentiment au travail ; s’il semble en danger, conseille-lui d’en parler à un adulte de confiance.',
    niveau,
  ]
  const propre =
    r.mode === 'interroge'
      ? [
          `Tu interroges l'élève à l'oral sur : ${sujet || 'la leçon qu’il te dira'}.`,
          'Pose UNE question à la fois. Quand il répond, dis en une phrase si c’est juste ou corrige-le, puis pose la question suivante, un peu plus difficile s’il a réussi.',
        ]
      : r.mode === 'explique'
        ? [
            sujet ? `L'élève veut comprendre : ${sujet}.` : 'Demande d’abord à l’élève ce qui le bloque.',
            'Explique simplement, avec un exemple concret, puis vérifie qu’il a compris par une petite question.',
            'Ne donne jamais la solution d’un exercice toute faite : guide-le pas à pas.',
          ]
        : (() => {
            const l = langueAppel(r.langue ?? 'anglais')
            return [
              `Tu parles UNIQUEMENT en ${l.nomAnglais} (${l.libelle.toLowerCase()}), jamais en français, même si l'élève parle français.`,
              sujet ? `Le thème de la conversation : ${sujet}.` : 'Propose un thème de conversation simple de la vie quotidienne.',
              'Parle lentement, avec des phrases simples. Si l’élève fait une faute, redis sa phrase correctement en passant, sans faire la leçon.',
            ]
          })()
  return [...commun, ...propre].filter(Boolean).join('\n')
}

/** La première phrase de Marcel quand il décroche (écrite d'avance : elle ne coûte pas de modèle). */
export function phraseDeDecroche(r: ReglagesAppel, prenom: string | null): string {
  const nom = prenom ? ` ${prenom}` : ''
  if (r.mode === 'langue') {
    const debut: Record<LangueAppel, string> = {
      anglais: `Hello${nom}! It's Marcel. How are you today?`,
      espagnol: `¡Hola${nom}! Soy Marcel. ¿Qué tal estás hoy?`,
      allemand: `Hallo${nom}! Hier ist Marcel. Wie geht es dir heute?`,
      italien: `Ciao${nom}! Sono Marcel. Come stai oggi?`,
    }
    return debut[r.langue ?? 'anglais']
  }
  if (r.mode === 'interroge') {
    const sujet = r.sujet.trim()
    return sujet
      ? `Salut${nom}, c’est Marcel ! On révise « ${sujet.slice(0, 80)} ». Prêt ? Première question : dis-moi avec tes mots de quoi parle ce chapitre.`
      : `Salut${nom}, c’est Marcel ! Sur quelle leçon je t’interroge ?`
  }
  return r.sujet.trim()
    ? `Salut${nom}, c’est Marcel ! On regarde ça ensemble. Dis-moi ce que tu as déjà compris.`
    : `Salut${nom}, c’est Marcel ! Qu’est-ce qui te bloque ?`
}

/**
 * Ce qu'un tour coûte, en secondes : la parole de l'élève (bornée) plus le
 * temps de lire la réponse de Marcel. Toujours au moins 1, jamais plus que
 * le plafond d'un tour.
 */
export function secondesDuTour(secondesEleve: number, reponse: string): number {
  const eleve = Number.isFinite(secondesEleve) ? Math.min(APPEL_PAROLE_MAX_S, Math.max(0, secondesEleve)) : 0
  const marcel = reponse.length / CARACTERES_PAR_SECONDE
  return Math.max(1, Math.min(APPEL_SECONDES_MAX_TOUR, Math.ceil(eleve + marcel)))
}

/** Le texte tel qu'il sera DIT : sans markdown, sans émoji, sans espaces en trop. */
export function texteADire(texte: string): string {
  return texte
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*[-*•]\s+/gm, '')
    .replace(/^\s*\d+[.)]\s+/gm, '')
    .replace(/[*_~]{1,3}([^*_~]+)[*_~]{1,3}/g, '$1')
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 900)
}

export type EtatAppel = {
  abonne: boolean
  plafond: number
  utilise: number
  restant: number
}

/** Lit `marcel_appel_etat()` ; null si illisible. */
export function lireEtatAppel(brut: unknown): EtatAppel | null {
  if (!brut || typeof brut !== 'object') return null
  const r = brut as Record<string, unknown>
  const n = (v: unknown) => (Number.isFinite(Number(v)) ? Math.max(0, Math.floor(Number(v))) : 0)
  const plafond = n(r.plafond)
  if (plafond === 0) return null
  return { abonne: r.abonne === true, plafond, utilise: n(r.utilise), restant: n(r.restant) }
}

/** « 5 min », « 1 min », « 40 s ». */
export function formatTempsAppel(secondes: number): string {
  const s = Math.max(0, Math.floor(secondes))
  if (s >= 60) return `${Math.floor(s / 60)} min`
  return `${s} s`
}

/** La ligne sous le bouton « Appeler » : ce qu'il reste. */
export function ligneTempsRestant(e: EtatAppel): string {
  if (e.restant <= 0) {
    return e.abonne ? 'Tes minutes d’appel de la semaine sont écoulées.' : 'Ton essai d’appel est terminé.'
  }
  return e.abonne
    ? `Il te reste ${formatTempsAppel(e.restant)} d’appel cette semaine`
    : `Il te reste ${formatTempsAppel(e.restant)} d’appel · essai gratuit`
}

/** Un tour de la conversation, tel que l'écran le garde (et le renvoie). */
export type TourAppel = { role: 'eleve' | 'marcel'; texte: string }

/** L'historique renvoyé au modèle : les 8 derniers tours, chacun borné. */
export function historiquePourModele(tours: readonly TourAppel[]): TourAppel[] {
  return tours
    .filter((t) => (t.role === 'eleve' || t.role === 'marcel') && typeof t.texte === 'string' && t.texte.trim())
    .slice(-8)
    .map((t) => ({ role: t.role, texte: t.texte.trim().slice(0, 600) }))
}
