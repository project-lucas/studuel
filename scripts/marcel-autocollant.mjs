// MARCEL EN AUTOCOLLANT (quiz, 02/12/2026) : la tête ENTIÈRE (cheveux non
// rognés), le buste fermé en rond, détourée, liseré blanc et ombre portée
// cuits dans l'image. Deux sorties, même cadrage :
//   public/images/marcel/parle/bouches-autocollant.webp  (bande de 4 bouches)
//   public/images/marcel/poses/interroge-autocollant.webp
// La bande d'origine a les cheveux coupés en haut (la base l'était) : on y
// greffe le haut des cheveux de `interroge-a.png`, peint sur la même base.
// Usage (depuis la racine du projet) : node scripts/marcel-autocollant.mjs
import sharp from 'sharp'

const COTE = 288 // une image de la bande
const HAUT = 56 // marge ajoutée au-dessus pour les cheveux
const H = COTE + HAUT // 344
const CERCLE = { cx: 147, cy: 200, r: 143 } // le bas du buste suit ce cercle
const MARGE = 10 // place du liseré
const OMBRE = 6 // l'ombre tombe de 6 px
const LARGE = COTE + 2 * MARGE // 308
const HAUTEUR = H + 2 * MARGE + OMBRE // 370
const CREME = { r: 252, g: 246, b: 237 }

/** Un canal, quel que soit le nombre de canaux que sharp rend. */
const unCanal = async (img) => {
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true })
  if (info.channels === 1) return data
  const out = Buffer.alloc(info.width * info.height)
  for (let i = 0; i < out.length; i += 1) out[i] = data[i * info.channels]
  return out
}

const brut = (img) => img.ensureAlpha().raw().toBuffer({ resolveWithObject: true })

/** Détoure le fond crème (remplissage depuis haut/gauche/droite) et ferme le buste en rond. */
function detourer(data, w, h) {
  const fond = [data[8], data[9], data[10]]
  const ecart = (i) => {
    const o = i * 4
    return Math.max(Math.abs(data[o] - fond[0]), Math.abs(data[o + 1] - fond[1]), Math.abs(data[o + 2] - fond[2]))
  }
  const dehors = new Uint8Array(w * h)
  const pile = []
  const semer = (x, y) => {
    const i = y * w + x
    if (!dehors[i] && ecart(i) <= 26) {
      dehors[i] = 1
      pile.push(i)
    }
  }
  for (let x = 0; x < w; x += 1) semer(x, 0)
  for (let y = 0; y < h; y += 1) {
    semer(0, y)
    semer(w - 1, y)
  }
  while (pile.length) {
    const i = pile.pop()
    const x = i % w
    const y = (i - x) / w
    if (x > 0) semer(x - 1, y)
    if (x < w - 1) semer(x + 1, y)
    if (y > 0) semer(x, y - 1)
    if (y < h - 1) semer(x, y + 1)
  }
  for (let i = 0; i < w * h; i += 1) {
    const x = i % w
    const y = (i - x) / w
    let a = 255
    if (dehors[i]) a = 0
    else {
      const bord =
        (x > 0 && dehors[i - 1]) || (x < w - 1 && dehors[i + 1]) || (y > 0 && dehors[i - w]) || (y < h - 1 && dehors[i + w])
      if (bord) a = Math.min(255, Math.round((ecart(i) / 90) * 255))
    }
    // Sous le centre du cercle, le buste s'arrête au cercle (bord lissé sur 1,5 px).
    if (y > CERCLE.cy) {
      const d = Math.hypot(x - CERCLE.cx, y - CERCLE.cy)
      a = Math.round(a * Math.max(0, Math.min(1, (CERCLE.r - d) / 1.5)))
    }
    data[i * 4 + 3] = a
  }
  return data
}

/** Pose le liseré blanc et l'ombre autour d'une image détourée (w × h → LARGE × HAUTEUR). */
async function habiller(data, w, h) {
  const image = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()
  const alpha = Buffer.alloc(LARGE * HAUTEUR)
  for (let y = 0; y < h; y += 1)
    for (let x = 0; x < w; x += 1) alpha[(y + MARGE) * LARGE + x + MARGE] = data[(y * w + x) * 4 + 3]
  // Liseré : l'alpha étalé puis resserré (≈ 5 px de blanc autour de la silhouette).
  const etale = await unCanal(sharp(alpha, { raw: { width: LARGE, height: HAUTEUR, channels: 1 } }).blur(3.2))
  const lisere = Buffer.alloc(LARGE * HAUTEUR * 4)
  for (let i = 0; i < LARGE * HAUTEUR; i += 1) {
    const a = Math.max(0, Math.min(255, (etale[i] - 14) * 9))
    lisere[i * 4] = 255
    lisere[i * 4 + 1] = 255
    lisere[i * 4 + 2] = 255
    lisere[i * 4 + 3] = a
  }
  // Ombre : la silhouette du liseré, floutée, violet sombre, tombée de OMBRE px.
  const silhouette = Buffer.alloc(LARGE * HAUTEUR)
  for (let i = 0; i < LARGE * HAUTEUR; i += 1) silhouette[i] = lisere[i * 4 + 3]
  const floue = await unCanal(sharp(silhouette, { raw: { width: LARGE, height: HAUTEUR, channels: 1 } }).blur(4))
  const ombre = Buffer.alloc(LARGE * HAUTEUR * 4)
  for (let y = OMBRE; y < HAUTEUR; y += 1) {
    for (let x = 0; x < LARGE; x += 1) {
      const i = y * LARGE + x
      ombre[i * 4] = 58
      ombre[i * 4 + 1] = 32
      ombre[i * 4 + 2] = 110
      ombre[i * 4 + 3] = Math.round(floue[(y - OMBRE) * LARGE + x] * 0.38)
    }
  }
  const brutVers = (b) => sharp(b, { raw: { width: LARGE, height: HAUTEUR, channels: 4 } }).png().toBuffer()
  return sharp({ create: { width: LARGE, height: HAUTEUR, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: await brutVers(ombre) },
      { input: await brutVers(lisere) },
      { input: image, left: MARGE, top: MARGE },
    ])
    .png()
    .toBuffer()
}

;(async () => {
  const interroge = 'assets-sources/marcel/interroge/interroge-a.png'

  // ── Le haut des cheveux, pris sur interroge-a, à l'échelle de la bande.
  const hCheveux = 62
  const cheveux = await brut(
    sharp(interroge).extract({ left: 131, top: 0, width: 744, height: 160 }).resize(COTE, hCheveux, { fit: 'fill' }),
  )
  // Fondu vers la bande : plein jusqu'à y = 56 (le bord haut de l'ancienne image), nul à 62.
  for (let y = 0; y < hCheveux; y += 1) {
    const yCanevas = y + 2
    const a = yCanevas <= HAUT ? 1 : Math.max(0, 1 - (yCanevas - HAUT) / 6)
    for (let x = 0; x < COTE; x += 1) cheveux.data[(y * COTE + x) * 4 + 3] = Math.round(255 * a)
  }
  const greffe = await sharp(cheveux.data, { raw: { width: COTE, height: hCheveux, channels: 4 } }).png().toBuffer()

  // ── La bande : quatre bouches, chacune rehaussée, détourée, habillée.
  const images = []
  for (let n = 0; n < 4; n += 1) {
    const bouche = await sharp('public/images/marcel/parle/bouches.webp')
      .extract({ left: n * COTE, top: 0, width: COTE, height: COTE })
      .png()
      .toBuffer()
    const rehaussee = await brut(
      sharp({ create: { width: COTE, height: H, channels: 4, background: { ...CREME, alpha: 1 } } }).composite([
        { input: bouche, left: 0, top: HAUT },
        { input: greffe, left: 0, top: 2 },
      ]),
    )
    images.push(await habiller(detourer(rehaussee.data, COTE, H), COTE, H))
  }
  await sharp({ create: { width: LARGE * 4, height: HAUTEUR, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(images.map((input, n) => ({ input, left: n * LARGE, top: 0 })))
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile('public/images/marcel/parle/bouches-autocollant.webp')

  // ── Marcel qui s'interroge : même cadrage, depuis la source entière.
  const pose = await brut(
    sharp(interroge)
      .extract({ left: 131, top: 0, width: 744, height: 889 })
      .resize(COTE, H, { fit: 'fill' }),
  )
  await sharp(await habiller(detourer(pose.data, COTE, H), COTE, H))
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile('public/images/marcel/poses/interroge-autocollant.webp')

  console.log('ok', LARGE, HAUTEUR)
})()
