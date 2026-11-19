// -----------------------------------------------------------------------------
// LA PAGE DU JOUEUR (/joueur, 25/10/2026, chantier « le jeu vivant ») — la
// logique PURE de ce que l'écran écrit : la ligne « Niveau 7 · Argent II », la
// barre d'XP jusqu'au niveau suivant, l'XP de la semaine relue dans
// `classement_amis()`, le personnage en pied s'il existe, le décor de la page.
//
// Rien d'autre : la page (app/joueur/page.tsx) lit, ce module calcule, le
// composant (components/joueur/PageJoueur) dessine. Testé à côté.
// -----------------------------------------------------------------------------

import { arenaPeriodAt, type ArenaPeriod } from '@/lib/arena-background'
import { lireClassementAmis } from '@/lib/moi/classement-amis'
import { HEROS_KEYS, herosSceneSrc, isHerosKey, type HerosKey } from '@/lib/heros/eleves'
import { isPortraitClassique, portraitPiedSrc, type PortraitClassique } from '@/lib/portraits'
import { parisHourMinute } from '@/lib/time'
import { xpForLevel, type WalletLevelInfo } from '@/lib/wallet'

/** La barre d'XP de la page : ce qui est fait DANS le niveau, le pas, le reste. */
export type BarreNiveau = {
  level: number
  /** XP gagnée depuis le plancher du niveau. */
  fait: number
  /** XP qui sépare le plancher du niveau suivant. */
  pas: number
  /** Ce qu'il reste pour passer au niveau suivant. */
  reste: number
  /** 0..100, entier. */
  pct: number
}

export function barreNiveau(info: Pick<WalletLevelInfo, 'level' | 'currentXp' | 'nextAt'>): BarreNiveau {
  const plancher = xpForLevel(info.level)
  const pas = Math.max(1, info.nextAt - plancher)
  const fait = Math.min(pas, Math.max(0, info.currentXp - plancher))
  return {
    level: info.level,
    fait,
    pas,
    reste: Math.max(0, info.nextAt - info.currentXp),
    pct: Math.round((fait / pas) * 100),
  }
}

/** « Niveau 7 · Argent II », ou « Niveau 7 » sans rang connu. */
export function ligneRang(level: number, rang: string | null): string {
  return rang ? `Niveau ${level} · ${rang}` : `Niveau ${level}`
}

/**
 * Mon XP de la semaine, relue dans la réponse de `classement_amis()` (465,
 * complétée par la 558 : `xp_semaine`). Null si la ligne « moi » manque ou si
 * la 558 n'est pas en base — l'écran cache alors la tuile plutôt que d'écrire
 * un zéro faux.
 */
export function xpSemaineDepuisClassement(brut: unknown): number | null {
  const moi = lireClassementAmis(brut).find((l) => l.moi)
  if (!moi || moi.xpSemaine === null || moi.xpSemaine === undefined) return null
  return moi.xpSemaine
}

/**
 * Le personnage EN PIED d'un portrait, s'il en a un : seuls les treize
 * portraits libres (lib/portraits) sont dessinés debout. Un personnage
 * historique, un avatar dessiné par Marcel ou un avatar composé n'en ont pas :
 * la page montre alors le buste dans l'anneau de rang.
 */
export function piedDuPortrait(portrait: unknown): string | null {
  return isPortraitClassique(portrait) ? portraitPiedSrc(portrait) : null
}

/**
 * LE DÉCOR DE REPLI DE LA PAGE DU JOUEUR (26/10/2026, Lucas : « il faut un
 * autre fond d'écran ici », puis « le fond, on va opter pour la chambre,
 * ambiance Studuel ») : la chambre de l'élève la nuit, VIDE, peinte dans la DA
 * de la cour d'honneur — plus la cour elle-même. Depuis le 27/10 elle ne sert
 * qu'aux avatars sans scène au bureau (`bureauDuPortrait` → null), le héros
 * debout ou le buste posé dessus.
 */
export const DECOR_JOUEUR = '/images/joueur/chambre.webp'

/**
 * LE DÉCOR D'UN HÉROS (31/10/2026) : un élève-héros (lib/heros/eleves) n'a ni
 * bureau peint ni pose en pied — sa page s'ouvre sur SA scène, celle qu'il a
 * choisie à l'onboarding. Les autres gardent la chambre.
 */
export function decorDuPortrait(portrait: unknown): string {
  return isHerosKey(portrait) ? herosSceneSrc(portrait) : DECOR_JOUEUR
}

/**
 * LE BUREAU DU JOUEUR (27/10/2026, Lucas : « l'avatar assis au bureau, en
 * train de travailler, la fenêtre et le château derrière ; la lampe animée ;
 * cohérent avec l'accueil qui change selon l'heure ») : pour chacun des treize
 * portraits libres, SIX scènes peintes (GPT Image 2.5, la chambre et le
 * portrait en pied en références, puis la cour de chaque plage pour la
 * lumière) — l'élève assis à son bureau sous la grande fenêtre, à l'aube, le
 * matin, à midi, l'après-midi, le soir, la nuit : les mêmes plages que la cour
 * d'honneur (lib/arena-background), la fenêtre suit la lumière de l'arène.
 * `public/images/joueur/bureau/<portrait>-<plage>.webp`, 752 × 1344, ~95 Ko ;
 * les PNG sources dans `assets-sources/joueur/bureau/`.
 *
 * Un personnage historique, un avatar dessiné par Marcel ou composé n'ont pas
 * de scène : null, la page garde `DECOR_JOUEUR` et l'ancien héros.
 */
export function bureauDuPortrait(portrait: unknown): PortraitAuBureau | null {
  return isPortraitClassique(portrait) || isHerosKey(portrait) ? portrait : null
}

/** Un portrait qui a sa scène au bureau : un des treize blasons ou un héros. */
export type PortraitAuBureau = PortraitClassique | HerosKey

/**
 * L'image de la scène d'un portrait à une plage du jour.
 *
 * LES HÉROS AU BUREAU (01/11/2026, Lucas : « fais tous les perso avec le fond
 * nuit derrière, on verra plus tard pour les faire à chaque moment de la
 * journée ») : chacun des quinze héros a SA scène de nuit, la même chambre que
 * les blasons (GPT Image 2.5, la scène de nuit du roux + la scène du héros,
 * « change ONLY the person »), PNG dans `assets-sources/joueur/bureau/heros/`.
 * Tant que les cinq autres plages n'existent pas, un héros reste à la nuit
 * quelle que soit l'heure — ajouter une plage = l'ajouter à `PLAGES_HEROS`.
 *
 * LA CHAMBRE AU JOUR (05/11/2026) : un héros de `HEROS_AU_JOUR` s'ouvre sur sa
 * chambre repeinte dans la DA de la fenêtre du Défi, à toute heure.
 */
export function decorBureau(portrait: PortraitAuBureau, periode: ArenaPeriod): string {
  if (chambreAuJour(portrait)) return `/images/joueur/bureau/${portrait}-jour.webp`
  const plage = isHerosKey(portrait) && !PLAGES_HEROS.includes(periode) ? 'night' : periode
  return `/images/joueur/bureau/${portrait}-${plage}.webp`
}

/** Les plages déjà peintes pour les héros au bureau. */
export const PLAGES_HEROS: readonly ArenaPeriod[] = ['night']

/**
 * LES CHAMBRES REPEINTES DANS LA DA DE LA FENÊTRE (05/11/2026, Lucas :
 * « homogénéiser le profil ; la DA à respecter, c'est le fond de l'onglet
 * Défi ») : la MÊME chambre, au pixel près (fenêtre, bureau, lampe, sol — la
 * feuille punaisée en dépend), redessinée au trait d'encre et aux pastels de
 * la fenêtre vivante (components/defi/FenetreVivante), en plein jour, la vue
 * de l'école derrière la vitre. Nano Banana 2.1, la scène de nuit + la fenêtre
 * en références ; PNG dans `assets-sources/joueur/bureau/heros/<clé>-jour.png`.
 * La fenêtre du Défi n'existe qu'au jour : ces chambres aussi, à toute heure.
 * Un modèle d'abord (le Rôdeur, 05/11), puis les quatorze autres le 13/11/2026
 * (Lucas : « chambres de jour », Google Flow, Nano Banana 2.1 ; le modèle du
 * Rôdeur en troisième référence ; recalées sur la nuit : décalage 0 / 0).
 * Tous les héros sont au jour ; la scène de nuit reste le repli d'un blason.
 */
export const HEROS_AU_JOUR: readonly HerosKey[] = HEROS_KEYS

/** Vrai si la chambre de ce portrait est repeinte au jour, dans la DA de la fenêtre. */
export function chambreAuJour(portrait: unknown): boolean {
  return isHerosKey(portrait) && HEROS_AU_JOUR.includes(portrait)
}

/**
 * La plage du PREMIER rendu, côté serveur : l'heure de Paris (le serveur
 * tourne en UTC, l'élève est en France). Le client se recale ensuite sur
 * l'heure de l'appareil, comme l'arène (components/joueur/DecorBureau).
 */
export function periodeInitiale(now: Date): ArenaPeriod {
  return arenaPeriodAt(parisHourMinute(now).hour)
}

/**
 * LA FEUILLE PUNAISÉE SUR LA FAÇADE DU BUREAU (28/10/2026, Lucas : « incorporer
 * proprement les infos sur la façade du bureau », puis « va pour le parchemin,
 * plus Studuel, pas trop détaillé, qu'on ait vraiment l'impression que c'est
 * collé ou accroché à la façade ») : une feuille PEINTE À PART (GPT Image 2.5
 * dans le style des illustrations de l'app, agrandie, détourée, l'ombre
 * portée cuite dedans), punaisée aux quatre coins, avec ses emplacements
 * VIDES — le ruban du nom, le médaillon du rang, la jauge d'XP, quatre cases,
 * deux sceaux. L'écran n'écrit dedans que les mots, les nombres et les icônes
 * de l'app (components/joueur/FicheBureau). Posée en % de la peinture, elle
 * tient sur les 78 scènes à toute heure sans les retoucher.
 * 1 500 × 1 008, master PNG dans `assets-sources/joueur/feuille/`.
 */
export const FEUILLE_BUREAU = '/images/joueur/feuille-bureau.webp'

/**
 * LA MÊME FEUILLE, AU JOUR (05/11/2026) : l'ombre cuite dans `FEUILLE_BUREAU`
 * est une grande nappe prune qui déborde jusqu'aux bords de l'image — elle se
 * fond dans la façade de nuit, elle pose une bande sombre sur une chambre
 * repeinte au jour. Cette variante (scripts/feuille-jour.mjs, depuis le même
 * master) garde la feuille au pixel près et cuit une ombre de dessin, courte
 * et brun chaud. Même géométrie : les emplacements mesurés ne bougent pas.
 */
/*
 * REPEINTE LE 05/11/2026 au soir (Lucas : la feuille violette au trait épais
 * détonnait sur la chambre au crayon) : la même feuille, emplacements calés au
 * pixel près, redessinée par Nano Banana dans le trait de la chambre — encre
 * brun chaud, parchemin, ruban lavande, punaises de laiton, sceaux de cire
 * prune (assets-sources/joueur/feuille/feuille-jour-da-a.png, détourée avec la
 * même ombre courte). Adresse neuve : l'optimiseur ressert l'ancienne.
 */
export const FEUILLE_BUREAU_JOUR = '/images/joueur/feuille-bureau-jour-v2.webp'

/** La feuille à punaiser sur la façade du bureau de ce portrait : celle du jour sur une chambre au jour. */
export function feuilleBureau(portrait: unknown): string {
  return chambreAuJour(portrait) ? FEUILLE_BUREAU_JOUR : FEUILLE_BUREAU
}

/** La taille du nom sur le ruban : un long nom rapetisse pour tenir dans la partie plate (49 % de la feuille). */
export type TailleNom = 'grand' | 'moyen' | 'petit'

export function tailleNom(nom: string): TailleNom {
  const n = [...nom.trim()].length
  if (n <= 9) return 'grand'
  if (n <= 13) return 'moyen'
  return 'petit'
}
