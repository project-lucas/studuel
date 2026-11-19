// OÙ JOUE LA MUSIQUE DE FOND (05/11/2026, Lucas : « termine le chantier de la
// musique de fond pour de bon » — elle doit être présente PARTOUT, et dans
// Paramètres « tout devra être carré : s'il coupe la musique sur l'écran Défi,
// alors l'espace d'ici [sa page de joueur] pas de musique non plus »).
//
// UNE RÈGLE : chaque écran de l'élève appartient à UN des cinq onglets, et
// c'est l'interrupteur de cet onglet (la rangée d'icônes de Paramètres) qui
// décide. Un dossier de matière suit Réviser ; la page du joueur, ses
// paramètres et le courrier suivent Défi (on y entre par l'avatar du bandeau).
//
// JAMAIS DE FOND (`null`) : le duel, le boss (ils ont leur musique de combat),
// les parties des jeux de salon (« sauf pour mode de jeu ou duel, évidemment
// … et boss ») — les modes de l'arène (`/defi/jouer`) se taisent depuis
// `ModeStage`, l'écran qui les joue ; la dictée et l'oral blanc (on y écoute,
// le micro y écoute) ; et les écrans qui ne sont pas l'app de
// l'élève : connexion, accueil, légal, consoles coach / admin / parents,
// aperçus de développement.
//
// Pure et testée (lib/musique-zones.test.ts).

import { estPartieDeSalon } from '@/lib/quiz-chrome'
import { estDuel } from '@/lib/top-hud-routes'
import type { OngletMusique } from '@/lib/musique'

/** Les écrans hors des cinq onglets, rangés sous l'onglet qui les gouverne. */
const RATTACHEMENTS: readonly { prefixe: string; onglet: OngletMusique }[] = [
  // Réviser : tout ce qu'on lit et qu'on révise.
  { prefixe: '/carnet', onglet: 'reviser' },
  { prefixe: '/test', onglet: 'reviser' },
  { prefixe: '/marcel', onglet: 'reviser' },
  { prefixe: '/examen', onglet: 'reviser' },
  { prefixe: '/prepa-sup', onglet: 'reviser' },
  // Défi : on y entre par l'avatar du bandeau.
  { prefixe: '/joueur', onglet: 'defi' },
  { prefixe: '/compte', onglet: 'defi' },
  { prefixe: '/courrier', onglet: 'defi' },
  // La Chronique (19/11/2026) : on y entre par le menu de l'arène.
  { prefixe: '/chronique', onglet: 'defi' },
  // Boutique : ce qui s'achète.
  { prefixe: '/coffre', onglet: 'tresor' },
  { prefixe: '/plus', onglet: 'tresor' },
]

/** Les cinq onglets eux-mêmes, avec leurs sous-pages. */
const ONGLETS: readonly { prefixe: string; onglet: OngletMusique }[] = [
  { prefixe: '/tresor', onglet: 'tresor' },
  { prefixe: '/reviser', onglet: 'reviser' },
  { prefixe: '/defi', onglet: 'defi' },
  { prefixe: '/amis', onglet: 'amis' },
  { prefixe: '/moi', onglet: 'moi' },
]

function sous(chemin: string, prefixe: string): boolean {
  return chemin === prefixe || chemin.startsWith(`${prefixe}/`)
}

/** Le combat contre un gardien (la Traque) : sa propre musique. */
function estBoss(chemin: string): boolean {
  return sous(chemin, '/defi/traque')
}

/**
 * Les écrans qui ÉCOUTENT ou FONT ÉCOUTER : la dictée (il faut entendre la
 * voix) et l'oral blanc de Marcel (le micro prendrait la musique).
 */
const DICTEE_EN_COURS = /^\/reviser\/francais\/dictee\/[^/]+\/jouer$/
function estEcoute(chemin: string): boolean {
  return DICTEE_EN_COURS.test(chemin) || sous(chemin, '/marcel/oral')
}

/**
 * L'onglet dont l'interrupteur gouverne la musique de fond sur ce chemin, ou
 * `null` : pas de musique de fond ici. Pure.
 */
export function zoneMusique(pathname: string | null | undefined): OngletMusique | null {
  const chemin = (typeof pathname === 'string' ? pathname : '').split('?')[0].replace(/\/+$/, '') || '/'
  if (estDuel(chemin) || estBoss(chemin) || estPartieDeSalon(chemin) || estEcoute(chemin)) return null
  for (const r of [...ONGLETS, ...RATTACHEMENTS]) if (sous(chemin, r.prefixe)) return r.onglet
  return null
}

/**
 * Ce que couvre chaque interrupteur, dit en clair sous la rangée d'icônes de
 * Paramètres — la promesse « carrée » : ce qu'on coupe ici se tait là.
 */
export const COUVERTURE_ONGLETS: Record<OngletMusique, string> = {
  tresor: 'la Boutique, les capsules et Studuel+',
  reviser: 'les dossiers de matière, les cours, les quiz, Marcel et ta bibliothèque',
  defi: 'l’arène, ta page de joueur, le courrier et ces paramètres',
  amis: 'la ligue et tes amis',
  moi: 'ton carnet',
}
