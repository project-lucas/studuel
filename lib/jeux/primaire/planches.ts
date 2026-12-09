// LES PLANCHES À TOUCHER : le corps (l'enfant, le squelette, les organes du
// collège) et les cartes (monde, France, Europe). Une cible est faite de
// disques, ou de lettres de la grille de sa carte (planches-grilles, généré).
// Le doigt est jugé AVEC indulgence : un enfant touche gros.
import { ORGANS, PLANCHE_ORGANES } from '@/lib/jeux/anatomie'
import { GRILLE_EUROPE, GRILLE_MONDE, GRILLE_REGIONS, type Grille } from '@/lib/jeux/primaire/planches-grilles'
import { cranEcrit, rngDe, tirer } from '@/lib/jeux/primaire/outils'
import type { Banque, Manche, PlancheZone } from '@/lib/jeux/primaire/types'

type Disque = readonly [x: number, y: number, r: number]

export type CiblePlanche = {
  /** « le coude » : la consigne dit « Touche le coude ». */
  nom: string
  /** Ce que la correction apprend. */
  indice?: string
  disques?: readonly Disque[]
  /** Les lettres de la grille qui lui appartiennent. */
  lettres?: string
  /** La zone de la planche d'anatomie du collège. */
  organe?: string
  /** Où poser l'épingle de la correction. */
  ancre: readonly [number, number]
}

export type PlancheATracer = {
  image: string
  /** Le morceau montré : x, y, largeur, hauteur (unités des cibles). */
  vue: readonly [number, number, number, number]
  grille?: Grille
  cibles: Record<string, CiblePlanche>
}

const disques = (nom: string, d: readonly Disque[], indice?: string): CiblePlanche => ({ nom, indice, disques: d, ancre: [d[0][0], d[0][1]] })

// ------------------------------------------------------------------ le corps

const ENFANT: Record<string, CiblePlanche> = {
  tete: disques('la tête', [[270, 160, 165]]),
  cheveux: disques('les cheveux', [[255, 65, 85], [160, 100, 50], [370, 100, 50]]),
  oeil: disques('un œil', [[215, 206, 34], [330, 206, 34]]),
  nez: disques('le nez', [[272, 230, 32]]),
  bouche: disques('la bouche', [[273, 272, 42]]),
  oreille: disques('une oreille', [[138, 226, 42], [406, 226, 42]]),
  joue: disques('une joue', [[198, 243, 34], [348, 243, 34]]),
  menton: disques('le menton', [[272, 312, 32]]),
  cou: disques('le cou', [[273, 348, 42]]),
  epaule: disques('une épaule', [[152, 390, 50], [393, 390, 50]]),
  bras: disques('un bras', [[128, 470, 55], [415, 470, 55], [152, 400, 45], [393, 400, 45], [100, 560, 45], [443, 560, 45]]),
  coude: disques('un coude', [[118, 532, 46], [428, 532, 46]], 'Le coude plie le bras.'),
  poignet: disques('un poignet', [[78, 622, 38], [467, 622, 38]], 'Le poignet plie la main.'),
  main: disques('une main', [[45, 668, 62], [502, 668, 62]]),
  doigts: disques('les doigts', [[48, 705, 48], [498, 705, 48], [14, 652, 24], [532, 652, 24]]),
  poitrine: disques('la poitrine', [[272, 445, 80]]),
  ventre: disques('le ventre', [[272, 565, 100]]),
  cuisse: disques('une cuisse', [[200, 755, 58], [345, 755, 58]]),
  jambe: disques('une jambe', [[203, 900, 70], [343, 900, 70], [200, 800, 70], [345, 800, 70], [205, 980, 50], [338, 980, 50], [200, 720, 60], [345, 720, 60]]),
  genou: disques('un genou', [[200, 850, 50], [347, 850, 50]], 'Le genou plie la jambe.'),
  cheville: disques('une cheville', [[208, 1010, 40], [337, 1010, 40]], 'La cheville plie le pied.'),
  pied: disques('un pied', [[180, 1062, 72], [372, 1062, 72]]),
}

const OS: Record<string, CiblePlanche> = {
  crane: disques('le crâne', [[277, 95, 125]], 'Le crâne protège le cerveau.'),
  machoire: disques('la mâchoire', [[277, 285, 48], [215, 270, 30], [340, 270, 30]], 'La mâchoire bouge quand tu mâches.'),
  clavicule: disques('une clavicule', [[195, 368, 34], [360, 368, 34]], 'La clavicule relie l’épaule au sternum.'),
  sternum: disques('le sternum', [[276, 425, 36]], 'Le sternum attache les côtes devant.'),
  cotes: disques('les côtes', [[219, 465, 55], [334, 465, 55], [276, 425, 60]], 'Les côtes protègent le cœur et les poumons.'),
  colonne: disques('la colonne vertébrale', [[277, 555, 45], [277, 340, 32], [277, 500, 25]], 'Ses 33 vertèbres te tiennent droit.'),
  humerus: disques('un humérus', [[140, 450, 42], [412, 450, 42], [158, 400, 34], [394, 400, 34], [124, 500, 34], [430, 500, 34]], 'L’humérus est l’os du bras.'),
  radius: disques('le radius', [[84, 575, 42], [466, 575, 42], [100, 540, 32], [450, 540, 32], [70, 610, 30], [482, 610, 30]], 'Le radius et le cubitus sont dans l’avant-bras.'),
  phalanges: disques('les phalanges', [[42, 690, 48], [508, 690, 48], [20, 655, 30], [532, 655, 30], [75, 700, 30], [475, 700, 30]], 'Les phalanges sont les os des doigts.'),
  bassin: disques('le bassin', [[279, 635, 92]], 'Le bassin porte le haut du corps.'),
  femur: disques('un fémur', [[204, 760, 44], [349, 760, 44], [200, 700, 40], [355, 700, 40], [208, 815, 36], [342, 815, 36]], 'Le fémur est l’os le plus long du corps.'),
  rotule: disques('une rotule', [[209, 846, 32], [344, 846, 32]], 'La rotule protège le genou.'),
  tibia: disques('un tibia', [[214, 940, 42], [339, 940, 42], [213, 890, 34], [340, 890, 34], [214, 990, 34], [339, 990, 34]], 'Le tibia est devant, dans la jambe.'),
}

const ORGANES: Record<string, CiblePlanche> = Object.fromEntries(
  ORGANS.map((o) => {
    const zone = PLANCHE_ORGANES.zones.find((z) => o.zones.includes(z.id))
    return [o.id, { nom: o.name, indice: o.hint, organe: o.zones.join(' '), ancre: zone?.ancre ?? [50, 65] } satisfies CiblePlanche]
  }),
)

// ---------------------------------------------------------------- les cartes

const MONDE: Record<string, CiblePlanche> = {
  amerique: { nom: 'l’Amérique', lettres: 'ns', ancre: [240, 180] },
  afrique: { nom: 'l’Afrique', lettres: 'f', ancre: [550, 225], indice: 'L’Afrique est au sud de l’Europe.' },
  europe: { nom: 'l’Europe', lettres: 'e', ancre: [545, 85], indice: 'La France est en Europe.' },
  asie: { nom: 'l’Asie', lettres: 'a', ancre: [730, 100], indice: 'L’Asie est le plus grand continent.' },
  oceanie: { nom: 'l’Océanie', lettres: 'o', ancre: [850, 335], indice: 'L’Australie est en Océanie.' },
  'amerique-nord': { nom: 'l’Amérique du Nord', lettres: 'n', ancre: [265, 100] },
  'amerique-sud': { nom: 'l’Amérique du Sud', lettres: 's', ancre: [340, 270] },
  pacifique: disques('l’océan Pacifique', [[110, 240, 100], [930, 210, 60], [150, 330, 90], [100, 160, 60], [960, 260, 40]], 'Le Pacifique est le plus grand océan.'),
  atlantique: disques('l’océan Atlantique', [[410, 160, 55], [450, 300, 60], [400, 110, 45], [430, 230, 40], [360, 170, 30]], 'L’Atlantique borde la France.'),
  indien: disques('l’océan Indien', [[705, 290, 75], [690, 350, 60], [760, 340, 50]], 'Il est entre l’Afrique et l’Océanie.'),
}

const MERS: Record<string, CiblePlanche> = {
  manche: disques('la Manche', [[130, 85, 70], [200, 70, 60], [60, 110, 50]], 'La Manche nous sépare de l’Angleterre.'),
  ocean: disques('l’océan Atlantique', [[70, 310, 95], [60, 220, 60], [90, 390, 50]]),
  mediterranee: disques('la mer Méditerranée', [[440, 500, 80], [380, 480, 50], [510, 470, 40]]),
}

const FLEUVES: Record<string, CiblePlanche> = {
  seine: disques('la Seine', [[306, 160, 30], [255, 124, 30], [351, 176, 30], [383, 215, 26]], 'La Seine traverse Paris.'),
  loire: disques('la Loire', [[260, 222, 30], [166, 232, 30], [215, 234, 30], [291, 206, 28], [338, 243, 30], [360, 285, 28], [366, 325, 28]], 'La Loire est le plus long fleuve de France.'),
  garonne: disques('la Garonne', [[240, 390, 34], [200, 352, 34], [268, 421, 34], [245, 460, 28]], 'La Garonne passe à Toulouse et à Bordeaux.'),
  rhone: disques('le Rhône', [[392, 357, 32], [383, 415, 32], [396, 310, 30], [434, 289, 30], [490, 275, 30]], 'Le Rhône se jette dans la Méditerranée.'),
  rhin: disques('le Rhin', [[490, 150, 34], [483, 205, 30], [504, 108, 34], [465, 50, 34], [520, 208, 20]], 'Le Rhin longe l’Allemagne.'),
}

const ville = (nom: string, x: number, y: number, indice?: string) => disques(nom, [[x, y, 30]], indice)
const VILLES: Record<string, CiblePlanche> = {
  paris: ville('Paris', 305, 155, 'Paris est la capitale de la France.'),
  lyon: ville('Lyon', 391, 311, 'Lyon est sur le Rhône.'),
  marseille: ville('Marseille', 413, 434, 'Marseille est un grand port de la Méditerranée.'),
  toulouse: ville('Toulouse', 270, 420, 'À Toulouse, on construit des avions.'),
  nice: ville('Nice', 482, 411),
  nantes: ville('Nantes', 171, 234, 'Nantes est au bord de la Loire.'),
  strasbourg: ville('Strasbourg', 485, 165, 'Strasbourg accueille le Parlement européen.'),
  bordeaux: ville('Bordeaux', 199, 355),
  lille: ville('Lille', 328, 66, 'Lille est tout au nord.'),
}

const RELIEFS: Record<string, CiblePlanche> = {
  alpes: disques('les Alpes', [[436, 360, 45], [472, 306, 55], [480, 385, 40]], 'Le mont Blanc, 4 806 m, est dans les Alpes.'),
  pyrenees: disques('les Pyrénées', [[230, 465, 36], [166, 443, 36], [300, 482, 36]], 'Les Pyrénées nous séparent de l’Espagne.'),
  'massif-central': disques('le Massif central', [[334, 360, 70]], 'Il a d’anciens volcans.'),
  jura: disques('le Jura', [[450, 245, 36], [425, 270, 24]]),
  vosges: disques('les Vosges', [[472, 150, 36], [460, 185, 32], [482, 118, 26]]),
}

function parGrille(g: Grille, noms: readonly (readonly [code: string, nom: string, indice?: string])[]): Record<string, CiblePlanche> {
  return Object.fromEntries(
    noms.map(([code, nom, indice]) => {
      const lettre = g.codes[code]
      const [x, y] = g.ancres[lettre]
      return [code, { nom, indice, lettres: lettre, ancre: [x, y] as const }]
    }),
  )
}

const REGIONS = parGrille(GRILLE_REGIONS, [
  ['BRE', 'la Bretagne', 'Sa capitale est Rennes.'], ['NOR', 'la Normandie', 'Le débarquement de 1944 y a eu lieu.'],
  ['IDF', 'l’Île-de-France', 'C’est la région de Paris.'], ['HDF', 'les Hauts-de-France', 'Sa capitale est Lille.'],
  ['GES', 'le Grand Est', 'Sa capitale est Strasbourg.'], ['PDL', 'les Pays de la Loire', 'Sa capitale est Nantes.'],
  ['CVL', 'le Centre-Val de Loire', 'On y visite les châteaux de la Loire.'], ['BFC', 'la Bourgogne-Franche-Comté', 'Sa capitale est Dijon.'],
  ['NAQ', 'la Nouvelle-Aquitaine', 'Sa capitale est Bordeaux.'], ['ARA', 'l’Auvergne-Rhône-Alpes', 'Sa capitale est Lyon.'],
  ['OCC', 'l’Occitanie', 'Sa capitale est Toulouse.'], ['PAC', 'la Provence-Alpes-Côte d’Azur', 'Sa capitale est Marseille.'],
  ['COR', 'la Corse', 'C’est une île, sa capitale est Ajaccio.'],
])

const PAYS = parGrille(GRILLE_EUROPE, [
  ['FRA', 'la France', 'Capitale : Paris.'], ['ESP', 'l’Espagne', 'Capitale : Madrid.'], ['PRT', 'le Portugal', 'Capitale : Lisbonne.'],
  ['ITA', 'l’Italie', 'Capitale : Rome.'], ['DEU', 'l’Allemagne', 'Capitale : Berlin.'], ['GBR', 'le Royaume-Uni', 'Capitale : Londres.'],
  ['IRL', 'l’Irlande', 'Capitale : Dublin.'], ['BEL', 'la Belgique', 'Capitale : Bruxelles.'], ['CHE', 'la Suisse', 'Capitale : Berne.'],
  ['POL', 'la Pologne', 'Capitale : Varsovie.'], ['GRC', 'la Grèce', 'Capitale : Athènes.'], ['SWE', 'la Suède', 'Capitale : Stockholm.'],
  ['NOR', 'la Norvège', 'Capitale : Oslo.'], ['DNK', 'le Danemark', 'Capitale : Copenhague.'], ['ROU', 'la Roumanie', 'Capitale : Bucarest.'],
  ['AUT', 'l’Autriche', 'Capitale : Vienne.'], ['UKR', 'l’Ukraine', 'Capitale : Kiev.'],
])

const carte = (n: string) => `/images/primaire/jeux/carte-${n}.webp`
const FR = [0, 0, 600, 542] as const

export const PLANCHES_PRIMAIRE: Record<PlancheZone, PlancheATracer> = {
  enfant: { image: '/images/primaire/jeux/corps-enfant.webp', vue: [0, 0, 547, 1100], cibles: ENFANT },
  os: { image: '/images/primaire/jeux/corps-os.webp', vue: [0, 0, 553, 1100], cibles: OS },
  organes: { image: PLANCHE_ORGANES.image!, vue: [0, 0, PLANCHE_ORGANES.largeur, PLANCHE_ORGANES.hauteur], cibles: ORGANES },
  monde: { image: carte('monde'), vue: [-4, -4, 1008, 450], grille: GRILLE_MONDE, cibles: MONDE },
  fleuves: { image: carte('fleuves'), vue: FR, cibles: { ...FLEUVES, ...MERS } },
  villes: { image: carte('villes'), vue: FR, cibles: { ...VILLES, ...MERS } },
  reliefs: { image: carte('reliefs'), vue: FR, cibles: { ...RELIEFS, ...MERS } },
  regions: { image: carte('regions'), vue: FR, grille: GRILLE_REGIONS, cibles: { ...REGIONS, ...MERS } },
  europe: { image: carte('europe'), vue: [185, 120, 440, 440], grille: GRILLE_EUROPE, cibles: PAYS },
}

// ------------------------------------------------------------------ le doigt

/** La lettre de grille au plus près (deux cases de tolérance). */
function surLettres(g: Grille, lettres: string, x: number, y: number): boolean {
  const cx = Math.floor(x / g.pas)
  const cy = Math.floor(y / g.pas)
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const l = g.lignes[cy + dy]?.[cx + dx]
      if (l && l !== '.' && lettres.includes(l)) return true
    }
  return false
}

function touche(p: PlancheATracer, c: CiblePlanche, x: number, y: number): boolean {
  if (c.organe) {
    const zone = PLANCHE_ORGANES.zoneAt(x, y)
    return zone !== null && c.organe.split(' ').includes(zone.id)
  }
  if (c.lettres && p.grille && surLettres(p.grille, c.lettres, x, y)) return true
  return (c.disques ?? []).some(([a, b, r]) => Math.hypot(x - a, y - b) <= r)
}

/** Bon, raté, ou à côté de tout (on laisse l'enfant rejouer, sans le punir). */
export function jugerDoigt(planche: PlancheZone, cible: string, x: number, y: number): 'bon' | 'rate' | 'vide' {
  const p = PLANCHES_PRIMAIRE[planche]
  if (touche(p, p.cibles[cible], x, y)) return 'bon'
  if (Object.values(p.cibles).some((c) => touche(p, c, x, y))) return 'rate'
  const l = p.grille?.lignes[Math.floor(y / p.grille.pas)]?.[Math.floor(x / p.grille.pas)]
  return l && l !== '.' ? 'rate' : 'vide'
}

// ----------------------------------------------------------------- les banques

const ids = (planche: PlancheZone, liste: string) => liste.split(' ').map((cible) => ({ planche, cible }))
const tous = (planche: PlancheZone, c: Record<string, CiblePlanche>) => ids(planche, Object.keys(c).join(' '))

const CORPS: Record<number, readonly { planche: PlancheZone; cible: string }[]> = {
  1: ids('enfant', 'tete cheveux oeil nez bouche oreille bras main ventre jambe pied'),
  2: ids('enfant', 'coude genou epaule cou cheville poignet joue menton cuisse doigts poitrine'),
  3: [...ids('os', 'crane machoire cotes colonne bassin phalanges'), ...ids('enfant', 'coude poignet cheville cuisse')],
  4: tous('os', OS),
  5: ids('organes', ORGANS.filter((o) => o.from === 1).map((o) => o.id).join(' ')),
  6: tous('organes', ORGANES),
}

/** `capitale` : on donne la ville, l'enfant touche le pays (le jeu rejoint Capitales du monde). */
type Lieu = { planche: PlancheZone; cible: string; capitale?: boolean }

const CARTES: Record<number, readonly Lieu[]> = {
  1: ids('monde', 'europe afrique amerique asie oceanie'),
  2: ids('monde', 'europe afrique amerique asie oceanie pacifique atlantique indien'),
  3: [...ids('monde', 'amerique-nord amerique-sud afrique asie pacifique atlantique indien'), ...ids('villes', 'paris lille marseille manche ocean mediterranee')],
  4: [...tous('fleuves', FLEUVES), ...tous('villes', VILLES), ...ids('fleuves', 'manche ocean mediterranee')],
  5: [...tous('regions', REGIONS), ...tous('reliefs', RELIEFS), ...tous('fleuves', FLEUVES)],
  6: [...tous('europe', PAYS), ...tous('europe', PAYS).map((l) => ({ ...l, capitale: true }))],
}

const banqueZone =
  (nom: string, banque: Record<number, readonly Lieu[]>): Banque =>
  (graine, n, cran) =>
    tirer(rngDe(`${nom}:${graine}`), banque[cranEcrit(cran)], n).map(({ planche, cible, capitale }): Manche => {
      const c = PLANCHES_PRIMAIRE[planche].cibles[cible]
      const ville = capitale ? /^Capitale : (.+)\.$/.exec(c.indice ?? '')?.[1] : null
      if (ville) return { type: 'zone', planche, cible, consigne: `Capitale : ${ville}. Touche le pays !`, explication: `${ville}, c’est ${c.nom}.` }
      return { type: 'zone', planche, cible, consigne: `Touche ${c.nom}`, explication: c.indice ?? `C’était ici : ${c.nom}.` }
    })

export const banqueCorps = banqueZone('corps', CORPS)
export const banqueCarte = banqueZone('carte', CARTES)
