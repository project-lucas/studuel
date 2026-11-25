// -----------------------------------------------------------------------------
// LES COMBATTANTS (02/11/2026) — docs/CADRAGE-COMBAT-HEROS.md § 3.
//
// Tout ce qu'un personnage doit fournir pour entrer dans l'arène : ses poses
// détourées (scripts/combat-sprites.mjs → public/images/combat/), le sens dans
// lequel chacune regarde, et son ATTAQUE FÉTICHE — un nom, un cri, un
// projectile et un impact.
//
// Deux familles, une seule forme :
//   · les quinze ÉLÈVES-HÉROS (lib/heros/eleves.ts) — six poses : de DOS quand
//     c'est moi (en bas à gauche), de FACE quand c'est l'adversaire ;
//   · les dix-sept PROFS-BOSS (lib/bosses.ts) — toujours de face, trois poses.
//
// Un personnage n'entre au catalogue que quand ses images EXISTENT (la règle
// d'or des quêtes, appliquée aux sprites : combattants.test.ts vérifie chaque
// fichier). Un héros sans combattant joue avec le héros de repli.
//
// Rien ici ne touche aux points : une attaque FÊTE un coup, elle ne le rend
// jamais plus fort.
// -----------------------------------------------------------------------------
import { isHerosKey, type HerosKey } from '@/lib/heros/eleves'
import type { AnimeCombattant } from './anime'
import rodeur3d from './rodeur-3d.json'
import rodeurTripo3d from './rodeur-tripo3d.json'
import rodeurTripoPeint from './rodeur-tripo-peint.json'
import rodeurPro from './rodeur-pro.json'
import rodeurStudio from './rodeur-studio.json'

export type Sens = 'gauche' | 'droite'

/** Les rendus du Rôdeur des pilotes (/dev/duel-3d) : redessiné au trait sur la 3D Blender, Tripo brut,
 *  ou le rival repeint dans Google Flow d'après les poses Tripo (le joueur, vu de dos, reste en 3D Tripo). */
export type RenduRodeur = 'trait' | 'tripo3d' | 'tripo-peint' | 'pro' | 'studio'

export type PosesCombat = {
  /** Au repos, de trois-quarts face : l'adversaire. */
  face: string
  attaqueFace: string
  /** Assommé, assis, les étoiles autour de la tête — drôle, jamais violent. */
  ko: string
  /** De trois-quarts dos : moi. Absent pour un boss (jamais de mon côté). */
  dos?: string
  attaqueDos?: string
  /** Le coup reçu, de dos. Absent : la pose de repos qui recule et blanchit. */
  toucheDos?: string
  /** Le coup reçu, de face (poses de combat refaites, 12/11/2026). Absent : le flash blanc. */
  toucheFace?: string
  /** LE SUPER d'un boss (12/11/2026, lib/combat/boss-scene) : sa pose quand il frappe en grand. Absent : sa pose d'attaque. */
  superFace?: string
  /** La VICTOIRE d'un boss : l'élève est K.O., il triomphe. Absent : il garde sa garde. */
  victoireFace?: string
}

export type CleDePose = keyof PosesCombat

export type EffetAttaque = {
  /** Ce qui vole de l'attaquant à sa cible (absent : l'attaquant fond sur elle). */
  projectile?: string
  /** Vers où pointe le projectile tel qu'il est dessiné. */
  projectileVers?: Sens
  /** L'éclat sur la cible. */
  impact: string
}

export type AttaqueFetiche = {
  nom: string
  /** Une ligne, affichée sur le coup critique et le super. */
  cri: string
  effet: EffetAttaque
}

export type Combattant = {
  id: string
  nom: string
  famille: 'heros' | 'boss'
  poses: PosesCombat
  /** Vers où regarde chaque pose telle qu'elle est DESSINÉE : l'arène retourne
   *  celles qui tournent le dos à l'adversaire. */
  regards: Partial<Record<CleDePose, Sens>>
  attaque: AttaqueFetiche
  /** SON SUPER (un boss refait, 12/11/2026) : un autre nom, un autre cri, un effet plus gros.
   *  Absent : le super rejoue l'attaque fétiche en grand. */
  superAttaque?: AttaqueFetiche
  /** Le personnage animé par Blender (pilote du 11/11/2026, lib/combat/anime.ts) :
   *  présent, l'arène joue ses clips à la place des poses peintes. */
  anime?: AnimeCombattant
  /** Ses portraits DESSINÉS (héros redessiné au trait) : la plaque du combat et
   *  l'écran de fin les montrent selon l'humeur du moment. */
  portraits?: PortraitsCombattant
  /** Sa pose de VICTOIRE dessinée, de dos (moi) et de face (rival) : son cadre
   *  depuis l'ancre, en hauteurs de personnage, comme un clip. */
  victoire?: Record<'moi' | 'rival', PoseLibre>
  /** LA SCÈNE « STUDIO » (22/11/2026) : ses repères mesurés dans le rendu, depuis l'ancre et en
   *  hauteurs de personnage — d'où part sa flèche, où il se fait toucher. Présents des deux côtés,
   *  l'arène passe en mise en scène studio (plaques en haut, flèche sur sa vraie trajectoire). */
  studio?: Record<'moi' | 'rival', ReperesStudio>
}

export type PointStudio = { x: number; y: number }
export type ReperesStudio = { depart: PointStudio; coeur: PointStudio }

export type PoseLibre = { src: string; x: number; y: number; l: number; h: number }

export type HumeurPortrait = 'garde' | 'victoire' | 'defaite'
export type PortraitsCombattant = Record<HumeurPortrait, string>

const DOSSIER = '/images/combat'
const VFX = `${DOSSIER}/vfx`

/** L'éclat commun du coup critique, posé par-dessus l'impact de l'attaque. */
export const ECLAT_CRITIQUE = `${VFX}/critique.webp`

/** Les quatre pièces d'un cœur. */
export const IMAGES_COEUR = {
  plein: `${DOSSIER}/coeurs/plein.webp`,
  vide: `${DOSSIER}/coeurs/vide.webp`,
  moitieGauche: `${DOSSIER}/coeurs/moitie-gauche.webp`,
  moitieDroite: `${DOSSIER}/coeurs/moitie-droite.webp`,
} as const

function posesDeHeros(cle: string): PosesCombat {
  const refaites = POSES_DE_COMBAT[cle as HerosKey]
  const d = `${DOSSIER}/heros/${refaites ?? cle}`
  return {
    dos: `${d}/dos.webp`,
    attaqueDos: `${d}/attaque-dos.webp`,
    toucheDos: `${d}/touche-dos.webp`,
    face: `${d}/face.webp`,
    attaqueFace: `${d}/attaque-face.webp`,
    ko: `${d}/ko.webp`,
    ...(refaites ? { toucheFace: `${d}/touche-face.webp` } : {}),
  }
}

/**
 * LES POSES DE COMBAT REFAITES (12/11/2026, Lucas : « mon perso est en position
 * de combat, l'elfe regarde vers l'extérieur ») : dessinées dans Google Flow
 * (projet « Studuel - Poses de combat »), dans le style peint, DIRIGÉES vers
 * l'adversaire — de face en garde vers le bas-gauche, de dos vers le haut-droite
 * — avec un « touché » de face en plus. Sources :
 * assets-sources/heros/combat/<clé>/v2/ ; servies sous une NOUVELLE adresse.
 * Le Rôdeur est le modèle ; les autres suivront après validation.
 */
const POSES_DE_COMBAT: Partial<Record<HerosKey, string>> = {
  'elfe-rodeur': 'elfe-rodeur-v2',
  'elfe-ombre': 'elfe-ombre-v2',
  'troll-pont': 'troll-pont-v2',
  'orc-classe': 'orc-classe-v2',
  'naine-poney': 'naine-poney-v2',
  'humaine-luth': 'humaine-luth-v2',
  'gobeline-mur': 'gobeline-mur-v2',
  'gobeline-lectrice': 'gobeline-lectrice-v2',
  'elfe-harpon': 'elfe-harpon-v2',
  'elfe-course': 'elfe-course-v2',
  'elfe-cerf-volant': 'elfe-cerf-volant-v2',
  'demi-elfe-orage': 'demi-elfe-orage-v2',
  'demi-elfe-mage': 'demi-elfe-mage-v2',
  'nain-forge': 'nain-forge-v2',
  'orc-chien': 'orc-chien-v2',
}

/** Les regards des poses refaites : de face tout regarde à gauche (vers le joueur), de dos à droite. */
const REGARDS_REFAITS = { face: 'gauche', attaqueFace: 'gauche', toucheFace: 'gauche' } as const

function posesDeBoss(dossier: string): PosesCombat {
  const d = `${DOSSIER}/boss/${dossier}`
  return { face: `${d}/face.webp`, attaqueFace: `${d}/attaque.webp`, ko: `${d}/ko.webp` }
}

/** L'attaque fétiche d'un personnage (scripts/combat-sprites.mjs → vfx/attaques/).
 *  Le projectile est toujours DESSINÉ vers la droite ; l'arène le retourne. */
function fetiche(id: string, nom: string, cri: string, avecProjectile = true): AttaqueFetiche {
  const a = `${VFX}/attaques/${id}`
  return {
    nom,
    cri,
    effet: {
      ...(avecProjectile ? { projectile: `${a}-projectile.webp`, projectileVers: 'droite' as const } : {}),
      impact: `${a}-impact.webp`,
    },
  }
}

/** De dos, toutes les poses d'un élève regardent vers sa cible, en haut à droite. */
const DOS_A_DROITE = { dos: 'droite', attaqueDos: 'droite', toucheDos: 'droite' } as const

function heros(
  cle: HerosKey,
  nom: string,
  face: Partial<Record<'face' | 'attaqueFace' | 'toucheFace' | 'ko', Sens>>,
  attaque: AttaqueFetiche,
): Combattant {
  // Poses refaites : leurs regards sont fixés par la recette, pas par l'ancien dessin.
  const regards = POSES_DE_COMBAT[cle] ? { ...DOS_A_DROITE, ...REGARDS_REFAITS } : { ...DOS_A_DROITE, ...face }
  return { id: cle, nom, famille: 'heros', poses: posesDeHeros(cle), regards, attaque }
}

/**
 * LES BOSS REFAITS « À LA MANIÈRE DU DUEL » (12/11/2026, lib/combat/boss-scene) :
 * six poses dessinées dans Google Flow (projet « Studuel - Combat des boss »),
 * toutes posées sur le MÊME cadre par scripts/boss-combat-poses.py (même
 * taille de personnage, pieds sur la même ligne) — garde, attaque, super,
 * touché, K.O., victoire — sous une nouvelle adresse `<id>-v2`.
 */
function posesDeBossRefait(dossier: string): PosesCombat {
  const d = `${DOSSIER}/boss/${dossier}-v2`
  return {
    face: `${d}/garde.webp`,
    attaqueFace: `${d}/attaque.webp`,
    superFace: `${d}/super.webp`,
    toucheFace: `${d}/touche.webp`,
    ko: `${d}/ko.webp`,
    victoireFace: `${d}/victoire.webp`,
  }
}

/** Un prof-boss : en face, à droite — seule son attaque regarde nettement d'un côté. */
function boss(id: string, nom: string, attaqueVers: Sens | null, attaque: AttaqueFetiche, dossier = id): Combattant {
  return {
    id,
    nom,
    famille: 'boss',
    poses: posesDeBoss(dossier),
    regards: attaqueVers ? { attaqueFace: attaqueVers } : {},
    attaque,
  }
}

// --- les élèves-héros ---------------------------------------------------------
// Les regards de face ne sont notés que quand la pose regarde nettement d'un
// côté (relevés sur les planches, assets-sources/heros/combat/<clé>/).

export const COMBATTANTS_HEROS: Partial<Record<HerosKey, Combattant>> = {
  'demi-elfe-mage': {
    id: 'demi-elfe-mage',
    nom: 'Le Mage de feu',
    famille: 'heros',
    poses: posesDeHeros('demi-elfe-mage'),
    regards: { dos: 'droite', attaqueDos: 'droite', toucheDos: 'droite', face: 'droite', attaqueFace: 'droite', ko: 'droite' },
    attaque: {
      nom: 'Boule de feu runique',
      cri: 'Brûle, ignorance !',
      effet: { projectile: `${VFX}/feu-projectile.webp`, projectileVers: 'droite', impact: `${VFX}/feu-impact.webp` },
    },
  },
  'elfe-rodeur': heros('elfe-rodeur', 'Le Rôdeur des neiges', { face: 'gauche', attaqueFace: 'droite' }, fetiche('elfe-rodeur', 'Flèche de givre', 'Pile dans le mille !')),
  'nain-forge': heros('nain-forge', 'Le Forgeron de runes', { face: 'droite', attaqueFace: 'droite' }, fetiche('nain-forge', 'Rune de forge', 'Frappe de l’enclume !')),
  'demi-elfe-orage': heros('demi-elfe-orage', 'L’Appel de l’orage', { attaqueFace: 'droite' }, fetiche('demi-elfe-orage', 'Éclair captif', 'Foudre, à moi !')),
  'elfe-ombre': heros('elfe-ombre', 'Le Guetteur de minuit', { attaqueFace: 'droite' }, fetiche('elfe-ombre', 'Lames de lune', 'Pas un bruit…')),
  'elfe-harpon': heros('elfe-harpon', 'Le Harponneur', { attaqueFace: 'droite' }, fetiche('elfe-harpon', 'Harpon des glaces', 'Rien ne m’échappe !')),
  'troll-pont': heros('troll-pont', 'Le Veilleur du pont', {}, fetiche('troll-pont', 'Rocher runique', 'Attention, ça tombe !')),
  'orc-classe': heros('orc-classe', 'Le Caïd du fond', { attaqueFace: 'droite' }, fetiche('orc-classe', 'Avion de papier', 'Envoyé du fond de la classe !')),
  'orc-chien': heros('orc-chien', 'Le Coureur des bois', { attaqueFace: 'gauche' }, fetiche('orc-chien', 'Sifflet du chien', 'Au pied… et attaque !')),
  'gobeline-mur': heros('gobeline-mur', 'L’Ombre des toits', { attaqueFace: 'gauche' }, fetiche('gobeline-mur', 'Grappin des toits', 'Accrochée !')),
  'naine-poney': heros('naine-poney', 'La Cavalière des crêtes', { attaqueFace: 'droite' }, fetiche('naine-poney', 'Fer porte-bonheur', 'La chance est dans mon camp !')),
  'elfe-cerf-volant': heros('elfe-cerf-volant', 'La Vigie des cimes', { attaqueFace: 'gauche' }, fetiche('elfe-cerf-volant', 'Bourrasque des cimes', 'Le vent est avec moi !')),
  'humaine-luth': heros('humaine-luth', 'La Barde de la cour', { attaqueFace: 'droite' }, fetiche('humaine-luth', 'Accord étincelant', 'Écoute bien ça !')),
  'gobeline-lectrice': heros('gobeline-lectrice', 'La Rêveuse du saule', { attaqueFace: 'gauche' }, fetiche('gobeline-lectrice', 'Tourbillon de pages', 'Chapitre suivant !')),
  'elfe-course': heros('elfe-course', 'La Fusée', { attaqueFace: 'gauche' }, fetiche('elfe-course', 'Sprint éclair', 'Trop lent !', false)),
}

/** Le héros qui joue quand le sien n'a pas encore ses poses de combat. */
export const HEROS_DE_REPLI: HerosKey = 'demi-elfe-mage'

/** Le combattant d'un élève-héros, ou celui de repli. */
export function combattantHeros(cle: HerosKey | null | undefined): Combattant {
  return (cle ? COMBATTANTS_HEROS[cle] : undefined) ?? (COMBATTANTS_HEROS[HEROS_DE_REPLI] as Combattant)
}

/** Le héros d'un élève : celui de son portrait (`profiles.avatar.portrait`)
 *  s'il en a choisi un et qu'il a ses poses de combat, sinon le repli. */
export function herosDuPortrait(portrait: unknown): HerosKey {
  return isHerosKey(portrait) && COMBATTANTS_HEROS[portrait] ? portrait : HEROS_DE_REPLI
}

/**
 * LE RÔDEUR EN 3D (pilote du 11/11/2026) : le Rôdeur des neiges modélisé, animé
 * et rendu par Blender (scripts/combat-3d.mjs). Il n'est PAS au catalogue des
 * héros : seul l'aperçu /dev/duel-3d le joue, des deux côtés de la lice.
 */
export function rodeurEn3d(variante: RenduRodeur = 'trait'): Combattant {
  if (variante === 'studio') {
    // LE RÔDEUR « STUDIO » (22/11/2026) : le modèle de Tripo Pro, ses poses refaites dans Blender
    // (assets-sources/heros/3d/pro/rendre2.py) — la garde tournée VERS l'adversaire, une flèche sur la
    // corde, le tir qui recharge au carquois ; les deux camps filmés du côté de l'arc puis retournés.
    const { victoire, points, ...anime } = rodeurStudio
    return {
      ...combattantHeros('elfe-rodeur'),
      id: 'elfe-rodeur-studio',
      anime: anime as AnimeCombattant,
      victoire,
      studio: points,
      // Ses visages PEINTS (ceux de l'écran de fin) : la plaque change d'humeur au
      // K.O. et le bandeau du super a son portrait — le modèle 3D n'a qu'une expression.
      portraits: {
        garde: '/images/heros/eleves/elfe-rodeur-visage2.webp',
        victoire: '/images/heros/eleves/humeurs/elfe-rodeur-victoire.webp',
        defaite: '/images/heros/eleves/humeurs/elfe-rodeur-defaite.webp',
      },
    }
  }
  if (variante === 'pro') {
    // LE RÔDEUR DE TRIPO PRO (21/11/2026 soir) : modèle fin d'après trois vues (texture peinte 4K),
    // squelette Mixamo et clips exportés de Tripo, puis Blender — cape rattachée à la colonne, arc et
    // corde, tir en cinématique inverse, rendu peint cerné d'encre (assets-sources/heros/3d/pro/).
    const { victoire, ...anime } = rodeurPro
    return { ...combattantHeros('elfe-rodeur'), id: 'elfe-rodeur-pro', anime: anime as AnimeCombattant, victoire }
  }
  if (variante === 'tripo-peint') {
    // 21/11/2026 : le rival REPEINT dans Google Flow (Nano Banana Pro) sur dix poses-guides Tripo
    // (assets-sources/heros/3d/elfe-rodeur-tripo/dessins/), calé par dessins.py ; le joueur, vu de dos,
    // garde le rendu Tripo brut (sous la cape, ses poses sont illisibles pour le redessin).
    const { victoire, ...anime } = rodeurTripoPeint
    return { ...combattantHeros('elfe-rodeur'), id: 'elfe-rodeur-tripo-peint', anime: anime as AnimeCombattant, victoire }
  }
  if (variante === 'tripo3d') {
    // LE RÔDEUR DE TRIPO (21/11/2026) : modèle, squelette et mouvements faits dans
    // Tripo Studio, rendus dans sa visionneuse avec la caméra de la lice, servis
    // tels quels (assets-sources/heros/3d/tripo_cadrer.py). Pas de portraits à lui.
    const { victoire, ...anime } = rodeurTripo3d
    return { ...combattantHeros('elfe-rodeur'), id: 'elfe-rodeur-tripo3d', anime: anime as AnimeCombattant, victoire }
  }
  return {
    ...combattantHeros('elfe-rodeur'),
    id: 'elfe-rodeur-3d',
    anime: rodeur3d as AnimeCombattant,
    portraits: {
      garde: '/images/combat3d/elfe-rodeur/portrait-garde.webp',
      victoire: '/images/combat3d/elfe-rodeur/portrait-victoire.webp',
      defaite: '/images/combat3d/elfe-rodeur/portrait-defaite.webp',
    },
    // Mesurées sur les dessins (assets-sources/heros/3d/elfe-rodeur/dessins/*-victoire-detoure.png).
    victoire: {
      moi: { src: '/images/combat3d/elfe-rodeur/moi-victoire.webp', x: -0.244, y: -1.224, l: 0.7933, h: 1.2293 },
      rival: { src: '/images/combat3d/elfe-rodeur/rival-victoire.webp', x: -0.5276, y: -1.1583, l: 0.8049, h: 1.1669 },
    },
  }
}

/** Les héros jouables en combat (ceux dont les poses existent). */
export function herosJouables(): HerosKey[] {
  return Object.keys(COMBATTANTS_HEROS) as HerosKey[]
}

/**
 * Le héros de l'adversaire d'une course : un élève rejoué garde le sien (son
 * portrait) ; un robot, ou un élève sans héros, en reçoit un FIXE tiré de sa
 * graine (le même robot a toujours le même héros), autre que le mien quand
 * c'est possible — deux fois le même personnage dans la lice se lit mal.
 */
export function herosDuRival(portrait: unknown, graine: string, monHeros: HerosKey): HerosKey {
  if (isHerosKey(portrait) && COMBATTANTS_HEROS[portrait]) return portrait
  const choix = herosJouables().filter((h) => h !== monHeros)
  if (choix.length === 0) return monHeros
  let h = 0
  for (const ch of String(graine)) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return choix[h % choix.length]
}

// --- les profs-boss -----------------------------------------------------------
// Le dossier des poses suit l'image, l'id suit lib/bosses.ts (le Proviseur
// garde l'id historique `nox`).

export const COMBATTANTS_BOSS: Record<string, Combattant> = {
  grammatork: {
    id: 'grammatork',
    nom: 'Grammatork',
    famille: 'boss',
    poses: posesDeBossRefait('grammatork'),
    // La garde et le touché sont dessinés tournés vers la droite : on les retourne.
    regards: { face: 'droite', toucheFace: 'droite', attaqueFace: 'gauche', ko: 'droite' },
    // Il se bat à la PLUME (12/11/2026, Lucas : « Grammatork se bat avec sa
    // plume, il envoie de l'encre ») : un revers de poignet de bretteur, un
    // jet d'encre qui file et éclabousse. Le super garde ses lettres.
    attaque: {
      nom: 'Jet d’encre',
      cri: 'Accorde-moi ça !',
      effet: { projectile: `${VFX}/encre-projectile.webp`, projectileVers: 'gauche', impact: `${VFX}/encre-impact.webp` },
    },
    superAttaque: {
      nom: 'Dictée infernale',
      cri: 'Zéro faute, ou zéro tout court !',
      effet: { projectile: `${VFX}/lettres-projectile.webp`, projectileVers: 'gauche', impact: `${DOSSIER}/boss/grammatork-v2/super-impact.webp` },
    },
  },
  delta: boss('delta', 'Mme Guerre', 'droite', fetiche('delta', 'Règle de glace', 'Au tableau !')),
  imperator: boss('imperator', 'Imperator', 'droite', fetiche('imperator', 'Bouclier de Rome', 'Veni, vidi, vici !')),
  chronos: boss('chronos', 'Atlas', 'gauche', fetiche('chronos', 'Maelström des cartes', 'Cap sur ta défaite !')),
  bigben: boss('bigben', 'Big Ben', 'droite', fetiche('bigben', 'Fanfare de la Garde', 'Garde à vous !')),
  eltoro: boss('eltoro', 'El Toro', 'droite', fetiche('eltoro', 'Charge du taureau', '¡ Olé !')),
  plasma: boss('plasma', 'Dr Plasma', 'droite', fetiche('plasma', 'Fiole explosive', 'Réaction en chaîne !')),
  mitochondrix: boss('mitochondrix', 'Sylvarok', 'droite', fetiche('mitochondrix', 'Liane dévoreuse', 'La nature reprend ses droits !')),
  bugzilla: boss('bugzilla', 'Glitch', 'droite', fetiche('bugzilla', 'Scarabée-bug', 'Erreur 404 : réponse introuvable !')),
  mecatron: boss('mecatron', 'Mécatron', 'droite', fetiche('mecatron', 'Engrenage d’or', 'Calcul… terminé !')),
  krach: boss('krach', 'Krach', 'droite', fetiche('krach', 'Pluie d’écus', 'Tout se paie !')),
  sphinx: boss('sphinx', 'Socratus', 'gauche', fetiche('sphinx', 'Orbe de la sagesse', 'Connais-toi toi-même !')),
  nova: boss('nova', 'Nova', 'gauche', fetiche('nova', 'Comète bleue', 'Lève les yeux vers les étoiles !')),
  'coach-turbo': boss('coach-turbo', 'Coach Turbo', 'droite', fetiche('coach-turbo', 'Médecine-ball de feu', 'Encore une série !')),
  'kaiser-fang': boss('kaiser-fang', 'Kaiser Fang', 'droite', fetiche('kaiser-fang', 'Esprit du loup', 'La meute ne pardonne pas !')),
  fiscus: boss('fiscus', 'Fiscus', 'droite', fetiche('fiscus', 'Avis d’imposition', 'Payez, et que ça saute !')),
  nox: boss('nox', 'Le Proviseur', 'droite', fetiche('proviseur', 'Souffle du dragon', 'Dans mon bureau !'), 'proviseur'),
}

/** Le combattant d'un gardien, ou `null` tant que ses poses n'existent pas. */
export function combattantBoss(id: string): Combattant | null {
  return COMBATTANTS_BOSS[id] ?? null
}

/** Toutes les images d'un combattant : ce qu'on précharge pendant l'attente. */
export function imagesDe(c: Combattant): string[] {
  const poses = Object.values(c.poses).filter((v): v is string => typeof v === 'string')
  const effets = [c.attaque.effet, ...(c.superAttaque ? [c.superAttaque.effet] : [])]
  const vfx = effets.flatMap(({ projectile, impact }) => [...(projectile ? [projectile] : []), impact])
  return [...new Set([...poses, ...vfx])]
}

/** Les images d'un combat entier (les deux camps, les cœurs, l'éclat critique), sans doublon. */
export function imagesDuCombat(a: Combattant, b: Combattant): string[] {
  return [...new Set([...imagesDe(a), ...imagesDe(b), ...Object.values(IMAGES_COEUR), ECLAT_CRITIQUE])]
}
