// Sound design façon Duolingo — micro-feedbacks synthétisés en WebAudio,
// jingles premium (assets Mixkit dans public/sounds/) pour les moments forts.
// Utilisable uniquement côté client ; préférence persistée en localStorage.

import { audioContexte, sortieEffets } from '@/lib/audio-contexte'
import { getVolume } from '@/lib/volumes'
import { vibrerMotif } from '@/lib/natif/coque'
import { boucleSon, demiTonsCompte, demiTonsPerle, demiTonsTombe, jouerFichier, jouerSon, prechargerFichiers } from '@/lib/sons-studuel'
import { adresseSonBoss, sonsDuBoss, type MomentSonBoss } from '@/lib/combat/boss-scene'
import { comboSemitones, comboTier, transpose, buzzPattern } from '@/lib/juice'
import {
  correctTones,
  countdownTone,
  lifeLostTones,
  loseTones,
  stepClearedTones,
  tickTone,
  winTones,
  wrongTones,
  type GameTimbre,
  type ToneSpec,
} from '@/lib/game-audio'
import { pressBuzz, pressTones, type PressIntent } from '@/lib/press'
import {
  fillTone,
  finishTones,
  goldenTones,
  heartbeatTones,
  overtakeTones,
  rivalGoodTones,
  rivalWrongTones,
  sprintTones,
  vsTones,
} from '@/lib/duel/audio'
import {
  battleTones,
  edgeBumpTones,
  noticeKoTones,
  noticeOkTones,
  openTones,
} from '@/lib/ui-audio'

const STORAGE_KEY = 'scolaria-sound'

export function isSoundOn(): boolean {
  if (typeof window === 'undefined') return false
  return window.localStorage.getItem(STORAGE_KEY) !== 'off'
}

export function setSoundOn(on: boolean): void {
  window.localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off')
  for (const l of soundListeners) l()
}

// L'interrupteur est maintenant à PLUSIEURS endroits (l'en-tête d'une session
// de flashcards, la page Compte). Sans ce petit canal, couper le son sur l'un
// laissait l'autre afficher un haut-parleur allumé jusqu'au prochain montage :
// deux interrupteurs qui se contredisent sur le même réglage, c'est un réglage
// auquel on cesse de faire confiance.
//
// Un Set d'abonnés plutôt qu'un contexte React : `setSoundOn` est appelé depuis
// du code non-React (rien pour l'instant, mais c'est un module utilitaire), et
// un provider de plus dans le layout pour un booléen serait cher payé.
type SoundListener = () => void
const soundListeners = new Set<SoundListener>()

/** Contrat `useSyncExternalStore` : prévient quand la préférence change. */
export function subscribeSound(listener: SoundListener): () => void {
  soundListeners.add(listener)
  // Un autre ONGLET peut aussi avoir changé le réglage : le même compte, le
  // même localStorage, deux fenêtres ouvertes. C'est fréquent sur un ordinateur
  // familial, et l'événement `storage` est fait exactement pour ça.
  const surStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) listener()
  }
  window.addEventListener('storage', surStorage)
  return () => {
    soundListeners.delete(listener)
    window.removeEventListener('storage', surStorage)
  }
}

/** Snapshot serveur : le rendu SSR ne voit aucun localStorage. */
export function getSoundOnServer(): boolean {
  return false
}

const ensureCtx = audioContexte

// Une note avec une petite enveloppe pour éviter les clics.
function note(
  freq: number,
  startIn: number,
  duration: number,
  type: OscillatorType = 'sine',
  peak = 0.05,
) {
  const audio = ensureCtx()
  if (!audio) return
  const t0 = audio.currentTime + startIn
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)
  osc.connect(gain).connect(sortieEffets(audio))
  osc.start(t0)
  osc.stop(t0 + duration + 0.05)
}

// Jingles premium : joués via <audio>, fallback synthé si l'asset ne charge pas.
const ASSETS = {
  coin: '/sounds/coin.mp3',
  unlock: '/sounds/unlock.mp3',
  treasure: '/sounds/treasure.mp3',
  levelUp: '/sounds/level-up.mp3',
  sessionComplete: '/sounds/session-complete.mp3',
} as const

type AssetName = keyof typeof ASSETS

const assetCache = new Map<AssetName, HTMLAudioElement>()
let dernierPerleMs = -Infinity
let dernierTombeMs = -Infinity

function playAsset(name: AssetName, volume: number, fallback?: () => void) {
  if (typeof window === 'undefined') return
  let el = assetCache.get(name)
  if (!el) {
    el = new Audio(ASSETS[name])
    el.preload = 'auto'
    assetCache.set(name, el)
  }
  el.currentTime = 0
  el.volume = volume * getVolume('effets')
  el.play().catch(() => fallback?.())
}

export const sfx = {
  // Tap de navigation. Rendu par le MÊME moteur que le clic des boutons
  // (lib/press) : partout où l'app appelait déjà `sfx.tap()` — barre d'onglets,
  // croix de fermeture, pastilles de classe — le retour devient celui d'un
  // bouton pressé, sans avoir à toucher ces fichiers un par un.
  tap() {
    press('neutral')
  },
  // Retour / fermeture d'une fenêtre : la DESCENTE commune à toute l'app (croix
  // de pop-up, flèche retour, voile qu'on tape pour fermer). Deux notes qui
  // descendent — l'oreille entend « on recule ». Passe par le même moteur de
  // clic que les boutons (dédup + haptique compris).
  back() {
    press('back')
  },
  // Ouverture d'un dossier de matières OU entrée dans un mode de jeu : le même
  // « pwip » qui monte, avec un léger retour haptique. Ces deux gestes ouvrent
  // quelque chose — ils doivent sonner pareil.
  open() {
    playTones(openTones())
    uiVibrate(9)
  },

  // Rebond d'extrémité (rubber-band) au bout d'une liste (cf. ScrollEdgeSound).
  edgeBump() {
    playTones(edgeBumpTones())
  },
  // Le toast qui apparaît (cf. components/Toaster). Le canal de retour GLOBAL
  // de l'app — « Enregistré », « Il te manque 45 pièces » — était le seul
  // endroit muet d'une interface où tout le reste parle, et il s'affiche
  // au-dessus de la barre d'onglets : loin de l'endroit qu'on regarde après
  // avoir tapé un bouton. Sans son, un refus pouvait naître et mourir (3,2 s)
  // hors du champ de vision.
  //
  // Le refus NE VIBRE PAS. On y a pensé, et c'est une erreur : l'haptique de
  // l'app dit « ton geste est passé » (clic, ouverture, Battle). La faire dire
  // aussi « ton geste est refusé » lui retirerait tout sens.
  notice(kind: 'success' | 'error') {
    playTones(kind === 'error' ? noticeKoTones() : noticeOkTones())
  },
  // « MATCH CLASSÉ » — le bouton central de l'arène, et le SEUL son épique de
  // l'app : cuivres + coup grave + un rumble haptique plus appuyé que le reste.
  battle() {
    playTones(battleTones())
    uiVibrate([14, 30, 22])
  },
  // Une page du carnet de Moi qui tourne : un souffle de papier — du bruit
  // blanc passé dans un filtre qui balaie de l'aigu vers le médium, comme une
  // feuille qui fend l'air puis se pose. `vite` : feuilleté (onglet), plus
  // court et plus doux.
  page(vite = false) {
    if (!isSoundOn()) return
    const audio = ensureCtx()
    if (!audio) return
    const duree = vite ? 0.16 : 0.32
    const t0 = audio.currentTime
    const tampon = audio.createBuffer(1, Math.ceil(audio.sampleRate * duree), audio.sampleRate)
    const canal = tampon.getChannelData(0)
    for (let i = 0; i < canal.length; i++) canal[i] = Math.random() * 2 - 1
    const source = audio.createBufferSource()
    source.buffer = tampon
    const filtre = audio.createBiquadFilter()
    filtre.type = 'bandpass'
    filtre.Q.value = 0.9
    filtre.frequency.setValueAtTime(5200, t0)
    filtre.frequency.exponentialRampToValueAtTime(1400, t0 + duree)
    const gain = audio.createGain()
    gain.gain.setValueAtTime(0.0001, t0)
    gain.gain.exponentialRampToValueAtTime(vite ? 0.05 : 0.09, t0 + duree * 0.35)
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duree)
    source.connect(filtre).connect(gain).connect(sortieEffets(audio))
    source.start(t0)
    source.stop(t0 + duree + 0.02)
    if (!vite) uiVibrate(6)
  },
  // Retournement de carte : petit clic doux.
  flip() {
    if (!isSoundOn()) return
    note(660, 0, 0.07, 'triangle', 0.03)
  },
  // Bonne réponse : deux notes ascendantes.
  correct() {
    if (!isSoundOn()) return
    note(523.25, 0, 0.1) // do
    note(783.99, 0.09, 0.14) // sol
  },
  // Bonne réponse EN SÉRIE : la même récompense, mais transposée vers le haut à
  // chaque bonne réponse d'affilée. C'est le cœur du « juice » — la montée se
  // ressent immédiatement et donne envie d'enchaîner. Plafonnée par
  // `comboSemitones` pour ne pas finir dans des aigus pénibles. Une troisième
  // note s'ajoute à partir du palier « en feu » pour marquer le cap.
  correctCombo(streak: number) {
    if (!isSoundOn()) return
    const up = comboSemitones(streak)
    note(transpose(523.25, up), 0, 0.1) // do transposé
    note(transpose(783.99, up), 0.09, 0.14) // sol transposé
    if (comboTier(streak) !== 'aucun' && comboTier(streak) !== 'chaud') {
      note(transpose(1046.5, up), 0.19, 0.18, 'triangle', 0.04) // do aigu
    }
  },
  // Mauvaise réponse : buzz grave, bref.
  wrong() {
    if (!isSoundOn()) return
    note(196, 0, 0.16, 'sawtooth', 0.03)
  },
  // Session/défi terminé : fanfare (asset), fallback arpège victorieux.
  complete() {
    if (!isSoundOn()) return
    playAsset('sessionComplete', 0.35, () => {
      note(523.25, 0, 0.1) // do
      note(659.25, 0.1, 0.1) // mi
      note(783.99, 0.2, 0.1) // sol
      note(1046.5, 0.3, 0.25) // do aigu
    })
  },
  // Pièces ou récompenses encaissées : petit pop organique discret et chaleureux (Ocular Vector).
  coin() {
    if (!isSoundOn()) return
    playAsset('coin', 0.2, () => {
      note(659.25, 0, 0.06, 'sine', 0.022) // mi doux
      note(880, 0.055, 0.1, 'sine', 0.026) // la doux
    })
  },
  // UN ÉCLAIR QUI ATTERRIT sur la barre de niveau, dans une vague : une perle
  // de marimba feutrée (Ocular Vector), douce et agréable, espacée pour éviter
  // toute saturation quand plusieurs éclairs arrivent ensemble.
  perle(rang: number) {
    if (!isSoundOn()) return
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
    if (now - dernierPerleMs < 55) return
    dernierPerleMs = now
    const demiTonsDoux = Math.max(-3, Math.min(6, Math.round(demiTonsPerle(rang) * 0.4)))
    jouerSon('tic', { volume: 0.22, demiTons: demiTonsDoux }, () => {
      const GAMME = [0, 2, 4, 7, 9]
      const r = Math.max(0, Math.min(14, Math.floor(rang)))
      const demiTons = GAMME[r % 5]
      note(523.25 * Math.pow(2, demiTons / 12), 0, 0.08, 'sine', 0.02)
    })
  },
  // Déblocage (badge, chapitre, mode) : notification satisfaisante.
  unlock() {
    if (!isSoundOn()) return
    playAsset('unlock', 0.35, () => {
      note(659.25, 0, 0.1) // mi
      note(1046.5, 0.1, 0.18) // do aigu
    })
  },
  // Ouverture du coffre : le couvercle saute dans un éclat doré (enregistré).
  treasure() {
    if (!isSoundOn()) return
    jouerSon('coffre-ouvre', { volume: 0.85, attenuer: true }, () =>
      playAsset('treasure', 0.4, () => {
        note(783.99, 0, 0.09) // sol
        note(1046.5, 0.09, 0.09) // do aigu
        note(1318.51, 0.18, 0.2, 'triangle', 0.045) // mi aigu
      }),
    )
  },
  // Le coffre qui TREMBLE avant de s'ouvrir : l'attente s'entend.
  coffreTremble() {
    if (!isSoundOn()) return
    jouerSon('coffre-tremble', { volume: 0.7 })
    uiVibrate([8, 40, 8, 40, 8])
  },
  // Une récompense APPARAÎT (le ruban, une carte de gain) : un scintillement.
  scintillement() {
    if (!isSoundOn()) return
    jouerSon('scintillement', { volume: 0.32, attenuer: true })
  },
  // LA RENTE DU JOUR (11/11/2026, banque Ocular) : une gemme qui retombe
  // autour de la bourse, un tap de verre ; espacées pour qu'une gerbe ne
  // fasse pas mitraillette.
  gemmeTombe(rang: number) {
    if (!isSoundOn()) return
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
    if (now - dernierTombeMs < 45) return
    dernierTombeMs = now
    jouerSon('gemme-tombe', { volume: 0.32, demiTons: demiTonsTombe(rang) })
  },
  // … puis le compteur « +N » : une note de piano feutrée par gemme comptée,
  // sur une gamme qui monte jusqu'au dernier chiffre.
  gemmeCompte(rang: number, total: number) {
    if (!isSoundOn()) return
    jouerSon('gemme-note', { volume: 0.42, demiTons: demiTonsCompte(rang, total) })
  },
  // Une gemme ramassée.
  piece() {
    if (!isSoundOn()) return
    jouerSon('piece', { volume: 0.25 })
  },
  // L'ENTRÉE EN COMBAT (EntreeCombat) : le stinger qui monte au tap, le
  // souffle des lignes de vitesse, l'éclat du blanc.
  rencontre() {
    if (!isSoundOn()) return
    jouerSon('rencontre', { volume: 0.85 }, () => playTones(battleTones()))
    uiVibrate([14, 30, 22])
  },
  vitesse() {
    if (!isSoundOn()) return
    jouerSon('vitesse', { volume: 0.7 })
  },
  flash() {
    if (!isSoundOn()) return
    jouerSon('flash', { volume: 0.8 })
    uiVibrate(20)
  },
  // Les coups du combat des héros (ArenaCombat).
  impact(critique = false) {
    if (!isSoundOn()) return
    jouerSon(critique ? 'critique' : 'impact', { volume: critique ? 0.85 : 0.65 })
  },
  // L'ARÈNE DU DUEL (11/11/2026) — l'arc qui tire, le sifflet de Marcel, la foule.
  arc() {
    if (!isSoundOn()) return
    jouerSon('arc-tir', { volume: 0.6 })
  },
  sifflet() {
    if (!isSoundOn()) return
    jouerSon('sifflet', { volume: 0.7 })
    uiVibrate(30)
  },
  /** La tribune réagit à un coup qui porte (plus fort sur un critique ou un super). */
  fouleAcclame(fort = false) {
    if (!isSoundOn()) return
    jouerSon('foule-acclame', { volume: fort ? 0.8 : 0.45 })
  },
  /** Le K.O. : toute l'arène explose. */
  fouleOvation() {
    if (!isSoundOn()) return
    jouerSon('foule-ovation', { volume: 0.9, attenuer: true })
  },
  // LE COMBAT DE BOSS (12/11/2026) — la voix du prof-boss : cri d'entrée,
  // attaque, super, K.O., rire de victoire (lib/combat/boss-scene).
  boss(bossId: string, moment: MomentSonBoss) {
    if (!isSoundOn()) return
    const fort = moment === 'super' || moment === 'ko'
    jouerFichier(adresseSonBoss(bossId, moment), { volume: fort ? 0.9 : 0.75, attenuer: moment !== 'attaque' })
  },
  /** Décode d'avance les bruitages d'un boss (pendant son entrée). */
  prechargerBoss(bossId: string) {
    if (!isSoundOn()) return
    prechargerFichiers(sonsDuBoss(bossId))
  },
  /** Le brouhaha de la tribune, en boucle : rend la fonction qui l'arrête. */
  fouleAmbiance(): () => void {
    if (!isSoundOn()) return () => {}
    return boucleSon('foule-ambiance', 0.32)
  },
  // Montée de niveau : envolée triomphante.
  levelUp() {
    if (!isSoundOn()) return
    playAsset('levelUp', 0.35, () => {
      note(523.25, 0, 0.09) // do
      note(783.99, 0.09, 0.09) // sol
      note(1046.5, 0.18, 0.09) // do aigu
      note(1567.98, 0.27, 0.25, 'triangle', 0.04) // sol aigu
    })
  },
  // Journée validée dans la série : carillon chaleureux, deux notes.
  dayComplete() {
    if (!isSoundOn()) return
    note(659.25, 0, 0.12, 'sine', 0.045) // mi
    note(987.77, 0.12, 0.22, 'sine', 0.05) // si
  },
  // Semaine parfaite : fanfare ascendante + étincelle.
  weekComplete() {
    if (!isSoundOn()) return
    note(523.25, 0, 0.09) // do
    note(659.25, 0.09, 0.09) // mi
    note(783.99, 0.18, 0.09) // sol
    note(1046.5, 0.27, 0.12) // do aigu
    note(1318.51, 0.39, 0.3, 'sine', 0.05) // mi aigu
    note(1567.98, 0.5, 0.35, 'triangle', 0.035) // sol aigu, étincelle
  },
}

// ------------------------------------------------------- sons par mode de jeu
// `sfx` ci-dessus est le langage COMMUN de l'app (tap, coin, level-up) : il doit
// sonner pareil partout. Les modes de jeu, eux, ont besoin de l'inverse — une
// couleur qui leur appartient. `gameSfx(timbre)` rend la même palette d'événements
// jouée dans le timbre du mode (partition calculée dans lib/game-audio).

function playTones(tones: ToneSpec[]) {
  if (!isSoundOn()) return
  for (const t of tones) note(t.freq, t.at, t.dur, t.wave, t.peak)
}

export type GameSfx = {
  /** Bonne réponse : monte avec la série. */
  correct: (streak: number) => void
  wrong: () => void
  /** Vie perdue — plus lourd qu'une simple erreur. */
  lifeLost: () => void
  /** Vague / escale / étage franchi. */
  stepCleared: () => void
  /** Tic du chrono ; `urgency` de 0 (calme) à 1 (dernière seconde). */
  tick: (urgency: number) => void
  win: () => void
  lose: () => void
  /** Décompte de départ : 3, 2, 1 puis 0 pour le « GO ». */
  countdown: (n: number) => void
}

export function gameSfx(timbre: GameTimbre): GameSfx {
  return {
    correct: (streak) => playTones(correctTones(timbre, streak)),
    wrong: () => playTones(wrongTones(timbre)),
    lifeLost: () => playTones(lifeLostTones(timbre)),
    stepCleared: () => playTones(stepClearedTones(timbre)),
    tick: (urgency) => playTones([tickTone(timbre, urgency)]),
    win: () => playTones(winTones(timbre)),
    lose: () => playTones(loseTones(timbre)),
    countdown: (n) => playTones([countdownTone(timbre, n)]),
  }
}

// ------------------------------------------------------------ la course (duel)
// Les sons DE L'AUTRE et ceux de la position, que seul le duel classé possède.
// La partition est pure (lib/duel/audio) ; ici on ne fait que la jouer, avec
// l'haptique qui va avec — un dépassement se SENT dans la main.

export type DuelSfx = {
  /** Le rival vient de répondre juste / faux. */
  rivalGood: () => void
  rivalWrong: () => void
  /** Changement de tête : `up` quand JE passe devant. */
  overtake: (up: boolean) => void
  /** Ma barre monte : la note suit le remplissage (0..1). */
  fill: (ratio: number) => void
  /** Un battement du cœur du sprint. */
  heartbeat: () => void
  /** La question dorée arrive. */
  golden: () => void
  /** L'écran VS. */
  vs: () => void
  /** Le sprint s'ouvre. */
  sprint: () => void
  /** L'arrivée. */
  finish: (won: boolean) => void
}

export function duelSfx(): DuelSfx {
  return {
    rivalGood: () => playTones(rivalGoodTones()),
    rivalWrong: () => playTones(rivalWrongTones()),
    overtake: (up) => {
      playTones(overtakeTones(up))
      uiVibrate(up ? [10, 30, 18] : [22, 40, 22])
    },
    fill: (ratio) => playTones([fillTone(ratio)]),
    heartbeat: () => playTones(heartbeatTones()),
    golden: () => {
      playTones(goldenTones())
      uiVibrate(14)
    },
    vs: () => {
      playTones(vsTones())
      uiVibrate([16, 60, 24])
    },
    sprint: () => playTones(sprintTones()),
    finish: (won) => {
      playTones(finishTones(won))
      if (won) uiVibrate([18, 40, 18, 40, 30])
    },
  }
}

// ----------------------------------------------------------- clic de bouton
// Le retour d'appui commun à toute l'app. Joué au POINTERDOWN (cf. lib/press) :
// au relâchement, le son arrive ~80 ms trop tard et le bouton semble mou.

// Un même geste déclenche souvent DEUX retours : `press()` au pointerdown du
// bouton partagé, puis un `sfx.tap()` que le gestionnaire de clic appelait déjà
// de son côté. Sans garde, on entendrait le clic en double — le défaut le plus
// audible qu'on puisse introduire en généralisant un son.
//
// On ne déduplique pas par bouton (impossible à suivre) mais par FENÊTRE : deux
// clics à moins de 150 ms d'intervalle sont le même geste. Taper deux boutons
// différents aussi vite n'arrive pas au doigt.
const CLICK_DEDUPE_MS = 150
let lastClickAt = -Infinity

function claimClick(): boolean {
  const now = Date.now()
  if (now - lastClickAt < CLICK_DEDUPE_MS) return false
  lastClickAt = now
  return true
}

/**
 * Joue le clic d'un bouton : son + vibration, accordés à son importance.
 * Silencieux si l'élève a coupé le son — l'interrupteur couvre aussi la
 * vibration (couper le son en cours, c'est vouloir la discrétion complète).
 */
export function press(intent: PressIntent = 'primary'): void {
  if (!isSoundOn() || !claimClick()) return
  playTones(pressTones(intent))
  const pattern = pressBuzz(intent)
  if (pattern !== null) uiVibrate(pattern)
}

// Vibration d'un geste d'UI. Couplée à l'interrupteur de son (couper le son en
// cours, c'est vouloir la discrétion COMPLÈTE, vibration comprise) et silencieuse
// là où l'API n'existe pas (iOS Safari, bureau). Le point unique par lequel
// passe TOUTE l'haptique de l'app — clic de bouton, ouverture, « Battle ».
function uiVibrate(pattern: number | number[]): void {
  if (typeof window === 'undefined' || !isSoundOn()) return
  const nav = window.navigator as Navigator & {
    vibrate?: (p: number | number[]) => boolean
    userActivation?: { hasBeenActive?: boolean }
  }
  if (typeof nav.vibrate !== 'function') {
    // iPhone : Safari n'a pas `navigator.vibrate`, mais la coque de l'App Store
    // a le moteur haptique du téléphone (lib/natif/coque). Ailleurs : rien.
    vibrerMotif(pattern)
    return
  }
  if (nav.userActivation && !nav.userActivation.hasBeenActive) return
  try {
    nav.vibrate(pattern)
  } catch {
    // Certains navigateurs lèvent hors geste utilisateur : l'haptique est un
    // bonus, jamais une raison de casser un geste.
  }
}

// Retour HAPTIQUE — le compagnon du son sur mobile (PWA installée), et le plus
// souvent oublié : sur téléphone c'est lui qui donne la sensation « premium ».
// Il suit le même interrupteur que le son (un élève qui coupe le son en cours
// veut la discrétion COMPLÈTE, vibration comprise), et se tait silencieusement
// là où l'API n'existe pas (iOS Safari, bureau).
export function buzz(good: boolean, streak = 0): void {
  uiVibrate(buzzPattern(good, streak))
}
