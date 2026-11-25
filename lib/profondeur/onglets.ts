// LES RAYONS DE L'ATELIER ET DE LA SAISON. Dans `lib/`, pas dans les écrans :
// une page SERVEUR les lit pour valider `?onglet=`, et une constante exportée
// d'un fichier 'use client' n'y arrive que comme référence de client — son
// `.includes` n'existe pas (page en erreur, vu sur l'aperçu le 25/11/2026).

export const ONGLETS_ATELIER = ['heros', 'reliques', 'sac', 'jardin'] as const
export type OngletAtelier = (typeof ONGLETS_ATELIER)[number]

export const ONGLETS_SAISON = ['semaine', 'carnet', 'proviseur'] as const
export type OngletSaison = (typeof ONGLETS_SAISON)[number]

export function ongletAtelier(brut: string | undefined): OngletAtelier {
  return (ONGLETS_ATELIER as readonly string[]).includes(brut ?? '') ? (brut as OngletAtelier) : 'heros'
}

export function ongletSaison(brut: string | undefined): OngletSaison {
  return (ONGLETS_SAISON as readonly string[]).includes(brut ?? '') ? (brut as OngletSaison) : 'semaine'
}
