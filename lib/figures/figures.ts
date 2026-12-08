// -----------------------------------------------------------------------------
// LES FIGURES (08/12/2026, le primaire) — un dessin EXACT, écrit en une ligne.
//
// Un enfant de huit ans comprend 3/4 en voyant trois parts d'un disque, pas en
// lisant une phrase. Une image générée se trompe de compte : ces figures sont
// donc calculées. Une ligne de cours `% fraction disque 3/4`, ou le champ `fig`
// d'une question, devient du HTML (SVG le plus souvent).
//
// PUR, SANS IMPORT : le même fichier sert à l'app (components/figures/Figure),
// aux fiches PDF et au vérificateur de contenu (node lit ce .ts tel quel).
//
// La grammaire complète, pour qui écrit un cours : docs/primaire-ecriture.md.
// Une figure illisible rend `null` : l'app ne montre rien, le vérificateur crie.
// -----------------------------------------------------------------------------

const INK = 'var(--foreground)'
const VIOLET = 'var(--primary)'
const JAUNE = 'var(--highlight)'
const CORAIL = 'var(--destructive)'
const VERT = 'var(--success)'
const PAPIER = 'var(--card)'
const BLEU = 'oklch(0.62 0.15 245)'
const ORANGE = 'oklch(0.7 0.16 55)'
const GRIS = 'oklch(0.72 0.02 280)'
const NOIR = 'oklch(0.32 0.02 280)'

const teinte = (couleur: string, part: number) =>
  `color-mix(in oklch, ${couleur} ${part}%, var(--card))`

const COULEURS: Record<string, string> = {
  rouge: CORAIL,
  rouges: CORAIL,
  bleu: BLEU,
  bleue: BLEU,
  bleus: BLEU,
  bleues: BLEU,
  vert: VERT,
  verte: VERT,
  verts: VERT,
  vertes: VERT,
  jaune: JAUNE,
  jaunes: JAUNE,
  orange: ORANGE,
  violet: VIOLET,
  violette: VIOLET,
  violettes: VIOLET,
  blanc: PAPIER,
  blanche: PAPIER,
  blanches: PAPIER,
  noir: NOIR,
  noire: NOIR,
  noires: NOIR,
  gris: GRIS,
}

/** Les objets à compter : public/images/primaire/objets/<nom>.webp. */
export const OBJETS = [
  'pomme',
  'bille',
  'oeuf',
  'crayon',
  'bonbon',
  'etoile',
  'fleur',
  'cookie',
  'ballon',
  'poisson',
  'voiture',
  'livre',
  'fraise',
  'canard',
  'cadeau',
  'gateau',
  'chaton',
  'bougie',
  // Pour apprendre à lire (français CP, CE1).
  'lapin',
  'maison',
  'soleil',
  'lune',
  'bateau',
  'chapeau',
  'cle',
  'avion',
  'citron',
  'sapin',
  'couronne',
  'tortue',
  'souris',
  'velo',
  'parapluie',
  'robe',
  'poire',
  'cochon',
  // Pour l'anglais et les sciences.
  'chien',
  'vache',
  'poule',
  'arbre',
  'abeille',
  'papillon',
  'main',
  'oeil',
  'oreille',
  'banane',
  'pain',
  'lait',
  'pull',
  'chaussure',
  'goutte',
  'glacon',
  'feu',
  'carotte',
] as const

function echappe(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** « 2,43 », « 3/4 », « 1 250 » → nombre ; sinon NaN. */
export function lireNombre(s: string): number {
  const t = s.trim().replace(/[\s  ]/g, '').replace('−', '-')
  const f = /^(\d+)\/(\d+)$/.exec(t)
  if (f) return Number(f[2]) === 0 ? NaN : Number(f[1]) / Number(f[2])
  return /^-?\d+(,\d+)?$/.test(t) ? Number(t.replace(',', '.')) : NaN
}

/** 1250.5 → « 1 250,5 » (l'écriture de l'école). */
export function ecrireNombre(n: number): string {
  const arrondi = Math.round(n * 1e6) / 1e6
  const [entier, dec] = String(Math.abs(arrondi)).split('.')
  const groupes = entier.length > 3 ? entier.replace(/\B(?=(\d{3})+$)/g, ' ') : entier
  return `${arrondi < 0 ? '−' : ''}${groupes}${dec ? `,${dec}` : ''}`
}

const r1 = (n: number) => Math.round(n * 10) / 10

function svg(w: number, h: number, corps: string, dit: string): string {
  return `<svg viewBox="0 0 ${r1(w)} ${r1(h)}" width="${r1(w)}" height="${r1(h)}" role="img" aria-label="${echappe(dit)}" style="display:block;max-width:100%;height:auto;margin:0 auto" font-family="inherit" font-weight="700">${corps}</svg>`
}

function texte(
  x: number,
  y: number,
  t: string,
  o: { taille?: number; couleur?: string; ancre?: 'start' | 'middle' | 'end' } = {},
): string {
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.taille ?? 14}" fill="${o.couleur ?? INK}" text-anchor="${o.ancre ?? 'middle'}">${echappe(t)}</text>`
}

const ligne = (x1: number, y1: number, x2: number, y2: number, c = INK, e = 2, extra = '') =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${e}" stroke-linecap="round" ${extra}/>`

const rect = (x: number, y: number, w: number, h: number, fond: string, o: { rx?: number; trait?: string; e?: number } = {}) =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${o.rx ?? 0}" fill="${fond}" stroke="${o.trait ?? INK}" stroke-width="${o.e ?? 1.5}"/>`

const cercle = (x: number, y: number, r: number, fond: string, o: { trait?: string; e?: number } = {}) =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fond}" stroke="${o.trait ?? INK}" stroke-width="${o.e ?? 1.5}"/>`

const poly = (pts: readonly (readonly [number, number])[], fond: string, o: { trait?: string; e?: number } = {}) =>
  `<polygon points="${pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join(' ')}" fill="${fond}" stroke="${o.trait ?? INK}" stroke-width="${o.e ?? 2}" stroke-linejoin="round"/>`

/** « a ; b ; c » → ['a', 'b', 'c']. */
const liste = (s: string) =>
  s
    .split(';')
    .map((x) => x.trim())
    .filter(Boolean)

const LETTRES = 'ABCDEF'

/** Plusieurs vignettes côte à côte, lettrées A, B, C si elles sont plusieurs. */
function rangee(vignettes: { w: number; h: number; corps: string }[], dit: string): string {
  const ecart = 18
  const h = Math.max(...vignettes.map((v) => v.h))
  const lettres = vignettes.length > 1
  let x = 0
  let corps = ''
  vignettes.forEach((v, i) => {
    corps += `<g transform="translate(${r1(x)} ${r1((h - v.h) / 2)})">${v.corps}</g>`
    if (lettres) corps += texte(x + v.w / 2, h + 20, LETTRES[i] ?? '', { taille: 16, couleur: VIOLET })
    x += v.w + ecart
  })
  return svg(x - ecart, h + (lettres ? 28 : 0), corps, dit)
}

// -------------------------------------------------------------------- nombres

function fraction(args: string): string | null {
  const m = /^(disque|barre)\s+(.+?)(\s+l[ée]gende)?$/.exec(args)
  if (!m) return null
  const avecLegende = !!m[3]
  const vignettes: { w: number; h: number; corps: string }[] = []
  for (const f of liste(m[2])) {
    const q = /^(\d+)\/(\d+)$/.exec(f)
    if (!q) return null
    const n = Number(q[1])
    const d = Number(q[2])
    if (d < 1 || d > 20 || n > d * 4) return null
    const formes = Math.max(1, Math.ceil(n / d))
    let corps = ''
    let w = 0
    let h = 0
    for (let k = 0; k < formes; k++) {
      const pleines = Math.min(d, n - k * d)
      if (m[1] === 'disque') {
        const R = 42
        const cx = 44 + k * 96
        const cy = 44
        for (let i = 0; i < d; i++) {
          const fond = i < pleines ? VIOLET : PAPIER
          if (d === 1) {
            corps += cercle(cx, cy, R, fond, { e: 2 })
            continue
          }
          const a = (i / d) * 2 * Math.PI - Math.PI / 2
          const b = ((i + 1) / d) * 2 * Math.PI - Math.PI / 2
          corps += `<path d="M${cx} ${cy}L${r1(cx + R * Math.cos(a))} ${r1(cy + R * Math.sin(a))}A${R} ${R} 0 ${1 / d > 0.5 ? 1 : 0} 1 ${r1(cx + R * Math.cos(b))} ${r1(cy + R * Math.sin(b))}Z" fill="${fond}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
        }
        w = cx + 44
        h = 88
      } else {
        const L = 240
        const y = 1 + k * 46
        for (let i = 0; i < d; i++)
          corps += rect(1 + (i * L) / d, y, L / d, 36, i < pleines ? VIOLET : PAPIER, { e: 2 })
        w = L + 2
        h = y + 37
      }
    }
    if (avecLegende) {
      const cx = w / 2
      corps += texte(cx, h + 20, q[1], { taille: 17 }) + ligne(cx - 12, h + 25, cx + 12, h + 25) + texte(cx, h + 43, q[2], { taille: 17 })
      h += 48
    }
    vignettes.push({ w, h, corps })
  }
  if (vignettes.length === 0) return null
  if (m[1] === 'barre') {
    // Des barres s'empilent : c'est empilées qu'elles se comparent.
    let y = 0
    let corps = ''
    vignettes.forEach((v, i) => {
      const dx = vignettes.length > 1 && !avecLegende ? 24 : 0
      if (dx) corps += texte(8, y + 25, LETTRES[i] ?? '', { taille: 16, couleur: VIOLET })
      corps += `<g transform="translate(${dx} ${r1(y)})">${v.corps}</g>`
      y += v.h + 12
    })
    const W = 242 + (vignettes.length > 1 && !avecLegende ? 24 : 0)
    return svg(W, y - 12, corps, 'Des parts égales')
  }
  return rangee(vignettes, 'Des parts égales')
}

/** « 250000 » → « 250 000 » ; une fraction ou un décimal restent tels quels. */
const etiquette = (s: string) => (/^\d{4,}$/.test(s) ? ecrireNombre(Number(s)) : s)

function droite(args: string): string | null {
  const m = /^(\S+)\s+(\S+)\s+(\S+?)(\s+nombres)?\s*(?::\s*(.*))?$/.exec(args)
  if (!m) return null
  const a = lireNombre(m[1])
  const b = lireNombre(m[2])
  const pas = lireNombre(m[3])
  const n = Math.round((b - a) / pas)
  if (!(b > a) || !(pas > 0) || n < 1 || n > 30 || Math.abs(a + n * pas - b) > pas / 100) return null
  const W = 340
  // La marge suit l'étiquette du bout : « 1 000 000 » sortait du cadre.
  const g = Math.max(26, Math.max(m[1].length, m[2].length) * 4 + 8)
  const X = (v: number) => g + ((v - a) / (b - a)) * (W - 2 * g)
  const y = 46
  let corps = ligne(8, y, W - 4, y) + `<path d="M${W - 10} ${y - 5}L${W - 3} ${y}L${W - 10} ${y + 5}" fill="none" stroke="${INK}" stroke-width="2"/>`
  for (let i = 0; i <= n; i++) {
    const v = a + i * pas
    const bout = i === 0 || i === n
    const milieu = n % 2 === 0 && i === n / 2
    corps += ligne(X(v), y - (bout ? 9 : milieu ? 8 : 5), X(v), y + (bout ? 9 : milieu ? 8 : 5))
    if (bout) corps += texte(X(v), y + 27, etiquette(i === 0 ? m[1] : m[2]), { taille: Math.max(m[1].length, m[2].length) > 6 ? 11 : undefined })
    else if (m[4] && n <= 12) corps += texte(X(v), y + 27, ecrireNombre(v), { taille: n > 8 ? 11 : 13 })
  }
  const points = (m[5] ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => {
      const [val, nom] = p.split('=')
      return { v: lireNombre(val), mot: nom ?? etiquette(val) }
    })
  if (points.some(({ v }) => !(v >= a - 1e-9 && v <= b + 1e-9))) return null
  // Deux points voisins (64 et 65) : le second écrit son nombre un étage plus haut.
  let finDuBas = -Infinity
  for (const { v, mot } of points.sort((p, q) => p.v - q.v)) {
    const demi = mot.length * 4.7
    const serre = X(v) - demi < finDuBas + 3
    if (!serre) finDuBas = X(v) + demi
    corps += cercle(X(v), y, 6, CORAIL, { trait: PAPIER, e: 2 }) + texte(X(v), serre ? y - 34 : y - 16, mot, { taille: 16, couleur: CORAIL })
  }
  return svg(W, 80, corps, 'Une droite graduée')
}

function blocs(args: string): string | null {
  const n = lireNombre(args)
  if (!Number.isInteger(n) || n < 1 || n > 9999) return null
  const m = Math.floor(n / 1000)
  const c = Math.floor(n / 100) % 10
  const d = Math.floor(n / 10) % 10
  const u = n % 10
  let corps = ''
  let x = 2
  const plaque = (px: number, py: number, t: number, fond: string) => {
    let s = rect(px, py, t, t, fond)
    for (let i = 1; i < 10; i++) {
      s += ligne(px + (i * t) / 10, py, px + (i * t) / 10, py + t, INK, 0.4)
      s += ligne(px, py + (i * t) / 10, px + t, py + (i * t) / 10, INK, 0.4)
    }
    return s
  }
  const H = m ? 118 : 112
  // Les milliers : des cubes ; les centaines : des plaques ; dizaines ; unités.
  for (let i = 0; i < m; i++) {
    const px = x + Math.floor(i / 2) * 62
    const py = 12 + (i % 2) * 58
    corps += poly([[px, py], [px + 9, py - 9], [px + 53, py - 9], [px + 44, py]], teinte(CORAIL, 35)) + poly([[px + 44, py], [px + 53, py - 9], [px + 53, py + 35], [px + 44, py + 44]], teinte(CORAIL, 80)) + plaque(px, py, 44, teinte(CORAIL, 55))
  }
  if (m) x += Math.ceil(m / 2) * 62 + 10
  for (let i = 0; i < c; i++) corps += plaque(x + Math.floor(i / 2) * 58, 2 + (i % 2) * 56, 50, teinte(VERT, 45))
  if (c) x += Math.ceil(c / 2) * 58 + 10
  for (let i = 0; i < d; i++) {
    const px = x + i * 13
    corps += rect(px, 2, 10, 100, teinte(VIOLET, 60))
    for (let k = 1; k < 10; k++) corps += ligne(px, 2 + k * 10, px + 10, 2 + k * 10, INK, 0.7)
  }
  if (d) x += d * 13 + 10
  for (let i = 0; i < u; i++) corps += rect(x + Math.floor(i / 5) * 18, 88 - (i % 5) * 17, 13, 13, JAUNE)
  if (u) x += Math.ceil(u / 5) * 18
  return svg(x + 2, H, corps, 'Des centaines, des dizaines et des unités')
}

function boite(args: string): string | null {
  const m = /^(\d+)(?:\s*\+\s*(\d+))?$/.exec(args)
  if (!m) return null
  const a = Number(m[1])
  const b = Number(m[2] ?? 0)
  if (a + b > 20) return null
  const boites = a + b > 10 ? 2 : 1
  const t = 34
  let corps = ''
  for (let k = 0; k < boites; k++)
    for (let i = 0; i < 10; i++) {
      const x = 2 + k * (5 * t + 16) + (i % 5) * t
      const y = 2 + Math.floor(i / 5) * t
      const rang = k * 10 + i
      corps += rect(x, y, t, t, PAPIER, { e: 2 })
      if (rang < a) corps += cercle(x + t / 2, y + t / 2, 12, VIOLET)
      else if (rang < a + b) corps += cercle(x + t / 2, y + t / 2, 12, JAUNE)
    }
  return svg(boites * 5 * t + (boites - 1) * 16 + 4, 2 * t + 4, corps, 'Une boîte de dix cases')
}

function objets(args: string): string | null {
  const m = /^([a-z]+)\s+(\d+)(?:\s*([x+-])\s*(\d+))?$/.exec(args)
  if (!m || !(OBJETS as readonly string[]).includes(m[1])) return null
  const a = Number(m[2])
  const b = Number(m[4] ?? 0)
  const total = m[3] === 'x' ? a * b : m[3] === '+' ? a + b : a
  if (total < 1 || total > 60 || (m[3] === '-' && b > a)) return null
  const image = (o: { barre?: boolean; t?: number } = {}) =>
    `<span style="position:relative;display:block;width:${o.t ?? 38}px;min-width:0"><img src="/images/primaire/objets/${m[1]}.webp" alt="" width="${o.t ?? 38}" height="${o.t ?? 38}" style="display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain${o.barre ? ';opacity:.35' : ''}">${o.barre ? `<span style="position:absolute;left:-2px;right:-2px;top:50%;height:4px;border-radius:2px;background:${CORAIL};transform:rotate(-45deg)"></span>` : ''}</span>`
  const bloc = (dedans: string, style = '') =>
    `<span style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px;${style}">${dedans}</span>`
  const dit = `role="img" aria-label="Des objets à compter"`
  if (m[3] === 'x') {
    const t = b > 8 ? 26 : b > 6 ? 32 : 38
    const rang = bloc(image({ t }).repeat(b), 'flex-wrap:nowrap;align-items:center;max-width:100%')
    return `<span ${dit} style="display:flex;flex-direction:column;align-items:center;gap:8px">${Array.from({ length: a }, () => rang).join('')}</span>`
  }
  const paquets = (n: number, barres = 0) => {
    const out: string[] = []
    for (let i = 0; i < n; i += 5)
      out.push(
        bloc(
          Array.from({ length: Math.min(5, n - i) }, (_, k) => image({ barre: i + k >= n - barres })).join(''),
          'flex-wrap:nowrap',
        ),
      )
    return `<span style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px">${out.join('')}</span>`
  }
  if (m[3] === '+')
    return `<span ${dit} style="display:flex;flex-direction:column;align-items:center;gap:10px">${paquets(a)}<span style="font-size:24px;font-weight:800;line-height:1">+</span>${paquets(b)}</span>`
  return `<span ${dit} style="display:block">${paquets(a, m[3] === '-' ? b : 0)}</span>`
}

const RANGS_ENTIERS = ['u', 'd', 'c', 'u', 'd', 'c', 'u', 'd', 'c']
const CLASSES = ['unités', 'milliers', 'millions']
const RANGS_DECIMAUX = ['dixièmes', 'centièmes', 'millièmes']

function numeration(args: string): string | null {
  const nus = liste(args)
  if (nus.length === 0 || nus.some((n) => Number.isNaN(lireNombre(n)) || n.includes('/'))) return null
  const decoupe = nus.map((n) => n.replace(/\s/g, '').split(','))
  const ent = Math.max(...decoupe.map(([e]) => e.length), 1)
  const dec = Math.max(...decoupe.map(([, d]) => (d ?? '').length), 0)
  if (ent > 9 || dec > 3) return null
  const th = (t: string, c: string, span = 1) =>
    `<th colspan="${span}" style="padding:4px 8px;background:${teinte(c, 22)};font-size:12px;border:1.5px solid var(--border)">${t}</th>`
  const couleurs = [VIOLET, CORAIL, VERT]
  let classes = ''
  let rangs = ''
  if (ent > 3) {
    const groupes = Math.ceil(ent / 3)
    for (let g = groupes - 1; g >= 0; g--) classes += th(CLASSES[g], couleurs[g], g === groupes - 1 ? ent - g * 3 : 3)
    if (dec) classes += th('', JAUNE, dec + 1)
  }
  const noms = ent > 3 ? RANGS_ENTIERS : ['unités', 'dizaines', 'centaines']
  for (let i = ent - 1; i >= 0; i--) rangs += th(noms[i], couleurs[Math.floor(i / 3)])
  if (dec) {
    rangs += th(',', JAUNE)
    for (let i = 0; i < dec; i++) rangs += th(dec > 2 || ent > 3 ? RANGS_DECIMAUX[i].replace('ièmes', 'ᵉ').replace('dixᵉ', '1/10').replace('centᵉ', '1/100').replace('millᵉ', '1/1000') : RANGS_DECIMAUX[i], JAUNE)
  }
  const corps = decoupe
    .map(([e, d]) => {
      const cases = [...e.padStart(ent, ' '), ...(dec ? [d ? ',' : ' ', ...(d ?? '').padEnd(dec, ' ')] : [])]
      return `<tr>${cases.map((x) => `<td style="padding:5px 8px;text-align:center;font-size:20px;font-weight:800;background:var(--card);border:1.5px solid var(--border)">${x.trim() || '&nbsp;'}</td>`).join('')}</tr>`
    })
    .join('')
  return `<span style="display:block;overflow-x:auto"><table style="margin:0 auto;border-collapse:collapse"><thead>${classes ? `<tr>${classes}</tr>` : ''}<tr>${rangs}</tr></thead><tbody>${corps}</tbody></table></span>`
}

// ---------------------------------------------------------------- grandeurs

function horloge(args: string): string | null {
  const vignettes: { w: number; h: number; corps: string }[] = []
  for (const t of liste(args)) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(t)
    if (!m || Number(m[1]) > 23 || Number(m[2]) > 59) return null
    const c = 62
    let corps = cercle(c, c, 58, PAPIER, { e: 5, trait: VIOLET })
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * 2 * Math.PI
      const r0 = i % 5 === 0 ? 48 : 51
      corps += ligne(c + r0 * Math.sin(a), c - r0 * Math.cos(a), c + 53 * Math.sin(a), c - 53 * Math.cos(a), INK, i % 5 === 0 ? 2 : 0.8)
    }
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * 2 * Math.PI
      corps += texte(c + 39 * Math.sin(a), c - 39 * Math.cos(a) + 5, String(i), { taille: 13 })
    }
    const min = (Number(m[2]) / 60) * 2 * Math.PI
    const hr = (((Number(m[1]) % 12) + Number(m[2]) / 60) / 12) * 2 * Math.PI
    corps += ligne(c, c, c + 43 * Math.sin(min), c - 43 * Math.cos(min), BLEU, 4)
    corps += ligne(c, c, c + 25 * Math.sin(hr), c - 25 * Math.cos(hr), CORAIL, 6)
    corps += cercle(c, c, 4, INK)
    vignettes.push({ w: 124, h: 124, corps })
  }
  return vignettes.length > 0 && vignettes.length <= 3 ? rangee(vignettes, 'Une horloge') : null
}

const BILLETS: Record<number, string> = { 5: GRIS, 10: CORAIL, 20: BLEU, 50: ORANGE, 100: VERT }

function monnaie(args: string): string | null {
  const pieces = args.split(/\s+/).filter(Boolean)
  if (pieces.length === 0 || pieces.length > 16) return null
  let x = 0
  let y = 0
  let W = 0
  let corps = ''
  for (const p of pieces) {
    const m = /^(\d+)(€|c)$/.exec(p)
    if (!m) return null
    const v = Number(m[1])
    let w = 0
    let s = ''
    if (m[2] === '€' && BILLETS[v]) {
      w = 78
      s = rect(1, 5, 76, 42, teinte(BILLETS[v], 45), { rx: 4, e: 2 }) + rect(5, 9, 68, 34, 'none', { rx: 2, e: 0.8 }) + texte(39, 33, `${v} €`, { taille: 19 })
    } else {
      if (m[2] === '€' ? ![1, 2].includes(v) : ![1, 2, 5, 10, 20, 50].includes(v)) return null
      const R = m[2] === '€' ? 25 : v >= 10 ? 22 : 18
      w = 2 * R + 2
      const cuivre = m[2] === 'c' && v < 10
      const bord = m[2] === '€' ? (v === 1 ? teinte(JAUNE, 75) : teinte(GRIS, 55)) : cuivre ? teinte(ORANGE, 70) : teinte(JAUNE, 75)
      const coeur = m[2] === '€' ? (v === 1 ? teinte(GRIS, 40) : teinte(JAUNE, 70)) : bord
      s = cercle(R + 1, 26, R, bord, { e: 2 }) + (m[2] === '€' ? cercle(R + 1, 26, R - 7, coeur, { e: 1 }) : '') + texte(R + 1, 31, m[2] === '€' ? `${v} €` : `${v} c`, { taille: m[2] === '€' ? 14 : R > 20 ? 14 : 12 })
    }
    if (x + w > 336) {
      x = 0
      y += 58
    }
    corps += `<g transform="translate(${x} ${y})">${s}</g>`
    x += w + 8
    W = Math.max(W, x - 8)
  }
  return svg(W, y + 53, corps, 'Des pièces et des billets')
}

function regle(args: string): string | null {
  const v = args.replace(/\s*cm$/, '').split(/\s+/).map(lireNombre)
  if (v.length < 1 || v.length > 2 || v.some(Number.isNaN)) return null
  const [de, a] = v.length === 1 ? [0, v[0]] : [v[0], v[1]]
  if (!(a > de) || a > 20) return null
  const n = Math.max(6, Math.ceil(a) + 1)
  const u = 320 / n
  const X = (c: number) => 12 + c * u
  let corps = ligne(X(de), 14, X(a), 14, CORAIL, 5) + ligne(X(de), 6, X(de), 22, CORAIL, 2) + ligne(X(a), 6, X(a), 22, CORAIL, 2)
  corps += rect(2, 28, 340, 44, teinte(JAUNE, 45), { rx: 4, e: 2 })
  for (let i = 0; i <= n * 10; i++) {
    if (u < 22 && i % 10 && i % 5) continue
    const h = i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 7
    corps += ligne(X(i / 10), 28, X(i / 10), 28 + h, INK, i % 10 === 0 ? 2 : 1)
    if (i % 10 === 0) corps += texte(X(i / 10), 62, String(i / 10), { taille: n > 14 ? 11 : 13 })
  }
  return svg(344, 74, corps, 'Une règle graduée en centimètres')
}

function balance(args: string): string | null {
  // « : » à l'équilibre, « > » le plateau de gauche est le plus lourd, « < » celui de droite.
  const m = /^([^:<>]+)([:<>])([^:<>]+)$/.exec(args)
  if (!m) return null
  const g = m[1]
  const d = m[3]
  const dy = m[2] === ':' ? 0 : m[2] === '>' ? 13 : -13
  const gauche = liste(g)
  const droit = liste(d)
  if (gauche.length === 0 || droit.length === 0 || gauche.length + droit.length > 10) return null
  const pile = (xs: string[], cx: number) => {
    const l = Math.min(58, 132 / xs.length)
    return xs
      .map((t, i) => {
        const x = cx - (xs.length * l) / 2 + i * l
        const c = Math.min(50, l + 2)
        if ((OBJETS as readonly string[]).includes(t))
          return `<image href="/images/primaire/objets/${t}.webp" x="${r1(x + (l - c) / 2)}" y="${r1(70 - c)}" width="${c}" height="${c}"/>`
        return rect(x + 2, 34, l - 4, 34, teinte(JAUNE, 60), { rx: 6, e: 2 }) + texte(x + l / 2, 56, t, { taille: t.length * 8 > l ? 11 : 14 })
      })
      .join('')
  }
  const plateau = (xs: string[], x: number, cx: number, y: number) =>
    `<g transform="translate(0 ${y})">${pile(xs, cx)}${rect(x, 70, 140, 8, VIOLET, { rx: 4 })}${ligne(cx, 78, cx, 96, INK, 4)}</g>`
  const corps =
    plateau(gauche, 6, 76, dy) +
    plateau(droit, 174, 244, -dy) +
    ligne(70, 96 + dy, 250, 96 - dy, INK, 5) +
    poly([[160, 96], [184, 132], [136, 132]], teinte(VIOLET, 60))
  return dy === 0
    ? svg(320, 136, corps, 'Une balance en équilibre')
    : svg(320, 150, `<g transform="translate(0 6)">${corps}</g>`, 'Une balance qui penche')
}

/** « traits 4 ; 7 ; 5 » : des bandes à comparer à l'œil, sans règle. */
function traits(args: string): string | null {
  const v = liste(args).map(lireNombre)
  if (v.length < 2 || v.length > 4 || v.some((n) => !(n > 0 && n <= 12))) return null
  const couleurs = [VIOLET, ORANGE, VERT, BLEU]
  let corps = ''
  v.forEach((n, i) => {
    corps += texte(14, 25 + i * 38, LETTRES[i], { taille: 17, couleur: VIOLET })
    corps += rect(34, 8 + i * 38, n * 22, 22, teinte(couleurs[i], 70), { rx: 6, e: 2 })
  })
  return svg(34 + 12 * 22 + 4, v.length * 38 + 2, corps, 'Des bandes de longueurs différentes')
}

/** « file rouge bleu carré-vert ? » : des jetons qui se suivent, le départ à gauche. */
function file(args: string): string | null {
  const jetons = args.split(/\s+/)
  if (jetons.length < 2 || jetons.length > 20) return null
  const parRang = 10
  const pas = 36
  let corps = ''
  for (let i = 0; i < jetons.length; i++) {
    const x = 34 + (i % parRang) * pas + 16
    const y = 18 + Math.floor(i / parRang) * 42
    if (jetons[i] === '?') {
      corps += `<circle cx="${x}" cy="${y}" r="14" fill="none" stroke="${CORAIL}" stroke-width="2" stroke-dasharray="4 4"/>` + texte(x, y + 6, '?', { taille: 17, couleur: CORAIL })
      continue
    }
    const [a, b] = jetons[i].split('-')
    const couleur = COULEURS[b ?? a]
    const forme = b ? a : 'rond'
    if (!couleur) return null
    if (forme === 'rond') corps += cercle(x, y, 14, couleur, { e: 2 })
    else if (forme === 'carré') corps += rect(x - 13, y - 13, 26, 26, couleur, { rx: 3, e: 2 })
    else if (forme === 'triangle') corps += poly([[x, y - 14], [x + 15, y + 12], [x - 15, y + 12]], couleur)
    else return null
  }
  corps += poly([[6, 8], [26, 18], [6, 28]], INK, { e: 1 })
  const colonnes = Math.min(parRang, jetons.length)
  return svg(34 + colonnes * pas, Math.ceil(jetons.length / parRang) * 42 - 6, corps, 'Une file de jetons, le départ est à gauche')
}

function verre(args: string): string | null {
  const m = /^(\d+)\/(\d+)\s*:\s*(.+)$/.exec(args)
  if (!m) return null
  const n = Number(m[1])
  const d = Number(m[2])
  if (d < 1 || d > 10 || n > d) return null
  const H = 120
  const y = (k: number) => 10 + H - (k / d) * H
  let corps = `<rect x="20" y="${r1(y(n))}" width="80" height="${r1((n / d) * H)}" fill="${teinte(BLEU, 60)}"/>`
  corps += `<path d="M20 6V${10 + H}H100V6" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
  for (let k = 1; k <= d; k++) corps += ligne(86, y(k), 100, y(k))
  corps += texte(108, y(d) + 5, m[3].trim(), { ancre: 'start', taille: 15 })
  return svg(160, H + 14, corps, 'Un récipient gradué')
}

// ---------------------------------------------------------------- géométrie

type Forme = { pts: [number, number][]; droits?: number[]; egaux?: number[][] }

const FORMES: Record<string, Forme> = {
  carré: { pts: [[0, 0], [84, 0], [84, 84], [0, 84]], droits: [0, 1, 2, 3], egaux: [[0, 1, 2, 3]] },
  rectangle: { pts: [[0, 0], [128, 0], [128, 74], [0, 74]], droits: [0, 1, 2, 3], egaux: [[0, 2], [1, 3]] },
  losange: { pts: [[0, 40], [60, 0], [120, 40], [60, 80]], egaux: [[0, 1, 2, 3]] },
  parallélogramme: { pts: [[30, 0], [130, 0], [100, 72], [0, 72]], egaux: [[0, 2], [1, 3]] },
  trapèze: { pts: [[34, 0], [96, 0], [130, 72], [0, 72]] },
  quadrilatère: { pts: [[14, 10], [104, 0], [126, 70], [0, 82]] },
  triangle: { pts: [[40, 0], [130, 84], [0, 84]] },
  'triangle rectangle': { pts: [[0, 0], [118, 84], [0, 84]], droits: [2] },
  'triangle isocèle': { pts: [[50, 0], [100, 94], [0, 94]], egaux: [[0, 2]] },
  'triangle équilatéral': { pts: [[52, 0], [104, 90], [0, 90]], egaux: [[0, 1, 2]] },
  pentagone: { pts: [[48, 0], [96, 35], [78, 91], [18, 91], [0, 35]] },
  hexagone: { pts: [[25, 0], [75, 0], [100, 43], [75, 86], [25, 86], [0, 43]] },
  octogone: { pts: [[28, 0], [66, 0], [94, 28], [94, 66], [66, 94], [28, 94], [0, 66], [0, 28]] },
}

function uneForme(source: string): { w: number; h: number; corps: string } | null {
  const [nomBrut, cotesBrutes] = source.split(':').map((s) => s.trim())
  const codage = !/\snu$/.test(nomBrut)
  const nom = nomBrut.replace(/\snu$/, '').trim()
  const cotes = (cotesBrutes ?? '').split(/,(?!\d)/).map((s) => s.trim()).filter(Boolean)
  if (nom === 'cercle' || nom === 'disque') {
    const m = /^(rayon|diamètre)\s+(.+)$/.exec(cotesBrutes ?? '')
    if (cotesBrutes && !m) return null
    let corps = cercle(48, 48, 45, nom === 'disque' ? teinte(VIOLET, 30) : PAPIER, { trait: VIOLET, e: 3 }) + cercle(48, 48, 2.5, INK)
    if (m) corps += ligne(m[1] === 'rayon' ? 48 : 3, 48, 93, 48, CORAIL, 2.5) + texte(m[1] === 'rayon' ? 70 : 48, 42, m[2], { taille: 13, couleur: CORAIL })
    return { w: 96, h: 96, corps }
  }
  const f = FORMES[nom]
  if (!f || cotes.length > f.pts.length) return null
  const marge = cotes.length ? 24 : 3
  const pts = f.pts.map(([x, y]) => [x + (cotes.length ? 52 : 3), y + marge] as [number, number])
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length
  let corps = poly(pts, teinte(VIOLET, 18), { trait: VIOLET, e: 3 })
  const cote = (i: number) => [pts[i], pts[(i + 1) % pts.length]] as const
  if (codage) {
    for (const i of f.droits ?? []) {
      const p = pts[i]
      const vers = (q: [number, number]) => {
        const l = Math.hypot(q[0] - p[0], q[1] - p[1])
        return [((q[0] - p[0]) / l) * 11, ((q[1] - p[1]) / l) * 11]
      }
      const a = vers(pts[(i + 1) % pts.length])
      const b = vers(pts[(i + pts.length - 1) % pts.length])
      corps += `<path d="M${r1(p[0] + a[0])} ${r1(p[1] + a[1])}l${r1(b[0])} ${r1(b[1])}L${r1(p[0] + b[0])} ${r1(p[1] + b[1])}" fill="none" stroke="${CORAIL}" stroke-width="2"/>`
    }
    ;(f.egaux ?? []).forEach((groupe, g) => {
      for (const i of groupe) {
        const [p, q] = cote(i)
        const l = Math.hypot(q[0] - p[0], q[1] - p[1])
        const ux = (q[0] - p[0]) / l
        const uy = (q[1] - p[1]) / l
        for (let k = 0; k <= g; k++) {
          const t = (k - g / 2) * 5
          const x = (p[0] + q[0]) / 2 + ux * t
          const y = (p[1] + q[1]) / 2 + uy * t
          corps += ligne(x - uy * 6, y + ux * 6, x + uy * 6, y - ux * 6, INK, 2)
        }
      }
    })
  }
  cotes.forEach((t, i) => {
    const [p, q] = cote(i)
    const mx = (p[0] + q[0]) / 2
    const my = (p[1] + q[1]) / 2
    // La mesure s'écrit DEHORS, du côté opposé au centre.
    const l = Math.hypot(mx - cx, my - cy) || 1
    const nx = (mx - cx) / l
    const ny = (my - cy) / l
    corps += texte(mx + nx * 12, my + ny * 16 + 5, t, { couleur: CORAIL, ancre: nx > 0.4 ? 'start' : nx < -0.4 ? 'end' : 'middle' })
  })
  const w = Math.max(...f.pts.map((p) => p[0])) + (cotes.length ? 104 : 6)
  const h = Math.max(...f.pts.map((p) => p[1])) + 2 * marge
  return { w, h, corps }
}

function forme(args: string): string | null {
  const v = liste(args).map(uneForme)
  if (v.length === 0 || v.length > 4 || v.some((x) => !x)) return null
  return rangee(v as { w: number; h: number; corps: string }[], 'Une figure géométrique')
}

const F1 = teinte(VIOLET, 55)
const F2 = teinte(VIOLET, 30)
const F3 = teinte(VIOLET, 15)
const cache = 'stroke-dasharray="4 4"'

const SOLIDES: Record<string, { w: number; h: number; corps: string }> = {
  cube: { w: 92, h: 92, corps: poly([[2, 28], [28, 2], [90, 2], [64, 28]], F3) + poly([[64, 28], [90, 2], [90, 64], [64, 90]], F1) + poly([[2, 28], [64, 28], [64, 90], [2, 90]], F2) },
  pavé: { w: 128, h: 78, corps: poly([[2, 26], [26, 2], [126, 2], [102, 26]], F3) + poly([[102, 26], [126, 2], [126, 52], [102, 76]], F1) + poly([[2, 26], [102, 26], [102, 76], [2, 76]], F2) },
  pyramide: { w: 104, h: 96, corps: poly([[54, 2], [2, 76], [64, 94]], F2) + poly([[54, 2], [64, 94], [102, 66]], F1) + ligne(2, 76, 44, 54, INK, 1.2, cache) + ligne(44, 54, 102, 66, INK, 1.2, cache) + ligne(44, 54, 54, 2, INK, 1.2, cache) },
  prisme: { w: 112, h: 84, corps: poly([[28, 2], [2, 70], [54, 82]], F2) + poly([[28, 2], [84, 2], [110, 70], [54, 82]], F1) },
  cylindre: { w: 78, h: 100, corps: `<path d="M2 16V84A37 14 0 0 0 76 84V16" fill="${F2}" stroke="${INK}" stroke-width="2"/><ellipse cx="39" cy="16" rx="37" ry="14" fill="${F3}" stroke="${INK}" stroke-width="2"/>` },
  cône: { w: 84, h: 98, corps: `<path d="M42 2L2 82A40 14 0 0 0 82 82Z" fill="${F2}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M2 82A40 14 0 0 1 82 82" fill="none" stroke="${INK}" stroke-width="1.2" ${cache}/>` },
  boule: { w: 92, h: 92, corps: cercle(46, 46, 44, F2, { e: 2 }) + `<path d="M2 46A44 15 0 0 0 90 46" fill="none" stroke="${INK}" stroke-width="1.5"/><path d="M2 46A44 15 0 0 1 90 46" fill="none" stroke="${INK}" stroke-width="1.2" ${cache}/>` },
}

function solide(args: string): string | null {
  const v = liste(args).map((n) => SOLIDES[n])
  return v.length > 0 && v.length <= 4 && v.every(Boolean) ? rangee(v, 'Un solide') : null
}

function angle(args: string): string | null {
  const v: { w: number; h: number; corps: string }[] = []
  for (const s of liste(args)) {
    const deg = lireNombre(s.replace('°', ''))
    if (!(deg >= 5 && deg <= 180)) return null
    const a = (deg * Math.PI) / 180
    const ox = deg > 90 ? 8 + 74 * Math.abs(Math.cos(a)) : 8
    const oy = 88
    let corps = ''
    if (Math.abs(deg - 90) < 0.5) corps += `<path d="M${ox + 16} ${oy}V${oy - 16}H${ox}" fill="none" stroke="${CORAIL}" stroke-width="2.5"/>`
    else corps += `<path d="M${r1(ox)} ${oy}L${r1(ox + 26)} ${oy}A26 26 0 0 0 ${r1(ox + 26 * Math.cos(a))} ${r1(oy - 26 * Math.sin(a))}Z" fill="${teinte(CORAIL, 35)}" stroke="${CORAIL}" stroke-width="2"/>`
    corps += ligne(ox, oy, ox + 78, oy, INK, 3) + ligne(ox, oy, ox + 78 * Math.cos(a), oy - 78 * Math.sin(a), INK, 3)
    v.push({ w: ox + 84, h: 94, corps })
  }
  return v.length > 0 && v.length <= 3 ? rangee(v, 'Un angle') : null
}

const DROITES: Record<string, string> = {
  parallèles: ligne(6, 62, 110, 18, VIOLET, 3) + ligne(18, 92, 122, 48, CORAIL, 3),
  perpendiculaires: ligne(8, 74, 120, 34, VIOLET, 3) + ligne(45, 4, 83, 104, CORAIL, 3) + `<path d="M68.5 48.4L64.4 37.1L53.1 41.1L57.2 52.5" transform="translate(6.6 5.2)" fill="none" stroke="${INK}" stroke-width="2"/>`,
  sécantes: ligne(8, 22, 120, 78, VIOLET, 3) + ligne(10, 66, 122, 36, CORAIL, 3),
}

function droites(args: string): string | null {
  const v = liste(args).map((n) => DROITES[n])
  if (v.length === 0 || v.length > 3 || v.some((x) => !x)) return null
  return rangee(v.map((corps) => ({ w: 128, h: 108, corps })), 'Deux droites')
}

function lireCases(s: string, C: number, L: number): [number, number][] | null {
  const out: [number, number][] = []
  for (const mot of s.split(/\s+/).filter(Boolean)) {
    const m = /^([a-z])(\d+)(?:-([a-z])(\d+))?$/.exec(mot)
    if (!m) return null
    const c0 = m[1].charCodeAt(0) - 97
    const l0 = Number(m[2]) - 1
    const c1 = m[3] ? m[3].charCodeAt(0) - 97 : c0
    const l1 = m[4] ? Number(m[4]) - 1 : l0
    if (c1 >= C || l1 >= L || l0 < 0 || c0 > c1 || l0 > l1) return null
    for (let c = c0; c <= c1; c++) for (let l = l0; l <= l1; l++) out.push([c, l])
  }
  return out
}

/** Une grille dont la ligne 1 est EN BAS (comme un repère), colonnes a, b, c… */
function cadreGrille(C: number, L: number, t: number, repere: boolean) {
  const gx = repere ? 22 : 2
  const X = (c: number) => gx + c * t
  const Y = (l: number) => 2 + (L - 1 - l) * t
  let corps = ''
  for (let c = 0; c < C; c++)
    for (let l = 0; l < L; l++) corps += rect(X(c), Y(l), t, t, PAPIER, { trait: 'var(--border)', e: 1.5 })
  if (repere) {
    for (let c = 0; c < C; c++) corps += texte(X(c) + t / 2, 2 + L * t + 17, String.fromCharCode(65 + c))
    for (let l = 0; l < L; l++) corps += texte(10, Y(l) + t / 2 + 5, String(l + 1))
  }
  return { corps, X, Y, w: gx + C * t + 2, h: L * t + (repere ? 24 : 4) }
}

function grille(args: string): string | null {
  const m = /^(\d+)x(\d+)(\s+repère)?\s*(?::([^|]*))?(?:\|\s*([vh]))?$/.exec(args)
  if (!m) return null
  const C = Number(m[1])
  const L = Number(m[2])
  if (C < 1 || C > 14 || L < 1 || L > 12) return null
  const t = Math.min(30, Math.floor(300 / C))
  const g = cadreGrille(C, L, t, !!m[3])
  let corps = g.corps
  const groupes = (m[4] ?? '').split('/')
  for (let i = 0; i < groupes.length; i++) {
    const cases = lireCases(groupes[i], C, L)
    if (!cases) return null
    for (const [c, l] of cases) corps += rect(g.X(c), g.Y(l), t, t, i === 0 ? teinte(VIOLET, 70) : JAUNE, { e: 1.5 })
  }
  if (m[5] === 'v') corps += ligne(g.X(C / 2), 0, g.X(C / 2), L * t + 4, CORAIL, 3, 'stroke-dasharray="7 5"')
  if (m[5] === 'h') corps += ligne(g.X(0) - 2, 2 + (L * t) / 2, g.X(C) + 2, 2 + (L * t) / 2, CORAIL, 3, 'stroke-dasharray="7 5"')
  return svg(g.w, g.h, corps, 'Un quadrillage')
}

const PAS: Record<string, [number, number]> = { D: [1, 0], G: [-1, 0], H: [0, 1], B: [0, -1] }

/** « scene 3x2 : chaton a1 ; pomme b2 » : des objets posés sur une étagère. */
function scene(args: string): string | null {
  const m = /^(\d)x(\d)(\s+repère)?\s*:\s*(.+)$/.exec(args)
  if (!m) return null
  const C = Number(m[1])
  const L = Number(m[2])
  if (C < 1 || C > 6 || L < 1 || L > 4) return null
  const t = Math.min(62, Math.floor(300 / C))
  const g = cadreGrille(C, L, t, !!m[3])
  let corps = g.corps
  for (const x of liste(m[4])) {
    const p = /^([a-z]+)\s+([a-f])([1-4])$/.exec(x)
    if (!p || !(OBJETS as readonly string[]).includes(p[1])) return null
    const c = p[2].charCodeAt(0) - 97
    const l = Number(p[3]) - 1
    if (c >= C || l >= L) return null
    corps += `<image href="/images/primaire/objets/${p[1]}.webp" x="${g.X(c) + 5}" y="${g.Y(l) + 5}" width="${t - 10}" height="${t - 10}"/>`
  }
  return svg(g.w, g.h, corps, 'Des objets dans des cases')
}

function chemin(args: string): string | null {
  const m = /^(\d+)x(\d+)\s*:\s*([a-z])(\d+)((?:\s+[DGHB])*)$/.exec(args)
  if (!m) return null
  const C = Number(m[1])
  const L = Number(m[2])
  if (C > 10 || L > 10) return null
  const t = 34
  const g = cadreGrille(C, L, t, true)
  let c = m[3].charCodeAt(0) - 97
  let l = Number(m[4]) - 1
  if (c >= C || l >= L || l < 0) return null
  const au = (cc: number, ll: number) => [g.X(cc) + t / 2, g.Y(ll) + t / 2] as const
  let corps = g.corps
  const [dx, dy] = au(c, l)
  for (const p of m[5].split(/\s+/).filter(Boolean)) {
    const [x1, y1] = au(c, l)
    c += PAS[p][0]
    l += PAS[p][1]
    if (c < 0 || l < 0 || c >= C || l >= L) return null
    const [x2, y2] = au(c, l)
    const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
    corps += ligne(x1, y1, x2, y2, VIOLET, 4) + `<path d="M-5 -6L5 0L-5 6Z" fill="${VIOLET}" transform="translate(${r1((x1 + x2) / 2)} ${r1((y1 + y2) / 2)}) rotate(${r1(a)})"/>`
  }
  const [fx, fy] = au(c, l)
  if (m[5].trim()) corps += cercle(fx, fy, 10, JAUNE, { e: 2 })
  corps += cercle(dx, dy, 10, CORAIL, { e: 2 })
  return svg(g.w, g.h, corps, 'Un chemin sur un quadrillage')
}

// ------------------------------------------------------- données et problèmes

function echelle(max: number): { pas: number; haut: number } {
  for (const pas of [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000]) if (max / pas <= 8) return { pas, haut: Math.ceil(max / pas) * pas }
  const pas = Math.ceil(max / 8)
  return { pas, haut: pas * 8 }
}

function lireDonnees(args: string): { nom: string; v: number }[] | null {
  const out = liste(args).map((x) => {
    const i = x.lastIndexOf('=')
    return i < 0 ? null : { nom: x.slice(0, i).trim(), v: lireNombre(x.slice(i + 1)) }
  })
  if (out.length < 2 || out.length > 8 || out.some((x) => !x || !(x.v >= 0))) return null
  return out as { nom: string; v: number }[]
}

function axes(d: { nom: string; v: number }[]) {
  const { pas, haut } = echelle(Math.max(...d.map((x) => x.v), 1))
  const W = 340
  const H = 150
  const g = 40
  const Y = (v: number) => 10 + H - (v / haut) * H
  const l = (W - g - 8) / d.length
  let corps = ''
  for (let v = 0; v <= haut; v += pas) corps += ligne(g, Y(v), W - 4, Y(v), v === 0 ? INK : 'var(--border)', v === 0 ? 2 : 1.2) + texte(g - 7, Y(v) + 5, ecrireNombre(v), { taille: 12, ancre: 'end' })
  corps += ligne(g, 6, g, Y(0))
  d.forEach((x, i) => (corps += texte(g + l * (i + 0.5), Y(0) + 20, x.nom, { taille: Math.min(13, Math.max(9, (l / Math.max(1, x.nom.length)) * 1.75)) })))
  return { corps, Y, l, g, W, H }
}

function diagramme(args: string): string | null {
  const d = lireDonnees(args)
  if (!d) return null
  const a = axes(d)
  const teintes = [VIOLET, JAUNE, CORAIL, VERT, BLEU, ORANGE, VIOLET, JAUNE]
  let corps = a.corps
  d.forEach((x, i) => (corps += rect(a.g + a.l * (i + 0.2), a.Y(x.v), a.l * 0.6, a.Y(0) - a.Y(x.v), teinte(teintes[i], 75), { rx: 2, e: 2 })))
  return svg(a.W, a.H + 38, corps, 'Un diagramme en barres')
}

function courbe(args: string): string | null {
  const d = lireDonnees(args)
  if (!d) return null
  const a = axes(d)
  const pts = d.map((x, i) => [a.g + a.l * (i + 0.5), a.Y(x.v)] as const)
  const corps =
    a.corps +
    `<polyline points="${pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join(' ')}" fill="none" stroke="${VIOLET}" stroke-width="3"/>` +
    pts.map(([x, y]) => cercle(x, y, 5, CORAIL, { trait: PAPIER, e: 2 })).join('')
  return svg(a.W, a.H + 38, corps, 'Une courbe')
}

/** Le schéma en barres des problèmes : le tout au-dessus, les parts dessous. */
function schema(args: string): string | null {
  const i = args.indexOf(':')
  if (i < 0) return null
  const tout = args.slice(0, i).trim()
  const parts = liste(args.slice(i + 1))
  if (!tout || parts.length < 1 || parts.length > 8) return null
  const total = lireNombre(tout.replace(/[^\d,/]/g, ''))
  const vals = parts.map((p) => lireNombre(p.replace(/[^\d,/]/g, '')))
  const connues = vals.filter((v) => !Number.isNaN(v))
  const somme = connues.reduce((a, b) => a + b, 0)
  const inconnues = vals.length - connues.length
  const reste = inconnues === 0 ? 0 : Number.isNaN(total) || total <= somme ? somme / Math.max(1, connues.length) || 1 : (total - somme) / inconnues
  const poids = vals.map((v) => (Number.isNaN(v) ? reste : v))
  const S = poids.reduce((a, b) => a + b, 0) || 1
  const W = 320
  const min = Math.min(46, W / parts.length)
  const bruts = poids.map((p) => Math.max(min, (p / S) * W))
  const k = W / bruts.reduce((a, b) => a + b, 0)
  const couleurs = [VIOLET, JAUNE, VERT, CORAIL, BLEU, ORANGE, VIOLET, JAUNE]
  const egales = parts.length > 1 && parts.every((p) => p === parts[0])
  let x = 2
  let corps = rect(2, 2, W, 42, teinte(GRIS, 25), { rx: 6, e: 2 }) + texte(2 + W / 2, 30, tout, { taille: 18 })
  parts.forEach((p, j) => {
    const w = bruts[j] * k
    corps += rect(x, 50, w, 42, teinte(egales ? VIOLET : couleurs[j], 35), { rx: 6, e: 2 }) + texte(x + w / 2, 77, p, { taille: p.length * 10 > w ? 12 : 18, couleur: p.includes('?') ? CORAIL : INK })
    x += w
  })
  return svg(W + 4, 94, corps, 'Un schéma en barres')
}

function boules(args: string): { c: string; n: number }[] | null {
  const out = liste(args).map((x) => {
    const m = /^([a-zéè]+)\s*=\s*(\d+)$/.exec(x)
    return m && COULEURS[m[1]] ? { c: COULEURS[m[1]], n: Number(m[2]) } : null
  })
  return out.length > 0 && out.every(Boolean) ? (out as { c: string; n: number }[]) : null
}

function sac(args: string): string | null {
  const b = boules(args)
  if (!b) return null
  const toutes = b.flatMap((x) => Array.from({ length: x.n }, () => x.c))
  if (toutes.length < 1 || toutes.length > 20) return null
  // Mélange fixe : les couleurs ne se suivent pas, le dessin ne bouge jamais.
  const melange = toutes.map((c, i) => [((i * 7 + 3) % toutes.length) + i / 100, c] as const).sort((p, q) => p[0] - q[0])
  const parRang = Math.min(5, Math.max(3, Math.ceil(Math.sqrt(toutes.length))))
  const rangs = Math.ceil(toutes.length / parRang)
  const W = parRang * 32 + 44
  const H = rangs * 32 + 46
  let corps = `<path d="M${W / 2 - 22} 18C6 30 2 ${H * 0.55} 8 ${H - 14}Q10 ${H - 4} 24 ${H - 4}H${W - 24}Q${W - 10} ${H - 4} ${W - 8} ${H - 14}C${W - 2} ${H * 0.55} ${W - 6} 30 ${W / 2 + 22} 18Z" fill="${teinte(JAUNE, 28)}" stroke="${INK}" stroke-width="2.5"/><path d="M${W / 2 - 24} 4L${W / 2 - 18} 18H${W / 2 + 18}L${W / 2 + 24} 4" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`
  melange.forEach(([, c], i) => {
    const rang = Math.floor(i / parRang)
    const dansRang = Math.min(parRang, toutes.length - rang * parRang)
    corps += cercle(W / 2 + ((i % parRang) - (dansRang - 1) / 2) * 32, H - 24 - rang * 32, 13, c, { e: 2 })
  })
  return svg(W, H, corps, 'Un sac de boules')
}

function roue(args: string): string | null {
  const b = boules(args)
  if (!b) return null
  const parts = b.flatMap((x) => Array.from({ length: x.n }, () => x.c))
  if (parts.length < 2 || parts.length > 12) return null
  const c = 66
  let corps = ''
  parts.forEach((couleur, i) => {
    const a = (i / parts.length) * 2 * Math.PI - Math.PI / 2
    const z = ((i + 1) / parts.length) * 2 * Math.PI - Math.PI / 2
    corps += `<path d="M${c} ${c + 8}L${r1(c + 56 * Math.cos(a))} ${r1(c + 8 + 56 * Math.sin(a))}A56 56 0 0 1 ${r1(c + 56 * Math.cos(z))} ${r1(c + 8 + 56 * Math.sin(z))}Z" fill="${couleur}" stroke="${INK}" stroke-width="2"/>`
  })
  corps += cercle(c, c + 8, 7, PAPIER, { e: 2 }) + poly([[c - 9, 2], [c + 9, 2], [c, 22]], INK)
  return svg(132, 134, corps, 'Une roue de loterie')
}

// ------------------------------------------------------------------ français

const ETIQUETTES: [RegExp, string][] = [
  [/^sujet|^gs$|^nom|^gn$/i, VIOLET],
  [/^verbe|^v$/i, CORAIL],
  [/^co[di]?$|complément d.objet|^compl/i, VERT],
  [/^cc|circonstanciel|^temps|^lieu|^adverbe/i, BLEU],
  [/^attribut|^adj|^épithète/i, ORANGE],
]
const couleurEtiquette = (e: string) => ETIQUETTES.find(([re]) => re.test(e))?.[1] ?? JAUNE

function phrase(args: string): string | null {
  if (!/\[[^\]|]+\|[^\]|]+\]/.test(args)) return null
  if ((args.match(/\[/g) ?? []).length !== (args.match(/\[[^\]|]+\|[^\]|]+\]/g) ?? []).length) return null
  const dedans = args
    .split(/(\[[^\]]+\])/)
    .filter((s) => s.trim())
    .map((s) => {
      const m = /^\[([^\]|]+)\|([^\]|]+)\]$/.exec(s)
      if (!m) return `<span style="padding-top:4px">${echappe(s.trim())}</span>`
      const c = couleurEtiquette(m[2].trim())
      return `<span style="display:inline-flex;flex-direction:column;align-items:center"><span style="padding:3px 9px;border-radius:10px;background:${teinte(c, 22)};border-bottom:4px solid ${c}">${echappe(m[1].trim())}</span><span style="font-size:13px;font-weight:700;line-height:1.5;color:color-mix(in oklch, ${c} 70%, var(--foreground))">${echappe(m[2].trim())}</span></span>`
    })
    .join(' ')
  return `<span style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 8px;font-size:20px;font-weight:700;line-height:1.35">${dedans}</span>`
}

function mot(args: string): string | null {
  const mots = liste(args)
  if (mots.length === 0 || mots.length > 8) return null
  const un = (s: string) =>
    echappe(s).replace(/\[([^\]]+)\]|\(([^)]+)\)/g, (_, vif: string | undefined, muet: string | undefined) =>
      vif !== undefined
        ? `<span style="color:${VIOLET};background:${teinte(VIOLET, 16)};border-radius:6px;padding:0 2px">${vif}</span>`
        : `<span style="color:${GRIS};text-decoration:underline dotted">${muet}</span>`
    )
  return `<span style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 22px;font-size:26px;font-weight:800;line-height:1.35">${mots.map((s) => `<span>${un(s)}</span>`).join('')}</span>`
}

function syllabes(args: string): string | null {
  const mots = liste(args)
  if (mots.length === 0 || mots.length > 6) return null
  const c = [VIOLET, CORAIL, BLEU, VERT]
  return `<span style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px 22px;font-size:24px;font-weight:800;line-height:1.3">${mots
    .map((s) => `<span style="display:inline-flex;gap:3px">${s.split('-').map((p, i) => `<span style="padding:2px 7px;border-radius:9px;background:${teinte(c[i % 4], 22)};border-bottom:3px solid ${c[i % 4]}">${echappe(p.trim())}</span>`).join('')}</span>`)
    .join('')}</span>`
}

/**
 * Une image à nommer (« image lapin »), ou deux à quatre images A, B, C, D ;
 * « image sapin ; lapin : lapin » écrit en plus le mot à lire au-dessus.
 */
function image(args: string): string | null {
  const [gauche, motALire, trop] = args.split(':').map((s) => s.trim())
  const noms = liste(gauche)
  if (trop !== undefined || motALire === '' || noms.length < 1 || noms.length > 4) return null
  if (noms.some((n) => !(OBJETS as readonly string[]).includes(n))) return null
  const t = noms.length === 1 ? 104 : noms.length === 4 ? 60 : 76
  const une = (n: string, i: number) =>
    `<span style="display:flex;flex:0 1 auto;width:${t}px;min-width:0;flex-direction:column;align-items:center;gap:4px"><img src="/images/primaire/objets/${n}.webp" alt="" width="${t}" height="${t}" style="width:100%;height:auto;aspect-ratio:1;object-fit:contain">${noms.length > 1 ? `<span style="font-size:16px;font-weight:800;line-height:1.2">${'ABCD'[i]}</span>` : ''}</span>`
  const aLire = motALire
    ? `<span style="font-size:30px;font-weight:800;line-height:1.2">${echappe(motALire)}</span>`
    : ''
  return `<span style="display:flex;flex-direction:column;align-items:center;gap:10px">${aLire}<span role="img" aria-label="${noms.length > 1 ? 'Des images' : 'Une image'}" style="display:flex;max-width:100%;justify-content:center;gap:${noms.length === 4 ? 12 : 16}px">${noms.map(une).join('')}</span></span>`
}

/** Un petit texte à lire SEUL (la voix ne dit pas les figures) ; « / » va à la ligne. */
function texteALire(args: string): string | null {
  const lignes = args.split('/').map((s) => s.trim()).filter(Boolean)
  if (lignes.length < 1 || lignes.length > 8 || args.length > 420) return null
  return `<span style="display:block;width:100%;text-align:left;font-size:21px;font-weight:600;line-height:1.5">${lignes.map((l) => `<span style="display:block">${echappe(l)}</span>`).join('')}</span>`
}

/** La famille d'un mot : le radical souligné dans chacun de ses cousins. */
function famille(args: string): string | null {
  const [radical, reste] = args.split(':').map((s) => s.trim())
  const mots = liste(reste ?? '')
  if (!radical || mots.length < 2 || mots.length > 8) return null
  const un = (s: string) => {
    const i = s.toLowerCase().indexOf(radical.toLowerCase())
    if (i < 0) return echappe(s)
    return `${echappe(s.slice(0, i))}<span style="color:${VIOLET}">${echappe(s.slice(i, i + radical.length))}</span>${echappe(s.slice(i + radical.length))}`
  }
  return `<span style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;font-size:19px;font-weight:800">${mots.map((s) => `<span style="padding:5px 13px;border-radius:999px;background:var(--card);border:2px solid ${teinte(VIOLET, 45)}">${un(s)}</span>`).join('')}</span>`
}

// --------------------------------------------- le monde (histoire, géo, sciences)

/** Les cartes : public/images/primaire/cartes/<nom>.webp (scripts/primaire-cartes.mjs). */
export const CARTES = [
  'monde',
  'monde-muet',
  'monde-oceans',
  'monde-afrique',
  'monde-amerique',
  'monde-asie',
  'monde-europe',
  'monde-oceanie',
  'monde-atlantique',
  'monde-pacifique',
  'monde-indien',
  'monde-france',
  'monde-climats',
  'monde-villes',
  'monde-colomb',
  'monde-triangle',
  'france-fleuves',
  'france-seine',
  'france-loire',
  'france-garonne',
  'france-rhone',
  'france-rhin',
  'france-reliefs',
  'france-villes',
  'france-regions',
  'france-mers',
  'europe-ue',
  'europe-france',
] as const

function carte(args: string): string | null {
  if (!(CARTES as readonly string[]).includes(args)) return null
  return `<img src="/images/primaire/cartes/${args}.webp" alt="Une carte" style="display:block;width:100%;max-width:${args.startsWith('france') ? 320 : 440}px;height:auto;margin:0 auto;border-radius:14px">`
}

/** La frise : « 1492 = Colomb en Amérique ; 1789 = La Révolution », de haut en bas. */
function frise(args: string): string | null {
  const cases = liste(args).map((s) => /^(.+?)\s*=\s*(.+)$/.exec(s))
  if (cases.length < 2 || cases.length > 7 || cases.some((m) => !m)) return null
  const teintes = [VIOLET, ORANGE, BLEU, VERT, CORAIL, JAUNE, GRIS]
  const un = (m: RegExpExecArray, i: number) =>
    `<span style="display:grid;grid-template-columns:96px 18px 1fr;align-items:stretch;gap:0 10px"><span style="text-align:right;font-size:15px;font-weight:800;line-height:1.25;padding:9px 0">${echappe(m[1])}</span><span style="position:relative;display:block;background:${teinte(teintes[i], 45)};border-radius:${i === 0 ? '9px 9px' : '0 0'} ${i === cases.length - 1 ? '9px 9px' : '0 0'}"><span style="position:absolute;left:1px;top:11px;width:16px;height:16px;border-radius:999px;background:${teintes[i]};border:2.5px solid ${INK};box-sizing:border-box"></span></span><span style="text-align:left;font-size:17px;font-weight:700;line-height:1.3;padding:8px 0">${echappe(m[2])}</span></span>`
  return `<span role="img" aria-label="Une frise" style="display:inline-grid;max-width:100%">${cases.map((m, i) => un(m!, i)).join('')}</span>`
}

/** Le cycle : « œuf ; chenille ; chrysalide ; papillon », en rond avec des flèches. */
function cycle(args: string): string | null {
  const mots = liste(args)
  if (mots.length < 3 || mots.length > 6 || mots.some((m) => m.length > 18)) return null
  const teintes = [VIOLET, ORANGE, BLEU, VERT, CORAIL, JAUNE]
  const W = 330
  const H = mots.length > 4 ? 270 : 230
  const [cx, cy, rx, ry] = [W / 2, H / 2, W / 2 - 66, H / 2 - 26]
  const a = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / mots.length
  const pt = (t: number) => [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry] as const
  let corps = ''
  mots.forEach((_, i) => {
    // La flèche, au milieu entre deux étapes.
    const milieu = (a(i) + a(i + 1)) / 2
    const [x, y] = pt(milieu)
    const [x2, y2] = pt(milieu + 0.06)
    const deg = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI
    corps += `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(deg)})"><path d="M-15 0H8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M5 -8L17 0L5 8Z" fill="${INK}"/></g>`
  })
  mots.forEach((m, i) => {
    const [x, y] = pt(a(i))
    const l = Math.max(64, m.length * 8.4 + 22)
    corps += rect(x - l / 2, y - 18, l, 36, teinte(teintes[i], 35), { rx: 18, e: 2.5 }) + texte(x, y + 5.5, m, { taille: 15 })
  })
  return svg(W, H, corps, 'Un cycle')
}

/** La chaîne alimentaire : « herbe → lapin → renard » ; la flèche veut dire « est mangé par ». */
function chaine(args: string): string | null {
  const mots = args.split('→').map((s) => s.trim()).filter(Boolean)
  if (mots.length < 2 || mots.length > 5) return null
  const teintes = [VERT, ORANGE, CORAIL, VIOLET, BLEU]
  const dedans = mots
    .map((m, i) => `${i ? `<span style="font-size:22px;font-weight:800;line-height:1">→</span>` : ''}<span style="padding:6px 14px;border-radius:999px;background:${teinte(teintes[i], 28)};border:2.5px solid ${INK};font-size:17px;font-weight:800">${echappe(m)}</span>`)
    .join('')
  return `<span style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px">${dedans}</span>`
}

/** Le circuit : « fermé » (la lampe brille) ou « ouvert » (l'interrupteur coupe). */
function circuit(args: string): string | null {
  if (args !== 'fermé' && args !== 'ouvert') return null
  const brille = args === 'fermé'
  const fil = (d: string) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`
  const rayons = brille
    ? [0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<line x1="0" y1="-32" x2="0" y2="-44" stroke="${JAUNE}" stroke-width="5" stroke-linecap="round" transform="translate(150 46) rotate(${d})"/>`).join('')
    : ''
  const corps =
    fil('M124 46H30V150H104') +
    fil('M176 46H270V150H244') +
    fil('M196 150H180') +
    rayons +
    cercle(150, 46, 26, brille ? JAUNE : PAPIER, { e: 4 }) +
    ligne(132, 28, 168, 64, INK, 3) +
    ligne(168, 28, 132, 64, INK, 3) +
    // la pile
    rect(104, 132, 76, 36, teinte(CORAIL, 70), { rx: 6, e: 4 }) +
    rect(104, 132, 26, 36, NOIR, { rx: 6, e: 4 }) +
    texte(117, 156, '−', { taille: 20, couleur: PAPIER }) +
    texte(160, 157, '+', { taille: 20 }) +
    // l'interrupteur
    cercle(198, 150, 6, INK) +
    cercle(242, 150, 6, INK) +
    (brille ? ligne(198, 150, 242, 150, VERT, 6) : ligne(198, 150, 234, 122, CORAIL, 6)) +
    texte(150, 100, 'lampe', { taille: 14 }) +
    texte(142, 190, 'pile', { taille: 14 }) +
    texte(222, 190, 'interrupteur', { taille: 14 })
  return svg(300, 200, corps, 'Un circuit électrique')
}

/** Un thermomètre (ou plusieurs) : « 20 », « -5 ; 37 », en degrés. */
function thermometre(args: string): string | null {
  const t = liste(args).map((s) => Number(s.replace('−', '-')))
  if (t.length < 1 || t.length > 3 || t.some((x) => !Number.isFinite(x) || x < -20 || x > 50)) return null
  const Y = (v: number) => 180 - ((v + 20) / 70) * 160
  return rangee(
    t.map((v) => {
      let corps = rect(36, 10, 22, 190, PAPIER, { rx: 11, e: 3 }) + cercle(47, 206, 17, CORAIL, { e: 3 })
      corps += `<rect x="41" y="${r1(Y(v))}" width="12" height="${r1(200 - Y(v))}" fill="${CORAIL}"/>`
      for (let d = -20; d <= 50; d += 5) {
        const gros = d % 10 === 0
        corps += ligne(62, Y(d), gros ? 72 : 67, Y(d), INK, 2)
        if (gros) corps += texte(76, Y(d) + 5, ecrireNombre(d), { taille: 14, ancre: 'start' })
      }
      return { w: 112, h: 226, corps: corps + texte(14, 24, '°C', { taille: 14 }) }
    }),
    'Un thermomètre',
  )
}

/** Les drapeaux simples : trois bandes, à la verticale (v) ou couchées (h). */
const DRAPEAUX: Record<string, readonly ['v' | 'h', string, string, string]> = {
  France: ['v', BLEU, PAPIER, CORAIL],
  Italie: ['v', VERT, PAPIER, CORAIL],
  Irlande: ['v', VERT, PAPIER, ORANGE],
  Belgique: ['v', NOIR, JAUNE, CORAIL],
  Allemagne: ['h', NOIR, CORAIL, JAUNE],
  'Pays-Bas': ['h', CORAIL, PAPIER, BLEU],
}

function drapeau(args: string): string | null {
  const noms = liste(args)
  if (noms.length < 1 || noms.length > 4) return null
  const v: { w: number; h: number; corps: string }[] = []
  for (const n of noms) {
    const [w, h] = noms.length > 2 ? [72, 48] : [108, 72]
    let corps = ''
    if (n === 'Europe') {
      corps = rect(1.5, 1.5, w, h, 'oklch(0.45 0.19 265)', { rx: 4, e: 3 })
      for (let i = 0; i < 12; i++) {
        const t = (i * Math.PI) / 6
        const [x, y] = [w / 2 + 1.5 + Math.cos(t) * h * 0.32, h / 2 + 1.5 + Math.sin(t) * h * 0.32]
        const pts = Array.from({ length: 10 }, (_, k) => {
          const r = h * (k % 2 ? 0.025 : 0.062)
          const b = -Math.PI / 2 + (k * Math.PI) / 5
          return [x + Math.cos(b) * r, y + Math.sin(b) * r] as const
        })
        corps += poly(pts, JAUNE, { trait: 'none', e: 0 })
      }
    } else if (n === 'Royaume-Uni') {
      const [R, B] = ['oklch(0.55 0.21 25)', 'oklch(0.36 0.14 268)']
      const t = (x1: number, y1: number, x2: number, y2: number, c: string, e: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${e}"/>`
      corps =
        `<svg x="1.5" y="1.5" width="${w}" height="${h}" viewBox="0 0 108 72">` +
        `<rect width="108" height="72" fill="${B}"/>` +
        t(0, 0, 108, 72, 'white', 14) + t(108, 0, 0, 72, 'white', 14) + t(0, 0, 108, 72, R, 5) + t(108, 0, 0, 72, R, 5) +
        t(54, 0, 54, 72, 'white', 24) + t(0, 36, 108, 36, 'white', 24) + t(54, 0, 54, 72, R, 14) + t(0, 36, 108, 36, R, 14) +
        '</svg>' +
        rect(1.5, 1.5, w, h, 'none', { rx: 4, e: 3 })
    } else {
      const d = DRAPEAUX[n]
      if (!d) return null
      for (let i = 0; i < 3; i++)
        corps += d[0] === 'v' ? `<rect x="${r1(1.5 + (w / 3) * i)}" y="1.5" width="${r1(w / 3 + 0.4)}" height="${h}" fill="${d[i + 1]}"/>` : `<rect x="1.5" y="${r1(1.5 + (h / 3) * i)}" width="${w}" height="${r1(h / 3 + 0.4)}" fill="${d[i + 1]}"/>`
      corps += rect(1.5, 1.5, w, h, 'none', { rx: 4, e: 3 })
    }
    v.push({ w: w + 3, h: h + 3, corps })
  }
  return rangee(v, noms.length > 1 ? 'Des drapeaux' : 'Un drapeau')
}

// ------------------------------------------------- les planches (sciences, histoire)
// Un dessin légendé, comme dans un manuel : `% planche volcan`. Cerne épais et
// volumes brillants, la famille des objets peints.

const CIEL = 'oklch(0.9 0.05 235)'
const NUIT = 'oklch(0.3 0.09 285)'
const MER = 'oklch(0.66 0.13 240)'
const TERRE = 'oklch(0.62 0.07 60)'
const HERBE = 'oklch(0.74 0.15 145)'
const ROCHE = 'oklch(0.68 0.03 60)'
const PEAU = 'oklch(0.9 0.05 65)'
const BLANC = 'oklch(0.99 0 0)'
// Sur ces fonds peints, le cerne reste prune, même en thème sombre.
const PRUNE = 'oklch(0.3 0.07 290)'

const trace = (d: string, fond = 'none', e = 3, trait = PRUNE, extra = '') =>
  `<path d="${d}" fill="${fond}" stroke="${trait}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`

/** Un tuyau : un trait épais cerné. */
const tuyau = (d: string, couleur: string, e: number, cerne = 3) =>
  trace(d, 'none', e + cerne * 2) + trace(d, 'none', e, couleur)

const eclat = (d: string) => `<path d="${d}" fill="${BLANC}" opacity=".55"/>`

function fleche(x1: number, y1: number, x2: number, y2: number, c: string, e = 5): string {
  const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return `${ligne(x1, y1, x2, y2, c, e)}<path d="M-2 -9L13 0L-2 9Z" fill="${c}" transform="translate(${x2} ${y2}) rotate(${r1(deg)})"/>`
}

/** Une étiquette reliée à ce qu'elle nomme : le point, le fil, la pastille blanche. */
function nomme(x: number, y: number, mot: string, px: number, py: number): string {
  const l = mot.length * 7.4 + 18
  return (
    ligne(x, y, px, py, PRUNE, 2) +
    cercle(px, py, 4, BLANC, { trait: PRUNE, e: 2.5 }) +
    rect(x - l / 2, y - 12, l, 24, BLANC, { rx: 12, trait: PRUNE, e: 2 }) +
    texte(x, y + 4.8, mot, { taille: 13.5, couleur: PRUNE })
  )
}

const soleilDe = (x: number, y: number, r: number) =>
  [0, 45, 90, 135, 180, 225, 270, 315]
    .map((d) => `<line x1="0" y1="${-r - 6}" x2="0" y2="${-r - 15}" stroke="${JAUNE}" stroke-width="5" stroke-linecap="round" transform="translate(${x} ${y}) rotate(${d})"/>`)
    .join('') +
  cercle(x, y, r, JAUNE, { trait: PRUNE, e: 3 }) +
  `<ellipse cx="${x - r * 0.35}" cy="${y - r * 0.4}" rx="${r1(r * 0.28)}" ry="${r1(r * 0.17)}" fill="${BLANC}" opacity=".6"/>`

const nuageDe = (x: number, y: number, s: number, fond = BLANC) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${trace('M-34 16C-50 16-52-6-36-8C-36-26-10-32-2-18C10-30 34-22 30-4C46-4 48 16 32 16Z', fond)}</g>`

const decor = (w: number, h: number, fond: string) => rect(1.5, 1.5, w - 3, h - 3, fond, { rx: 16, trait: 'none', e: 0 })

/** La Terre vue de loin : l'océan, deux continents. */
const terreDe = (x: number, y: number, r: number) =>
  cercle(x, y, r, MER, { trait: PRUNE, e: 3 }) +
  `<g transform="translate(${x} ${y}) scale(${r / 20})"><path d="M-12-9C-6-15 2-14 3-9C4-4-3-4-3 1C-3 6-9 4-11 0ZM5 1C10-2 15 2 13 7C11 12 6 13 5 9Z" fill="${HERBE}"/></g>`

const PLANCHES: Record<string, { dit: string; w: number; h: number; corps: () => string }> = {
  'systeme-solaire': {
    dit: 'Le Soleil et les huit planètes',
    w: 360,
    h: 190,
    corps: () => {
      const planetes: [string, number, number, string, boolean][] = [
        ['Mercure', 84, 5, 'oklch(0.75 0.02 60)', true],
        ['Vénus', 108, 8, 'oklch(0.85 0.1 85)', false],
        ['Terre', 136, 9, MER, true],
        ['Mars', 161, 6.5, 'oklch(0.64 0.17 35)', false],
        ['Jupiter', 198, 21, 'oklch(0.78 0.08 65)', true],
        ['Saturne', 250, 15, 'oklch(0.86 0.09 90)', false],
        ['Uranus', 294, 12, 'oklch(0.83 0.08 200)', true],
        ['Neptune', 329, 12, 'oklch(0.6 0.16 260)', false],
      ]
      const etoiles = [[70, 25], [150, 18], [225, 150], [345, 30], [110, 165], [300, 165], [265, 22]]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${BLANC}" opacity=".8"/>`)
        .join('')
      return (
        decor(360, 190, NUIT) +
        etoiles +
        `<path d="M1.5 38A58 58 0 0 1 1.5 152Z" fill="${JAUNE}"/>` +
        `<path d="M1.5 52A44 44 0 0 1 1.5 138Z" fill="${ORANGE}" opacity=".45"/>` +
        texte(24, 99, 'Soleil', { taille: 13, couleur: PRUNE }) +
        planetes
          .map(([nom, x, r, c, haut]) => {
            const y = haut ? 46 : 148
            const anneau = nom === 'Saturne' ? `<ellipse cx="${x}" cy="95" rx="26" ry="7" fill="none" stroke="oklch(0.8 0.06 80)" stroke-width="4" transform="rotate(-18 ${x} 95)"/>` : ''
            const bandes = nom === 'Jupiter' ? `<path d="M${x - 20} 90H${x + 20}M${x - 19} 101H${x + 19}" stroke="oklch(0.66 0.1 50)" stroke-width="4"/>` : ''
            return (
              ligne(x, haut ? y + 5 : y - 13, x, haut ? 95 - r : 95 + r, 'oklch(0.75 0.06 285)', 1.2) +
              cercle(x, 95, r, c, { trait: BLANC, e: 1.2 }) +
              bandes +
              anneau +
              `<circle cx="${r1(x - r * 0.35)}" cy="${r1(95 - r * 0.35)}" r="${r1(r * 0.22)}" fill="${BLANC}" opacity=".7"/>` +
              texte(x, y, nom, { taille: 12.5, couleur: BLANC })
            )
          })
          .join('') +
        texte(200, 180, 'Les distances ne sont pas les vraies.', { taille: 10.5, couleur: 'oklch(0.82 0.05 285)' })
      )
    },
  },
  saisons: {
    dit: 'La Terre autour du Soleil, aux quatre saisons',
    w: 360,
    h: 250,
    corps: () => {
      const lieux: [string, number, number, number, number][] = [
        ['été', 52, 118, 52, 164],
        ['automne', 180, 196, 180, 240],
        ['hiver', 308, 118, 308, 164],
        ['printemps', 180, 44, 180, 17],
      ]
      return (
        decor(360, 250, NUIT) +
        `<ellipse cx="180" cy="120" rx="128" ry="76" fill="none" stroke="oklch(0.7 0.08 285)" stroke-width="2.5" stroke-dasharray="6 7"/>` +
        soleilDe(180, 120, 27) +
        fleche(86, 171, 92, 175, BLANC, 3) +
        fleche(268, 175, 274, 171, BLANC, 3) +
        fleche(274, 69, 268, 65, BLANC, 3) +
        fleche(92, 65, 86, 69, BLANC, 3) +
        lieux
          .map(([nom, x, y, tx, ty]) => {
            const angle = (Math.atan2(y - 120, x - 180) * 180) / Math.PI
            return (
              ligne(x - 11, y + 26, x + 11, y - 26, BLANC, 2.5) +
              terreDe(x, y, 19) +
              `<path d="M0 -19A19 19 0 0 1 0 19Z" fill="${NUIT}" opacity=".62" transform="translate(${x} ${y}) rotate(${r1(angle)})"/>` +
              texte(tx, ty, nom, { taille: 15, couleur: BLANC })
            )
          })
          .join('')
      )
    },
  },
  'jour-nuit': {
    dit: 'Le Soleil éclaire une moitié de la Terre',
    w: 340,
    h: 190,
    corps: () =>
      decor(340, 190, NUIT) +
      [[300, 30], [320, 150], [150, 20], [110, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${BLANC}"/>`).join('') +
      soleilDe(52, 95, 30) +
      [62, 95, 128].map((y) => fleche(108, y, 140, y, JAUNE, 4)).join('') +
      terreDe(232, 95, 60) +
      `<path d="M232 35A60 60 0 0 1 232 155Z" fill="${NUIT}" opacity=".72"/>` +
      cercle(232, 95, 60, 'none', { trait: PRUNE, e: 3 }) +
      texte(203, 100, 'jour', { taille: 18, couleur: BLANC }) +
      texte(262, 100, 'nuit', { taille: 18, couleur: BLANC }) +
      texte(52, 154, 'Soleil', { taille: 14, couleur: BLANC }) +
      texte(232, 178, 'Terre', { taille: 14, couleur: BLANC }) +
      trace('M208 24Q232 14 254 22', 'none', 3, BLANC) +
      `<path d="M0 -6L10 0L0 6Z" fill="${BLANC}" transform="translate(253 22) rotate(24)"/>`,
  },
  lune: {
    dit: 'Quatre phases de la Lune',
    w: 360,
    h: 150,
    corps: () => {
      const phases: [string, string, string][] = [
        ['nouvelle', 'Lune', ''],
        ['premier', 'quartier', 'M0 -30A30 30 0 0 1 0 30Z'],
        ['pleine', 'Lune', 'M0 -30A30 30 0 0 1 0 30A30 30 0 0 1 0 -30Z'],
        ['dernier', 'quartier', 'M0 -30A30 30 0 0 0 0 30Z'],
      ]
      return (
        decor(360, 150, NUIT) +
        phases
          .map(([a, b, d], i) => {
            const x = 50 + i * 87
            const crateres = i === 2 ? '<circle cx="-9" cy="-8" r="6"/><circle cx="10" cy="4" r="5"/><circle cx="-5" cy="14" r="3.5"/>' : i === 1 ? '<circle cx="11" cy="4" r="5"/>' : i === 3 ? '<circle cx="-11" cy="-8" r="6"/>' : ''
            return (
              `<g transform="translate(${x} 56)">${cercle(0, 0, 30, 'oklch(0.22 0.05 285)', { trait: 'oklch(0.62 0.06 285)', e: 2 })}${d ? `<path d="${d}" fill="oklch(0.95 0.04 95)"/>` : ''}<g fill="oklch(0.84 0.04 95)">${crateres}</g></g>` +
              texte(x, 112, a, { taille: 14, couleur: BLANC }) +
              texte(x, 130, b, { taille: 14, couleur: BLANC })
            )
          })
          .join('') +
        [0, 1, 2].map((i) => fleche(88 + i * 87, 56, 92 + i * 87, 56, 'oklch(0.75 0.08 285)', 3)).join('')
      )
    },
  },
  ombre: {
    dit: 'Une lampe éclaire une balle, son ombre se forme sur le mur',
    w: 340,
    h: 180,
    corps: () =>
      decor(340, 180, 'oklch(0.42 0.06 285)') +
      `<polygon points="46,85 300,4 300,166" fill="${JAUNE}" opacity=".4"/>` +
      `<polygon points="164,60 300,30 300,140 164,110" fill="oklch(0.42 0.06 285)"/>` +
      rect(300, 4, 18, 168, 'oklch(0.94 0.03 90)', { trait: PRUNE, e: 3 }) +
      rect(300, 30, 18, 110, 'oklch(0.45 0.04 285)', { trait: PRUNE, e: 3 }) +
      soleilDe(38, 85, 17) +
      cercle(168, 85, 26, CORAIL, { trait: PRUNE, e: 3.5 }) +
      `<ellipse cx="158" cy="73" rx="8" ry="5" fill="${BLANC}" opacity=".7"/>` +
      texte(48, 140, 'lumière', { taille: 14, couleur: BLANC }) +
      texte(160, 136, 'objet opaque', { taille: 14, couleur: BLANC }) +
      nomme(246, 85, 'ombre', 303, 85),
  },
  volcan: {
    dit: 'Un volcan coupé en deux',
    w: 340,
    h: 270,
    corps: () =>
      decor(340, 270, CIEL) +
      nuageDe(158, 44, 1.25, 'oklch(0.7 0.02 280)') +
      nuageDe(196, 30, 0.8, 'oklch(0.78 0.02 280)') +
      `<path d="M1.5 178H338.5V252Q338.5 268.5 322 268.5H18Q1.5 268.5 1.5 252Z" fill="${TERRE}"/>` +
      trace('M22 180L140 84Q170 92 200 84L318 180Z', ROCHE, 3.5) +
      trace('M52 180L150 96M288 180L190 96', 'none', 2, 'oklch(0.55 0.03 60)') +
      `<ellipse cx="170" cy="234" rx="82" ry="25" fill="oklch(0.66 0.21 38)" stroke="${PRUNE}" stroke-width="3.5"/>` +
      trace('M158 214L162 86H178L182 214Z', 'oklch(0.66 0.21 38)', 3) +
      `<path d="M158 208H182L184 222H156Z" fill="oklch(0.66 0.21 38)"/>` +
      trace('M160 88Q170 78 182 86Q196 92 206 108Q216 124 232 132Q240 142 226 142Q206 136 196 118Q188 104 176 100Q164 98 160 88Z', 'oklch(0.66 0.21 38)', 3) +
      eclat('M120 228Q140 216 160 220Q140 224 124 234Z') +
      [[150, 70], [186, 62], [168, 58]].map(([x, y]) => cercle(x, y, 4.5, 'oklch(0.66 0.21 38)', { trait: PRUNE, e: 2 })).join('') +
      nomme(262, 40, 'cendres', 206, 36) +
      nomme(76, 72, 'cratère', 152, 88) +
      nomme(290, 108, 'lave', 222, 130) +
      nomme(62, 148, 'cheminée', 168, 152) +
      nomme(282, 248, 'magma', 212, 236),
  },
  digestion: {
    dit: 'Le trajet des aliments dans le corps',
    w: 350,
    h: 310,
    corps: () =>
      trace('M158 78V90C112 96 96 116 96 148V306H254V148C254 116 238 96 192 90V78Z', PEAU, 3.5) +
      cercle(175, 46, 38, PEAU, { trait: PRUNE, e: 3.5 }) +
      `<circle cx="162" cy="40" r="3.6" fill="${PRUNE}"/><circle cx="188" cy="40" r="3.6" fill="${PRUNE}"/>` +
      tuyau('M175 64V146', 'oklch(0.76 0.12 20)', 8) +
      trace('M162 58Q175 72 188 58Q175 54 162 58Z', CORAIL, 3) +
      tuyau('M140 272V214H210V272Q210 280 200 280H176V300', 'oklch(0.72 0.1 310)', 14) +
      tuyau('M190 190Q160 196 156 226H192Q200 226 200 233Q200 240 192 240H160Q152 240 152 247Q152 254 160 254H186Q176 268 152 266', 'oklch(0.82 0.11 60)', 6, 2.5) +
      trace('M170 140C170 130 186 128 198 138C218 156 212 190 186 194C172 196 164 188 156 194C154 182 166 178 174 172C180 166 170 152 170 140Z', 'oklch(0.72 0.15 15)', 3) +
      eclat('M194 146Q206 156 204 172Q198 158 190 150Z') +
      nomme(64, 62, 'bouche', 170, 61) +
      nomme(294, 112, 'œsophage', 177, 112) +
      nomme(298, 166, 'estomac', 200, 164) +
      nomme(62, 236, 'gros intestin', 140, 236) +
      nomme(286, 234, 'intestin grêle', 190, 240),
  },
  circulation: {
    dit: 'Le sang va des poumons au cœur, puis aux muscles, et revient',
    w: 330,
    h: 330,
    corps: () => {
      const rouge = 'oklch(0.62 0.21 22)'
      const bleu = 'oklch(0.55 0.15 255)'
      return (
        tuyau('M112 262H62Q40 262 40 240V182Q40 160 62 160H140', bleu, 9) +
        tuyau('M190 160H268Q290 160 290 182V240Q290 262 268 262H218', rouge, 9) +
        tuyau('M150 146Q118 138 112 96', bleu, 9) +
        tuyau('M218 96Q212 138 180 146', rouge, 9) +
        trace('M150 34C118 20 92 62 92 98C92 116 118 112 148 102C154 84 154 56 150 34Z', 'oklch(0.85 0.08 10)', 3.5) +
        trace('M180 34C212 20 238 62 238 98C238 116 212 112 182 102C176 84 176 56 180 34Z', 'oklch(0.85 0.08 10)', 3.5) +
        tuyau('M165 8V34M165 34L154 48M165 34L176 48', 'oklch(0.9 0.03 230)', 6, 2.5) +
        trace('M165 200C120 172 128 132 152 136Q162 138 165 148Q168 138 178 136C202 132 210 172 165 200Z', CORAIL, 3.5) +
        eclat('M140 150Q144 142 152 142Q144 150 144 160Z') +
        rect(106, 236, 118, 52, 'oklch(0.86 0.07 40)', { rx: 16, trait: PRUNE, e: 3.5 }) +
        texte(165, 268, 'muscles', { taille: 16, couleur: PRUNE }) +
        texte(165, 172, 'cœur', { taille: 14, couleur: BLANC }) +
        texte(122, 82, 'poumon', { taille: 13, couleur: PRUNE }) +
        texte(208, 82, 'poumon', { taille: 13, couleur: PRUNE }) +
        [[40, 206, -90, bleu], [290, 216, 90, rouge]]
          .map(([x, y, d, c]) => `<path d="M-9 -10L11 0L-9 10Z" fill="${BLANC}" stroke="${c}" stroke-width="2" transform="translate(${x} ${y}) rotate(${d})"/>`)
          .join('') +
        cercle(28, 316, 7, rouge, { trait: PRUNE, e: 2 }) +
        texte(42, 321, 'riche en oxygène', { taille: 14, ancre: 'start' }) +
        cercle(192, 316, 7, bleu, { trait: PRUNE, e: 2 }) +
        texte(206, 321, 'riche en CO₂', { taille: 14, ancre: 'start' })
      )
    },
  },
  plante: {
    dit: 'Les parties d’une plante',
    w: 320,
    h: 290,
    corps: () =>
      decor(320, 290, CIEL) +
      `<path d="M1.5 196H318.5V272Q318.5 288.5 302 288.5H18Q1.5 288.5 1.5 272Z" fill="${TERRE}"/>` +
      `<path d="M1.5 190Q80 182 160 190T318.5 190V202H1.5Z" fill="${HERBE}"/>` +
      ['M160 196V268', 'M160 210Q140 224 128 252', 'M160 210Q180 224 192 252', 'M150 222Q126 228 104 226', 'M170 222Q194 228 216 226'].map((d) => tuyau(d, 'oklch(0.9 0.05 80)', 4, 2)).join('') +
      tuyau('M160 198V92', 'oklch(0.66 0.16 145)', 8) +
      trace('M160 168C132 172 106 158 98 132C128 128 152 142 160 168Z', 'oklch(0.72 0.17 145)', 3) +
      trace('M160 146C188 150 214 136 222 110C192 106 168 120 160 146Z', 'oklch(0.72 0.17 145)', 3) +
      [0, 60, 120, 180, 240, 300].map((d) => `<g transform="translate(160 66) rotate(${d})">${trace('M0 -10C-20 -20 -16 -46 0 -46C16 -46 20 -20 0 -10Z', CORAIL, 3)}</g>`).join('') +
      cercle(160, 66, 16, JAUNE, { trait: PRUNE, e: 3 }) +
      nomme(262, 44, 'fleur', 196, 56) +
      nomme(56, 100, 'feuille', 118, 140) +
      nomme(258, 176, 'tige', 163, 178) +
      nomme(266, 258, 'racines', 190, 248),
  },
  eau: {
    dit: 'Le cycle de l’eau dans la nature',
    w: 360,
    h: 240,
    corps: () =>
      decor(360, 240, CIEL) +
      soleilDe(318, 42, 20) +
      trace('M1.5 206V132L62 66L108 122L134 98L208 206Z', ROCHE, 3) +
      trace('M62 66L42 88L56 92L64 84L72 94L81 89Z', BLANC, 2.5) +
      `<path d="M1.5 196Q110 178 206 200V238.5H18Q1.5 238.5 1.5 222Z" fill="${HERBE}"/>` +
      trace('M96 128Q112 152 104 172Q100 192 150 200Q180 206 210 214', 'none', 11, MER) +
      `<path d="M186 206Q206 198 226 206T266 206T306 206T358.5 206V222Q358.5 238.5 342 238.5H186Q196 222 186 206Z" fill="${MER}"/>` +
      nuageDe(206, 52, 0.95) +
      nuageDe(84, 34, 0.9, 'oklch(0.82 0.02 260)') +
      [[60, 56], [78, 62], [96, 56], [112, 62]].map(([x, y]) => ligne(x, y, x - 5, y + 14, MER, 3.5)).join('') +
      fleche(290, 196, 266, 84, 'oklch(0.55 0.15 255)', 4) +
      fleche(160, 40, 136, 36, 'oklch(0.55 0.15 255)', 4) +
      nomme(306, 140, 'évaporation', 276, 152) +
      nomme(216, 92, 'nuage', 208, 58) +
      nomme(158, 96, 'pluie', 104, 68) +
      nomme(62, 218, 'rivière', 108, 186) +
      texte(300, 228, 'mer', { taille: 15, couleur: BLANC }),
  },
  chateau: {
    dit: 'Un château fort',
    w: 360,
    h: 250,
    corps: () => {
      const pierre = 'oklch(0.82 0.03 80)'
      const creneaux = (x: number, y: number, n: number, p: number) => Array.from({ length: n }, (_, i) => rect(x + i * p * 2, y - 11, p, 13, pierre, { trait: PRUNE, e: 2.5 })).join('')
      const tour = (x: number, y: number, w: number, h: number) =>
        rect(x, y, w, h, pierre, { trait: PRUNE, e: 3 }) +
        trace(`M${x - 6} ${y}L${x + w / 2} ${y - 38}L${x + w + 6} ${y}Z`, CORAIL, 3) +
        rect(x + w / 2 - 4, y + 18, 8, 20, PRUNE, { rx: 4, e: 0 })
      return (
        decor(360, 250, CIEL) +
        `<path d="M1.5 204H358.5V232Q358.5 248.5 342 248.5H18Q1.5 248.5 1.5 232Z" fill="${HERBE}"/>` +
        creneaux(150, 62, 4, 9) +
        rect(148, 62, 66, 100, pierre, { trait: PRUNE, e: 3 }) +
        [[166, 82], [190, 82], [178, 108]].map(([x, y]) => rect(x, y, 8, 17, PRUNE, { rx: 4, e: 0 })).join('') +
        trace('M181 50V24', 'none', 3) +
        trace('M181 24L204 31L181 39Z', VIOLET, 2.5) +
        creneaux(92, 134, 9, 10) +
        rect(86, 134, 190, 78, pierre, { trait: PRUNE, e: 3 }) +
        tour(56, 110, 44, 102) +
        tour(262, 110, 44, 102) +
        trace('M160 212V180Q181 152 202 180V212Z', PRUNE, 3) +
        rect(20, 208, 320, 26, MER, { rx: 13, trait: PRUNE, e: 3 }) +
        trace('M162 208H200L206 238H156Z', 'oklch(0.6 0.09 55)', 3) +
        trace('M160 218H203M158 228H205', 'none', 2) +
        nomme(284, 48, 'donjon', 210, 74) +
        nomme(46, 60, 'tour', 70, 92) +
        nomme(126, 176, 'rempart', 126, 152) +
        nomme(298, 190, 'pont-levis', 202, 222) +
        texte(80, 226, 'douves', { taille: 14, couleur: BLANC })
      )
    },
  },
  bras: {
    dit: 'Les os et le muscle du bras',
    w: 340,
    h: 220,
    corps: () => {
      const os = (d: string) => tuyau(d, 'oklch(0.97 0.02 90)', 13)
      return (
        tuyau('M40 60L150 160L262 62', PEAU, 66, 3.5) +
        cercle(270, 54, 28, PEAU, { trait: PRUNE, e: 3.5 }) +
        `<path d="M232 88L250 72L284 60L262 40Z" fill="${PEAU}"/>` +
        os('M34 56L142 152') +
        os('M158 152L250 70') +
        trace('M58 60C92 58 138 92 158 132C130 128 80 100 58 60Z', CORAIL, 3) +
        trace('M78 70Q112 84 138 114M72 66Q96 94 130 118', 'none', 2, 'oklch(0.5 0.15 20)') +
        cercle(150, 158, 12, JAUNE, { trait: PRUNE, e: 3 }) +
        nomme(176, 40, 'muscle', 112, 86) +
        nomme(52, 160, 'os', 74, 93) +
        nomme(220, 200, 'articulation', 152, 160)
      )
    },
  },
  relief: {
    dit: 'Une montagne, une plaine, un fleuve et la mer',
    w: 360,
    h: 220,
    corps: () =>
      decor(360, 220, CIEL) +
      soleilDe(320, 40, 18) +
      nuageDe(226, 40, 0.8) +
      trace('M1.5 160V108L66 34L112 96L136 72L196 160Z', ROCHE, 3) +
      trace('M66 34L44 60L58 64L66 56L76 68L86 61Z', BLANC, 2.5) +
      trace('M136 72L124 85L134 88L142 84L147 88Z', BLANC, 2.5) +
      `<path d="M1.5 150Q90 138 190 152T358.5 152V202Q358.5 218.5 342 218.5H18Q1.5 218.5 1.5 202Z" fill="${HERBE}"/>` +
      `<path d="M270 152Q290 148 310 152T358.5 152V202Q358.5 218.5 342 218.5H250Q276 190 270 152Z" fill="${MER}"/>` +
      trace('M108 96Q124 126 112 144Q104 166 168 170Q226 172 272 178', 'none', 10, MER) +
      nomme(112, 22, 'montagne', 76, 52) +
      nomme(62, 190, 'plaine', 62, 164) +
      nomme(178, 200, 'fleuve', 178, 171) +
      texte(316, 190, 'mer', { taille: 16, couleur: BLANC }),
  },
  visage: {
    dit: 'Un visage : les yeux sont au milieu de la tête',
    w: 320,
    h: 250,
    corps: () =>
      trace('M140 16C84 16 70 74 76 126C82 178 108 232 140 232C172 232 198 178 204 126C210 74 196 16 140 16Z', PEAU, 4) +
      trace('M74 108C62 100 58 124 66 142C70 150 78 150 80 142M206 108C218 100 222 124 214 142C210 150 202 150 200 142', PEAU, 4) +
      trace('M78 100C72 40 104 12 140 12C176 12 208 40 202 100C190 72 170 60 140 62C110 60 90 72 78 100Z', 'oklch(0.5 0.08 50)', 4) +
      `<path d="M60 124H222" stroke="${VIOLET}" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"/>` +
      [112, 168].map((x) => `<ellipse cx="${x}" cy="124" rx="14" ry="9" fill="${BLANC}" stroke="${PRUNE}" stroke-width="3"/><circle cx="${x}" cy="124" r="6" fill="${PRUNE}"/>`).join('') +
      trace('M98 104Q112 96 126 104M154 104Q168 96 182 104', 'none', 4) +
      trace('M140 138Q132 164 140 168Q146 169 148 166', 'none', 3) +
      trace('M112 188Q140 216 168 188Q140 198 112 188Z', CORAIL, 3) +
      nomme(268, 124, 'le milieu', 214, 124) +
      nomme(262, 60, 'les yeux', 174, 118) +
      nomme(262, 172, 'le nez', 146, 160) +
      nomme(262, 212, 'la bouche', 158, 197),
  },
  instruments: {
    dit: 'Une guitare, une flûte et un tambour',
    w: 360,
    h: 230,
    corps: () =>
      // la guitare : les cordes
      `<g transform="translate(64 96) rotate(18)">${rect(-7, -84, 14, 84, 'oklch(0.5 0.08 50)', { rx: 4, trait: PRUNE, e: 3 })}${rect(-11, -96, 22, 20, 'oklch(0.42 0.07 50)', { rx: 5, trait: PRUNE, e: 3 })}${trace('M0 -14C22 -18 30 4 22 18C40 30 40 74 0 74C-40 74 -40 30 -22 18C-30 4 -22 -18 0 -14Z', ORANGE, 3.5)}${cercle(0, 26, 11, PRUNE)}${[-4, 0, 4].map((x) => ligne(x, -84, x, 54, BLANC, 1.2)).join('')}${rect(-13, 52, 26, 7, PRUNE, { rx: 3, e: 0 })}${eclat('M-24 40Q-28 54 -18 62Q-24 50 -18 38Z')}</g>` +
      // la flûte : le vent
      `<g transform="translate(180 96) rotate(-24)">${rect(-9, -80, 18, 160, 'oklch(0.88 0.06 80)', { rx: 8, trait: PRUNE, e: 3.5 })}${trace('M-9 -80L-5 -98H5L9 -80Z', 'oklch(0.5 0.08 50)', 3)}${rect(-4, -62, 8, 7, PRUNE, { rx: 2, e: 0 })}${[-28, -8, 12, 32, 52].map((y) => cercle(0, y, 3.6, PRUNE)).join('')}${rect(-11, 62, 22, 18, 'oklch(0.5 0.08 50)', { rx: 6, trait: PRUNE, e: 3 })}</g>` +
      // le tambour : la percussion
      trace('M256 84V142C256 162 340 162 340 142V84', CORAIL, 3.5) +
      trace('M256 96L270 154L284 104L298 160L312 104L326 154L340 96', 'none', 3, JAUNE) +
      `<ellipse cx="298" cy="84" rx="42" ry="17" fill="${BLANC}" stroke="${PRUNE}" stroke-width="3.5"/>` +
      tuyau('M262 34L290 80', 'oklch(0.75 0.09 70)', 5, 2) +
      tuyau('M334 34L308 78', 'oklch(0.75 0.09 70)', 5, 2) +
      cercle(290, 80, 6, 'oklch(0.75 0.09 70)', { trait: PRUNE, e: 2.5 }) +
      cercle(308, 78, 6, 'oklch(0.75 0.09 70)', { trait: PRUNE, e: 2.5 }) +
      texte(64, 202, 'la guitare', { taille: 16 }) +
      texte(180, 202, 'la flûte', { taille: 16 }) +
      texte(298, 202, 'le tambour', { taille: 16 }) +
      texte(64, 222, 'je gratte', { taille: 14, couleur: VIOLET }) +
      texte(180, 222, 'je souffle', { taille: 14, couleur: VIOLET }) +
      texte(298, 222, 'je frappe', { taille: 14, couleur: VIOLET }),
  },
  orchestre: {
    dit: 'La place des familles dans l’orchestre',
    w: 360,
    h: 230,
    corps: () => {
      const arc = (r: number) => `M${180 - r} 190A${r} ${r} 0 0 1 ${180 + r} 190`
      const bande = (r: number, c: string) => tuyau(arc(r), c, 32, 2.5)
      return (
        bande(160, 'oklch(0.8 0.1 20)') +
        bande(122, 'oklch(0.85 0.13 85)') +
        bande(84, 'oklch(0.82 0.11 145)') +
        bande(46, 'oklch(0.8 0.09 300)') +
        texte(180, 35, 'percussions', { taille: 15, couleur: PRUNE }) +
        texte(180, 73, 'cuivres', { taille: 15, couleur: PRUNE }) +
        texte(180, 111, 'bois', { taille: 15, couleur: PRUNE }) +
        texte(180, 149, 'cordes', { taille: 15, couleur: PRUNE }) +
        cercle(180, 196, 13, VIOLET, { trait: PRUNE, e: 3 }) +
        ligne(188, 188, 202, 174, PRUNE, 3) +
        texte(180, 226, 'le chef', { taille: 14 })
      )
    },
  },
}

export const NOMS_DE_PLANCHES = Object.keys(PLANCHES)

function planche(args: string): string | null {
  if (!Object.hasOwn(PLANCHES, args)) return null
  const p = PLANCHES[args]
  return svg(p.w, p.h, p.corps(), p.dit)
}

/** La portée : « do mi sol » (avec les noms) ou « ? do mi sol » (à deviner). */
const NOTES = ['do', 'ré', 'mi', 'fa', 'sol', 'la', 'si', 'do2']
function portee(args: string): string | null {
  const muette = args.startsWith('?')
  const notes = args.replace(/^\?\s*/, '').split(/\s+/)
  if (notes.length < 1 || notes.length > 8 || notes.some((n) => !NOTES.includes(n))) return null
  const W = 92 + notes.length * 38
  const yDe = (n: string) => 84 - NOTES.indexOf(n) * 6
  let corps = ''
  for (let i = 0; i < 5; i++) corps += ligne(8, 24 + i * 12, W - 8, 24 + i * 12, INK, 1.6)
  // La clé de sol : elle s'enroule autour de la deuxième ligne, celle du sol.
  corps += trace('M42 60C36 60 34 54 38 50C44 44 54 50 52 60C50 70 34 70 30 60C26 46 48 38 48 20C48 10 40 10 39 20C38 34 46 62 46 80C46 90 34 90 34 82', 'none', 3, INK)
  notes.forEach((n, i) => {
    const x = 92 + i * 38
    const y = yDe(n)
    const haut = NOTES.indexOf(n) < 6
    if (n === 'do') corps += ligne(x - 13, y, x + 13, y, INK, 1.8)
    corps += `<ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="${VIOLET}" stroke="${INK}" stroke-width="1.5" transform="rotate(-18 ${x} ${y})"/>`
    corps += haut ? ligne(x + 7.5, y - 2, x + 7.5, y - 34, INK, 2.4) : ligne(x - 7.5, y + 2, x - 7.5, y + 34, INK, 2.4)
    if (!muette) corps += texte(x, 116, n === 'do2' ? 'do' : n, { taille: 15 })
  })
  return svg(W, muette ? 100 : 124, corps, 'Des notes sur une portée')
}

const FIGURES: Record<string, (args: string) => string | null> = {
  fraction,
  droite,
  blocs,
  boite,
  objets,
  numeration,
  horloge,
  monnaie,
  regle,
  balance,
  traits,
  file,
  verre,
  forme,
  solide,
  angle,
  droites,
  grille,
  scene,
  chemin,
  diagramme,
  courbe,
  schema,
  sac,
  roue,
  phrase,
  mot,
  syllabes,
  famille,
  image,
  texte: texteALire,
  carte,
  frise,
  cycle,
  chaine,
  circuit,
  thermometre,
  drapeau,
  planche,
  portee,
}

export const NOMS_DE_FIGURES = Object.keys(FIGURES)

/** « fraction disque 3/4 » → le HTML de la figure, ou `null` si c'est mal écrit. */
export function rendreFigure(source: string | null | undefined): string | null {
  const m = /^([a-z]+)\s+(.+)$/.exec((source ?? '').trim())
  if (!m || !Object.hasOwn(FIGURES, m[1])) return null
  return FIGURES[m[1]](m[2].trim())
}

/** Une ligne de cours `% horloge 3:30` → « horloge 3:30 », sinon `null`. */
export function ligneDeFigure(ligneDeCours: string): string | null {
  const m = /^%\s+(.+)$/.exec(ligneDeCours.trim())
  return m ? m[1].trim() : null
}
