// -----------------------------------------------------------------------------
// LE DOSSIER QU'ON VIENT DE TOUCHER (02/12/2026, chantier latence).
//
// Le squelette d'un dossier de matière (`app/reviser/[subject]/loading.tsx`)
// ne connaît pas la matière : il montrait une plaque lavande anonyme. La grille
// de Réviser note ici la matière touchée, au moment où le doigt se pose ; le
// squelette lit ce qu'elle a noté et peint tout de suite LA bonne bannière —
// sa teinte, son objet, son nom. Le contenu arrive dessous, sans saut.
//
// Un module, pas un état React : la grille et le squelette ne partagent aucun
// arbre. Il ne vit que le temps de la page (pas de stockage).
// -----------------------------------------------------------------------------

export type DossierTouche = { slug: string; name: string; color: string }

let dernier: DossierTouche | null = null

export function noterDossierTouche(dossier: DossierTouche): void {
  dernier = dossier
}

/** La matière touchée, si c'est bien celle de l'adresse affichée. */
export function dossierTouchePour(pathname: string | null): DossierTouche | null {
  if (!dernier || !pathname) return null
  const chemin = pathname.split('?')[0].replace(/\/$/, '')
  return chemin === `/reviser/${dernier.slug}` ? dernier : null
}
