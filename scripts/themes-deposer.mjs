// DÉPOSE LES SCÈNES DE THÈME SUR R2 (01/12/2026).
//
//   node scripts/themes-deposer.mjs <source.jpg> <nom>   prépare UNE scène (1000 px, webp q76) et la dépose
//   node scripts/themes-deposer.mjs --verifier           vérifie que chaque nom de la banque est sur R2
//
// <nom> est le nom versionné de la banque (`lib/reviser/illustration-theme.ts`,
// ex. `temps-1`) ; l'objet R2 est `theme-<nom>.webp`, dans le bucket des fiches.
// Un nom déjà déposé n'est JAMAIS écrasé (le CDN le garde un an) : une scène
// redessinée prend un nom neuf (`temps-2`). Clés : `.env.local` (jeton
// `studuel-depot`, lecture-écriture).

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { AwsClient } from 'aws4fetch'

const RACINE = path.resolve(import.meta.dirname, '..')
const SERVIES = path.join(RACINE, 'assets-sources', 'chapitres-themes', 'servies')

function variableLocale(nom) {
  const fichier = path.join(RACINE, '.env.local')
  if (!fs.existsSync(fichier)) return undefined
  const ligne = fs.readFileSync(fichier, 'utf8').split(/\r?\n/).find((l) => l.startsWith(`${nom}=`))
  return ligne?.slice(nom.length + 1).trim().replace(/^["']|["']$/g, '')
}
const variable = (nom) => process.env[nom] ?? variableLocale(nom)

const compte = variable('R2_ACCOUNT_ID')
const bucket = variable('R2_BUCKET_FICHES')
const client = new AwsClient({
  accessKeyId: variable('R2_ACCESS_KEY_ID'),
  secretAccessKey: variable('R2_SECRET_ACCESS_KEY'),
  service: 's3',
  region: 'auto',
})
const url = (nom) => `https://${compte}.r2.cloudflarestorage.com/${bucket}/${encodeURIComponent(`theme-${nom}.webp`)}`

async function existe(nom) {
  const r = await client.fetch(url(nom), { method: 'HEAD' })
  if (r.status === 404) return false
  if (!r.ok) throw new Error(`HEAD ${nom} : ${r.status}`)
  return true
}

/** Les noms déclarés dans la banque (lus dans le source, sans compiler le TS). */
function nomsDeLaBanque() {
  const src = fs.readFileSync(path.join(RACINE, 'lib', 'reviser', 'illustration-theme.ts'), 'utf8')
  const bloc = src.slice(src.indexOf('const SCENES = {'), src.indexOf('} as const'))
  return [...bloc.matchAll(/:\s*'([a-z0-9-]+-\d+)'/g)].map((m) => m[1])
}

const [a, b] = process.argv.slice(2)
if (a === '--verifier') {
  let manque = 0
  for (const nom of nomsDeLaBanque()) {
    const ok = await existe(nom)
    if (!ok) manque++
    console.log(ok ? 'ok     ' : 'MANQUE ', nom)
  }
  process.exit(manque ? 1 : 0)
} else if (a && b) {
  if (!/^[a-z0-9-]+-\d+$/.test(b)) throw new Error(`nom invalide : ${b} (ex. temps-1)`)
  if (await existe(b)) {
    console.log(`déjà sur R2, on n'écrase pas : ${b}`)
    process.exit(0)
  }
  fs.mkdirSync(SERVIES, { recursive: true })
  const sortie = path.join(SERVIES, `${b}.webp`)
  const info = await sharp(a).resize(1000).webp({ quality: 76 }).toFile(sortie)
  const r = await client.fetch(url(b), {
    method: 'PUT',
    body: fs.readFileSync(sortie),
    headers: { 'Content-Type': 'image/webp' },
  })
  if (!r.ok) throw new Error(`PUT ${b} : ${r.status} ${(await r.text()).slice(0, 200)}`)
  console.log(`déposé ${b} (${Math.round(info.size / 1024)} Ko)`)
} else {
  console.log('usage : node scripts/themes-deposer.mjs <source.jpg> <nom> | --verifier')
  process.exit(1)
}
