// LES CARTES DU PRIMAIRE (figure `% carte monde-afrique`).
//
//   node scripts/primaire-cartes.mjs            écrit public/images/primaire/cartes/*.webp
//   node scripts/primaire-cartes.mjs planche    écrit aussi une planche de contrôle
//
// Les contours sont ceux du cahier d'exercices (lib/exercices/cartes, Natural
// Earth) : des cartes EXACTES, dessinées dans la famille des icônes (cerne
// prune, mer claire, une couleur vive par continent). Vues à 340 px de large :
// peu de mots, gros. La liste des noms est recopiée dans CARTES
// (lib/figures/figures.ts) ; le test des figures vérifie que chaque image existe.

import { mkdirSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { FOND as MONDE } from '../lib/exercices/cartes/fonds/monde.ts'
import { FOND as FRANCE } from '../lib/exercices/cartes/fonds/france.ts'
import { FOND as EUROPE } from '../lib/exercices/cartes/fonds/europe.ts'
import { projeter } from '../lib/exercices/cartes/projections.ts'

const SORTIE = path.resolve(import.meta.dirname, '..', 'public', 'images', 'primaire', 'cartes')
const PRUNE = '#3a1c5c'
const MER = '#cfeaff'
const SABLE = '#f7ecd6'
const VIOLET = '#7c4dff'
const CONTINENTS = { europe: '#9d7bff', afrique: '#ffc53d', asie: '#ff8a7a', 'amerique-nord': '#63c76f', 'amerique-sud': '#63c76f', oceanie: '#ff9f43' }

const dit = (x, y, t, o = {}) =>
  t
    .split('\n')
    .map(
      (l, i) =>
        `<text x="${x}" y="${y + i * (o.taille ?? 34) * 1.02}" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="${o.taille ?? 34}" text-anchor="${o.ancre ?? 'middle'}" fill="${o.couleur ?? PRUNE}" stroke="${o.halo ?? '#fff'}" stroke-width="${o.epais ?? 8}" stroke-linejoin="round" paint-order="stroke">${l}</text>`,
    )
    .join('')
const epingle = (x, y, t = '?', r = 34) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${VIOLET}" stroke="${PRUNE}" stroke-width="5"/><text x="${x}" y="${y + r * 0.42}" font-family="Segoe UI, Arial" font-weight="900" font-size="${r * 1.2}" text-anchor="middle" fill="#fff">${t}</text>`
const point = (x, y, r = 9, c = '#ff5a5f') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${PRUNE}" stroke-width="4"/>`

// --------------------------------------------------------------------- monde
// Deux pays sont à cheval sur deux continents : la Russie (l'Oural) et la France (la Guyane).
const X = (lon) => projeter('monde', lon, 55)[0]
const coupe = (code, lon, ouest, est) =>
  MONDE.zones.filter((z) => z.code === code).flatMap((z) => [
    { ...z, continent: ouest, clip: `<clipPath id="${code}o"><rect x="0" y="0" width="${X(lon)}" height="442"/></clipPath>`, ref: `${code}o` },
    { ...z, continent: est, clip: `<clipPath id="${code}e"><rect x="${X(lon)}" y="0" width="1000" height="442"/></clipPath>`, ref: `${code}e` },
  ])
const TERRES = [...MONDE.zones.filter((z) => z.code !== 'RUS' && z.code !== 'FRA'), ...coupe('RUS', 62, 'europe', 'asie'), ...coupe('FRA', -25, 'amerique-sud', 'europe')]
function monde(couleur, dessus = '', sousTerres = '') {
  const terres = TERRES
  return {
    w: 1000,
    h: 442,
    corps:
      `<defs><clipPath id="c"><path d="${MONDE.contour}"/></clipPath></defs><path d="${MONDE.contour}" fill="${MER}"/><g clip-path="url(#c)">${sousTerres}` +
      terres.map((z) => `<path d="${z.d}" fill="${PRUNE}" stroke="${PRUNE}" stroke-width="5" stroke-linejoin="round"/>`).join('') +
      terres.map((z) => `${z.clip ?? ''}<path d="${z.d}" fill="${couleur(z)}" stroke="${couleur(z)}" stroke-width="1.2" stroke-linejoin="round"${z.ref ? ` clip-path="url(#${z.ref})"` : ''}/>`).join('') +
      `</g>${dessus}<path d="${MONDE.contour}" fill="none" stroke="${PRUNE}" stroke-width="5"/>`,
  }
}
const parContinent = (z) => CONTINENTS[z.continent] ?? SABLE
const seul = (...codes) => (z) => (codes.includes(z.continent) ? VIOLET : SABLE)
const M = (lon, lat) => projeter('monde', lon, lat)
const fleche = (pts, c = '#ff5a5f') => {
  const p = pts.map(([a, b]) => M(a, b))
  const [a, b] = [p.at(-2), p.at(-1)]
  const t = Math.atan2(b[1] - a[1], b[0] - a[0])
  const pic = [-2.6, 2.6].map((d) => `${b[0] + Math.cos(t + d) * 26},${b[1] + Math.sin(t + d) * 26}`)
  const trace = `M${p[0]} ` + (p.length === 3 ? `Q${p[1]} ${p[2]}` : `L${p.slice(1).join(' ')}`)
  return `<path d="${trace}" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="${trace}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><polygon points="${b} ${pic.join(' ')}" fill="${c}" stroke="#fff" stroke-width="2"/>`
}
const NOMS_CONTINENTS = dit(255, 120, 'Amérique') + dit(528, 78, 'Europe', { taille: 30 }) + dit(528, 200, 'Afrique') + dit(715, 105, 'Asie') + dit(850, 345, 'Océanie', { taille: 30 })

function climats() {
  const y = (lat) => M(0, lat)[1]
  const bande = (h, b, c) => `<rect x="0" y="${y(h)}" width="1000" height="${y(b) - y(h)}" fill="${c}"/>`
  const [f, t, ch] = ['#8fd0ff', '#8fdc8a', '#ffb056']
  const bandes = (o) =>
    `<g opacity="${o}">` + bande(84, 60, f) + bande(60, 23.4, t) + bande(23.4, -23.4, ch) + bande(-23.4, -60, t) + '</g>'
  const c = monde(() => '#fff')
  const coupe = MONDE.zones.map((z) => z.d).join(' ')
  c.corps = c.corps.replace('</defs>', `<clipPath id="t"><path d="${coupe}"/></clipPath></defs>`)
  c.corps += `<g clip-path="url(#t)">${bandes(1)}</g>` + dit(500, 38, 'zone froide', { taille: 30 }) + dit(395, 112, 'zone tempérée', { taille: 30 }) + dit(520, 232, 'zone chaude', { taille: 32 }) + dit(520, 385, 'zone tempérée', { taille: 30 })
  return c
}

// -------------------------------------------------------------------- France
const F = (lon, lat) => projeter('france', lon, lat)
function france({ zones = false, fleuves = [], dessus = '', bleu = '#2f7be0' } = {}) {
  const R = ['#ffd98a', '#c9b6ff', '#ffb3a8', '#b9e8b0', '#ffc9e3', '#a9dcff', '#ffe9a8']
  const sol = zones
    ? FRANCE.zones.map((z, i) => `<path d="${z.d}" fill="${R[(i * 3) % R.length]}" stroke="${PRUNE}" stroke-width="2.5"/>`).join('')
    : `<path d="${FRANCE.silhouette}" fill="#ffe3a3"/>`
  return {
    w: 600,
    h: 542,
    corps:
      `<rect width="600" height="542" fill="${MER}"/><path d="${FRANCE.terre}" fill="${SABLE}" stroke="#d9c7a4" stroke-width="2"/><path d="${FRANCE.silhouette}" fill="${PRUNE}" stroke="${PRUNE}" stroke-width="9" stroke-linejoin="round"/>` +
      sol +
      fleuves
        .map((id) => {
          const d = FRANCE.fleuves.find((x) => x.id === id).d
          return `<path d="${d}" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${bleu}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`
        })
        .join('') +
      dessus,
  }
}
const GRANDS = ['seine', 'loire', 'garonne', 'rhone', 'rhin']
const unFleuve = (id) => {
  const c = france({ fleuves: GRANDS.filter((x) => x !== id), bleu: '#9cc4f2' })
  const d = FRANCE.fleuves.find((x) => x.id === id).d
  c.corps += `<path d="${d}" fill="none" stroke="#fff" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${VIOLET}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>`
  return c
}
const villes = [['Paris', 2.35, 48.86], ['Lyon', 4.84, 45.76], ['Marseille', 5.37, 43.3], ['Toulouse', 1.44, 43.6], ['Nice', 7.26, 43.7], ['Nantes', -1.55, 47.22], ['Strasbourg', 7.75, 48.58], ['Bordeaux', -0.58, 44.84], ['Lille', 3.06, 50.63]]
const laVille = ([n, lon, lat], r = 9) => {
  const [x, y] = F(lon, lat)
  const [dx, dy, ancre] = { Strasbourg: [14, 36, 'end'], Nice: [10, -18, 'middle'], Marseille: [0, 36, 'middle'] }[n] ?? [14, -12, 'start']
  return point(x, y, r) + dit(x + dx, y + dy, n, { taille: 25, ancre })
}
const massifs = [['Alpes', 6.5, 45.2], ['Pyrénées', 0.6, 42.75], ['Massif central', 3.0, 45.1], ['Jura', 6.0, 46.75], ['Vosges', 7.0, 48.15]]
const relief = () =>
  FRANCE.reliefs.filter((r) => r.id !== 'ardennes').map((r) => `<path d="${r.d}" fill="#c98a5a" stroke="${PRUNE}" stroke-width="3" stroke-linejoin="round" opacity=".95"/>`).join('') +
  massifs.map(([n, lon, lat]) => { const [x, y] = F(lon, lat); return dit(x, y + 8, n, { taille: 25 }) }).join('')
const MERS_FRANCE = dit(118, 78, 'Manche', { taille: 25, couleur: '#1f5fae' }) + dit(86, 322, 'océan\nAtlantique', { taille: 25, couleur: '#1f5fae' }) + dit(452, 512, 'mer Méditerranée', { taille: 25, couleur: '#1f5fae' })

// -------------------------------------------------------------------- Europe
const UE = 'DEU AUT BEL BGR CYP HRV DNK ESP EST FIN FRA GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT CZE ROU SVK SVN SWE'.split(' ')
function europe(couleur, dessus = '') {
  return {
    w: 800,
    h: 569,
    corps:
      `<rect width="800" height="569" fill="${MER}"/><path d="${EUROPE.terre}" fill="${SABLE}"/>` +
      EUROPE.zones.map((z) => `<path d="${z.d}" fill="${couleur(z)}" stroke="${PRUNE}" stroke-width="2" stroke-linejoin="round"/>`).join('') +
      dessus,
  }
}
const E = (lon, lat) => projeter('europe', lon, lat)

const dansM = (lon, lat, f) => f(...M(lon, lat))

const CARTES = {
  monde: monde(parContinent, NOMS_CONTINENTS),
  'monde-muet': monde(parContinent),
  'monde-oceans': monde(() => SABLE, dit(140, 280, 'océan\nPacifique', { couleur: '#1f5fae' }) + dit(405, 175, 'océan\nAtlantique', { couleur: '#1f5fae', taille: 30 }) + dit(690, 310, 'océan\nIndien', { couleur: '#1f5fae', taille: 30 }) + dit(500, 26, 'océan Arctique', { couleur: '#1f5fae', taille: 26 }) + dit(500, 430, 'océan Austral', { couleur: '#1f5fae', taille: 26 })),
  'monde-afrique': monde(seul('afrique')),
  'monde-amerique': monde(seul('amerique-nord', 'amerique-sud')),
  'monde-asie': monde(seul('asie')),
  'monde-europe': monde(seul('europe')),
  'monde-oceanie': monde(seul('oceanie')),
  'monde-atlantique': monde(() => SABLE, epingle(400, 190)),
  'monde-pacifique': monde(() => SABLE, epingle(130, 260)),
  'monde-indien': monde(() => SABLE, epingle(690, 310)),
  'monde-france': monde((z) => (z.code === 'FRA' && z.continent === 'europe' ? VIOLET : SABLE), dansM(2, 46, (x, y) => `<circle cx="${x}" cy="${y}" r="40" fill="none" stroke="#ff5a5f" stroke-width="8"/>`) + dit(430, 60, 'France', { taille: 36 })),
  'monde-climats': climats(),
  'monde-villes': monde(() => SABLE, [['Paris', 2, 49, -16, -14, 'end'], ['New York', -74, 41, 16, 0, 'start'], ['Le Caire', 31, 30, 16, 10, 'start'], ['Tokyo', 140, 36, -10, -22, 'middle'], ['São Paulo', -46, -23, 14, 34, 'start'], ['Delhi', 77, 28, 12, 30, 'middle'], ['Lagos', 3, 6, -14, 30, 'end']].map(([n, lon, lat, dx, dy, ancre]) => dansM(lon, lat, (x, y) => point(x, y, 9) + dit(x + dx, y + dy, n, { taille: 28, ancre }))).join('')),
  'monde-colomb': monde(() => SABLE, fleche([[-6, 37], [-40, 20], [-74, 24]]) + dit(385, 190, '1492', { taille: 40, couleur: '#d62839' }) + dansM(-6, 37, (x, y) => point(x, y, 10, VIOLET) + dit(x + 14, y - 14, 'Espagne', { taille: 28, ancre: 'start' })) + dansM(-85, 20, (x, y) => dit(x - 20, y, 'Amérique', { taille: 28, ancre: 'end' }))),
  'monde-triangle': monde(() => SABLE, fleche([[-8, 44], [-24, 28], [-14, 12]]) + fleche([[-8, 4], [-30, -2], [-56, 14]], '#7c4dff') + fleche([[-66, 24], [-45, 44], [-14, 46]], '#2f9e44') + dit(560, 72, 'Europe', { taille: 30 }) + dit(560, 215, 'Afrique', { taille: 30 }) + dit(270, 165, 'Amérique', { taille: 30 })),
  'france-fleuves': france({ fleuves: GRANDS, dessus: [['Seine', 0.6, 49.75], ['Loire', -0.3, 47.75], ['Garonne', 0.4, 44.55], ['Rhône', 4.9, 44.5], ['Rhin', 7.1, 48.7]].map(([n, lon, lat]) => { const [x, y] = F(lon, lat); return dit(x, y, n, { taille: 27, couleur: '#1f5fae' }) }).join('') }),
  'france-seine': unFleuve('seine'),
  'france-loire': unFleuve('loire'),
  'france-garonne': unFleuve('garonne'),
  'france-rhone': unFleuve('rhone'),
  'france-rhin': unFleuve('rhin'),
  'france-reliefs': france({ dessus: relief() }),
  'france-villes': france({ dessus: villes.map((v) => laVille(v, v[0] === 'Paris' ? 13 : 9)).join('') }),
  'france-regions': france({ zones: true }),
  'france-mers': france({ dessus: MERS_FRANCE }),
  'europe-ue': europe((z) => (UE.includes(z.code) ? '#6f8cff' : SABLE)),
  'europe-france': europe((z) => (z.code === 'FRA' ? VIOLET : SABLE), [['France', 2.5, 46.2], ['Espagne', -3.7, 39.9], ['Italie', 12.6, 42.8], ['Allemagne', 11.6, 51.2], ['Royaume-Uni', -2, 52.9], ['Belgique', 3.4, 51.15], ['Suisse', 8.2, 46.7]].map(([n, lon, lat]) => { const [x, y] = E(lon, lat); return dit(x, y + 5, n, { taille: 13, epais: 4 }) }).join('')),
}
CARTES['europe-france'].vue = '200 255 330 230'

mkdirSync(SORTIE, { recursive: true })
const faites = []
for (const [nom, c] of Object.entries(CARTES)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${c.vue ? c.vue : c.w === 1000 ? '-4 -4 1008 450' : `0 0 ${c.w} ${c.h}`}" width="${c.w === 1000 ? 1008 : 840}">${c.corps}</svg>`
  const f = path.join(SORTIE, `${nom}.webp`)
  await sharp(Buffer.from(svg)).resize({ width: 840 }).webp({ quality: 84 }).toFile(f)
  faites.push([nom, f])
}
console.log(faites.length, 'cartes :', faites.map((x) => x[0]).join(' '))

if (process.argv.includes('planche')) {
  const L = 460, H = 330, C = 4
  const tuiles = await Promise.all(faites.map(async ([, f], i) => ({ input: await sharp(f).resize(L - 12, H - 12, { fit: 'inside' }).toBuffer(), left: (i % C) * L, top: Math.floor(i / C) * H })))
  const sortie = process.argv[process.argv.indexOf('planche') + 1] ?? 'planche-cartes.png'
  await sharp({ create: { width: L * C, height: H * Math.ceil(faites.length / C), channels: 3, background: '#fff' } }).composite(tuiles).png().toFile(sortie)
}
