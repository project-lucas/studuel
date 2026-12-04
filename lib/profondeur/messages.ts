// LA PROFONDEUR — ce que l'écran DIT quand une action n'a pas pu se faire.
//
// Toutes les RPC des migrations 626 → 629 répondent `{ ok, raison }` : jamais
// une exception pour un refus de jeu. Ce module traduit la raison en une
// phrase d'élève, selon le geste tenté (la même raison ne veut pas dire la
// même chose au jardin et à l'Atelier).

export type Geste =
  | 'nourrir'
  | 'elever'
  | 'talent'
  | 'equiper'
  | 'renforcer'
  | 'recycler'
  | 'forger'
  | 'fusionner'
  | 'transmuter'
  | 'planter'
  | 'cueillir'
  | 'tour'
  | 'defi'
  | 'quete'
  | 'saison'
  | 'raid'

export type ResultatAction =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; raison: string }

const COMMUNS: Record<string, string> = {
  anonyme: 'Connecte-toi pour continuer.',
  manque: 'Il te manque des ressources.',
  bientot: 'Ça arrive très bientôt.',
  deja: 'Déjà récupéré.',
}

const PAR_GESTE: Partial<Record<Geste, Record<string, string>>> = {
  nourrir: {
    plafond: 'Ton héros a atteint son plafond : élève-le pour continuer.',
    objet: 'Seules les essences font grandir un héros.',
  },
  elever: {
    niveau: 'Monte d’abord ton héros au plafond de son niveau.',
    max: 'Ton héros est Grand maître : il ne peut pas monter plus haut.',
  },
  talent: {
    max: 'Ce talent est à son maximum.',
    elevation: 'Élève d’abord ton héros pour ouvrir ce niveau de talent.',
  },
  renforcer: { max: 'Cette relique est à son niveau maximum.', manque: 'Il te manque de la poussière d’étoile.' },
  forger: { manque: 'Il faut 3 essences d’or de cette famille et 2 edelweiss.' },
  fusionner: { manque: 'Il en faut 3 pour en fusionner une.', objet: 'Cet objet ne se fusionne pas.' },
  transmuter: { manque: 'Il en faut 2 pour en changer une.', objet: 'Cet objet ne se change pas.' },
  planter: {
    travail: 'Le jardin s’ouvre quand tu as révisé aujourd’hui.',
    plafond: 'Tu as déjà planté deux fois ici aujourd’hui.',
    occupee: 'Une fleur pousse déjà ici.',
    parcelle: 'Cette parcelle n’est pas encore ouverte.',
  },
  cueillir: { pousse: 'La fleur n’est pas encore mûre.', vide: 'Rien à cueillir ici.' },
  tour: {
    ferme: 'Bats d’abord l’étage du dessous.',
    etage: 'Cet étage n’existe pas.',
    palier: 'Ce palier ouvre plus tard dans le mois.',
    matiere: 'Choisis d’abord la matière de ta Tour.',
    change: 'Tu as déjà changé de matière ce mois-ci.',
    parfait: 'Il faut les quatre étages du palier à trois étoiles.',
  },
  quete: { pas_finie: 'Ce défi n’est pas terminé.', deja: 'Récompense déjà prise.' },
  saison: {
    points: 'Ce palier n’est pas encore atteint.',
    abonnement: 'Cette voie est réservée à Studuel+.',
    deja: 'Récompense déjà prise.',
  },
  raid: { degats: 'Ce palier n’est pas encore atteint.', deja: 'Butin déjà pris.' },
}

export function messageDeRaison(geste: Geste, raison: string): string {
  return PAR_GESTE[geste]?.[raison] ?? COMMUNS[raison] ?? 'Ça n’a pas marché. Réessaie dans un instant.'
}

/** Revalide ce qu'a répondu une RPC `{ ok, raison, … }`. */
export function normaliserResultat(data: unknown): ResultatAction {
  const o = data as Record<string, unknown> | null
  if (!o || typeof o !== 'object') return { ok: false, raison: 'bientot' }
  if (o.ok === true) return { ok: true, data: o }
  return { ok: false, raison: typeof o.raison === 'string' ? o.raison : 'inconnue' }
}
