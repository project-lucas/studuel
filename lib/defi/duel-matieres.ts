// LES MATIÈRES DU DUEL, CLASSE PAR CLASSE (08/12/2026) — logique pure.
//
// La roulette de l'arène ne connaissait que les matières qui ont un jeu de salon :
// un CM2 n'y trouvait ni les sciences ni l'histoire, un élève de Terminale pas la
// philosophie, un étudiant presque aucune de ses matières. Le duel, lui, sait jouer
// tout ce qui a des questions (lib/duel/pool) : on ajoute donc aux salons les
// matières du programme de la classe que l'élève suit et qui ont du contenu.

import { slugsDuDuel } from '@/lib/duel/pool'
import { salonsPour } from '@/lib/jeux/catalog'
import { programmeSlug } from '@/lib/jeux/programme'
import { programmeDeClasse } from '@/lib/programme-classes'

export type MatiereDuDuel = { subject: string; slug: string }

/** Une épreuve, pas une matière : elle ne se joue pas en duel. */
const SANS_DUEL: ReadonlySet<string> = new Set(['grand-oral'])

/** « Management (STMG) » → « Management » : la série est celle de l'élève. */
function nomCourt(nom: string): string {
  return nom.replace(/\s*\([^)]*\)\s*$/, '')
}

/**
 * Les matières à ajouter aux salons. `avecContenu` : les matières qui ont des
 * questions à ce niveau ; `suivies` : celles que l'élève a choisies (slugs ou
 * identifiants), vide quand il n'a rien choisi.
 */
export function matieresEnPlus(
  classe: string | null | undefined,
  avecContenu: readonly { id: string; slug: string; name: string }[],
  suivies: readonly string[] = [],
): MatiereDuDuel[] {
  const programme = programmeDeClasse(classe ?? null)
  if (!programme) return []
  // Une matière qu'un salon porte déjà (les « Maths » de la voie technologique aussi).
  const deja = new Set(salonsPour(classe).flatMap((s) => slugsDuDuel(programmeSlug(s.subject), classe)))
  const suit = (m: { id: string; slug: string }) => suivies.includes(m.slug) || suivies.includes(m.id)
  return avecContenu
    .filter((m) => !deja.has(m.slug) && !SANS_DUEL.has(m.slug))
    .filter((m) =>
      programme.obligatoires.includes(m.slug)
        ? suivies.length === 0 || suit(m)
        : programme.aChoisir.includes(m.slug) && suit(m),
    )
    .map((m) => ({ subject: nomCourt(m.name), slug: m.slug }))
}
