// LE CANAL DE L'APP (25/10/2026, voie A de Lucas) — l'app Android du Play
// Store ne vend RIEN en euros : Google exige son propre paiement (Play
// Billing) pour tout contenu numérique. La version Play cache donc Studuel+,
// les packs de gemmes, les recharges de Marcel et le paiement des capsules
// par carte — sans dire où les acheter ailleurs (interdit aussi).
//
// Comment l'app sait qu'elle est la version Play : l'app Android démarre sur
// `/lancement.html?canal=play`, et Chrome y pose `document.referrer =
// android-app://<paquet>/`. L'écran de lancement (public/lancement.html, qui
// RECOPIE `doitMarquerPlay` : il ne peut rien importer) écrit alors un cookie
// d'un an que le serveur lit (`lib/canal-server.ts`).
//
// Le cookie vit dans Chrome, que l'app Android partage : sur un téléphone où
// l'app Play est installée, le site ouvert dans Chrome cache aussi les euros.
// C'est le sens prudent — jamais l'inverse.
//
// L'app iPhone (03/11/2026) suit la même voie : Apple exige aussi son propre
// paiement. Elle démarre sur `/lancement.html?canal=ios`. Son WebView a ses
// propres cookies : Safari n'est pas touché.
//
// STUDUEL+ PAR L'APP STORE (27/11/2026, Lucas : « Studuel+ doit y être »). La
// règle 3.1.3(b) d'Apple : ce qui s'achète sur le site doit AUSSI s'acheter
// dans l'app, par l'achat intégré d'Apple. L'app iPhone pose donc son propre
// cookie, « ios » (toujours une version d'un store : `estCanalPlay` dit oui),
// et vend Studuel+ par RevenueCat (`lib/natif/achats.ts`) : les prix y viennent
// de l'App Store, jamais de nous. Rien d'autre ne change : ni Stripe, ni
// gemmes, ni recharges en euros dans aucune des deux apps. L'achat n'apparaît
// que si la coque porte l'extension d'achat (build 3 et suivants) : une
// coque plus ancienne reste exactement la version neutre.

export const COOKIE_CANAL = 'studuel_canal'
export const CANAL_PLAY = 'play'
export const CANAL_IOS = 'ios'

/** Le canal d'un lancement : l'app Android du Play Store, l'app iPhone, ou le site. */
export function canalDuLancement(search: string, referrer: string): typeof CANAL_PLAY | typeof CANAL_IOS | null {
  if (/(?:^|[?&])canal=ios(?:&|$)/.test(search)) return CANAL_IOS
  if (/(?:^|[?&])canal=play(?:&|$)/.test(search) || referrer.startsWith('android-app://')) return CANAL_PLAY
  return null
}

/** Le lancement vient-il d'une app de store (Android du Play Store ou iPhone) ? */
export function doitMarquerPlay(search: string, referrer: string): boolean {
  return canalDuLancement(search, referrer) !== null
}

/** La valeur du cookie dit-elle « version d'un store » (Android ou iPhone) ? */
export function estCanalPlay(valeur: string | undefined): boolean {
  return valeur === CANAL_PLAY || valeur === CANAL_IOS
}

/** La valeur du cookie dit-elle « app iPhone » ? */
export function estCanalIos(valeur: string | undefined): boolean {
  return valeur === CANAL_IOS
}

/** Un catalogue sans prix en euros : la carte disparaît, les gemmes restent. */
export function sansPrixEuros<T extends { prixEuros: number | null }>(items: readonly T[]): T[] {
  return items.map((item) => ({ ...item, prixEuros: null }))
}

// ---------------------------------------------------------------------------
// LE VERROU NEUTRE (20/11/2026, revue de l'App Store, règles 3.1.1 et 3.1.3).
// Cacher les prix ne suffit pas : dans la version d'un store, un contenu fermé
// ne doit ni nommer l'offre payante, ni inviter à l'acheter, ni laisser
// entendre qu'elle se prend ailleurs. Un seul vocabulaire pour toute l'app :
// `texteCanal` pour une phrase, `HorsStore` (components/canal/CanalStore) pour
// un bouton ou un bloc. Un compte qui A déjà Studuel+ garde tout : ces textes
// ne remplacent que ce qu'on dit à celui qui ne l'a pas.
// ---------------------------------------------------------------------------

/** L'étiquette courte d'un contenu fermé, version store. */
export const VERROU_STORE = 'Pas ouvert sur ton compte'

/** La phrase d'un contenu fermé, version store. */
export const PHRASE_VERROU_STORE = 'Ce contenu n’est pas ouvert sur ton compte.'

/** Ce qu'un serveur répond, version store, à une demande d'achat en euros. */
export const REFUS_ACHAT_STORE = 'Ce n’est pas disponible dans cette version de l’app.'

/** Le texte du site, ou son équivalent neutre dans la version d'un store. */
export function texteCanal(store: boolean, web: string, neutre: string = PHRASE_VERROU_STORE): string {
  return store ? neutre : web
}
