#!/usr/bin/env node
// -----------------------------------------------------------------------------
// LE SON DES COMBATS DE BOSS (12/11/2026) — lib/combat/boss-scene.ts.
//
// Chaque prof-boss a SA voix de combat : son cri d'entrée, son attaque, son
// super, son K.O. et son rire de victoire — des bruitages ElevenLabs, sans
// paroles. Plus une musique de combat de boss, commune à tous (piste `boss` de
// lib/musique.ts), plus épique que celle du duel (que Lucas a validée et qu'on
// ne touche pas).
//
//   node scripts/sons-boss.mjs generer [bossId…]   → assets-sources/son/boss/<id>/<nom>-<n>.mp3 (hors git)
//   node scripts/sons-boss.mjs musique             → assets-sources/son/boss/musique-<n>.mp3
//   node scripts/sons-boss.mjs servir [bossId…]    → public/sounds/boss/<id>/<nom>.mp3 et public/music/boss.mp3
//
// Clé : ELEVENLABS_API_KEY (environnement, jamais écrite).
// -----------------------------------------------------------------------------

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const RACINE = join(import.meta.dirname, '..')
const MASTERS = join(RACINE, 'assets-sources', 'son', 'boss')
const SONS = join(RACINE, 'public', 'sounds', 'boss')
const MUSIQUE = join(RACINE, 'public', 'music')

const UNIVERS = 'cartoon fantasy video game sound effect, clean, no music, no spoken words'

/** Les cinq moments sonores d'un boss : nom → durée (s). Les noms sont ceux de lib/combat/boss-scene. */
const MOMENTS = { cri: 1.6, attaque: 1.0, super: 2.4, ko: 1.8, victoire: 2.2 }

/** Le catalogue : bossId → un prompt par moment. Un boss sans entrée garde les sons communs. */
export const BOSS = {
  grammatork: {
    cri: 'big grumpy ogre schoolteacher clearing his throat loudly then a deep theatrical annoyed growl "hmmmph", heavy book slammed shut on a wooden desk',
    attaque: 'heavy leather book snapping open with a magic whoosh, a flurry of fluttering paper pages and a fast scratching quill pen, ending on a wet ink splash',
    super: 'huge magical whirlwind of flapping paper pages and rushing wind building up, a deep ogre roar rising, then a powerful ink explosion boom with paper confetti',
    ko: 'big ogre falling heavily on a wooden floor with a thud, a thick book dropping, glasses clinking, then dizzy cartoon birds tweeting',
    victoire: 'deep jolly ogre belly laugh "ho ho ho", smug and theatrical, then a red pen making a quick check mark scratch on paper',
  },
}

const ESSAIS = 2

/** Le master gardé par boss et par moment (numéro d'essai) ; 1 par défaut. */
const RETENUS = {
  grammatork: {},
}

const PROMPT_MUSIQUE =
  'Epic boss battle loop for a cozy heroic fantasy academy video game: the big exam against a legendary professor. ' +
  'Driving orchestral percussion, taiko and timpani, urgent staccato strings, bold brass stabs, a dark but playful pipe organ, ' +
  'a recurring four-note heroic motif (a rising fourth, a step up, then a falling leap) answered by the brass, steady 140 bpm, ' +
  'tense and exciting but never horror, instrumental only, no vocals, the ending flows back into the opening so it loops seamlessly.'

async function api(chemin, corps) {
  const cle = process.env.ELEVENLABS_API_KEY
  if (!cle) throw new Error('ELEVENLABS_API_KEY absente de l’environnement')
  const r = await fetch(`https://api.elevenlabs.io/v1/${chemin}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': cle, 'content-type': 'application/json' },
    body: JSON.stringify(corps),
  })
  if (!r.ok) throw new Error(`${chemin} : HTTP ${r.status} ${await r.text()}`)
  return Buffer.from(await r.arrayBuffer())
}

async function generer(ids) {
  for (const id of ids) {
    const prompts = BOSS[id]
    if (!prompts) throw new Error(`boss inconnu : ${id}`)
    const dossier = join(MASTERS, id)
    mkdirSync(dossier, { recursive: true })
    for (const [moment, duree] of Object.entries(MOMENTS)) {
      for (let n = 1; n <= ESSAIS; n++) {
        const sortie = join(dossier, `${moment}-${n}.mp3`)
        if (existsSync(sortie)) continue
        const son = await api('sound-generation', {
          text: `${prompts[moment]}. ${UNIVERS}`,
          duration_seconds: duree,
          prompt_influence: 0.55,
        })
        writeFileSync(sortie, son)
        console.log(`✓ ${id}/${moment}-${n}`)
      }
    }
  }
}

async function musique() {
  mkdirSync(MASTERS, { recursive: true })
  for (let n = 1; n <= 2; n++) {
    const sortie = join(MASTERS, `musique-${n}.mp3`)
    if (existsSync(sortie)) continue
    writeFileSync(sortie, await api('music', { prompt: PROMPT_MUSIQUE, music_length_ms: 45_000, force_instrumental: true }))
    console.log(`✓ musique-${n}`)
  }
}

function ffmpeg(args) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' })
}

const MUSIQUE_RETENUE = 1

function servir(ids) {
  for (const id of ids) {
    mkdirSync(join(SONS, id), { recursive: true })
    for (const [moment, duree] of Object.entries(MOMENTS)) {
      const n = RETENUS[id]?.[moment] ?? 1
      const source = join(MASTERS, id, `${moment}-${n}.mp3`)
      if (!existsSync(source)) throw new Error(`master absent : ${source}`)
      ffmpeg([
        '-i', source,
        '-af', [
          'silenceremove=start_periods=1:start_threshold=-45dB',
          `afade=t=out:st=${Math.max(0, duree - 0.15).toFixed(2)}:d=0.15`,
          'loudnorm=I=-16:TP=-1.5:LRA=7',
        ].join(','),
        '-ac', '1', '-ar', '44100', '-b:a', '96k',
        join(SONS, id, `${moment}.mp3`),
      ])
      console.log(`→ public/sounds/boss/${id}/${moment}.mp3`)
    }
  }
  const source = join(MASTERS, `musique-${MUSIQUE_RETENUE}.mp3`)
  if (existsSync(source)) {
    // Le niveau de la piste « combat » : passer du duel au boss ne change pas le volume.
    ffmpeg(['-i', source, '-af', 'loudnorm=I=-20:TP=-2:LRA=9', '-ac', '2', '-ar', '44100', '-b:a', '96k', join(MUSIQUE, 'boss.mp3')])
    console.log('→ public/music/boss.mp3')
  }
}

const [commande, ...reste] = process.argv.slice(2)
const ids = reste.length > 0 ? reste : Object.keys(BOSS)
if (commande === 'generer') await generer(ids)
else if (commande === 'musique') await musique()
else if (commande === 'servir') servir(ids)
else console.log('usage : node scripts/sons-boss.mjs generer [id…] | musique | servir [id…]')
