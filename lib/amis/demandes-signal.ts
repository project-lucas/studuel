/**
 * LE SIGNAL « UNE DEMANDE D'AMI ATTEND » (25/11/2026).
 *
 * Le burger de l'arène portait une entrée « Amis » dont la pastille comptait
 * les demandes reçues. L'entrée est partie (l'onglet Amis est déjà dans la
 * barre du bas) : le dû remonte donc sur la pastille de l'onglet Amis
 * (components/amis/ligue/NavAmisBadge), comme le bilan et le coffre de ligue.
 *
 * L'arène, rendue à l'ouverture de l'app et gardée vivante, connaît le nombre
 * (lecture groupée `arene_accueil`) : elle l'annonce ici à chaque rendu.
 * Même mécanique que `annoncerBilanLigue` (lib/ligue.ts) : un événement de
 * fenêtre, retenu en sessionStorage pour qui monte après l'annonce.
 */
export const EVENEMENT_DEMANDES_AMIS = 'studuel:demandes-amis'
export const CLE_DEMANDES_AMIS = 'studuel-demandes-amis'

/** Le nombre de demandes reçues, d'après la dernière annonce de cette session. */
export function demandesAmisEnAttente(): number {
  try {
    const n = Number(sessionStorage.getItem(CLE_DEMANDES_AMIS))
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0
  } catch {
    return 0
  }
}

/** Annonce le nombre de demandes reçues (et le retient). Sans navigateur : ne fait rien. */
export function annoncerDemandesAmis(n: number): void {
  if (typeof window === 'undefined') return
  const nombre = Number.isFinite(n) && n > 0 ? Math.floor(n) : 0
  try {
    sessionStorage.setItem(CLE_DEMANDES_AMIS, String(nombre))
  } catch {
    // stockage indisponible : l'événement suffit à qui écoute déjà
  }
  window.dispatchEvent(new CustomEvent<number>(EVENEMENT_DEMANDES_AMIS, { detail: nombre }))
}

/** Écoute le nombre de demandes reçues. Rend le désabonnement. */
export function ecouterDemandesAmis(ecoute: (n: number) => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const handler = (event: Event) => {
    const n = Number((event as CustomEvent<number>).detail)
    ecoute(Number.isFinite(n) && n > 0 ? n : 0)
  }
  window.addEventListener(EVENEMENT_DEMANDES_AMIS, handler)
  return () => window.removeEventListener(EVENEMENT_DEMANDES_AMIS, handler)
}
