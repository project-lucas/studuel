#!/usr/bin/env node
// -----------------------------------------------------------------------------
// LES SONS TIRÉS DE LA BANQUE OCULAR SOUNDS (11/11/2026, la rente du jour).
//
// Lucas : « le son d'ajout de gemmes n'est pas très satisfaisant, trouve mieux
// dans les sons d'Ocular ». La banque vit hors du dépôt, sur le PC de Lucas
// (C:\Users\potier\YouTube\sons\ocular) ; ce script en tire les extraits
// servis par l'app, au même gabarit que `sons-studuel.mjs servir` : mono,
// coupé au premier son, fondu de sortie, 96 kb/s.
//
//   node scripts/sons-ocular.mjs      → public/sounds/v2/<nom>.mp3
//
//   gemme-note  : Felt · Designed Pure Piano Ping C 05 (do 5, 523 Hz), coupé
//                 à 1,1 s. Le compteur « +N » de l'écran « Obtenu » le joue
//                 sur une gamme pentatonique qui MONTE (sfx.gemmeCompte).
//   gemme-tombe : Vector · Glass Tap Tiles 01, le tap de verre d'une gemme
//                 qui retombe autour de la bourse (sfx.gemmeTombe).
// -----------------------------------------------------------------------------

import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const OCULAR = process.env.OCULAR_DIR || 'C:/Users/potier/YouTube/sons/ocular'
const SONS = join(process.cwd(), 'public', 'sounds', 'v2')

const EXTRAITS = {
  'gemme-note': {
    source: 'Felt/Designed Pure Pings/C/DSGNMisc_PURE-Designed Pure Piano Ping C 05_Ocular_Felt.wav',
    duree: 1.1,
    fondu: 0.6,
    lufs: -17,
  },
  'gemme-tombe': {
    source: 'Vector/Vector - Designed/Tiles/UIMisc_TILES-Glass Tap Tiles 01_Ocular_Vector.wav',
    duree: 0.34,
    fondu: 0.12,
    lufs: -19,
  },
}

for (const [nom, e] of Object.entries(EXTRAITS)) {
  const source = join(OCULAR, e.source)
  if (!existsSync(source)) {
    console.error(`introuvable : ${source}`)
    process.exitCode = 1
    continue
  }
  const sortie = join(SONS, `${nom}.mp3`)
  execFileSync('ffmpeg', [
    '-nostdin', '-y', '-loglevel', 'error',
    '-i', source,
    '-map', '0:a', '-map_metadata', '-1', '-vn',
    '-af', [
      'silenceremove=start_periods=1:start_threshold=-45dB',
      `atrim=0:${e.duree}`,
      `afade=t=out:st=${(e.duree - e.fondu).toFixed(2)}:d=${e.fondu}`,
      `loudnorm=I=${e.lufs}:TP=-1.5:LRA=7`,
    ].join(','),
    '-ac', '1', '-ar', '44100', '-b:a', '96k',
    sortie,
  ])
  console.log(`✓ ${nom} ← ${e.source}`)
}
