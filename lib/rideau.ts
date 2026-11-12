// LE RIDEAU LEVÉ — le signal « l'écran de chargement vient de s'effacer »
// (11/11/2026). La rente du jour de Studuel+ s'ouvre juste APRÈS le rideau,
// jamais dessous ni à sa place (Lucas : « une page qui apparaîtrait après
// l'écran de chargement »). `SplashScreen` lève le rideau ; qui veut entrer en
// scène juste après l'attend ici.
//
// Pas de rideau dans la page (navigation interne, `showSplash` faux) : le
// rideau est déjà levé.

const EVENEMENT = 'studuel:rideau-leve'

type FenetreRideau = Window & { __studuelRideauLeve?: boolean }

/** Appelé par SplashScreen quand le rideau commence à s'effacer. */
export function leverRideau(): void {
  if (typeof window === 'undefined') return
  ;(window as FenetreRideau).__studuelRideauLeve = true
  window.dispatchEvent(new Event(EVENEMENT))
}

/** Le rideau est-il levé (ou absent) ? */
export function rideauLeve(): boolean {
  if (typeof window === 'undefined') return false
  if ((window as FenetreRideau).__studuelRideauLeve) return true
  return !document.querySelector('.splash')
}

/** Appelle `rappel` dès que le rideau est levé (tout de suite s'il l'est). Rend de quoi se désabonner. */
export function apresRideau(rappel: () => void): () => void {
  if (rideauLeve()) {
    rappel()
    return () => {}
  }
  const surLevee = () => rappel()
  window.addEventListener(EVENEMENT, surLevee, { once: true })
  return () => window.removeEventListener(EVENEMENT, surLevee)
}
