import type { Boss } from '@/lib/bosses'
import type { ReglesCombat } from '@/lib/profondeur/gardiens'

// -----------------------------------------------------------------------------
// NOX, TON OMBRE (03/12/2026 — idée de Lucas : « une sorte d'ombre noire ;
// ton ombre te défie sur tes erreurs ; Nox est un observateur, il est ton
// ombre, donc il connaît tes erreurs »). Il vit dans RÉVISER, là où sont les
// erreurs — pas dans la Tour —, et on le défie sur TOUTES ses erreurs ou sur
// celles d'UNE matière.
//
// Le combat : chaque erreur corrigée frappe Nox d'un coup et sort de la pile
// (BossMode enregistre chaque réponse dans la répétition espacée : une bonne
// réponse lève la Revanche) ; une erreur ratée de nouveau revient plus tard
// dans le combat et reste dans la pile. Trois cœurs. Pile vide : Nox n'a rien
// contre toi, il se tait.
//
// ⚠️ L'id du catalogue `nox` est celui du PROVISEUR (supabase/165) : l'ombre
// porte l'id `ombre` et ne vit pas dans `lib/bosses.ts`.
// -----------------------------------------------------------------------------

/** Au plus vingt erreurs par combat : un combat reste court. */
export const NOX_MAX_ERREURS = 20

export const NOX: Boss = {
  id: 'ombre',
  name: 'Nox',
  epithet: 'ton ombre',
  emoji: '🌑',
  // L'encre aux yeux d'ambre (Flow, 03/12 au soir, d'après la référence de Lucas) :
  // elle remplace l'ombre à capuche. Nouvelle adresse, l'optimiseur resservirait l'ancienne.
  image: '/images/boss/nox-encre.webp',
  intro: 'Je t’ai regardé faire. Je me souviens de chaque erreur.',
  defeat: 'Tu as appris… Je n’ai plus rien contre toi. Pour l’instant.',
  victory: 'Tu te trompes encore. Je garde tout ça pour la prochaine fois.',
}

/**
 * Son repaire (Flow, 03/12/2026 au soir, refait pour l'encre) : la nuit, l'encrier, les feuilles qui
 * flottent, brume d'encre, le bas laissé libre pour l'interface. Hors de la fiche
 * (`scene`) : l'affiche du combat garde son portrait, le repaire est le fond.
 */
export const NOX_REPAIRE = '/images/boss/nox-repaire-encre.webp'

/** Une erreur corrigée = un coup : Nox a autant de points de vie que d'erreurs. */
export function reglesDeNox(nbErreurs: number): ReglesCombat {
  const n = Math.max(1, Math.min(NOX_MAX_ERREURS, Math.floor(nbErreurs) || 1))
  return {
    pv: n * 100,
    coeurs: 3,
    attaque: 100,
    critique: 0,
    premiereErreurOfferte: false,
    libelle: `${n} erreur${n > 1 ? 's' : ''}`,
  }
}

export type ErreursParMatiere = { matiere: string; n: number }

/** Les erreurs comptées par matière, la plus chargée d'abord. Une erreur sans matière va dans « Autres ». */
export function grouperParMatiere(erreurs: readonly { subject: string | null }[]): ErreursParMatiere[] {
  const compte = new Map<string, number>()
  for (const e of erreurs) {
    const m = e.subject && e.subject.trim().length > 0 ? e.subject.trim() : 'Autres'
    compte.set(m, (compte.get(m) ?? 0) + 1)
  }
  return [...compte]
    .map(([matiere, n]) => ({ matiere, n }))
    .sort((a, b) => b.n - a.n || a.matiere.localeCompare(b.matiere, 'fr'))
}

/** Les erreurs d'un combat : celles de la matière demandée (toutes sans filtre), vingt au plus. */
export function erreursDuCombat<T extends { subject: string | null }>(erreurs: readonly T[], matiere: string | null): T[] {
  const choisies = matiere
    ? erreurs.filter((e) => (e.subject && e.subject.trim().length > 0 ? e.subject.trim() : 'Autres') === matiere)
    : [...erreurs]
  return choisies.slice(0, NOX_MAX_ERREURS)
}

/** Ce que dit la carte de Nox dans Réviser. */
export function phraseDeNox(nbErreurs: number): string {
  if (nbErreurs <= 0) return 'Nox n’a rien contre toi.'
  return nbErreurs === 1 ? 'Ton ombre a retenu 1 erreur' : `Ton ombre a retenu ${nbErreurs} erreurs`
}
