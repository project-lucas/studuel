// LE DUEL EN 3D (pilote du 11/11/2026) — des rendus Blender aux images servies.
//
//   node scripts/combat-3d.mjs            les deux (rôdeur + arène)
//   node scripts/combat-3d.mjs rodeur     les planches du rôdeur
//   node scripts/combat-3d.mjs arene      la lice et ses boucles
//
// Sources (hors git) :
//   assets-sources/heros/3d/elfe-rodeur/rendus/<camp>/<clip>_<rang>.png + ancres.txt
//     (assets-sources/heros/3d/tout_rendre.sh)
//   assets-sources/arene-3d/rendus-v2/ (assets-sources/arene-3d/arene2.py), le ciel dans concepts/ciel.png
// Sorties :
//   public/images/combat3d/elfe-rodeur/<camp>-<clip>.webp   une planche par clip
//   public/images/combat3d/arene/*.webp                      le décor, le ciel, les boucles, les nuages
//   lib/combat/rodeur-3d.json, lib/combat/arene-3d.json      la place de chaque image
//
// UNE PLANCHE = les images d'un clip, recadrées sur ce que le personnage
// balaie pendant ce clip, rangées en grille. Le manifeste donne le cadre de
// chaque clip par rapport à l'ANCRE (le point entre les pieds), en HAUTEURS DE
// PERSONNAGE : l'écran pose l'ancre où il veut et tout le reste suit.
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const RACINE = process.cwd()
// RODEUR_SRC : un autre dossier de rendus — les DESSINS au trait calés par dessins.py
//   RODEUR_SRC=assets-sources/heros/3d/elfe-rodeur/dessins/rendus RODEUR_IPS=attente:1,tir:8,touche:4,ko:3 node scripts/combat-3d.mjs rodeur
const SRC_RODEUR = join(RACINE, process.env.RODEUR_SRC ?? 'assets-sources/heros/3d/elfe-rodeur/rendus')
const SRC_ARENE = join(RACINE, 'assets-sources/arene-3d/rendus-v2')
const PUB = join(RACINE, 'public/images/combat3d')
/** La taille du personnage debout, en mètres (rendre.py le cadre à cette échelle). */
const HAUTEUR_M = 1.7
/** Images par seconde de chaque clip, et s'il boucle. */
const CLIPS = {
  attente: { ips: 10, boucle: true },
  tir: { ips: 24, boucle: false },
  touche: { ips: 20, boucle: false },
  ko: { ips: 18, boucle: false },
}
// RODEUR_IPS : la cadence de chaque clip quand il n'a que quelques dessins-clés.
for (const paire of (process.env.RODEUR_IPS ?? '').split(',').filter(Boolean)) {
  const [clip, ips] = paire.split(':')
  if (CLIPS[clip] && Number(ips) > 0) CLIPS[clip].ips = Number(ips)
}
/** Aucun fichier de public/ ne dépasse 600 ko (lib/public-poids.test.ts). */
const POIDS_MAX_KO = 560
const arrondi = (v) => Math.round(v * 10000) / 10000

/** `uneLigne` : toutes les images sur un rang (une boucle du décor défile en CSS, en steps()). */
async function planche(images, { largeur, hauteur }, sortie, uneLigne = false) {
  const n = images.length
  const cols = uneLigne ? n : Math.min(n, Math.max(1, Math.round(Math.sqrt((n * hauteur) / largeur))))
  const rows = Math.ceil(n / cols)
  const fond = { create: { width: cols * largeur, height: rows * hauteur, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }
  const calques = images.map((input, i) => ({ input, left: (i % cols) * largeur, top: Math.floor(i / cols) * hauteur }))
  for (const qualite of [82, 76, 70, 62, 54]) {
    await sharp(fond).composite(calques).webp({ quality: qualite, alphaQuality: 90, effort: 6 }).toFile(sortie)
    const ko = statSync(sortie).size / 1024
    if (ko <= POIDS_MAX_KO) return { cols, rows, ko: Math.round(ko), qualite }
  }
  throw new Error(`${sortie} reste au-dessus de ${POIDS_MAX_KO} ko`)
}

/** Le rectangle qui contient tout ce qui est opaque dans une série d'images de même taille. */
async function cadreCommun(fichiers, retourner) {
  let x0 = Infinity, y0 = Infinity, x1 = -1, y1 = -1
  const tampons = []
  for (const f of fichiers) {
    // Un peu plus de couleur : sur un décor détaillé, le personnage doit ressortir.
    // RODEUR_COULEUR=0 : le rendu peint de Tripo Pro garde ses couleurs telles quelles.
    let img = process.env.RODEUR_COULEUR === '0' ? sharp(f) : sharp(f).modulate({ saturation: 1.14, brightness: 1.03 })
    // RODEUR_NET=1 : un léger accent de netteté (la texture peinte s'adoucit au rendu).
    if (process.env.RODEUR_NET === '1') img = img.sharpen({ sigma: 0.7, m1: 0.6, m2: 1.6 })
    if (retourner) img = img.flop()
    const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    tampons.push({ data, info })
    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width; x++) {
        if (data[(y * info.width + x) * 4 + 3] > 10) {
          if (x < x0) x0 = x
          if (x > x1) x1 = x
          if (y < y0) y0 = y
          if (y > y1) y1 = y
        }
      }
    }
  }
  const { width, height } = tampons[0].info
  const marge = 3
  x0 = Math.max(0, x0 - marge)
  y0 = Math.max(0, y0 - marge)
  x1 = Math.min(width - 1, x1 + marge)
  y1 = Math.min(height - 1, y1 + marge)
  const cadre = { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 }
  const images = []
  for (const { data, info } of tampons) {
    images.push(await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).extract(cadre).png().toBuffer())
  }
  return { cadre, images }
}

async function rodeur() {
  const sortie = join(PUB, 'elfe-rodeur')
  mkdirSync(sortie, { recursive: true })
  // ANCRE <camp> <clip> <résolution> <x> <y> px_m <px par mètre> images <n>
  const ancres = {}
  for (const ligne of readFileSync(join(SRC_RODEUR, 'ancres.txt'), 'utf8').split(/\r?\n/)) {
    const m = ligne.match(/^ANCRE (\w+) (\w+) (\d+) ([\d.]+) ([\d.]+) px_m ([\d.]+)/)
    if (m) ancres[m[1]] = { res: Number(m[3]), x: Number(m[4]), y: Number(m[5]), pxM: Number(m[6]) }
  }
  // POINT <camp> <nom> <x> <y> : un repère du personnage dans l'image rendue (rendre2.py) —
  // `depart`, la pointe de la flèche en joue ; `coeur`, le milieu du buste en garde.
  const points = {}
  for (const ligne of readFileSync(join(SRC_RODEUR, 'ancres.txt'), 'utf8').split(/\r?\n/)) {
    const m = ligne.match(/^POINT (\w+) (\w+) ([\d.-]+) ([\d.-]+)/)
    if (m) (points[m[1]] ??= {})[m[2]] = { x: Number(m[3]), y: Number(m[4]) }
  }
  // RODEUR_RETOURNER : les camps filmés de l'autre côté puis retournés (par défaut le rival seul ;
  // « moi,rival » depuis le 22/11/2026 : de dos aussi, on voit le bras d'arc tendu vers l'autre).
  const RETOURNES = (process.env.RODEUR_RETOURNER ?? 'rival').split(',')
  const manifeste = {}
  for (const camp of ['moi', 'rival']) {
    const a = ancres[camp]
    if (!a) throw new Error(`pas d'ancre pour ${camp}`)
    // Le rival est filmé de son côté droit, puis RETOURNÉ : on voit son torse.
    const retourner = RETOURNES.includes(camp)
    const ancreX = retourner ? a.res - a.x : a.x
    const perso = HAUTEUR_M * a.pxM
    manifeste[camp] = {}
    for (const [clip, { ips, boucle }] of Object.entries(CLIPS)) {
      const fichiers = readdirSync(join(SRC_RODEUR, camp))
        .filter((f) => f.startsWith(`${clip}_`) && f.endsWith('.png'))
        .sort()
        .map((f) => join(SRC_RODEUR, camp, f))
      if (fichiers.length === 0) throw new Error(`aucune image pour ${camp}/${clip}`)
      const { cadre, images } = await cadreCommun(fichiers, retourner)
      // RODEUR_SUFFIXE : une image redessinée se sert sous une NOUVELLE adresse (le navigateur garde l'ancienne).
      const nom = `${camp}-${clip}${process.env.RODEUR_SUFFIXE ?? ''}.webp`
      const p = await planche(images, { largeur: cadre.width, hauteur: cadre.height }, join(sortie, nom))
      manifeste[camp][clip] = {
        src: `/images/combat3d/elfe-rodeur/${nom}`,
        n: images.length,
        cols: p.cols,
        rows: p.rows,
        ips,
        boucle,
        // En hauteurs de personnage, depuis l'ancre (y vers le bas : le haut du cadre est négatif).
        x: arrondi((cadre.left - ancreX) / perso),
        y: arrondi((cadre.top - a.y) / perso),
        l: arrondi(cadre.width / perso),
        h: arrondi(cadre.height / perso),
      }
      console.log(`${nom}  ${images.length} images ${cadre.width}×${cadre.height}  grille ${p.cols}×${p.rows}  ${p.ko} ko (q${p.qualite})`)
    }
  }
  // La pose de VICTOIRE (victoire_00.png), quand la source en a une : une pose libre,
  // son cadre depuis l'ancre en hauteurs de personnage (Combattant.victoire).
  for (const camp of ['moi', 'rival']) {
    const a = ancres[camp]
    const f = join(SRC_RODEUR, camp, 'victoire_00.png')
    if (!a || !readdirSync(join(SRC_RODEUR, camp)).includes('victoire_00.png')) continue
    const retourner = RETOURNES.includes(camp)
    const ancreX = retourner ? a.res - a.x : a.x
    const perso = HAUTEUR_M * a.pxM
    const { cadre, images } = await cadreCommun([f], retourner)
    const nom = `${camp}-victoire${process.env.RODEUR_SUFFIXE ?? ''}.webp`
    await planche(images, { largeur: cadre.width, hauteur: cadre.height }, join(sortie, nom))
    manifeste.victoire = manifeste.victoire ?? {}
    manifeste.victoire[camp] = {
      src: `/images/combat3d/elfe-rodeur/${nom}`,
      x: arrondi((cadre.left - ancreX) / perso),
      y: arrondi((cadre.top - a.y) / perso),
      l: arrondi(cadre.width / perso),
      h: arrondi(cadre.height / perso),
    }
    console.log(`${nom}  victoire ${cadre.width}×${cadre.height}`)
  }
  // Les repères (en hauteurs de personnage depuis l'ancre, y vers le bas) : d'où part la flèche, où elle frappe.
  for (const camp of ['moi', 'rival']) {
    const a = ancres[camp]
    if (!points[camp]) continue
    const retourner = RETOURNES.includes(camp)
    const perso = HAUTEUR_M * a.pxM
    manifeste.points = manifeste.points ?? {}
    manifeste.points[camp] = Object.fromEntries(
      Object.entries(points[camp]).map(([nom, pt]) => [
        nom,
        { x: arrondi(((retourner ? a.res - pt.x : pt.x) - (retourner ? a.res - a.x : a.x)) / perso), y: arrondi((pt.y - a.y) / perso) },
      ]),
    )
  }
  // RODEUR_MANIFESTE : un autre manifeste (le Rôdeur de Tripo, lib/combat/rodeur-tripo.json).
  writeFileSync(join(RACINE, process.env.RODEUR_MANIFESTE ?? 'lib/combat/rodeur-3d.json'), JSON.stringify(manifeste, null, 2) + '\n')
}

async function arene() {
  const sortie = join(PUB, 'arene')
  mkdirSync(sortie, { recursive: true })
  const source = JSON.parse(readFileSync(join(SRC_ARENE, 'arene.json'), 'utf8'))
  const { largeur, hauteur } = source

  // Le ciel : la peinture (concepts/ciel.png), réduite — elle est toute en douceur.
  await sharp(join(RACINE, 'assets-sources/arene-3d/concepts/ciel.png')).resize({ width: 900 }).webp({ quality: 80 }).toFile(join(sortie, 'ciel.webp'))
  // Le décor : tout ce qui ne bouge pas, ciel transparent. Il porte le détail :
  // on baisse la qualité tant qu'il dépasse le plafond d'un fichier de public/.
  let decorKo = 0
  for (const qualite of [86, 82, 78, 72, 66, 60]) {
    await sharp(join(SRC_ARENE, 'decor.png')).webp({ quality: qualite, alphaQuality: 92, effort: 6 }).toFile(join(sortie, 'decor.webp'))
    decorKo = Math.round(statSync(join(sortie, 'decor.webp')).size / 1024)
    if (decorKo <= POIDS_MAX_KO) break
  }
  if (decorKo > POIDS_MAX_KO) throw new Error('decor.webp reste trop lourd : ' + decorKo + ' ko')
  console.log(`decor.webp  ${decorKo} ko`)

  const boucles = {}
  for (const [nom, b] of Object.entries(source.boucles)) {
    const fichiers = Array.from({ length: b.n }, (_, k) => join(SRC_ARENE, `${nom}_${String(k).padStart(2, '0')}.png`))
    const meta = await sharp(fichiers[0]).metadata()
    const images = await Promise.all(fichiers.map((f) => sharp(f).png().toBuffer()))
    const p = await planche(images, { largeur: meta.width, hauteur: meta.height }, join(sortie, `${nom}.webp`), true)
    boucles[nom] = {
      src: `/images/combat3d/arene/${nom}.webp`,
      n: b.n, cols: p.cols, rows: p.rows, ips: b.ips,
      // La place dans la plaque, en fractions de sa largeur et de sa hauteur.
      x: arrondi(b.x), y: arrondi(b.y), l: arrondi(b.l), h: arrondi(b.h),
    }
    console.log(`${nom}.webp  ${b.n} images ${meta.width}×${meta.height}  ${p.ko} ko`)
  }
  // Les flammes : trois images peintes (concepts/flamme0..2.png, détourées), que
  // l'écran fait alterner là où Blender a trouvé le creux de chaque vasque.
  const CONCEPTS = join(RACINE, 'assets-sources/arene-3d/concepts')
  const imagesFlamme = []
  let proportion = 0
  for (let k = 0; k < 3; k++) {
    const nom = `flamme${k}.webp`
    // Toutes à la même taille, le pied au même endroit : elles se superposent.
    await sharp(join(CONCEPTS, `flamme${k}.png`))
      .resize({ width: 220, height: 420, fit: 'contain', position: 'bottom', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 84, alphaQuality: 90 })
      .toFile(join(sortie, nom))
    imagesFlamme.push(`/images/combat3d/arene/${nom}`)
    proportion = 220 / 420
  }
  const flammes = (source.flammes ?? []).map((fl) => ({ x: arrondi(fl.x), y: arrondi(fl.y), h: arrondi(fl.h) }))
  const manifeste = {
    largeur, hauteur,
    ciel: '/images/combat3d/arene/ciel.webp',
    decor: '/images/combat3d/arene/decor.webp',
    boucles,
    // Chaque flamme : le milieu de son pied (x, y) et sa hauteur, en fractions de la plaque.
    flammes,
    imagesFlamme,
    proportionFlamme: arrondi(proportion),
  }
  writeFileSync(join(RACINE, 'lib/combat/arene-3d.json'), JSON.stringify(manifeste, null, 2) + '\n')
}

const quoi = process.argv[2]
if (!quoi || quoi === 'rodeur') await rodeur()
if (!quoi || quoi === 'arene') await arene()
