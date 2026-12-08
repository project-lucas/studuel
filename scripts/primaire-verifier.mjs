// LE CONTRÔLE D'UN LOT DU PRIMAIRE (docs/primaire-ecriture.md).
//
//   node scripts/primaire-verifier.mjs scripts/contenu/maths-cm2-a.mjs […]
//   node scripts/primaire-verifier.mjs                 tous les lots du primaire
//
// Ce que le générateur de migration ne voit pas : figures qui ne se dessinent
// pas, textes trop longs pour l'âge, apostrophes droites, doublons, réponses
// dévoilées par leur longueur. Sort en code 1 au moindre problème.

import { readdirSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { rendreFigure } from '../lib/figures/figures.ts'
import { separerFigure } from '../lib/figures/question.ts'

const RACINE = path.resolve(import.meta.dirname, '..')
const CLASSES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2']
const REGLES = {
  CP: { mots: [45, 140], enonce: 75, option: 26, sections: 2 },
  CE1: { mots: [50, 150], enonce: 80, option: 30, sections: 2 },
  CE2: { mots: [80, 205], enonce: 110, option: 40, sections: 2 },
  CM1: { mots: [110, 300], enonce: 150, option: 60, sections: 3 },
  CM2: { mots: [110, 300], enonce: 150, option: 60, sections: 3 },
}
const LANGUES = new Set(['anglais'])

let fichiers = process.argv.slice(2)
if (fichiers.length === 0)
  fichiers = readdirSync(path.join(RACINE, 'scripts', 'contenu'))
    .filter((f) => /-(cp|ce1|ce2|cm1|cm2)(-[a-z])?\.mjs$/.test(f))
    .map((f) => path.join('scripts', 'contenu', f))

const problemes = []
const titres = new Map()
let nbChapitres = 0
let nbQuestions = 0
let nbFigures = 0

for (const fichier of fichiers) {
  const mod = (await import(pathToFileURL(path.resolve(RACINE, fichier)).href)).default
  for (const bloc of mod.blocs) {
    const classe = bloc.niveaux[0]
    if (bloc.niveaux.length !== 1 || !CLASSES.includes(classe)) problemes.push(`${fichier} : un bloc doit porter UNE classe du primaire`)
    const r = REGLES[classe]
    for (const ch of bloc.chapitres) {
      nbChapitres++
      const ici = `${mod.slug} ${classe} « ${ch.titre} »`
      const p = (m) => problemes.push(`${ici} : ${m}`)
      const cle = `${mod.slug}|${classe}|${ch.titre}`
      if (titres.has(cle)) p(`titre déjà pris (${titres.get(cle)})`)
      titres.set(cle, path.basename(fichier))
      if (!ch.axe) p('axe manquant')

      const f = ch.fiche
      if (!f) p('fiche manquante')
      else {
        if (!f.accroche || f.accroche.length > 75) p('fiche.accroche absente ou trop longue (75)')
        if (f.retenir?.length !== 3) p('fiche.retenir : il en faut trois')
        for (const t of f.retenir ?? []) if (t.length > 110) p(`fiche.retenir trop long (110) : ${t}`)
        if (!f.image || /[éèàçê]/.test(f.image)) p('fiche.image absente ou pas en anglais')
      }

      // --- Le cours
      const cours = ch.lecon.cours
      const lignes = cours.split('\n').map((l) => l.trim())
      const figures = lignes.filter((l) => l.startsWith('%'))
      for (const l of figures) {
        nbFigures++
        if (!rendreFigure(l.slice(1).trim())) p(`figure illisible : ${l}`)
      }
      if (figures.length < ({ maths: 2, emc: 0 }[mod.slug] ?? 1) && !LANGUES.has(mod.slug)) p(`pas assez de figures dans le cours (${figures.length})`)
      const texte = lignes.filter((l) => !l.startsWith('%')).join(' ').replace(/[#|*>=~!-]/g, ' ')
      const mots = texte.split(/\s+/).filter((m) => /[\p{L}\p{N}]/u.test(m)).length
      if (mots < r.mots[0] || mots > r.mots[1]) p(`cours de ${mots} mots (attendu ${r.mots[0]} à ${r.mots[1]})`)
      if (lignes.filter((l) => l.startsWith('## ')).length < r.sections) p(`moins de ${r.sections} sections`)
      if (!lignes.some((l) => l.startsWith('> '))) p('pas de phrase à retenir « > »')
      if (lignes.some((l) => /^\|[\s:|-]+\|$/.test(l))) p('ligne |---| inutile dans un tableau')
      if (/(^|[^\\])'/.test(cours.replace(/\*'/g, '')) && !LANGUES.has(mod.slug)) p('apostrophe droite dans le cours')
      if (ch.lecon.titre.length > 55) p(`titre de leçon trop long (${ch.lecon.titre.length})`)

      // --- Les questions
      nbQuestions += ch.questions.length
      if (ch.questions.length !== 12) p(`${ch.questions.length} questions (attendu 12)`)
      const enonces = new Set()
      let vf = 0
      let plusLongue = 0
      ch.questions.forEach(([brut, options, bonne, explication, cleOrigine], i) => {
        const n = `question ${i + 1}`
        const { enonce, figure } = separerFigure(brut)
        if (figure !== null && !rendreFigure(figure)) p(`${n} : figure illisible : ${figure}`)
        if (figure !== null) nbFigures++
        if (/%/.test(enonce) && /\n/.test(brut) && figure === null) p(`${n} : la figure doit être « \\n% … »`)
        if (enonce.length > r.enonce) p(`${n} : énoncé de ${enonce.length} caractères (${r.enonce} au plus)`)
        if (enonces.has(brut)) p(`${n} : énoncé en double`)
        enonces.add(brut)
        for (const o of options) if (o.length > r.option) p(`${n} : réponse trop longue (${r.option}) : ${o}`)
        if (explication.length > 200) p(`${n} : explication trop longue (${explication.length})`)
        if (options.length === 2) vf++
        else {
          if (bonne !== 0) p(`${n} : la bonne réponse s'écrit en premier`)
          if (options.length !== 4) p(`${n} : il faut 4 réponses`)
          const l = options.map((o) => o.length)
          if (l[0] > 12 && l[0] > 1.6 * Math.max(...l.slice(1))) p(`${n} : la bonne réponse se devine à sa longueur`)
          if (l[0] > Math.max(...l.slice(1)) + 3) plusLongue++
        }
        const sansApostrophe = [enonce, explication, ...options].join(' ')
        if (/\p{L}'\p{L}/u.test(sansApostrophe) && !LANGUES.has(mod.slug)) p(`${n} : apostrophe droite`)
        if (/(première|deuxième|troisième|dernière) réponse|dans (le cours|la leçon|l’exemple)/i.test(sansApostrophe)) p(`${n} : renvoie au cours ou à l'ordre des réponses`)
        const trous = (enonce.match(/___/g) ?? []).length
        if (trous > 1) p(`${n} : deux trous`)
        if (trous === 1 && !cleOrigine) p(`${n} : texte à trou sans clé`)
        if (new Set(options.map((o) => o.trim().toLowerCase())).size !== options.length && !/majuscule/i.test(enonce)) p(`${n} : deux réponses identiques`)
      })
      if (vf > 5) p(`${vf} vrai/faux (5 au plus)`)
      if (plusLongue > 5) p('la bonne réponse est trop souvent la plus longue')
    }
  }
}

for (const x of problemes) console.log('✗ ' + x)
console.log(`${problemes.length} problème(s) — ${nbChapitres} chapitres, ${nbQuestions} questions, ${nbFigures} figures.`)
process.exit(problemes.length ? 1 : 0)
