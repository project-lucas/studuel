// L'ÉVOLUTION DU HÉROS (13/11/2026, docs/CADRAGE-EVOLUTION-HEROS.md) —
// détoure une planche d'objets peinte sur fond BLANC par Google Flow et range
// chaque objet à part, dans l'ordre de lecture (gauche → droite, haut → bas).
//
//   node scripts/evolution-detourer.mjs <planche.jpg> <dossier-sortie> <nom1,nom2,…> [hauteur]
//
// Le blanc n'est retiré que depuis les BORDS (remplissage), pour garder le
// blanc à l'intérieur d'un objet (l'œuf, le parchemin du diplôme) ; le bord du
// détourage est adouci d'un pixel. Chaque objet sort en PNG (source) et en
// WebP à la hauteur demandée (servi), dans le même dossier.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const [planche, sortie, nomsCsv, hauteurTxt] = process.argv.slice(2)
if (!planche || !sortie || !nomsCsv) {
  console.error('usage : node scripts/evolution-detourer.mjs <planche> <sortie> <noms,…> [hauteur]')
  process.exit(1)
}
const NOMS = nomsCsv.split(',')
const HAUTEUR = Number(hauteurTxt || 240)
const SEUIL_BLANC = 232 // un pixel plus clair que ça, sur les trois canaux, est du fond
const AIRE_MIN = Number(process.env.AIRE_MIN || 900) // une tache plus petite est une poussière, pas un objet (AIRE_MIN=… pour une flamme détachée)

const { data, info } = await sharp(planche).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const blanc = (i) => data[i * 3] > SEUIL_BLANC && data[i * 3 + 1] > SEUIL_BLANC && data[i * 3 + 2] > SEUIL_BLANC

// 1. le fond : remplissage depuis les bords
const fond = new Uint8Array(W * H)
const pile = []
for (let x = 0; x < W; x++) pile.push(x, (H - 1) * W + x)
for (let y = 0; y < H; y++) pile.push(y * W, y * W + W - 1)
while (pile.length) {
  const i = pile.pop()
  if (fond[i] || !blanc(i)) continue
  fond[i] = 1
  const x = i % W
  const y = (i - x) / W
  if (x > 0) pile.push(i - 1)
  if (x < W - 1) pile.push(i + 1)
  if (y > 0) pile.push(i - W)
  if (y < H - 1) pile.push(i + W)
}

// 2. les objets : composantes connexes de ce qui n'est pas du fond
const etiquette = new Int32Array(W * H)
const boites = []
for (let i0 = 0; i0 < W * H; i0++) {
  if (fond[i0] || etiquette[i0]) continue
  const id = boites.length + 1
  const b = { id, x0: W, y0: H, x1: 0, y1: 0, aire: 0 }
  const p = [i0]
  etiquette[i0] = id
  while (p.length) {
    const i = p.pop()
    const x = i % W
    const y = (i - x) / W
    b.aire++
    if (x < b.x0) b.x0 = x
    if (x > b.x1) b.x1 = x
    if (y < b.y0) b.y0 = y
    if (y > b.y1) b.y1 = y
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) {
      if (j >= 0 && !fond[j] && !etiquette[j]) {
        etiquette[j] = id
        p.push(j)
      }
    }
  }
  boites.push(b)
}

// Les petites taches proches d'un gros objet (étincelles, flocons) lui reviennent.
const gros = boites.filter((b) => b.aire >= AIRE_MIN)
const MARGE = 40
for (const b of boites) {
  if (b.aire >= AIRE_MIN) continue
  const hote = gros.find((g) => b.x0 >= g.x0 - MARGE && b.x1 <= g.x1 + MARGE && b.y0 >= g.y0 - MARGE && b.y1 <= g.y1 + MARGE)
  if (hote) b.hote = hote.id
}

// Ordre de lecture : rangées (centre vertical à moins d'un quart de hauteur), puis x.
gros.sort((a, b) => {
  const ca = (a.y0 + a.y1) / 2
  const cb = (b.y0 + b.y1) / 2
  if (Math.abs(ca - cb) > H / 4) return ca - cb
  return a.x0 - b.x0
})
if (gros.length !== NOMS.length) {
  console.error(`${gros.length} objets trouvés pour ${NOMS.length} noms :`, gros.map((g) => `${g.x0},${g.y0} ${g.x1 - g.x0}×${g.y1 - g.y0}`))
  process.exit(1)
}

// 3. un PNG par objet : alpha = l'objet et ses taches, bord adouci
fs.mkdirSync(sortie, { recursive: true })
for (const [k, g] of gros.entries()) {
  const ids = new Set([g.id, ...boites.filter((b) => b.hote === g.id).map((b) => b.id)])
  const x0 = Math.max(0, g.x0 - 6)
  const y0 = Math.max(0, g.y0 - 6)
  const w = Math.min(W, g.x1 + 7) - x0
  const h = Math.min(H, g.y1 + 7) - y0
  const rgba = Buffer.alloc(w * h * 4)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y0 + y) * W + (x0 + x)
      const o = (y * w + x) * 4
      rgba[o] = data[i * 3]
      rgba[o + 1] = data[i * 3 + 1]
      rgba[o + 2] = data[i * 3 + 2]
      rgba[o + 3] = ids.has(etiquette[i]) ? 255 : 0
    }
  const alpha = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).extractChannel(3).blur(0.6).raw().toBuffer()
  for (let i = 0; i < w * h; i++) rgba[i * 4 + 3] = alpha[i]
  const png = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()
  fs.writeFileSync(path.join(sortie, `${NOMS[k]}.png`), png)
  await sharp(png).resize({ height: Math.min(HAUTEUR, h) }).webp({ quality: 82, alphaQuality: 90 }).toFile(path.join(sortie, `${NOMS[k]}.webp`))
  console.log(NOMS[k], `${w}×${h}`)
}
