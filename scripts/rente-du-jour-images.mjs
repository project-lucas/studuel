// LES IMAGES DE LA RENTE DU JOUR (11/11/2026) — de `assets-sources/rente-du-jour/sources/`
// (Google Flow, Nano Banana 2.1, fond blanc) vers `public/images/rente/`.
//
//   node scripts/rente-du-jour-images.mjs
//
// 1. Les deux bourses (fermée, ouverte) sont DÉTOURÉES : remplissage depuis le
//    bord sur le blanc (le cerne prune épais arrête le remplissage), bord adouci
//    sur deux pixels. Puis elles sont posées sur UNE MÊME toile, centrées et
//    alignées par le bas, à la même largeur : l'écran les échange sans que la
//    bourse saute.
// 2. Le décor de la cour est servi FLOU et tout petit (le flou n'a pas besoin
//    de pixels) : l'écran l'agrandit sous un voile lavande.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const SRC = 'assets-sources/rente-du-jour/sources'
const OUT = 'public/images/rente'
mkdirSync(OUT, { recursive: true })

const BLANC = 236 // au-dessus : du fond
const DOUX = 200 // entre DOUX et BLANC, au bord : semi-transparent

async function detourer(fichier) {
  const { data, info } = await sharp(fichier).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h } = info
  const minc = (i) => Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2])
  const fond = new Uint8Array(w * h)
  const pile = []
  for (let x = 0; x < w; x++) pile.push(x, (h - 1) * w + x)
  for (let y = 0; y < h; y++) pile.push(y * w, y * w + w - 1)
  while (pile.length) {
    const i = pile.pop()
    if (fond[i] || minc(i) < BLANC) continue
    fond[i] = 1
    const x = i % w
    const y = (i / w) | 0
    if (x > 0) pile.push(i - 1)
    if (x < w - 1) pile.push(i + 1)
    if (y > 0) pile.push(i - w)
    if (y < h - 1) pile.push(i + w)
  }
  const rgba = Buffer.alloc(w * h * 4)
  for (let i = 0; i < w * h; i++) {
    rgba[i * 4] = data[i * 3]
    rgba[i * 4 + 1] = data[i * 3 + 1]
    rgba[i * 4 + 2] = data[i * 3 + 2]
    let a = 255
    if (fond[i]) a = 0
    else {
      // Au bord du fond : plus c'est blanc, plus c'est transparent.
      const x = i % w
      let pres = false
      for (let dy = -2; dy <= 2 && !pres; dy++)
        for (let dx = -2; dx <= 2 && !pres; dx++) {
          const xx = x + dx
          const yy = ((i / w) | 0) + dy
          if (xx >= 0 && xx < w && yy >= 0 && yy < h && fond[yy * w + xx]) pres = true
        }
      if (pres) {
        const m = minc(i)
        if (m > DOUX) a = Math.round(255 * (1 - (m - DOUX) / (BLANC - DOUX + 1)))
      }
    }
    rgba[i * 4 + 3] = a
  }
  return sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 1 }).png().toBuffer()
}

// La toile commune : 560 × 560, bourse à 92 % de la largeur, posée en bas.
const TOILE = 560
const LARGEUR = Math.round(TOILE * 0.9)

async function poser(png) {
  const corps = await sharp(png).resize({ width: LARGEUR, height: TOILE - 8, fit: 'inside' }).toBuffer()
  const m = await sharp(corps).metadata()
  return sharp({ create: { width: TOILE, height: TOILE, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: corps, left: Math.round((TOILE - m.width) / 2), top: TOILE - m.height - 4 }])
    .webp({ quality: 88, alphaQuality: 90 })
}

for (const [src, out] of [
  ['bourse-fermee.png', 'bourse-fermee.webp'],
  ['bourse-ouverte.png', 'bourse-ouverte.webp'],
]) {
  const png = await detourer(`${SRC}/${src}`)
  await (await poser(png)).toFile(`${OUT}/${out}`)
  console.log('ok', out)
}

await sharp(`${SRC}/cour.png`).resize(270).blur(2.5).webp({ quality: 72 }).toFile(`${OUT}/cour-floue.webp`)
console.log('ok cour-floue.webp')
