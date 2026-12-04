/**
 * LES OBJETS DE LA PROFONDEUR (25/11/2026) : essences, fleurs, insignes,
 * poussière, reliques, parcelles du jardin.
 *
 *   python assets-sources/profondeur/decouper.py   # planches Flow -> objets/<nom>.png
 *   node scripts/profondeur-images.mjs             # -> public/images/profondeur/<nom>.webp
 *
 * Chaque objet est détouré (fond blanc du générateur), rogné, puis posé centré
 * sur une toile carrée de 256 px. LES TROIS PARCELLES DU JARDIN partagent la
 * même échelle et la même ligne de sol : la pousse ne doit pas faire sauter la
 * jardinière quand elle grandit.
 */

import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { detourerFondPeint } from './lib/fond-peint.mjs'

const SRC = 'assets-sources/profondeur/objets'
const DEST = 'public/images/profondeur'
const COTE = 256
const MARGE = 14

const OBJETS = [
  'ess-lettres', 'ess-nombres', 'ess-nature', 'ess-monde', 'ess-langues', 'ess-arts',
  'poussiere', 'insigne-1', 'insigne-2', 'insigne-3',
  'fleur-lys', 'fleur-campanule', 'fleur-edelweiss', 'fleur-givre',
  'relique-plume', 'relique-grimoire', 'relique-sablier', 'relique-medaillon',
  'arrosoir', 'graines', 'tour-icone', 'tour-portes', 'journal', 'sceau',
]
const JARDIN = ['jardin-libre', 'jardin-pousse', 'jardin-mure']

async function dessin(nom) {
  const buffer = await sharp(await detourerFondPeint(`${SRC}/${nom}.png`, { silencieux: true }))
    .trim({ threshold: 2 })
    .png()
    .toBuffer()
  const { width, height } = await sharp(buffer).metadata()
  return { nom, buffer, width, height }
}

async function poser({ nom, buffer, width, height }, echelle, bas) {
  const w = Math.max(1, Math.round(width * echelle))
  const h = Math.max(1, Math.round(height * echelle))
  const gauche = Math.floor((COTE - w) / 2)
  const haut = bas ? COTE - MARGE - h : Math.floor((COTE - h) / 2)
  await sharp(buffer)
    .resize(w, h)
    .extend({
      top: haut,
      bottom: COTE - h - haut,
      left: gauche,
      right: COTE - w - gauche,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .webp({ quality: 90 })
    .toFile(`${DEST}/${nom}.webp`)
  console.log(`${nom.padEnd(20)} ${w}x${h}`)
}

await mkdir(DEST, { recursive: true })

for (const nom of OBJETS) {
  const d = await dessin(nom)
  await poser(d, (COTE - 2 * MARGE) / Math.max(d.width, d.height), false)
}

// Le jardin : une seule échelle (celle de la jardinière, la plus large des
// trois) et le pied posé sur la même ligne.
const parcelles = await Promise.all(JARDIN.map(dessin))
const echelle = Math.min(
  (COTE - 2 * MARGE) / Math.max(...parcelles.map((p) => p.width)),
  (COTE - 2 * MARGE) / Math.max(...parcelles.map((p) => p.height)),
)
for (const p of parcelles) await poser(p, echelle, true)
