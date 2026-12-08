// -----------------------------------------------------------------------------
// L'ACCORD AVANT L'IA (20/11/2026, migration 620, règle 5.1.2(i) de l'App
// Store). Avant le PREMIER envoi à un prestataire d'IA — une question à
// Marcel, une photo à lire, un exercice à corriger, un avatar à dessiner —
// l'élève voit ce qui part, chez qui et dans quel pays, et dit « J'accepte »
// ou « Non merci ». Une fois par compte ; l'accord se retire dans Mon compte.
//
// Logique pure. Les prestataires ne sont PAS recopiés ici : ils viennent de
// lib/legal/editeur.ts, la liste que montre aussi /confidentialite.
// Le serveur : lib/ia/consentement-server.ts. L'écran :
// components/ia/ConsentementIa.tsx.
// -----------------------------------------------------------------------------

import { PRESTATAIRES, type Prestataire } from '@/lib/legal/editeur'
import { estPrimaire } from '@/lib/primaire'

/** Le cookie de repli, tant que la migration 620 n'est pas en base. */
export const COOKIE_IA = 'studuel_ia_ok'
export const COOKIE_IA_DUREE_S = 60 * 60 * 24 * 365

/**
 * Le cookie de repli porte l'ID DU COMPTE qui a dit oui, pas un simple « 1 » :
 * sur un téléphone partagé, l'accord de l'élève A ne vaut pas pour l'élève B
 * qui se connecte après lui. Tout autre contenu (l'ancien « 1 », un autre
 * compte, rien) vaut « pas d'accord ».
 */
export function cookieIaVautPour(valeur: string | undefined | null, userId: string): boolean {
  return typeof valeur === 'string' && userId.length > 0 && valeur === userId
}

/**
 * L'IA EST FERMÉE AU PRIMAIRE (08/12/2026) : de 6 à 10 ans, rien de ce qu'écrit un
 * enfant ne part chez un prestataire d'IA, accord donné ou pas. Marcel y lit les
 * cours et les questions à voix haute (la voix du téléphone), il ne discute pas.
 */
export function iaFermeeA(classe: string | null | undefined): boolean {
  return estPrimaire(classe)
}

/** Les IA qui reçoivent ce qu'écrit, photographie ou décrit un ÉLÈVE. */
const NOMS_IA_ELEVE: readonly string[] = ['DeepSeek', 'OpenAI', 'Google (Gemini)', 'ElevenLabs']

export function prestatairesIaEleve(liste: readonly Prestataire[] = PRESTATAIRES): readonly Prestataire[] {
  return NOMS_IA_ELEVE.flatMap((nom) => liste.filter((p) => p.nom === nom))
}

/** « DeepSeek (Chine), OpenAI (États-Unis)… » — pour une phrase courte. */
export function resumePrestatairesIa(liste: readonly Prestataire[] = PRESTATAIRES): string {
  return prestatairesIaEleve(liste)
    .map((p) => `${p.nom} (${p.lieu})`)
    .join(', ')
}

/** Ce que répond le serveur quand l'accord manque (l'écran demande avant). */
export const REFUS_IA =
  'Marcel a besoin de ton accord avant d’envoyer ta demande à une IA. Tu peux le donner dans Mon compte.'

/** L'âge du consentement numérique en France : en dessous, un parent décide avec l'élève. */
export const AGE_ACCORD_SEUL = 15
