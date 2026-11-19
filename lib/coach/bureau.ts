// -----------------------------------------------------------------------------
// L'ÉCRAN DE MARCEL — ce qu'il montre et ce qu'il dit.
//
// Le 16/10/2026, un bureau à quatre onglets (Aujourd'hui · Radar · Toi ·
// Outils). Le 19/11/2026 au matin, un seul écran qui défile ; le soir même,
// MARCEL D'ABORD (Lucas : « ici on n'y comprend rien », « j'aimerais de la
// profondeur ») : la carte de Marcel au premier plan — sa phrase qui dépend de
// l'élève (`bulleDeMarcel`) et UNE action, la séance du jour —, puis ce qu'il
// sait faire en quatre tuiles (`aidesDuJour`), puis le prochain contrôle ; ses
// vingt-quatre outils dans la feuille du « + ».
//
// La règle de la durée tient toujours : « la fatigue va avec la journée — plus
// la journée avance, plus ils sont fatigués, il faut adapter la recommandation
// en temps : 15, 10, 5 minutes ». Il n'y a pas de sélecteur d'humeur : c'est
// l'HEURE DE PARIS qui décide de la longueur de la séance.
//
// Rien ici ne coûte un café : la séance reprend la mission que Réviser choisit
// déjà (lib/mission), le plan du contrôle se déduit de ses chapitres. C'est ce
// qui permet d'offrir la séance, les contrôles et les matières au gratuit.
//
// Logique PURE et testée (bureau.test.ts).
// -----------------------------------------------------------------------------

import { missionHref, type Mission, type MissionPlan } from '../mission'
import { JOURS_FR } from '../time'
import type { ModeCle } from './outils'

/**
 * La seule sous-vue de l'écran qui a gardé son adresse : le mode examen
 * (`/marcel?onglet=examen`, 3e, 1re et terminale), où mènent Réviser, l'outil
 * « Mode examen » et les remarques de Marcel. Les autres onglets du bureau du
 * 16/10 n'existent plus : leur contenu est sur l'écran même.
 */
export const ONGLET_EXAMEN = 'examen'

// ------------------------------------------------- la durée suit la journée

export type Palier = 'complet' | 'moyen' | 'express'

export type Rythme = {
  palier: Palier
  /** La durée proposée ce soir. */
  minutes: 15 | 10 | 5
  /** Le nombre de gestes qui tiennent dans cette durée. */
  nbGestes: 3 | 2 | 1
}

/** Avant 17 h : la version complète. De 17 h à 20 h : 10 min. Après : 5 min. */
export const HEURE_MOYEN = 17
export const HEURE_EXPRESS = 20

export const RYTHMES: Record<Palier, Rythme> = {
  complet: { palier: 'complet', minutes: 15, nbGestes: 3 },
  moyen: { palier: 'moyen', minutes: 10, nbGestes: 2 },
  express: { palier: 'express', minutes: 5, nbGestes: 1 },
}

/** Le rythme de l'heure (de Paris, 0–23). */
export function rythmeDeLHeure(heure: number): Rythme {
  if (!Number.isFinite(heure) || heure < HEURE_MOYEN) return RYTHMES.complet
  if (heure < HEURE_EXPRESS) return RYTHMES.moyen
  return RYTHMES.express
}

// ------------------------------------------------------- la séance du jour

/** Ce qu'on fait du chapitre : le mot qui coiffe son titre sur la carte. */
export type Verbe = 'Reprendre' | 'Découvrir' | 'Préparer'

export type Geste = {
  cle: string
  verbe: Verbe
  titre: string
  detail: string
  minutes: number
  href: string
  /** Le titre du chapitre, tel quel : les raccourcis du champ le citent. */
  chapitre: string
  /** La matière, par son nom (la ligne « Demain ») et son slug (le champ). */
  matiere: string
  slug: string
}

export type Seance = Rythme & {
  /** Ce qui tient dans la durée de ce soir. */
  gestes: Geste[]
  /** Ce qui attend demain — le soir, on n'empile pas. */
  reportes: Geste[]
}

function verbeDuGeste(m: Mission): Verbe {
  if (m.kind === 'controle') return 'Préparer'
  if (m.kind === 'decouverte' || m.isNew) return 'Découvrir'
  return 'Reprendre'
}

function detailDuGeste(m: Mission): string {
  const pourquoi = m.countdown
    ? `contrôle ${m.countdown}`
    : m.progress !== null && !m.isNew
      ? `à ${Math.round(m.progress * 100)} %`
      : 'nouveau'
  return `${m.subjectName} · ${pourquoi} · ${m.minutes} min`
}

function geste(m: Mission): Geste {
  const verbe = verbeDuGeste(m)
  return {
    cle: `${m.kind}:${m.chapterId}`,
    verbe,
    titre: `${verbe} « ${m.chapterTitle} »`,
    detail: detailDuGeste(m),
    minutes: m.minutes,
    href: missionHref(m),
    chapitre: m.chapterTitle,
    matiere: m.subjectName,
    slug: m.subjectSlug,
  }
}

/**
 * Les gestes de ce soir : la mission de Réviser d'abord, puis la suite qu'elle
 * propose, coupés au nombre que l'heure permet. Un même chapitre ne revient
 * jamais deux fois.
 */
export function seanceDuJour(plan: MissionPlan, heure: number): Seance {
  const rythme = rythmeDeLHeure(heure)
  const vus = new Set<string>()
  const tous: Geste[] = []
  for (const m of [plan.mission, ...plan.ensuite]) {
    if (!m || vus.has(m.chapterId)) continue
    vus.add(m.chapterId)
    tous.push(geste(m))
  }
  return { ...rythme, gestes: tous.slice(0, rythme.nbGestes), reportes: tous.slice(rythme.nbGestes) }
}

// --------------------------------------------------------- les jours, en mots

function decaler(jour: string, n: number): Date {
  const d = new Date(`${jour}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d
}

/** « Jeudi » pour le jour `aujourdhui + n`. */
export function nomDuJour(aujourdhui: string, n: number): string {
  const nom = JOURS_FR[decaler(aujourdhui, n).getUTCDay()]
  return nom.charAt(0).toUpperCase() + nom.slice(1)
}

/** « aujourd'hui », « demain », « jeudi » ou « dans 9 jours ». */
export function quandEnMots(aujourdhui: string, dans: number): string {
  if (dans <= 0) return 'aujourd’hui'
  if (dans === 1) return 'demain'
  if (dans < 7) return nomDuJour(aujourdhui, dans).toLowerCase()
  return `dans ${dans} jours`
}

// ---------------------------------------------------- le contrôle qui vient

export type ControleBureau = {
  matiere: string
  slug: string | null
  /** Le premier chapitre du contrôle : là où « Réviser » emmène. */
  chapitreId: string | null
  /** Jours avant le contrôle (0 = aujourd'hui). */
  dans: number
  chapitres: string[]
  /** Préparation : la maîtrise moyenne de ses chapitres, en pourcent. */
  pret: number
}

export type EtapeControle = { quand: string; quoi: string; maintenant: boolean }

const ECLAIR = '5 questions éclair'

/**
 * Le plan jusqu'au contrôle, en trois temps au plus : ce soir le premier
 * chapitre, la veille le suivant, le jour J une révision éclair. Un contrôle
 * demain tient en deux temps, un contrôle aujourd'hui en un.
 */
export function planDuControle(c: Pick<ControleBureau, 'dans' | 'chapitres'>, aujourdhui: string): EtapeControle[] {
  const chapitres = c.chapitres.length > 0 ? c.chapitres : ['Tout le chapitre']
  if (c.dans <= 0) return [{ quand: 'Aujourd’hui', quoi: ECLAIR, maintenant: true }]
  const jourJ = `${nomDuJour(aujourdhui, c.dans)} matin`
  if (c.dans === 1) {
    return [
      { quand: 'Ce soir', quoi: chapitres.join(' · '), maintenant: true },
      { quand: jourJ, quoi: ECLAIR, maintenant: false },
    ]
  }
  const [premier, ...reste] = chapitres
  return [
    { quand: 'Ce soir', quoi: premier, maintenant: true },
    { quand: nomDuJour(aujourdhui, c.dans - 1), quoi: reste.length > 0 ? reste.join(' · ') : 'Tout revoir', maintenant: false },
    { quand: jourJ, quoi: ECLAIR, maintenant: false },
  ]
}

/** La préparation d'un contrôle : la moyenne des maîtrises (0–1) en pourcent. */
export function preparation(valeurs: readonly number[]): number {
  if (valeurs.length === 0) return 0
  const somme = valeurs.reduce((s, v) => s + Math.max(0, Math.min(1, v)), 0)
  return Math.round((somme / valeurs.length) * 100)
}

// ------------------------------------------------------------ la pose de l’heure

/** Marcel bâille, un chocolat à la main, quand la séance passe en express. */
export function poseDuMoment(heure: number): 'salut' | 'soir' {
  return rythmeDeLHeure(heure).palier === 'express' ? 'soir' : 'salut'
}

// ---------------------------------------------------------- ce que dit Marcel

/** Un contrôle « proche » : dans une semaine au plus. */
export const CONTROLE_PROCHE_JOURS = 7

export type MotifBulle = 'reveil' | 'controle-proche' | 'seance-a-faire' | 'seance-faite'

export type EtatBulle = {
  /** L'heure de Paris (0–23). */
  heure: number
  aujourdhui: string
  /** Le prochain contrôle des trois semaines qui viennent, ou `null`. */
  controle: Pick<ControleBureau, 'matiere' | 'dans'> | null
  seance: Pick<Seance, 'minutes' | 'palier' | 'gestes'>
  /** L'élève a déjà travaillé aujourd'hui (le jour compte pour sa série). */
  actifAujourdhui: boolean
  /** Marcel réveillé par un café de recharge : sa phrase passe d'abord. */
  reveil: string | null
}

/** « de Mathématiques », « d’Anglais », « d’Histoire-Géographie ». */
export function deMatiere(nom: string): string {
  return /^[aeiouyhàâéèêëîïôûü]/i.test(nom) ? `d’${nom}` : `de ${nom}`
}

/**
 * LA PHRASE DE MARCEL — elle dépend de l'élève, dans cet ordre :
 *   1. un contrôle annoncé proche ;
 *   2. la séance faite (l'élève a déjà travaillé aujourd'hui) ou rien à
 *      rattraper ;
 *   3. la séance du jour à faire, à la durée de l'heure.
 * « Terminée » n'existe pas en base : c'est « l'élève a déjà travaillé
 * aujourd'hui » (le signal de la série). Avant tout, la phrase de Marcel
 * réveillé par un café, comme depuis le 25/10/2026.
 *
 * Le 19/11/2026 au soir, « Aucun contrôle annoncé, tu m'en annonces un ? » a
 * quitté la phrase : un élève sans contrôle la lisait TOUS LES JOURS, en double
 * avec la ligne du contrôle juste dessous, sans bouton pour répondre. C'est
 * cette ligne qui le demande désormais, avec son bouton « Annoncer ».
 */
export function bulleDeMarcel(e: EtatBulle): { motif: MotifBulle; texte: string } {
  if (e.reveil) return { motif: 'reveil', texte: e.reveil }

  const { controle } = e
  if (controle && controle.dans <= CONTROLE_PROCHE_JOURS) {
    const quand = quandEnMots(e.aujourdhui, controle.dans)
    const suite = controle.dans <= 0 ? 'Cinq questions éclair et tu y vas.' : 'On s’y prépare ?'
    return { motif: 'controle-proche', texte: `Ton contrôle ${deMatiere(controle.matiere)}, c’est ${quand}. ${suite}` }
  }

  if (e.actifAujourdhui) {
    return { motif: 'seance-faite', texte: 'Séance faite aujourd’hui, bravo ! Le reste, c’est du bonus.' }
  }
  if (e.seance.gestes.length === 0) {
    return { motif: 'seance-faite', texte: 'Rien à rattraper aujourd’hui. Une question ? Je suis là.' }
  }
  if (e.seance.palier === 'complet') {
    return { motif: 'seance-a-faire', texte: `Ta séance de ${e.seance.minutes} minutes t’attend. On s’y met ?` }
  }
  if (e.seance.palier === 'moyen') {
    return { motif: 'seance-a-faire', texte: `Une séance de ${e.seance.minutes} minutes, ça passe. On y va ?` }
  }
  return { motif: 'seance-a-faire', texte: `Il est ${e.heure} h : juste l’essentiel, ${e.seance.minutes} minutes.` }
}

// ------------------------------------------------- « Je peux t'aider à… »

/** Les quatre outils mis en avant, par leur clé du catalogue (lib/coach/catalogue-outils). */
export type OutilAide = 'explique' | 'interroge' | 'fiche' | 'exercice'

export type Aide = {
  outil: OutilAide
  /** Le mode du champ qu'elle arme (lib/coach/outils). */
  mode: ModeCle
  /**
   * La demande qu'elle écrit dans le champ — c'est l'élève qui envoie. Vide :
   * l'outil est armé, le champ prend le focus et l'élève écrit.
   */
  texte: string
  /** La matière qu'elle règle (slug), ou `null` pour garder la courante. */
  matiere: string | null
  /** Le chapitre dont elle parle, cité sous son nom ; `null` : ce que fait l'outil. */
  sur: string | null
}

/**
 * « JE PEUX T'AIDER À… » (19/11/2026, soir) — les quatre gestes qu'un élève
 * demande le plus à Marcel, en grosses tuiles sous sa carte : à la place du
 * « + » qui cachait tout et des raccourcis coupés au-dessus du champ.
 *
 * « Interroge-moi » et « Fais-moi une fiche » visent le chapitre de la séance
 * (la demande est écrite, l'élève envoie) ; « Explique-moi » et « Je bloque »
 * arment l'outil sans rien écrire — l'élève sait seul ce qu'il n'a pas compris.
 */
export function aidesDuJour(seance: Pick<Seance, 'gestes'>): Aide[] {
  const [premier] = seance.gestes
  const ch = premier ? `« ${premier.chapitre} »` : null
  const slug = premier?.slug ?? null

  return [
    { outil: 'explique', mode: 'explique', texte: '', matiere: null, sur: null },
    {
      outil: 'interroge',
      mode: 'interroge',
      texte: ch ? `Interroge-moi sur ${ch}.` : '',
      matiere: slug,
      sur: premier?.chapitre ?? null,
    },
    {
      outil: 'fiche',
      mode: 'fiche',
      texte: ch ? `Fais-moi une fiche sur ${ch}.` : '',
      matiere: slug,
      sur: premier?.chapitre ?? null,
    },
    { outil: 'exercice', mode: 'exercice', texte: '', matiere: null, sur: null },
  ]
}
