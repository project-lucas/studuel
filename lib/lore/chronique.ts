// LA CHRONIQUE DE HAUTECIME — saison 1 « La première année » (19/11/2026).
//
// LE FIL (revu le 19/11/2026 au soir) : à Hautecime, on se bat avec ce qu'on
// sait. La saison suit l'année de l'élève — le premier jour, les profs qui
// sortent de leur aile, la flamme de la série, l'Empire qui se battait avec
// des épées, l'approche des épreuves. La brume n'est plus la promesse (des
// devoirs déguisés) : c'est un MYSTÈRE qui monte de chapitre en chapitre
// (Marcel la voit sans la voir, Imperator ne la connaissait pas, le Proviseur
// non plus) et que la saison 2 racontera. Jamais de « veilleur », de page qui
// « pâlit » ni de « raviver ».
//
// Une histoire en CHAPITRES, débloqués par ce que l'élève fait déjà : son
// niveau, les gardiens qu'il a vaincus, la date de la saison. Chaque chapitre
// = une courte cinématique (le moteur de la cinématique d'ouverture) puis une
// LETTRE d'un personnage, qui finit sur une question — l'envie de revenir.
// Le chapitre 1 est la cinématique d'ouverture elle-même (le prologue joué à
// l'onboarding, `lib/welcome/cinematique.ts` la reprend d'ici).
//
// MODULE PUR : aucune lecture, aucun réseau. L'état du joueur arrive de
// `lib/lore/chronique-server.ts` ; ce qui a déjà été vu, de la migration 618
// (`chronique_vus`) ou, sans elle, du navigateur. Bible : `docs/CADRAGE-LORE.md`.
//
// ⚠️ Les ids de chapitre sont recopiés dans le CHECK de `chronique_marquer`
// (supabase/schema/618_chronique.sql) : un id de plus = une migration de plus
// (le test relit le SQL).

import type { TableauCinematique, VoixCinematique } from '@/lib/welcome/cinematique'
import { ACADEMIE } from './monde'

export const CHAPITRE_IDS = ['page-blanche', 'ailes', 'lanterne', 'ruines', 'nuit'] as const
export type ChapitreId = (typeof CHAPITRE_IDS)[number]

/** Qui écrit la lettre (et signe la voix off de la cinématique). */
export type Voix = VoixCinematique

/** Ce qu'il faut pour ouvrir un chapitre. Tout ce qui est donné doit être vrai. */
export type Condition = {
  /** Niveau minimal (la fête de niveau, `lib/wallet`). */
  niveau?: number
  /** Nombre minimal de gardiens différents vaincus au moins une fois. */
  gardiensVaincus?: number
  /** Jour UTC à partir duquel il s'ouvre, `YYYY-MM-DD`. */
  depuis?: string
}

export type Lettre = {
  titre: string
  /** Les paragraphes, dans l'ordre. */
  corps: readonly string[]
  /** Le post-scriptum : la question qui donne envie de revenir. */
  ps: string
  signature: string
}

export type Chapitre = {
  id: ChapitreId
  numero: number
  titre: string
  /** Une ligne, lue dans la liste des chapitres. */
  accroche: string
  voix: Voix
  condition: Condition
  tableaux: readonly TableauCinematique[]
  lettre: Lettre
  /** Où mène la lettre, une fois lue : un lien INTERNE. */
  suite: { href: string; libelle: string }
}

const IMG = '/images/chronique/s1'
const BOSS = '/images/combat/boss'

export const CHRONIQUE: readonly Chapitre[] = [
  {
    // L'id reste `page-blanche` (recopié dans la 618 et dans les navigateurs
    // qui l'ont déjà vu) ; le titre et l'histoire ont changé le 19/11/2026.
    id: 'page-blanche',
    numero: 1,
    titre: 'Le premier jour',
    accroche: 'Ici, on ne se bat pas avec des épées. On se bat avec ce qu’on sait.',
    voix: 'marcel',
    condition: {},
    // LE GÉNÉRIQUE REVU (19/11/2026, Lucas : « je ne suis pas convaincu du
    // lore actuel, du générique, des mots employés ») : il ne raconte plus une
    // brume qui efface des pages (des devoirs déguisés en conte) mais la
    // promesse du jeu — à Hautecime, on se bat avec ce qu'on sait. Cinq
    // tableaux, la voix de Marcel, drôle plutôt qu'épique ; un seul nom propre ;
    // la fin parle à l'élève, plus de « Dis-moi ta classe » (l'écran suivant
    // le demande tout seul).
    tableaux: [
      {
        id: 'arrivee',
        image: '/images/cinematique/arrivee.webp',
        alt: 'Le matin de la rentrée : des élèves de tous les peuples, elfes, orcs, nains, gobelins et humains, montent le chemin de l’Académie, sac sur le dos.',
        texte: `Bienvenue à ${ACADEMIE}. Elfes, orcs, nains, humains : ici, tout le monde est sur les mêmes bancs.`,
        mouvement: 'recule',
      },
      {
        id: 'duel',
        image: '/images/cinematique/03.webp',
        alt: 'Dans la cour d’honneur, deux élèves s’affrontent, un livre ouvert à la main d’où jaillissent des éclairs ; la foule les acclame depuis les arcades.',
        texte: 'Et ici, on ne se bat pas avec des épées. On se bat avec ce qu’on sait.',
        mouvement: 'droite',
      },
      {
        id: 'profs',
        image: '/images/cinematique/04.webp',
        alt: 'Les professeurs de l’Académie dans le cloître : le Proviseur, un dragon qui lit des bulletins, Grammatork et sa tasse de thé, Mme Guerre et Atlas la tortue.',
        texte: 'Les profs ? Un dragon qui lit tous les bulletins à la fois, un ogre qui ne lâche jamais son thé… Et ils t’attendent.',
        mouvement: 'gauche',
      },
      {
        id: 'marcel',
        image: '/images/cinematique/02.webp',
        alt: 'Marcel à son bureau, la nuit, sous sa lampe, une tasse de café fumante à côté de lui.',
        texte: 'Moi, c’est Marcel, ton coach. T’inquiète : j’ai du café pour deux.',
        mouvement: 'plonge',
        voix: null,
      },
      {
        id: 'entree',
        image: '/images/cinematique/entree.webp',
        alt: 'Vu de dos, un jeune élève passe les grilles dorées grandes ouvertes ; au bout de la cour, l’Académie dans le soleil levant.',
        texte: 'Aujourd’hui, tu entres en recrue. Un jour, on parlera de toi.',
        mouvement: 'avance',
      },
    ],
    lettre: {
      titre: `Bienvenue à ${ACADEMIE}`,
      corps: [
        `Te voilà à ${ACADEMIE}. Ici, ce que tu sais est ta meilleure arme : chaque bonne réponse frappe, en duel comme contre un prof.`,
        'Et ça s’entraîne. Chaque chapitre révisé te rend plus fort ; chaque erreur te montre ce qu’il reste à travailler, rien de plus.',
        'Tu entres en recrue. Apprenti, champion, légende : la suite, c’est toi qui l’écris. Si tu bloques, je suis là. Avec du café.',
      ],
      ps: 'Le Proviseur ne dort jamais. Personne ne sait pourquoi… Ouvre l’œil.',
      signature: 'Marcel',
    },
    suite: { href: '/reviser', libelle: 'Mon premier entraînement' },
  },
  {
    id: 'ailes',
    numero: 2,
    titre: 'Les profs de Hautecime',
    accroche: 'Chaque prof garde une aile de l’Académie. Chaque jour, l’un d’eux sort.',
    voix: 'proviseur',
    condition: { niveau: 4 },
    tableaux: [
      {
        id: 'proviseur',
        image: `${BOSS}/proviseur-v2/tableau-defi.webp`,
        alt: 'Le Proviseur, un vieux dragon en redingote bleue, lit des dizaines de bulletins qui volent autour de lui.',
        texte: 'Je suis le Proviseur. Je ne dors jamais : je lis tous les bulletins à la fois. Le tien aussi.',
        mouvement: 'avance',
        voix: 'proviseur',
      },
      {
        id: 'aile',
        image: `${BOSS}/grammatork-v2/tableau-defi-the.webp`,
        alt: 'Grammatork, l’ogre lettré, une tasse de thé à la main, dans son aile au coin du feu.',
        texte: 'Chaque prof garde une aile de l’Académie. Grammatork tient celle des lettres, sans jamais lâcher son thé.',
        mouvement: 'plonge',
        voix: 'proviseur',
      },
      {
        id: 'portes',
        image: `${IMG}/portes.webp`,
        alt: 'Une galerie de portes sculptées à l’aube ; l’une est entrouverte sur l’ombre d’un professeur, deux élèves épient derrière un pilier.',
        texte: 'Chaque jour, l’un d’eux sort de son aile. Entraîne-toi dans sa matière, et il acceptera ton défi.',
        mouvement: 'droite',
        voix: 'proviseur',
      },
    ],
    lettre: {
      titre: 'Une lettre du Proviseur',
      corps: [
        `Jeune recrue, chaque prof de ${ACADEMIE} garde une aile de l’Académie : Grammatork celle des lettres, Mme Guerre celle des nombres, Atlas celle de l’histoire du monde.`,
        'Chaque jour, l’un d’eux sort de son aile. Entraîne-toi dans sa matière et il te défiera ; bats-le, et il te paie en XP et en gemmes. À minuit, il rentre : demain, ce sera un autre.',
        'Ne le prends pas mal s’il te bat. Un prof qui gagne te montre exactement ce qu’il te reste à travailler.',
      ],
      ps: 'Le dimanche, c’est moi qui sors. Prépare-toi.',
      signature: 'Le Proviseur',
    },
    suite: { href: '/defi', libelle: 'Voir le prof du jour' },
  },
  {
    id: 'lanterne',
    numero: 3,
    titre: 'La flamme',
    accroche: 'Les jours où tu reviens, ta flamme grandit. Au bout de cinq, elle change de couleur.',
    voix: 'marcel',
    condition: { niveau: 6 },
    tableaux: [
      {
        id: 'lanterne',
        image: `${IMG}/lanterne.webp`,
        alt: 'Un élève vu de dos, sac de cuir sur le dos, lève une lanterne dans une allée de la bibliothèque ; un peu de brume traîne au sol.',
        texte: `À ${ACADEMIE}, chaque élève a sa flamme. Chaque jour où tu reviens, elle grandit un peu.`,
        mouvement: 'avance',
      },
      {
        id: 'bleue',
        image: `${IMG}/bleue.webp`,
        alt: 'Une lanterne à la flamme bleue, tenue par une main d’enfant, dans la bibliothèque.',
        texte: 'Au bout de cinq jours d’affilée, elle devient bleue. C’est la couleur de ceux qui ne lâchent rien.',
        mouvement: 'plonge',
      },
      {
        id: 'cafe',
        image: `${IMG}/marcel-cafe.webp`,
        alt: 'Marcel lève sa tasse de café fumante comme une lanterne et fait un clin d’œil.',
        texte: 'Un jour sans toi, elle vacille. Moi, ma flamme, c’est mon café.',
        mouvement: 'recule',
        voix: null,
      },
    ],
    lettre: {
      titre: 'Ta flamme',
      corps: [
        'Tu as remarqué ? Les jours où tu reviens, ta flamme grandit. Ce n’est pas une décoration : c’est la preuve que tu t’entraînes.',
        'Cinq jours d’affilée, et elle devient bleue. Un jour sans toi, elle vacille. Ce que tu as appris, en revanche, reste à toi.',
        'Si tu dois t’absenter, mets-la à l’abri : le gel de série, au Marché, la garde allumée pendant que tu n’es pas là.',
      ],
      ps: 'Tu as vu la brume qui traîne le soir dans les couloirs ? Moi non plus. Enfin… si. On en reparlera.',
      signature: 'Marcel',
    },
    suite: { href: '/reviser', libelle: 'Faire grandir ma flamme' },
  },
  {
    id: 'ruines',
    numero: 4,
    titre: 'L’Empire des épées',
    accroche: 'Avant l’Académie, il y avait un Empire. Il se battait avec des épées.',
    voix: 'imperator',
    condition: { niveau: 9, gardiensVaincus: 1 },
    tableaux: [
      {
        id: 'ruines',
        image: `${IMG}/ruines.webp`,
        alt: 'Au crépuscule, les ruines d’un empire antique, colonnes brisées et statues renversées ; l’Académie sur la colline au loin.',
        texte: 'Avant l’Académie, il y avait mon Empire. Nos légions se battaient avec des épées. Regarde ce qu’il en reste.',
        mouvement: 'recule',
        voix: 'imperator',
      },
      {
        id: 'imperator',
        image: `${BOSS}/imperator-v2/tableau-decu.webp`,
        alt: 'Imperator, le dernier légionnaire, assis sur une colonne brisée, pensif, une grappe de raisin à la main.',
        texte: 'Les épées rouillent. Les murs tombent. Ce qui reste d’un peuple, c’est ce qu’il savait.',
        mouvement: 'plonge',
        voix: 'imperator',
      },
      {
        id: 'tablette',
        image: `${IMG}/tablette.webp`,
        alt: 'Une tablette de pierre gravée « FORTUNA FAVET FORTIBUS » ; à la lumière d’une lanterne, les lettres brillent en or.',
        texte: 'Nos mots, eux, ont tenu. Le latin et le grec ne sont pas morts : ils attendent qu’on les lise.',
        mouvement: 'avance',
        voix: 'imperator',
      },
    ],
    lettre: {
      titre: 'Une tablette d’Imperator',
      corps: [
        'Recrue, je suis Imperator, dernier légionnaire de l’Empire. Nous avions les plus grandes armées du monde, et les meilleures épées.',
        `Il n’en reste rien. Ce qui a tenu, ce sont nos mots : nos lois, nos poèmes, le latin et le grec. À ${ACADEMIE}, on l’a compris : on se bat avec ce qu’on sait.`,
        'Sur ma tablette, c’est gravé : Fortuna favet fortibus. La fortune sourit aux audacieux. Viens me défier quand tu veux.',
      ],
      ps: 'Cette brume grise qui traîne le soir dans mes ruines… Elle n’était pas là, de mon temps.',
      signature: 'Imperator',
    },
    suite: { href: '/reviser', libelle: 'M’entraîner' },
  },
  {
    id: 'nuit',
    numero: 5,
    titre: 'Avant les épreuves',
    accroche: 'Les épreuves approchent. Le soir, toutes les fenêtres de l’Académie restent allumées.',
    voix: 'proviseur',
    condition: { depuis: '2027-06-01' },
    tableaux: [
      {
        id: 'lanternes',
        image: `${IMG}/nuit-lanternes.webp`,
        alt: 'Toutes les fenêtres de l’Académie sont allumées ; des élèves de tous les peuples y tiennent leur lanterne.',
        texte: `Les épreuves approchent. Le soir, toutes les fenêtres de ${ACADEMIE} restent allumées tard.`,
        mouvement: 'recule',
        voix: 'proviseur',
      },
      {
        id: 'porte',
        image: `${IMG}/porte-coeur.webp`,
        alt: 'Le Proviseur devant une immense porte ronde gravée, au cœur de l’Académie ; il regarde par-dessus son épaule.',
        texte: 'Bientôt, ce sera votre tour. Moi, je reste ici, devant cette porte. Comme chaque nuit.',
        mouvement: 'plonge',
        voix: 'proviseur',
      },
      {
        id: 'brume',
        image: `${IMG}/nuit-brume.webp`,
        alt: 'L’Académie la nuit, sous la pleine lune ; une brume grise monte de la vallée jusqu’aux remparts.',
        texte: 'Mais cette nuit, une brume grise monte de la vallée. Même moi, je ne sais pas d’où elle vient.',
        mouvement: 'avance',
        voix: 'proviseur',
      },
    ],
    lettre: {
      titre: 'Une lettre du Proviseur',
      corps: [
        'Recrues, apprentis, champions : les épreuves de juin approchent. Le brevet, le bac, les contrôles de fin d’année, les vrais.',
        'Toute l’année, vous vous êtes battus avec ce que vous savez. La veille, relisez une dernière fois, puis dormez : ce que vous avez appris ne partira pas pendant la nuit.',
        'Et si vous croisez de la brume dans les couloirs, ne vous inquiétez pas. Je m’en occupe.',
      ],
      ps: 'Ce qu’il y a derrière ma porte ? Et d’où vient cette brume ? Vous le saurez à la saison prochaine.',
      signature: 'Le Proviseur',
    },
    suite: { href: '/reviser', libelle: 'Une dernière révision' },
  },
]

/** Ce que l'on sait du joueur pour ouvrir les chapitres. */
export type EtatJoueur = {
  niveau: number
  /** Gardiens DIFFÉRENTS vaincus au moins une fois (`boss_gauges.victories > 0`). */
  gardiensVaincus: number
  /** Le jour UTC, `YYYY-MM-DD`. */
  aujourdhui: string
}

export type StatutChapitre = 'vu' | 'nouveau' | 'verrouille'

export type ChapitreDansLaChronique = {
  chapitre: Chapitre
  statut: StatutChapitre
  /** Ce qui manque, en mots (« Au niveau 6 ») — vide une fois ouvert. */
  condition: string
}

export function chapitreParId(id: string): Chapitre | null {
  return CHRONIQUE.find((c) => c.id === id) ?? null
}

export function estChapitreId(v: unknown): v is ChapitreId {
  return typeof v === 'string' && (CHAPITRE_IDS as readonly string[]).includes(v)
}

export function estOuvert(condition: Condition, etat: EtatJoueur): boolean {
  if (condition.niveau !== undefined && etat.niveau < condition.niveau) return false
  if (condition.gardiensVaincus !== undefined && etat.gardiensVaincus < condition.gardiensVaincus) return false
  if (condition.depuis !== undefined && etat.aujourdhui < condition.depuis) return false
  return true
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

/** « le 1er juin », « le 12 mars » — le jour d'une clé `YYYY-MM-DD`. */
export function jourEnMots(cle: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cle)
  if (!m) return cle
  const jour = Number(m[3])
  const mois = MOIS[Number(m[2]) - 1] ?? ''
  return `le ${jour === 1 ? '1er' : jour} ${mois}`
}

/** Ce qu'il faut pour ouvrir un chapitre, en mots, SANS ce qui est déjà acquis. */
export function conditionEnMots(condition: Condition, etat: EtatJoueur): string {
  const manque: string[] = []
  if (condition.niveau !== undefined && etat.niveau < condition.niveau) manque.push(`au niveau ${condition.niveau}`)
  if (condition.gardiensVaincus !== undefined && etat.gardiensVaincus < condition.gardiensVaincus) {
    manque.push(condition.gardiensVaincus === 1 ? 'après ton premier gardien vaincu' : `après ${condition.gardiensVaincus} gardiens vaincus`)
  }
  if (condition.depuis !== undefined && etat.aujourdhui < condition.depuis) manque.push(jourEnMots(condition.depuis))
  if (manque.length === 0) return ''
  const phrase = manque.join(', ')
  return phrase.charAt(0).toUpperCase() + phrase.slice(1)
}

/** La Chronique telle que le joueur la voit : chaque chapitre et son statut. */
export function etatChronique(etat: EtatJoueur, vus: ReadonlySet<string>): ChapitreDansLaChronique[] {
  return CHRONIQUE.map((chapitre) => {
    const ouvert = estOuvert(chapitre.condition, etat)
    return {
      chapitre,
      statut: !ouvert ? 'verrouille' : vus.has(chapitre.id) ? 'vu' : 'nouveau',
      condition: ouvert ? '' : conditionEnMots(chapitre.condition, etat),
    }
  })
}

/** Le chapitre à proposer maintenant : le premier ouvert et pas encore vu. */
export function chapitreAJouer(etat: EtatJoueur, vus: ReadonlySet<string>): Chapitre | null {
  return etatChronique(etat, vus).find((c) => c.statut === 'nouveau')?.chapitre ?? null
}

/** Le prochain chapitre verrouillé, pour le teaser (« Chapitre 3 au niveau 6 »). */
export function prochainVerrouille(etat: EtatJoueur, vus: ReadonlySet<string>): ChapitreDansLaChronique | null {
  return etatChronique(etat, vus).find((c) => c.statut === 'verrouille') ?? null
}

/** Combien de chapitres ouverts n'ont pas encore été vus (la pastille). */
export function nouveauxChapitres(etat: EtatJoueur, vus: ReadonlySet<string>): number {
  return etatChronique(etat, vus).filter((c) => c.statut === 'nouveau').length
}

/** Les ids vus, relus sans rien croire : seuls les ids connus passent. */
export function vusDepuis(donnees: unknown): Set<ChapitreId> {
  const vus = new Set<ChapitreId>()
  if (!Array.isArray(donnees)) return vus
  for (const d of donnees) {
    const id = typeof d === 'string' ? d : d && typeof d === 'object' ? (d as { chapitre?: unknown }).chapitre : null
    if (estChapitreId(id)) vus.add(id)
  }
  return vus
}
