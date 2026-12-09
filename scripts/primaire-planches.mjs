// LES CARTES À TOUCHER du jeu « Pointe la carte » (09/12/2026).
//
//   node scripts/primaire-planches.mjs
//
// Mêmes contours exacts que scripts/primaire-cartes.mjs (Natural Earth), mais
// MUETTES. Écrit public/images/primaire/jeux/carte-*.webp et, pour juger le
// doigt sans charger les contours dans le navigateur, une grille de lettres par
// carte : lib/jeux/primaire/planches-grilles.ts.
import { writeFileSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { FOND as MONDE } from '../lib/exercices/cartes/fonds/monde.ts'
import { FOND as FRANCE } from '../lib/exercices/cartes/fonds/france.ts'
import { FOND as EUROPE } from '../lib/exercices/cartes/fonds/europe.ts'
import { projeter } from '../lib/exercices/cartes/projections.ts'

const RACINE = path.resolve(import.meta.dirname, '..')
const PRUNE = '#3a1c5c'
const MER = '#cfeaff'
const SABLE = '#f7ecd6'
const R = ['#ffd98a', '#c9b6ff', '#ffb3a8', '#b9e8b0', '#ffc9e3', '#a9dcff', '#ffe9a8']
const CONTINENTS = { europe: ['#9d7bff', 'e'], afrique: ['#ffc53d', 'f'], asie: ['#ff8a7a', 'a'], 'amerique-nord': ['#63c76f', 'n'], 'amerique-sud': ['#3fb39a', 's'], oceanie: ['#ff9f43', 'o'] }

// Deux pays à cheval sur deux continents : la Russie (l'Oural) et la France (la Guyane).
const X = (lon) => projeter('monde', lon, 55)[0]
const coupe = (code, lon, ouest, est) =>
  MONDE.zones.filter((z) => z.code === code).flatMap((z) => [
    { ...z, continent: ouest, clip: `<clipPath id="${code}o"><rect width="${X(lon)}" height="442"/></clipPath>`, ref: `${code}o` },
    { ...z, continent: est, clip: `<clipPath id="${code}e"><rect x="${X(lon)}" width="1000" height="442"/></clipPath>`, ref: `${code}e` },
  ])
const TERRES = [...MONDE.zones.filter((z) => z.code !== 'RUS' && z.code !== 'FRA'), ...coupe('RUS', 62, 'europe', 'asie'), ...coupe('FRA', -25, 'amerique-sud', 'europe')].filter((z) => CONTINENTS[z.continent])

// Deux voisins n'ont jamais la même couleur (écrit à la main, les autres suivent le tour).
const CHOIX = { FRA: 0, DEU: 1, ITA: 2, NLD: 2, BEL: 3, CHE: 4, AUT: 0, ESP: 3, PRT: 1, GBR: 4, IRL: 2, NOR: 1, SWE: 4, FIN: 2, DNK: 3, POL: 0, CZE: 3, UKR: 1, ROU: 0, HUN: 1, GRC: 4, BGR: 2, SVK: 4, BLR: 3, RUS: 6, TUR: 1, SVN: 1, HRV: 5, BRE: 0, PDL: 2, CVL: 3, IDF: 4, HDF: 2, GES: 0, BFC: 1, NAQ: 4, ARA: 0, OCC: 2, PAC: 1, COR: 3 }
const TEINTE = new Map([...FRANCE.zones.map((z, i) => [z.d, z.code === 'NOR' ? R[1] : R[CHOIX[z.code] ?? (i * 3) % R.length]]), ...EUROPE.zones.map((z, i) => [z.d, R[CHOIX[z.code] ?? (i * 3) % R.length]])])

const francePays = (sol) =>
  `<rect width="600" height="542" fill="${MER}"/><path d="${FRANCE.terre}" fill="${SABLE}" stroke="#d9c7a4" stroke-width="2"/><path d="${FRANCE.silhouette}" fill="${PRUNE}" stroke="${PRUNE}" stroke-width="9" stroke-linejoin="round"/>${sol}`
const jaune = `<path d="${FRANCE.silhouette}" fill="#ffe3a3"/>`
const fleuves = ['seine', 'loire', 'garonne', 'rhone', 'rhin'].map((id) => FRANCE.fleuves.find((f) => f.id === id).d)
const trait = (d, c, l) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${l}" stroke-linejoin="round" stroke-linecap="round"/>`
export const VILLES = [['Paris', 2.35, 48.86], ['Lyon', 4.84, 45.76], ['Marseille', 5.37, 43.3], ['Toulouse', 1.44, 43.6], ['Nice', 7.26, 43.7], ['Nantes', -1.55, 47.22], ['Strasbourg', 7.75, 48.58], ['Bordeaux', -0.58, 44.84], ['Lille', 3.06, 50.63]]
const F = (lon, lat) => projeter('france', lon, lat)
const ville = ([, lon, lat]) => { const [x, y] = F(lon, lat); return `<circle cx="${x}" cy="${y}" r="13" fill="#ff5a5f" stroke="${PRUNE}" stroke-width="5"/>` }

const CARTES = {
  monde: { w: 1000, h: 442, vue: '-4 -4 1008 450', corps: `<defs><clipPath id="c"><path d="${MONDE.contour}"/></clipPath></defs><path d="${MONDE.contour}" fill="${MER}"/><g clip-path="url(#c)">${TERRES.map((z) => `<path d="${z.d}" fill="${PRUNE}" stroke="${PRUNE}" stroke-width="5" stroke-linejoin="round"/>`).join('')}${TERRES.map((z) => `${z.clip ?? ''}<path d="${z.d}" fill="${CONTINENTS[z.continent][0]}" stroke="${CONTINENTS[z.continent][0]}" stroke-width="1.2"${z.ref ? ` clip-path="url(#${z.ref})"` : ''}/>`).join('')}</g><path d="${MONDE.contour}" fill="none" stroke="${PRUNE}" stroke-width="5"/>` },
  fleuves: { w: 600, h: 542, corps: francePays(jaune + fleuves.map((d) => trait(d, '#fff', 14) + trait(d, '#2f7be0', 8)).join('')) },
  villes: { w: 600, h: 542, corps: francePays(jaune + VILLES.map(ville).join('')) },
  reliefs: { w: 600, h: 542, corps: francePays(jaune + FRANCE.reliefs.filter((r) => r.id !== 'ardennes').map((r) => `<path d="${r.d}" fill="#c98a5a" stroke="${PRUNE}" stroke-width="3" stroke-linejoin="round"/>`).join('')) },
  regions: { w: 600, h: 542, corps: francePays(FRANCE.zones.map((z, i) => `<path d="${z.d}" fill="${TEINTE.get(z.d)}" stroke="${PRUNE}" stroke-width="2.5"/>`).join('')) },
  europe: { w: 800, h: 569, vue: '185 120 440 440', corps: `<rect width="800" height="569" fill="${MER}"/><path d="${EUROPE.terre}" fill="${SABLE}"/>${EUROPE.zones.map((z, i) => `<path d="${z.d}" fill="${TEINTE.get(z.d)}" stroke="${PRUNE}" stroke-width="2" stroke-linejoin="round"/>`).join('')}` },
}
for (const [nom, c] of Object.entries(CARTES)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${c.vue ?? `0 0 ${c.w} ${c.h}`}" width="960">${c.corps}</svg>`
  await sharp(Buffer.from(svg)).resize({ width: 960 }).webp({ quality: 84 }).toFile(path.join(RACINE, 'public/images/primaire/jeux', `carte-${nom}.webp`))
}

// La grille : une couleur plate par zone, lue case par case.
const LETTRES = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
async function grille(w, h, pas, zones, vue) {
  const C = Math.round(w / pas), L = Math.round(h / pas)
  const teinte = (i) => `rgb(${(i % 8) * 30 + 20},${Math.floor(i / 8) * 25 + 20},200)`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vue ?? `0 0 ${w} ${h}`}" width="${C * 4}" height="${L * 4}" preserveAspectRatio="none" shape-rendering="crispEdges"><rect x="-9" y="-9" width="2000" height="2000" fill="#000"/>${zones.map((z, i) => `${z.clip ?? ''}<path d="${z.d}" fill="${teinte(LETTRES.indexOf(z.lettre ?? LETTRES[i]))}"${z.ref ? ` clip-path="url(#${z.ref})"` : ''}/>`).join('')}</svg>`
  const { data, info } = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const lignes = []
  const somme = {}
  for (let y = 0; y < L; y++) {
    let ligne = ''
    for (let x = 0; x < C; x++) {
      // Quatre points par case : le premier qui tombe sur une terre gagne (les îles comptent).
      let l = '.'
      for (const [dx, dy] of [[2, 2], [1, 1], [3, 3], [1, 3], [3, 1]]) {
        const k = ((y * 4 + dy) * info.width + x * 4 + dx) * info.channels
        if (data[k + 2] === 200) { l = LETTRES[Math.round((data[k] - 20) / 30) + 8 * Math.round((data[k + 1] - 20) / 25)]; break }
      }
      ligne += l
      if (l !== '.') (somme[l] ??= []).push([x, y])
    }
    lignes.push(ligne)
  }
  // L'ancre : la case de la zone la plus proche de son milieu.
  const ancres = Object.fromEntries(Object.entries(somme).map(([l, cases]) => {
    const mx = cases.reduce((s, c) => s + c[0], 0) / cases.length, my = cases.reduce((s, c) => s + c[1], 0) / cases.length
    const [x, y] = cases.reduce((m, c) => (Math.hypot(c[0] - mx, c[1] - my) < Math.hypot(m[0] - mx, m[1] - my) ? c : m))
    return [l, [Math.round((x + 0.5) * pas), Math.round((y + 0.5) * pas)]]
  }))
  return { pas, lignes, ancres }
}
const parCode = (zones) => zones.map((z, i) => ({ ...z, lettre: LETTRES[i] }))
const LOIN = 'GRL IRN IRQ ISR JOR SAU SYR EGY LBY KAZ ARM AZE GEO LBN PSX'.split(' ')
const reg = parCode(FRANCE.zones), eur = parCode(EUROPE.zones.filter((z) => !LOIN.includes(z.code)))
const sortie = {
  monde: await grille(1000, 442, 8, TERRES.map((z) => ({ ...z, lettre: CONTINENTS[z.continent][1] }))),
  regions: { ...(await grille(600, 542, 6, reg)), codes: Object.fromEntries(reg.map((z) => [z.code, z.lettre])) },
  europe: { ...(await grille(800, 569, 7, eur)), codes: Object.fromEntries(eur.map((z) => [z.code, z.lettre])) },
}
const ts = (g) => `{\n  pas: ${g.pas},\n  ancres: ${JSON.stringify(g.ancres)},\n  codes: ${JSON.stringify(g.codes ?? {})},\n  lignes:\n    '${g.lignes.join('|')}'.split('|'),\n}`
writeFileSync(path.join(RACINE, 'lib/jeux/primaire/planches-grilles.ts'), `// GÉNÉRÉ par scripts/primaire-planches.mjs — ne pas retoucher à la main.\nexport type Grille = { pas: number; ancres: Record<string, number[]>; codes: Record<string, string>; lignes: string[] }\n\n${Object.entries(sortie).map(([n, g]) => `export const GRILLE_${n.toUpperCase()}: Grille = ${ts(g)}\n`).join('\n')}`)
console.log(Object.entries(sortie).map(([n, g]) => `${n} ${g.lignes[0].length}×${g.lignes.length} ${Object.keys(g.ancres).join('')}`).join('\n'))
