// LES FICHES DE RÉVISION DU PRIMAIRE — écrites depuis les cours, sans rédaction.
//
//   node scripts/primaire-fiches.mjs              tous les modules du primaire
//   node scripts/primaire-fiches.mjs CM2          une classe
//
// Un cours du primaire tient sur une page (moins de 300 mots, des figures
// exactes) : la fiche EST le cours, rangé en cartes — « je retiens » en tête,
// une carte par partie, les pièges, trois questions pour se tester. Ce script
// écrit contenu/fiches/<classe>/<matière>.json (l'index) et un JSON par
// chapitre ; scripts/fiches-rendre.mjs en fait les PDF. Relancer après toute
// correction d'un cours : la sortie ne dépend que des modules.

import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { pathToFileURL } from 'node:url'

const RACINE = path.resolve(import.meta.dirname, '..')
const CLASSES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2']
const seulement = process.argv[2]

/** Le MÊME identifiant que scripts/seed-contenu.mjs : la fiche s'accroche au chapitre par lui. */
function uuid(cle) {
  const h = createHash('sha1').update(`studuel.contenu.v1:${cle}`).digest('hex')
  const v = [h.slice(0, 8), h.slice(8, 12), `5${h.slice(13, 16)}`, ((parseInt(h.slice(16, 18), 16) & 0x3f) | 0x80).toString(16).padStart(2, '0') + h.slice(18, 20), h.slice(20, 32)]
  return v.join('-')
}
const empreinte = (s) => parseInt(createHash('sha1').update(s).digest('hex').slice(0, 8), 16)
const slugDe = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '')
/** Le mini-langage de la fiche lit du HTML : un « < » de comparaison s'échappe. */
const texte = (s) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/_{3,}/g, '……')
    .replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1$2')
    // L'insécable : dans les grands nombres, avant la ponctuation double, dans les guillemets.
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ')
    .replace(/ ([:;!?»])/g, ' $1')
    .replace(/« /g, '« ')
    // Une fraction se pose à l'étage (le {3/4} du mini-langage).
    .replace(/(?<![\p{L}\d/,.])(\d{1,4})\/(\d{1,4})(?![\p{L}\d/])/gu, '{$1/$2}')

const BULLES = ['Relis-moi avant le contrôle !', 'Cache la fiche et récite !', 'Tu vas voir, c’est facile !', 'Lis-moi à voix haute !', 'Explique-la à quelqu’un !', 'Colle-moi dans ton cahier !']
const TEINTES = [undefined, 'bleu', 'vert', 'lavande']

/** Le cours en parties : [{ titre, contenu: [...] }], plus les pièges. */
export function lireCours(cours) {
  const parties = []
  const pieges = []
  let partie = null
  let para = []
  const clore = () => {
    if (para.length > 0 && partie) partie.contenu.push({ p: texte(para.join(' ')) })
    para = []
  }
  const ajouter = (genre, valeur) => {
    if (!partie) return
    const dernier = partie.contenu.at(-1)
    if (dernier?.[genre] && Array.isArray(dernier[genre])) dernier[genre].push(valeur)
    else partie.contenu.push({ [genre]: [valeur] })
  }
  for (const brute of cours.split('\n')) {
    const l = brute.trim()
    const num = /^\d+[.)]\s+(.+)$/.exec(l)
    if (l === '') clore()
    else if (l.startsWith('## ')) {
      clore()
      partie = { titre: texte(l.slice(3)), contenu: [] }
      parties.push(partie)
    } else if (l.startsWith('!> ')) (clore(), pieges.push(texte(l.slice(3))))
    else if (l.startsWith('> ')) clore()
    else if (l.startsWith('% ')) (clore(), ajouter('figures', l.slice(2)))
    else if (l.startsWith('= ')) (clore(), ajouter('calculs', texte(l.slice(2))))
    else if (l.startsWith('~ ')) (clore(), ajouter('calculs', texte(l.slice(2))))
    else if (l.startsWith('@ ')) (clore(), ajouter('liste', texte(l.slice(2))))
    else if (l.startsWith('- ')) (clore(), ajouter('liste', texte(l.slice(2))))
    // Une phrase étrangère entre guillemets anglais tient sa ligne.
    else if (l.startsWith('“')) (clore(), ajouter('liste', texte(l)))
    else if (num) (clore(), ajouter('etapes', texte(num[1])))
    else if (l.startsWith('|')) {
      clore()
      const cellules = l.split('|').slice(1, -1).map((c) => texte(c.trim()))
      if (!cellules.every((c) => /^:?-+:?$/.test(c))) ajouter('tableau', cellules)
    } else para.push(l)
  }
  clore()
  return { parties: parties.filter((p) => p.contenu.length > 0), pieges }
}

/** La hauteur approximative d'une carte, pour équilibrer les deux colonnes. */
function poids(bloc) {
  if (bloc.type === 'pieges') return 2 + bloc.items.reduce((n, t) => n + Math.ceil(t.length / 42), 0)
  let n = 2.5
  for (const c of bloc.contenu) {
    if (c.p) n += Math.ceil(c.p.length / 46) + 0.4
    if (c.figures) n += c.figures.reduce((s, f) => s + (/^(droite|phrase|mot|suite|barre)/.test(f) ? 5 : 8), 0)
    if (c.calculs) n += c.calculs.reduce((s, t) => s + 1.8 * Math.ceil(t.length / 34), 0)
    if (c.liste) n += c.liste.reduce((s, t) => s + Math.ceil(t.length / 42), 0)
    if (c.etapes) n += c.etapes.reduce((s, t) => s + Math.ceil(t.length / 42), 0)
    if (c.tableau) n += c.tableau.length * 1.6
  }
  return n
}

/** Deux colonnes sans changer l'ordre de lecture : on coupe là où c'est le plus égal. */
function couper(blocs) {
  let meilleur = 1
  let ecart = Infinity
  const total = blocs.reduce((s, b) => s + poids(b), 0)
  let gauche = 0
  for (let i = 1; i < blocs.length; i++) {
    gauche += poids(blocs[i - 1])
    const e = Math.abs(total - 2 * gauche)
    if (e < ecart) ((ecart = e), (meilleur = i))
  }
  return [blocs.slice(0, meilleur), blocs.slice(meilleur)]
}

/** Trois questions du quiz, sans dessin, courtes, réparties dans le chapitre. */
function choisirQuestions(brutes) {
  // Un petit texte à lire (« % texte … ») ou un diagramme tiennent dans l'énoncé ; un autre dessin, non.
  const questions = brutes.map(([q, ...reste]) => {
    const m = /^([^\n]+)\n% texte (.+)$/.exec(q)
    const d = /^(.+)\n% diagramme (.+)$/.exec(q)
    if (d) return [d[2].replaceAll('=', ' : ').replaceAll(' ;', ',') + '. ' + d[1], ...reste]
    return m ? ['« ' + m[2].replaceAll(' / ', ' ') + ' » ' + m[1], ...reste] : [q, ...reste]
  })
  const bonnes = questions.filter(([q, opts]) => !/\n/.test(q) && q.length <= 105 && opts.every((o) => o.length <= 34))
  const pool = bonnes.length >= 3 ? bonnes : questions.filter(([q]) => !/\n/.test(q))
  const qcm = pool.filter(([, o]) => o.length === 4)
  const source = qcm.length >= 3 ? qcm : pool
  return [...new Set([0, Math.floor(source.length / 2), source.length - 1])].map((i) => source[i]).filter(Boolean)
}

const LETTRES = ['a', 'b', 'c', 'd']
function composerTest(questions) {
  const enonces = []
  const reponses = []
  choisirQuestions(questions).forEach(([q, options, bonne], i) => {
    const ordre = options.map((_, k) => k)
    if (options.length === 4) ordre.sort((a, b) => empreinte(q + options[a]) - empreinte(q + options[b]))
    enonces.push(
      texte(q) +
        (options.length === 4
          ? `<span class="choix${options.some((o) => o.length > 7) ? ' longs' : ''}">${ordre.map((k, n) => `<span><b>${LETTRES[n]}</b> ${texte(options[k])}</span>`).join('')}</span>`
          : ' <b>Vrai ou faux ?</b>'),
    )
    reponses.push(`${i + 1}) ${options.length === 4 ? LETTRES[ordre.indexOf(bonne)] : options[bonne].toLowerCase()}`)
  })
  return { type: 'test', questions: enonces, reponses: reponses.join(' · ') }
}

export function composerFiche({ classe, matiere, chapitre }) {
  const { parties, pieges } = lireCours(chapitre.lecon.cours)
  const cartes = parties.map((p, i) => ({ type: 'section', numero: i + 1, titre: p.titre, teinte: TEINTES[i % TEINTES.length], contenu: p.contenu }))
  if (pieges.length > 0) cartes.push({ type: 'pieges', titre: 'Attention !', items: pieges })
  const colonnes = cartes.length > 1 ? couper(cartes) : [cartes]
  const slug = slugDe(chapitre.titre)
  return {
    slug,
    fiche: {
      titre: texte(chapitre.titre),
      accroche: texte(chapitre.fiche.accroche),
      ajuste: true,
      marcel: texte(BULLES[empreinte(chapitre.titre) % BULLES.length]),
      illustration: { fichier: `assets-sources/fiches/illustrations/${classe}/${matiere}/${slug}.webp`, prompt: chapitre.fiche.image },
      rangs: [
        { blocs: [{ type: 'copie', titre: 'Je retiens', lignes: chapitre.fiche.retenir.map((t) => ({ texte: texte(t) })) }] },
        { blocs: colonnes.map((blocs) => ({ type: 'colonne', blocs })) },
        ...(choisirQuestions(chapitre.questions).length > 0 ? [{ blocs: [composerTest(chapitre.questions)] }] : []),
      ],
    },
  }
}

const matieres = new Map()
for (const f of fs.readdirSync(path.join(RACINE, 'scripts', 'contenu')).filter((f) => /-(cp|ce1|ce2|cm1|cm2|primaire)(-[a-z])?\.mjs$/.test(f))) {
  const mod = (await import(pathToFileURL(path.join(RACINE, 'scripts', 'contenu', f)).href)).default
  for (const bloc of mod.blocs) {
    const classe = bloc.niveaux[0]
    if (!CLASSES.includes(classe) || (seulement && classe !== seulement)) continue
    const cle = `${classe}/${mod.slug}`
    if (!matieres.has(cle)) matieres.set(cle, [])
    bloc.chapitres.forEach((chapitre, i) => matieres.get(cle).push({ position: (bloc.positionDepart ?? 1) + i, classe, matiere: mod.slug, chapitre }))
  }
}

let total = 0
for (const [cle, liste] of matieres) {
  liste.sort((a, b) => a.position - b.position)
  const [classe, matiere] = cle.split('/')
  const base = path.join(RACINE, 'contenu', 'fiches', classe)
  const dossier = path.join(base, matiere)
  fs.mkdirSync(dossier, { recursive: true })
  for (const f of fs.readdirSync(dossier)) fs.rmSync(path.join(dossier, f))
  const index = { niveau: classe, matiere, fiches: [] }
  for (const entree of liste) {
    const { slug, fiche } = composerFiche(entree)
    if (index.fiches.some((x) => x.slug === slug)) throw new Error(`slug en double : ${cle}/${slug}`)
    index.fiches.push({ chapitre: uuid(`${matiere}|${classe}|${entree.chapitre.titre}`), titre: entree.chapitre.titre, theme: entree.chapitre.axe, palier: 'P3', slug })
    fs.writeFileSync(path.join(dossier, `${slug}.json`), JSON.stringify(fiche, null, 2) + '\n')
    total++
  }
  fs.writeFileSync(path.join(base, `${matiere}.json`), JSON.stringify(index, null, 2) + '\n')
  console.log(`${cle} : ${liste.length} fiches`)
}
console.log(`${total} fiches écrites`)
