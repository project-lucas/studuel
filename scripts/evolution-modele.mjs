// L'ÉVOLUTION DU HÉROS — le MODÈLE (13/11/2026, docs/CADRAGE-EVOLUTION-HEROS.md).
// Range dans public/images/evolution/ ce que montre la page /dev/evolution :
// les objets détourés (scripts/evolution-detourer.mjs → assets-sources/
// evolution-heros/decoupe/) et les quatre tenues du Rôdeur (scène 720 px +
// visage 384 px, recadré comme scripts/heros-eleves.mjs).
//
//   node scripts/evolution-modele.mjs
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const A = 'assets-sources/evolution-heros'
const OUT = 'public/images/evolution'
fs.mkdirSync(OUT, { recursive: true })

// 1. les objets détourés, tels quels
for (const f of fs.readdirSync(path.join(A, 'decoupe'))) {
  if (f.endsWith('.webp')) fs.copyFileSync(path.join(A, 'decoupe', f), path.join(OUT, f))
}

// 2. les tenues du Rôdeur : la version retenue de chaque planche Flow
const TENUES = {
  recrue: 'assets-sources/heros/eleves/retenus/garcon-elfe-rodeur.png',
  apprenti: path.join(A, 'flow-brut/stade-apprenti-b.jpg'),
  champion: path.join(A, 'flow-brut/stade-champion-a.jpg'),
  legende: path.join(A, 'flow-brut/stade-legende-a.jpg'),
}
// Le cadrage du visage du Rôdeur (scripts/heros-eleves.mjs) : centre et côté en fractions.
const [VX, VY, VC] = [0.565, 0.495, 0.27]

for (const [stade, src] of Object.entries(TENUES)) {
  const { width: W, height: H } = await sharp(src).metadata()
  await sharp(src).resize({ width: 720 }).webp({ quality: 74, effort: 6 }).toFile(path.join(OUT, `rodeur-${stade}.webp`))
  const c = Math.round(VC * W)
  const left = Math.min(Math.max(Math.round(VX * W - c / 2), 0), W - c)
  const top = Math.min(Math.max(Math.round(VY * H - c / 2), 0), H - c)
  await sharp(src).extract({ left, top, width: c, height: c }).resize(384, 384).webp({ quality: 80, effort: 6 }).toFile(path.join(OUT, `rodeur-${stade}-visage.webp`))
  console.log(stade)
}
