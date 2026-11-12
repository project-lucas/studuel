// Écran de chargement (splash) — logique pure.
//
// Le visuel (public/images/splash.webp) ne porte AUCUN texte : le wordmark,
// l'astuce du jour et la barre sont rendus par l'app par-dessus l'image. C'est
// ce qui permet de changer une astuce sans regénérer l'illustration.

// ------------------------------------------------------------ astuce du jour
// Façon Clash Royale (« Le golem a un cœur de pierre ») : une phrase courte,
// tournée vers le jeu, qui apprend une règle en passant. Deux familles : les
// boss (on tease le mode Boss) et les habitudes de révision.

export const SPLASH_TIPS: readonly string[] = [
  'Grammatork ne dévore que les participes mal accordés.',
  'Imperator ne pardonne aucune date approximative.',
  'Big Ben pose ses questions entre deux gorgées de thé.',
  'Krach mise gros sur tes hésitations.',
  'El Toro charge dès que tu doutes.',
  'Sylvarok repousse plus vite que tes révisions.',
  'Le Proviseur lit tous les bulletins, même les tiens.',
  'Une carte ratée revient le lendemain. Toujours.',
  'Dix minutes par jour battent deux heures le dimanche.',
  'Le mode du jour rapporte deux fois plus d’XP.',
  'Un duel de 90 secondes, c’est déjà une révision.',
  'La série se garde en révisant, pas en ouvrant l’app.',
]

export type SaisonSplash = 'hiver' | 'classique' | 'printemps' | 'automne'

export type ConfigSaisonSplash = {
  id: SaisonSplash
  badge: string
  image: string
  sousTitre: string
}

export const SAISONS_SPLASH: Record<SaisonSplash, ConfigSaisonSplash> = {
  hiver: {
    id: 'hiver',
    badge: '❄️ Saison d’Hiver · Édition de Noël',
    image: '/images/splash-hiver.webp',
    sousTitre: 'Héros de l’Académie vs Boss des Matières',
  },
  classique: {
    id: 'classique',
    badge: '⚔️ Arène de l’Académie',
    image: '/images/splash-classique.webp',
    sousTitre: 'Apprends · Teste-toi · Progresse',
  },
  printemps: {
    id: 'printemps',
    badge: '🏆 Saison des Examens · Brevet, Bac & Partiels',
    image: '/images/splash-printemps.webp',
    sousTitre: 'Fais tomber les Boss avant le jour J',
  },
  automne: {
    id: 'automne',
    badge: '🍂 Saison de la Rentrée',
    image: '/images/splash-automne.webp',
    sousTitre: 'Nouveau programme · Nouveaux duels',
  },
}

/**
 * Détermine la variante saisonnière de l'écran de chargement à partir de la
 * clé UTC 'YYYY-MM-DD' :
 *   - Nov, Déc, Janv, Févr (11, 12, 1, 2) → 'hiver' (Hiver & Noël)
 *   - Mars, Avr, Mai, Juin (3, 4, 5, 6)   → 'printemps' (Examens)
 *   - Juil, Août (7, 8)                   → 'classique'
 *   - Sept, Oct (9, 10)                   → 'automne' (Rentrée)
 */
export function saisonSplashDuJour(dayKey: string): SaisonSplash {
  const m = /^(\d{4})-(\d{2})-\d{2}$/.exec(dayKey)
  if (!m) return 'hiver'
  const month = Number(m[2])
  if (month === 11 || month === 12 || month === 1 || month === 2) return 'hiver'
  if (month >= 3 && month <= 6) return 'printemps'
  if (month === 9 || month === 10) return 'automne'
  return 'classique'
}

/**
 * Astuce du jour : déterministe sur la clé UTC 'YYYY-MM-DD' (même formule que
 * `featuredModeId`). Serveur et client affichent la même — sans quoi React
 * signale une différence d'hydratation sur le tout premier écran de l'app.
 */
export function tipOfDay(dayKey: string): string {
  const days = Math.floor(Date.parse(`${dayKey}T00:00:00Z`) / 86_400_000)
  if (!Number.isFinite(days)) return SPLASH_TIPS[0]
  const n = SPLASH_TIPS.length
  return SPLASH_TIPS[((days % n) + n) % n]
}

// ------------------------------------------------------- où le rideau s'ouvre
// Un écran de chargement de jeu est un RIDEAU, pas un indicateur d'attente : il
// s'ouvre une fois, au lancement, et il s'ouvre SUR LE JEU. Le jouer devant le
// formulaire de connexion ou l'onboarding brûlerait le seul moment où l'on a
// toute l'attention de l'élève sur quelqu'un qui n'est pas encore joueur — et
// ferait lever le rideau sur un champ e-mail.

/** Chemins hors du « jeu » : le rideau n'y joue pas. */
const OUTSIDE_GAME_PREFIXES = [
  '/bienvenue',
  '/onboarding',
  '/login',
  '/auth',
  '/parents',
  '/admin',
  // Les pages légales (25/10/2026) : des pages à lire, pas le jeu.
  '/cgu',
  '/confidentialite',
  '/mentions-legales',
  '/supprimer-mon-compte',
] as const

/**
 * L'écran de chargement doit-il jouer pour ce chargement à froid ?
 *
 * Appelée côté SERVEUR (layout racine, `x-pathname` posé par proxy.ts) : le
 * composant n'est même pas monté quand elle dit non. Aucune garde client n'est
 * nécessaire en plus — le layout racine n'est pas re-rendu en navigation
 * client, donc le rideau ne peut pas rejouer d'un onglet à l'autre, ce qui est
 * exactement la règle voulue : un rideau par lancement.
 */
export function shouldShowSplash(
  pathname: string,
  isSignedIn: boolean,
): boolean {
  if (!isSignedIn) return false
  return !OUTSIDE_GAME_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )
}

// ------------------------------------------------- quand le rideau peut lever
// Le péché capital d'un écran de chargement : afficher 100 % puis s'ouvrir sur
// des squelettes. « Document chargé » ne veut pas dire « écran prêt » — le
// bandeau du haut arrive en flux (Suspense) APRÈS l'événement `load`. On attend
// donc les deux, avec un plafond de sécurité pour ne jamais retenir l'élève
// prisonnier si un signal manque (bandeau masqué, erreur réseau…).

/**
 * Au-delà, le rideau lève quoi qu'il arrive : mieux vaut un squelette qu'un mur.
 * Ramené de 4 s à 2,5 s : quatre secondes d'écran fixe, sur un téléphone, ce
 * n'est plus un rideau, c'est une panne.
 */
export const SPLASH_READY_CAP_MS = 2500

/** L'app est-elle réellement prête à être révélée ? */
export function isSplashReady(state: {
  /** L'événement `load` du document est passé. */
  documentLoaded: boolean
  /** Le premier écran a signalé qu'il est peint (AppReadyBeacon). */
  appReady: boolean
  /** Temps écoulé depuis l'affichage du rideau (ms). */
  elapsedMs: number
}): boolean {
  if (state.elapsedMs >= SPLASH_READY_CAP_MS) return true
  return state.documentLoaded && state.appReady
}

// -------------------------------------------------------- barre de chargement
// Une barre honnête est impossible : le navigateur ne donne pas de « % de
// l'app chargée ». On fait comme les jeux — une courbe qui ralentit en
// approchant du but et qui n'atteint 100 % que lorsque l'app est réellement
// prête. Elle ne recule jamais et ne ment jamais sur la fin.

/**
 * Durée avant que la barre n'atteigne son plafond d'attente (ms).
 *
 * ⚠️ Recopiée dans `globals.css` (`@keyframes splash-prefill` /
 * `splash-precount`, 900ms) : avant l'hydratation, c'est le CSS qui anime la
 * barre, sur cette même courbe. Les deux durées doivent rester égales.
 */
export const SPLASH_RAMP_MS = 900
/**
 * Plafond tant que l'app n'est pas prête : on garde les 8 derniers % pour elle.
 * Recopié lui aussi dans `globals.css` (92 %).
 */
export const SPLASH_WAIT_CEILING = 92
/**
 * Durée d'affichage minimale (ms) — le temps qu'il faut pour qu'un rideau ne
 * soit pas un CLIGNOTEMENT, et rien de plus.
 *
 * Elle a valu 1700 ms, pour laisser lire l'astuce du jour. C'était un mauvais
 * marché : sur un téléphone, l'élève qui ouvre son app ou rafraîchit une page
 * payait presque deux secondes d'écran fixe À CHAQUE FOIS, y compris quand tout
 * était déjà prêt en 300 ms. On ne fait pas patienter quelqu'un pour lui
 * apprendre quelque chose qu'il n'a pas demandé — Duolingo ne le fait pas. Le
 * rideau lève désormais dès que l'app est prête ; l'astuce reste affichée, elle
 * se lit quand le chargement est réellement long.
 */
export const SPLASH_MIN_MS = 450

/**
 * Avancement affiché (0 → 100) après `elapsedMs` d'attente.
 *
 * `elapsedMs` se compte depuis le DÉBUT DE LA NAVIGATION (le `timeOrigin` du
 * navigateur), pas depuis le montage de l'écran : sur un chargement à froid,
 * le HTML est là bien avant le JavaScript, et l'élève attend depuis la requête.
 *
 * Tant que `ready` est faux, la courbe monte vite puis s'aplatit sous le
 * plafond (ease-out) ; dès que l'app est prête ET la durée minimale écoulée,
 * elle file à 100.
 */
export function splashProgress(elapsedMs: number, ready: boolean): number {
  if (ready && elapsedMs >= SPLASH_MIN_MS) return 100
  const t = Math.min(1, Math.max(0, elapsedMs / SPLASH_RAMP_MS))
  const eased = 1 - Math.pow(1 - t, 3) // ease-out cubique
  return Math.round(eased * SPLASH_WAIT_CEILING)
}

/**
 * Pourcentage tel qu'il s'écrit en français : « 80 % ». L'espace insécable est
 * écrite ` ` et non tapée au clavier : à l'œil elle est identique à une
 * espace normale, et une comparaison entre les deux échoue sans qu'on voie
 * pourquoi.
 */
export function formatSplashPercent(progress: number): string {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)))
  return `${clamped} %`
}

// ------------------------------------------------ l'écran de lancement statique
// Sur Android, l'app installée affiche d'abord le rideau SYSTÈME (l'icône sur
// le violet du manifest) jusqu'au premier pixel de la page — et la page, elle,
// attendait un démarrage à froid du serveur puis la redirection de `/` vers
// `/defi`. Lucas (24/09/2026) : « quand je clique sur l'app, je tombe tout de
// suite sur ce rendu ; peut-on mettre l'écran de chargement ? ».
//
// Le point d'entrée de l'app installée est donc un fichier STATIQUE,
// `public/lancement.html` (manifest `start_url`), servi par le CDN sans
// fonction ni base : il peint l'illustration et la barre du rideau en quelques
// dizaines de millisecondes, note l'heure du lancement, puis part vers l'app.
// Le rideau de l'app (SplashScreen) PREND LA SUITE sans que la barre reparte
// de zéro : il compte depuis ce lancement, et non depuis sa propre page.

/** La clé de `sessionStorage` où lancement.html note l'heure du lancement. */
export const CLE_LANCEMENT = 'studuel:lancement'
/** Au-delà, la note est périmée (une vieille session) : on l'ignore. */
export const LANCEMENT_VALIDITE_MS = 20_000

/**
 * Le temps écoulé depuis le lancement noté (ms), ou `null` quand il n'y a pas
 * de lancement récent à prolonger — l'écran compte alors depuis sa page.
 */
export function depuisLancement(note: string | null, maintenant: number): number | null {
  if (!note) return null
  const debut = Number(note)
  if (!Number.isFinite(debut)) return null
  const ecart = maintenant - debut
  return ecart >= 0 && ecart <= LANCEMENT_VALIDITE_MS ? ecart : null
}

/**
 * Le script posé juste après le rideau dans le HTML (app/layout.tsx), qui joue
 * AVANT l'hydratation : si l'on arrive de lancement.html, il décale les
 * animations CSS de la barre et du compteur du temps déjà écoulé, pour qu'elles
 * reprennent où celles du lancement en étaient. Il n'écrit dans AUCUN élément
 * rendu par React — une feuille de style ajoutée dans <head>, rien d'autre —
 * sans quoi l'hydratation signalerait un écart.
 */
export function scriptSuiteLancement(): string {
  return `(function(){try{var e=Date.now()-Number(sessionStorage.getItem(${JSON.stringify(CLE_LANCEMENT)}));if(!(e>=0&&e<=${LANCEMENT_VALIDITE_MS}))return;var s=document.createElement('style');s.textContent='.splash:not([data-hydrated]) .splash-fill,.splash:not([data-hydrated]) .splash-pct{animation-delay:-'+Math.round(e)+'ms}';document.head.appendChild(s)}catch(x){}})()`
}
