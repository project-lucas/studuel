// LES OBJETS À COMPTER DU PRIMAIRE (figure `% objets pomme 3x4`).
//
//   node scripts/primaire-objets.mjs            écrit public/images/primaire/objets/*.webp
//   node scripts/primaire-objets.mjs planche    écrit aussi une planche de contrôle
//
// Dessinés au trait, dans la famille des icônes de la barre d'onglets : cerne
// prune épais, volumes brillants, un éclat blanc. Vus à 38 px : une silhouette
// simple et UNE couleur dominante par objet, pour qu'un enfant les compte.

import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const SORTIE = path.resolve(import.meta.dirname, '..', 'public', 'images', 'primaire', 'objets')
const PRUNE = '#3a1c5c'

const degrade = (id, haut, bas) =>
  `<linearGradient id="${id}" x1="0.2" y1="0" x2="0.7" y2="1"><stop offset="0" stop-color="${haut}"/><stop offset="1" stop-color="${bas}"/></linearGradient>`
const t = `stroke="${PRUNE}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`
const fin = `stroke="${PRUNE}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill="none"`
const eclat = (x, y, rx, ry, a = -30, o = 0.75) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${a} ${x} ${y})"/>`
const oeil = (x, y, r = 4.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${PRUNE}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`

const DESSINS = {
  pomme: [
    degrade('a', '#ff7d75', '#d81f3d') + degrade('b', '#8fe06a', '#3da13f'),
    `<path d="M50 32C40 22 12 24 12 52C12 76 30 92 42 92C47 92 48 89 50 89C52 89 53 92 58 92C70 92 88 76 88 52C88 24 60 22 50 32Z" fill="url(#a)" ${t}/><path d="M50 32C49 24 51 16 56 9" ${fin} style="stroke-width:6"/><path d="M57 22C62 10 76 8 84 12C80 24 68 28 57 22Z" fill="url(#b)" ${t}/>${eclat(28, 46, 7, 13, 25)}`,
  ],
  bille: [
    degrade('a', '#7fd0ff', '#2457d6') + degrade('b', '#fff3a6', '#ffb31a'),
    `<circle cx="50" cy="50" r="40" fill="url(#a)" ${t}/><path d="M24 66C34 40 58 62 76 32C84 46 76 74 50 80C38 82 28 76 24 66Z" fill="url(#b)" opacity=".95"/><path d="M30 72C44 56 60 72 74 52" fill="none" stroke="#ff6b6b" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="40" fill="none" ${t}/>${eclat(33, 30, 12, 7, -38, 0.9)}`,
  ],
  oeuf: [
    degrade('a', '#fffaf0', '#f3c998'),
    `<path d="M50 8C70 8 86 40 86 60C86 80 70 93 50 93C30 93 14 80 14 60C14 40 30 8 50 8Z" fill="url(#a)" ${t}/>${eclat(34, 40, 7, 15, 22, 0.95)}<circle cx="64" cy="66" r="3.5" fill="#d99a5b" opacity=".7"/><circle cx="54" cy="78" r="2.5" fill="#d99a5b" opacity=".7"/><circle cx="72" cy="52" r="2.5" fill="#d99a5b" opacity=".7"/>`,
  ],
  crayon: [
    degrade('a', '#ffd95e', '#ff9f1a'),
    `<g transform="rotate(40 50 50)"><path d="M36 22H64V72L50 96L36 72Z" fill="#ffe6c2" ${t}/><path d="M36 22H64V70C60 66 56 66 54.500 70C52 66 48 66 45.500 70C43 66 39 66 36 70Z" fill="url(#a)" ${t}/><path d="M45 87L50 96L55 87Z" fill="${PRUNE}" ${t} style="stroke-width:3"/><rect x="36" y="12" width="28" height="11" fill="#c9d3e6" ${t}/><path d="M36 13V8C36 1 64 1 64 8V13Z" fill="#ff7fa8" ${t}/><path d="M43 30V60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`,
  ],
  bonbon: [
    degrade('a', '#ff9bd0', '#e0339a') + degrade('b', '#ffc1e3', '#ff6cb8'),
    `<g transform="rotate(-18 50 50)"><path d="M30 50L6 32C10 42 10 58 6 68Z" fill="url(#b)" ${t}/><path d="M70 50L94 32C90 42 90 58 94 68Z" fill="url(#b)" ${t}/><ellipse cx="50" cy="50" rx="27" ry="25" fill="url(#a)" ${t}/><path d="M40 28C50 40 50 60 42 73M58 27C68 40 68 60 60 73" fill="none" stroke="#fff" stroke-width="6" opacity=".75"/><ellipse cx="50" cy="50" rx="27" ry="25" fill="none" ${t}/>${eclat(36, 40, 4, 8, 30, 0.9)}</g>`,
  ],
  etoile: [
    degrade('a', '#fff08a', '#ffa914'),
    `<path d="M50 7L62.500 35.500L93 38.500L70 59L77 90L50 74L23 90L30 59L7 38.500L37.500 35.500Z" fill="url(#a)" ${t} style="stroke-width:6"/>${eclat(42, 38, 5, 10, 25, 0.85)}${oeil(42, 54, 4)}${oeil(58, 54, 4)}<path d="M44 63Q50 69 56 63" ${fin}/>`,
  ],
  fleur: [
    degrade('a', '#ffa3c7', '#f0417f') + degrade('b', '#ffe477', '#ffab19') + degrade('c', '#8fe06a', '#3da13f'),
    `<path d="M50 60V96" ${fin} style="stroke:${PRUNE};stroke-width:11"/><path d="M50 60V95" fill="none" stroke="#4db84a" stroke-width="5"/><path d="M50 88C60 74 74 76 78 78C74 90 62 96 50 88Z" fill="url(#c)" ${t} style="stroke-width:4"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="50" cy="20" rx="14" ry="16" fill="url(#a)" ${t} style="stroke-width:4.500" transform="rotate(${a} 50 40)"/>`).join('')}<circle cx="50" cy="40" r="13" fill="url(#b)" ${t} style="stroke-width:4.500"/>${eclat(45, 35, 3, 5, 30, 0.85)}`,
  ],
  cookie: [
    degrade('a', '#f7c97f', '#c47a35'),
    `<path d="M50 9C74 9 91 27 91 50C91 74 73 91 50 91C27 91 9 74 9 50C9 27 26 9 50 9Z" fill="url(#a)" ${t}/>${[[36, 34, 7], [62, 30, 6], [70, 54, 7], [46, 56, 8], [30, 62, 5], [58, 76, 6], [50, 40, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5b2d20" stroke="${PRUNE}" stroke-width="2"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.35}" r="${r * 0.28}" fill="#fff" opacity=".6"/>`).join('')}${eclat(24, 40, 4, 9, 25, 0.6)}`,
  ],
  ballon: [
    degrade('a', '#ff8d6b', '#e3322f'),
    `<circle cx="50" cy="50" r="40" fill="#fff" ${t}/><path d="M50 50L50 10A40 40 0 0 1 84.600 30Z" fill="url(#a)"/><path d="M50 50L84.600 70A40 40 0 0 1 50 90Z" fill="#ffc933"/><path d="M50 50L15.400 70A40 40 0 0 1 15.400 30Z" fill="#3f8cf0"/><path d="M50 50V10M50 50L84.600 30M50 50L84.600 70M50 50V90M50 50L15.400 70M50 50L15.400 30" ${fin}/><circle cx="50" cy="50" r="7" fill="#fff" ${t} style="stroke-width:4"/><circle cx="50" cy="50" r="40" fill="none" ${t}/>${eclat(33, 26, 9, 5, -35, 0.85)}`,
  ],
  poisson: [
    degrade('a', '#ffc36b', '#ff7a1a') + degrade('b', '#ffab4a', '#e85a0c'),
    `<path d="M66 50L94 28C88 42 88 58 94 72Z" fill="url(#b)" ${t}/><path d="M34 26C42 10 58 12 64 26" fill="url(#b)" ${t}/><path d="M6 52C14 30 34 22 48 24C64 26 72 40 76 50C72 62 62 76 46 77C30 78 12 70 6 52Z" fill="url(#a)" ${t}/><path d="M44 28C50 42 50 62 43 75L53 74C61 62 61 40 53 26Z" fill="#fff" opacity=".85"/><circle cx="25" cy="46" r="9" fill="#fff" ${t} style="stroke-width:3.500"/>${oeil(24, 46, 4.5)}<path d="M15 62Q20 66 26 63" ${fin}/><path d="M48 56C56 54 60 60 58 66C52 66 48 62 48 56Z" fill="url(#b)" ${t} style="stroke-width:3.500"/>`,
  ],
  voiture: [
    degrade('a', '#6fb6ff', '#2458d8') + degrade('b', '#e8fbff', '#9adcf5'),
    `<path d="M22 46L32 24Q34 20 39 20H63Q68 20 71 24L82 46Z" fill="url(#b)" ${t}/><path d="M50 21V46" ${fin}/><path d="M8 72V54Q8 45 18 45H82Q93 46 93 58V72Q93 76 88 76H13Q8 76 8 72Z" fill="url(#a)" ${t}/><path d="M16 53H48" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><circle cx="86" cy="59" r="4" fill="#ffe36b" ${t} style="stroke-width:3"/><circle cx="28" cy="77" r="13" fill="#49506b" ${t}/><circle cx="28" cy="77" r="5" fill="#dfe6f2"/><circle cx="73" cy="77" r="13" fill="#49506b" ${t}/><circle cx="73" cy="77" r="5" fill="#dfe6f2"/>`,
  ],
  livre: [
    degrade('a', '#a98bff', '#5f33d6'),
    `<g transform="rotate(-8 50 50)"><path d="M18 18Q18 9 27 9H82V80H27Q18 80 18 88Z" fill="url(#a)" ${t}/><path d="M82 80V93H27Q18 93 18 86.500Q18 80 27 80Z" fill="#fff6e0" ${t}/><path d="M30 86.500H78" ${fin} style="stroke-width:2.500;opacity:.5"/><path d="M29 10V79" ${fin}/><path d="M56 26L60.500 37L72 38L63 46L66 57L56 51L46 57L49 46L40 38L51.500 37Z" fill="#ffd84d" stroke="${PRUNE}" stroke-width="3.500" stroke-linejoin="round"/>${eclat(38, 20, 3, 6, 40, 0.6)}</g>`,
  ],
  fraise: [
    degrade('a', '#ff6f74', '#dc1440') + degrade('b', '#8fe06a', '#349a3a'),
    `<path d="M50 94C30 86 12 62 14 42C16 26 34 24 50 30C66 24 84 26 86 42C88 62 70 86 50 94Z" fill="url(#a)" ${t}/>${[[32, 48], [50, 46], [68, 48], [40, 62], [60, 62], [50, 77]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.600" ry="4" fill="#ffe07a"/>`).join('')}<path d="M50 32C40 38 28 34 22 24C32 24 36 20 42 20C42 14 46 8 52 6C52 12 54 16 58 20C64 20 70 24 78 24C72 34 60 38 50 32Z" fill="url(#b)" ${t}/>${eclat(24, 48, 4, 9, 12, 0.6)}`,
  ],
  canard: [
    degrade('a', '#fff07a', '#ffb80f') + degrade('b', '#ffb04a', '#f0680f'),
    `<path d="M10 58C18 62 26 60 32 56C26 50 22 42 22 34C22 18 34 8 48 8C62 8 72 18 72 32C72 40 70 46 66 50C82 50 92 58 92 70C92 86 74 92 52 92C28 92 10 80 10 58Z" fill="url(#a)" ${t} transform="matrix(-1 0 0 1 100 0)"/><path d="M76 30C84 28 92 30 95 34C92 42 82 44 74 41Z" fill="url(#b)" ${t}/>${oeil(62, 28, 5)}<path d="M24 66C34 58 50 60 56 68C50 80 34 82 24 66Z" fill="#ffd23d" ${t} style="stroke-width:4"/>${eclat(42, 20, 4, 8, 40, 0.8)}`,
  ],
  cadeau: [
    degrade('a', '#b69bff', '#6a3be0') + degrade('b', '#ffe37a', '#ffae14'),
    `<rect x="16" y="46" width="68" height="46" rx="4" fill="url(#a)" ${t}/><rect x="10" y="30" width="80" height="19" rx="4" fill="url(#a)" ${t}/><path d="M42 30H58V92H42Z" fill="url(#b)" ${t}/><path d="M50 30C40 30 22 28 24 16C26 6 44 10 50 30ZM50 30C60 30 78 28 76 16C74 6 56 10 50 30Z" fill="url(#b)" ${t}/><path d="M20 37H34" stroke="#fff" stroke-width="4.500" stroke-linecap="round" opacity=".65"/>`,
  ],
  gateau: [
    degrade('a', '#ffb3d3', '#f5679f') + degrade('b', '#f8cf8f', '#c98846'),
    `<path d="M14 56H86L78 90Q77 94 72 94H28Q23 94 22 90Z" fill="url(#b)" ${t}/><path d="M34 58L38 92M50 58V92M66 58L62 92" ${fin} style="opacity:.55"/><path d="M16 60C4 58 6 42 18 42C16 30 28 24 36 28C40 16 62 16 66 28C76 26 86 32 83 43C95 44 95 58 84 60C76 66 70 60 66 60C58 66 52 60 50 60C42 66 36 60 34 60C28 65 22 63 16 60Z" fill="url(#a)" ${t}/><circle cx="51" cy="17" r="9" fill="#e6203f" ${t} style="stroke-width:4"/>${eclat(48, 14, 2, 3, 30, 0.9)}${eclat(30, 40, 4, 8, 40, 0.7)}<path d="M56 36L61 34M70 44L74 48M44 48L49 50" stroke="#fff6a8" stroke-width="4" stroke-linecap="round"/>`,
  ],
  chaton: [
    degrade('a', '#ffc27a', '#f08a32'),
    `<path d="M14 12C22 14 30 20 36 27Q50 22 64 27C70 20 78 14 86 12C90 24 90 36 88 46C92 72 74 92 50 92C26 92 8 72 12 46C10 36 10 24 14 12Z" fill="url(#a)" ${t}/><path d="M20 21C20 28 21 33 24 37L31 30ZM80 21C80 28 79 33 76 37L69 30Z" fill="#ff9fb4"/><ellipse cx="50" cy="70" rx="20" ry="15" fill="#fff4e2"/>${oeil(33, 52, 6.5)}${oeil(67, 52, 6.5)}<path d="M45 62H55L50 68Z" fill="#ff6f8d" stroke="${PRUNE}" stroke-width="3" stroke-linejoin="round"/><path d="M50 68V72M50 72Q44 78 39 73M50 72Q56 78 61 73" ${fin}/><path d="M50 26V36M41 29V36M59 29V36" ${fin} style="stroke:#b85a14"/>`,
  ],
  bougie: [
    degrade('a', '#8fd6ff', '#3d86ea') + degrade('b', '#fff2a0', '#ff9a14'),
    `<rect x="34" y="42" width="32" height="52" rx="5" fill="url(#a)" ${t}/><path d="M34 58L66 46M34 74L66 62M34 90L66 78" stroke="#fff" stroke-width="7" opacity=".85"/><rect x="34" y="42" width="32" height="52" rx="5" fill="none" ${t}/><path d="M50 42V34" ${fin} style="stroke-width:5"/><path d="M50 3C60 13 64 20 62 27C60 35 40 35 38 27C36 20 42 15 50 3Z" fill="url(#b)" ${t}/><path d="M50 18C54 23 54 29 50 30C46 29 46 23 50 18Z" fill="#fff"/>`,
  ],
  // Les images pour apprendre à lire (français CP, CE1).
  lapin: [
    degrade('a', '#ffffff', '#d9d3ee'),
    `<path d="M34 44C24 30 20 8 30 5C40 3 44 26 45 38ZM66 44C76 30 80 8 70 5C60 3 56 26 55 38Z" fill="url(#a)" ${t}/><path d="M34 34C29 24 28 14 31 13C35 12 38 24 39 33ZM66 34C71 24 72 14 69 13C65 12 62 24 61 33Z" fill="#ffa3bd"/><path d="M50 36C72 36 84 50 84 66C84 84 70 94 50 94C30 94 16 84 16 66C16 50 28 36 50 36Z" fill="url(#a)" ${t}/>${oeil(36, 62, 5.5)}${oeil(64, 62, 5.5)}<circle cx="26" cy="73" r="5" fill="#ffb5cb"/><circle cx="74" cy="73" r="5" fill="#ffb5cb"/><path d="M46 70H54L50 75Z" fill="#ff6f8d" stroke="${PRUNE}" stroke-width="3" stroke-linejoin="round"/><path d="M50 75V79M50 79Q44 84 40 80M50 79Q56 84 60 80" ${fin}/>`,
  ],
  maison: [
    degrade('a', '#fff3d6', '#f7cf8d') + degrade('b', '#ff8a6b', '#d8352f'),
    `<path d="M70 18H82V40H70Z" fill="#c9a6e8" ${t}/><path d="M18 46H82V92H18Z" fill="url(#a)" ${t}/><path d="M50 8L94 50H6Z" fill="url(#b)" ${t}/><path d="M42 92V68Q42 62 50 62Q58 62 58 68V92Z" fill="#8a5bd6" ${t}/><rect x="24" y="58" width="13" height="13" rx="2" fill="#9adcf5" ${t} style="stroke-width:3.5"/><rect x="63" y="58" width="13" height="13" rx="2" fill="#9adcf5" ${t} style="stroke-width:3.5"/><circle cx="50" cy="38" r="6" fill="#9adcf5" ${t} style="stroke-width:3.5"/>`,
  ],
  soleil: [
    degrade('a', '#fff08a', '#ffa914'),
    `${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M50 4L58 20H42Z" fill="#ffb31a" ${t} style="stroke-width:4" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="28" fill="url(#a)" ${t}/>${oeil(41, 47, 4)}${oeil(59, 47, 4)}<path d="M41 58Q50 66 59 58" ${fin}/>${eclat(37, 35, 4, 7, 40, 0.8)}`,
  ],
  lune: [
    degrade('a', '#fff6b8', '#ffc83d'),
    `<path d="M62 8C34 10 14 28 14 52C14 76 34 93 58 93C70 93 80 88 87 80C62 82 44 68 44 48C44 30 50 18 62 8Z" fill="url(#a)" ${t}/><circle cx="32" cy="62" r="5" fill="#f0a51c" opacity=".55"/><circle cx="48" cy="80" r="4" fill="#f0a51c" opacity=".55"/><circle cx="30" cy="40" r="3" fill="#f0a51c" opacity=".55"/><path d="M76 24L79 32L87 34L79 37L76 45L73 37L65 34L73 32Z" fill="#fff" ${t} style="stroke-width:3"/>${eclat(26, 50, 3, 8, 10, 0.7)}`,
  ],
  bateau: [
    degrade('a', '#ff8a6b', '#d8352f') + degrade('b', '#ffffff', '#dbe6ff'),
    `<path d="M50 66V6" ${fin} style="stroke-width:6"/><path d="M55 10C76 22 84 42 86 60H55Z" fill="url(#b)" ${t}/><path d="M45 20C32 30 22 46 18 60H45Z" fill="#ffd45c" ${t}/><path d="M8 66H92C90 80 82 90 72 90H28C18 90 10 80 8 66Z" fill="url(#a)" ${t}/><path d="M18 74H60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`,
  ],
  chapeau: [
    degrade('a', '#8a66e8', '#4a22a8'),
    `<path d="M26 72L30 18Q31 12 38 12H62Q69 12 70 18L74 72Z" fill="url(#a)" ${t}/><path d="M27.500 56L73 56L74 72H26Z" fill="#ff5d73" ${t}/><path d="M6 74C6 66 20 66 50 66C80 66 94 66 94 74C94 84 76 88 50 88C24 88 6 84 6 74Z" fill="url(#a)" ${t}/>${eclat(40, 30, 4, 11, 4, 0.5)}`,
  ],
  cle: [
    degrade('a', '#fff08a', '#ffa914'),
    `<g transform="rotate(-40 50 50)"><path d="M44 44H92V56H84V68H74V56H66V64H58V56H44Z" fill="url(#a)" ${t}/><path d="M26 26A24 24 0 1 1 26 74A24 24 0 1 1 26 26ZM24 41A9 9 0 1 0 24 59A9 9 0 1 0 24 41Z" fill="url(#a)" fill-rule="evenodd" ${t}/>${eclat(16, 38, 3, 7, 35, 0.8)}</g>`,
  ],
  avion: [
    degrade('a', '#ffffff', '#cfdcf7') + degrade('b', '#7fb8ff', '#2d62dd'),
    `<g transform="rotate(-22 50 50) translate(3 4) scale(.92)"><path d="M18 44L8 22H20L34 42Z" fill="url(#b)" ${t}/><path d="M10 50C10 40 24 38 40 38H76C88 38 96 46 96 52C96 58 88 62 76 62H30C18 62 10 58 10 50Z" fill="url(#a)" ${t}/><path d="M42 54H66L46 88H34Z" fill="url(#b)" ${t}/><path d="M46 40L38 16H50L64 40Z" fill="url(#b)" ${t}/><path d="M80 42C88 43 91 47 92 51H80Z" fill="#9adcf5" stroke="${PRUNE}" stroke-width="3.500" stroke-linejoin="round"/><circle cx="68" cy="47" r="3" fill="${PRUNE}"/><circle cx="58" cy="47" r="3" fill="${PRUNE}"/></g>`,
  ],
  citron: [
    degrade('a', '#fff58a', '#ffcf14') + degrade('b', '#8fe06a', '#3da13f'),
    `<path d="M6 58C12 54 14 50 18 44C28 28 46 20 62 26C72 30 78 34 88 30C92 36 88 42 86 50C82 70 64 84 44 82C32 80 26 74 18 74C8 74 4 66 6 58Z" fill="url(#a)" ${t}/><path d="M66 24C66 12 78 6 90 8C90 20 80 28 66 24Z" fill="url(#b)" ${t}/>${eclat(36, 44, 5, 11, 45, 0.85)}`,
  ],
  sapin: [
    degrade('a', '#7ddc74', '#1f8a45'),
    `<rect x="42" y="78" width="16" height="17" fill="#9c5f33" ${t}/><path d="M50 4L70 34H60L80 58H66L88 82H12L34 58H20L40 34H30Z" fill="url(#a)" ${t}/><path d="M46 20L40 30M38 46L32 54" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>`,
  ],
  couronne: [
    degrade('a', '#fff08a', '#ffa914'),
    `<path d="M12 80L6 30L30 50L50 14L70 50L94 30L88 80Z" fill="url(#a)" ${t}/><path d="M12 80H88V92H12Z" fill="#ff9a14" ${t}/><circle cx="50" cy="66" r="7" fill="#e8324f" ${t} style="stroke-width:3.500"/><circle cx="28" cy="68" r="5" fill="#3f8cf0" ${t} style="stroke-width:3.500"/><circle cx="72" cy="68" r="5" fill="#3f8cf0" ${t} style="stroke-width:3.500"/><circle cx="50" cy="13" r="6" fill="#ffe36b" ${t} style="stroke-width:3.500"/><circle cx="8" cy="29" r="5" fill="#ffe36b" ${t} style="stroke-width:3.500"/><circle cx="92" cy="29" r="5" fill="#ffe36b" ${t} style="stroke-width:3.500"/>`,
  ],
  tortue: [
    degrade('a', '#7ddc74', '#2a9a4a') + degrade('b', '#d8f29a', '#9ccc50'),
    `<path d="M18 70L14 86H30L34 72ZM58 72L60 86H76L74 70Z" fill="url(#b)" ${t}/><path d="M70 62C70 46 78 36 86 36C94 36 98 44 96 52C94 62 84 70 72 70Z" fill="url(#b)" ${t}/><path d="M6 70C6 42 24 22 44 22C64 22 80 42 80 70Z" fill="url(#a)" ${t}/><path d="M43 24V44M43 44L26 54V68M43 44L60 54V68M26 54L12 50M60 54L75 50" ${fin}/>${oeil(87, 47, 4)}<path d="M88 58Q92 59 94 56" ${fin}/>${eclat(28, 36, 4, 8, 40, 0.6)}`,
  ],
  souris: [
    degrade('a', '#d3d3e6', '#9090b4'),
    `<path d="M84 78C98 76 98 56 88 52" ${fin} style="stroke:#ff8fab;stroke-width:6"/><circle cx="26" cy="26" r="17" fill="url(#a)" ${t}/><circle cx="26" cy="26" r="9" fill="#ffa3bd"/><circle cx="70" cy="26" r="17" fill="url(#a)" ${t}/><circle cx="70" cy="26" r="9" fill="#ffa3bd"/><path d="M48 24C68 24 86 42 86 62C86 80 68 92 48 92C28 92 10 80 10 62C10 42 28 24 48 24Z" fill="url(#a)" ${t}/>${oeil(34, 54, 6)}${oeil(62, 54, 6)}<circle cx="48" cy="69" r="6" fill="#ff6f8d" ${t} style="stroke-width:3"/><path d="M48 75V79M40 80Q48 86 56 80" ${fin}/><path d="M28 70L12 68M28 75L14 79M68 70L84 68M68 75L82 79" ${fin} style="stroke-width:2.5"/>`,
  ],
  velo: [
    degrade('a', '#ff8a6b', '#d8352f'),
    `<circle cx="22" cy="66" r="19" fill="none" ${t}/><circle cx="78" cy="66" r="19" fill="none" ${t}/><path d="M22 66L38 36H68L46 66ZM38 36L46 66M68 36L78 66" fill="none" stroke="${PRUNE}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><path d="M22 66L38 36H68L46 66ZM38 36L46 66M68 36L78 66" fill="none" stroke="#f0453f" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"/><path d="M28 26H46" stroke="${PRUNE}" stroke-width="9" stroke-linecap="round"/><path d="M37 28V36M64 24L68 36M64 22H78Q84 24 82 30" ${fin} style="stroke-width:5"/><circle cx="46" cy="66" r="6" fill="#ffd45c" ${t} style="stroke-width:3.500"/>`,
  ],
  parapluie: [
    degrade('a', '#8fd6ff', '#3d6fe8'),
    `<path d="M50 50V82Q50 93 40 93Q31 93 31 84" ${fin} style="stroke-width:7"/><path d="M50 4V14" ${fin} style="stroke-width:6"/><path d="M6 56C6 30 26 12 50 12C74 12 94 30 94 56C88 49 78 49 72 56C66 49 56 49 50 56C44 49 34 49 28 56C22 49 12 49 6 56Z" fill="url(#a)" ${t}/><path d="M50 13C36 22 28 38 28 55C34 49 44 49 50 55C56 49 66 49 72 55C72 38 64 22 50 13Z" fill="#ffd45c" ${t} style="stroke-width:4"/>${eclat(22, 34, 4, 8, 40, 0.7)}`,
  ],
  robe: [
    degrade('a', '#ff9bd0', '#e0339a'),
    `<path d="M34 8L40 20Q50 28 60 20L66 8L76 14L68 42L88 88Q50 100 12 88L32 42L24 14Z" fill="url(#a)" ${t}/><path d="M31 42Q50 50 69 42" stroke="#ffe36b" stroke-width="8" fill="none"/><path d="M31 42Q50 50 69 42" ${fin} style="opacity:0"/><circle cx="36" cy="68" r="4" fill="#fff" opacity=".85"/><circle cx="54" cy="64" r="4" fill="#fff" opacity=".85"/><circle cx="68" cy="76" r="4" fill="#fff" opacity=".85"/><circle cx="48" cy="82" r="4" fill="#fff" opacity=".85"/><circle cx="26" cy="82" r="4" fill="#fff" opacity=".85"/>`,
  ],
  poire: [
    degrade('a', '#f0f58a', '#a8cc2e') + degrade('b', '#8fe06a', '#3da13f'),
    `<path d="M50 14C51 10 54 6 58 4" ${fin} style="stroke-width:6"/><path d="M50 14C62 14 64 26 65 36C67 46 84 54 84 70C84 86 70 94 50 94C30 94 16 86 16 70C16 54 33 46 35 36C36 26 38 14 50 14Z" fill="url(#a)" ${t}/><path d="M54 14C60 4 74 4 82 10C76 20 64 22 54 14Z" fill="url(#b)" ${t} style="stroke-width:4"/>${eclat(34, 62, 6, 13, 25, 0.7)}`,
  ],
  cochon: [
    degrade('a', '#ffc2d3', '#f77fa3'),
    `<path d="M16 14C28 14 34 20 38 28L20 42C14 34 12 22 16 14ZM84 14C72 14 66 20 62 28L80 42C86 34 88 22 84 14Z" fill="url(#a)" ${t}/><circle cx="50" cy="56" r="38" fill="url(#a)" ${t}/><ellipse cx="50" cy="66" rx="18" ry="13" fill="#ff9cb9" ${t} style="stroke-width:4"/><ellipse cx="43" cy="66" rx="3.500" ry="5" fill="${PRUNE}"/><ellipse cx="57" cy="66" rx="3.500" ry="5" fill="${PRUNE}"/>${oeil(34, 46, 5.5)}${oeil(66, 46, 5.5)}<path d="M42 84Q50 89 58 84" ${fin}/>`,
  ],
  // --- Pour l'anglais et les sciences (08/12/2026).
  chien: [
    degrade('a', '#e8b27a', '#b5713a'),
    `<circle cx="50" cy="54" r="36" fill="url(#a)" ${t}/><path d="M24 22C10 18 4 34 8 56C10 66 20 66 24 56C28 46 32 34 34 28C32 24 28 23 24 22ZM76 22C90 18 96 34 92 56C90 66 80 66 76 56C72 46 68 34 66 28C68 24 72 23 76 22Z" fill="#8a5127" ${t}/><ellipse cx="50" cy="70" rx="20" ry="16" fill="#fff0dc"/>${oeil(37, 48, 6)}${oeil(63, 48, 6)}<path d="M42 60H58L50 69Z" fill="${PRUNE}" ${t} style="stroke-width:4"/><path d="M50 70V75M50 75Q43 82 37 77M50 75Q57 82 63 77" ${fin}/><path d="M45 80Q50 94 55 80Z" fill="#ff7d93" stroke="${PRUNE}" stroke-width="3" stroke-linejoin="round"/>`,
  ],
  vache: [
    degrade('a', '#ffffff', '#e6ddea'),
    `<path d="M28 22C18 20 14 12 18 6C22 12 28 12 34 16ZM72 22C82 20 86 12 82 6C78 12 72 12 66 16Z" fill="#ffe2a0" ${t}/><path d="M24 30C12 26 4 32 4 40C10 46 18 46 26 42ZM76 30C88 26 96 32 96 40C90 46 82 46 74 42Z" fill="url(#a)" ${t}/><path d="M50 14C70 14 78 28 78 46C78 60 76 70 74 78C70 90 30 90 26 78C24 70 22 60 22 46C22 28 30 14 50 14Z" fill="url(#a)" ${t}/><path d="M54 16C72 18 77 32 76 48C66 50 56 40 54 16Z" fill="${PRUNE}"/><ellipse cx="50" cy="76" rx="27" ry="17" fill="#ffb3c4" ${t}/><ellipse cx="40" cy="75" rx="4" ry="5" fill="${PRUNE}"/><ellipse cx="60" cy="75" rx="4" ry="5" fill="${PRUNE}"/>${oeil(37, 46, 6)}<circle cx="63" cy="46" r="7" fill="#fff"/>${oeil(63, 46, 5.5)}`,
  ],
  poule: [
    degrade('a', '#ffffff', '#f2dfc8') + degrade('b', '#ff7d75', '#d81f3d'),
    `<path d="M40 88V96M34 96H46M60 88V96M54 96H66" ${fin} style="stroke:#e8891c;stroke-width:5"/><path d="M34 18C32 8 42 4 46 12C50 4 60 8 58 18Z" fill="url(#b)" ${t}/><path d="M44 16C62 16 60 40 66 44C76 46 82 38 90 34C96 60 82 88 50 88C22 88 12 70 16 54C20 40 28 40 28 32C28 22 34 16 44 16Z" fill="url(#a)" ${t}/><path d="M28 30L12 36L28 42Z" fill="#ffb52e" ${t}/><path d="M28 44C24 50 26 56 31 55C35 53 34 46 32 43Z" fill="url(#b)" stroke="${PRUNE}" stroke-width="3"/>${oeil(40, 30, 5)}<path d="M46 60Q60 78 76 58" ${fin}/>`,
  ],
  arbre: [
    degrade('a', '#8fe06a', '#2f9140') + degrade('b', '#c98a5a', '#8a5127'),
    `<path d="M42 62H58L62 94H38Z" fill="url(#b)" ${t}/><path d="M50 6C62 6 70 13 72 22C84 24 92 34 90 46C88 60 76 68 64 66C58 72 42 72 36 66C24 68 12 60 10 46C8 34 16 24 28 22C30 13 38 6 50 6Z" fill="url(#a)" ${t}/>${eclat(32, 32, 6, 10, 40, 0.5)}<circle cx="62" cy="36" r="5" fill="#ff5a5f" stroke="${PRUNE}" stroke-width="3"/><circle cx="40" cy="50" r="5" fill="#ff5a5f" stroke="${PRUNE}" stroke-width="3"/><circle cx="72" cy="52" r="5" fill="#ff5a5f" stroke="${PRUNE}" stroke-width="3"/>`,
  ],
  abeille: [
    degrade('a', '#ffe46b', '#ffae1a') + degrade('b', '#ffffff', '#bfe6ff'),
    `<ellipse cx="38" cy="28" rx="15" ry="22" fill="url(#b)" ${t} transform="rotate(-24 38 28)"/><ellipse cx="62" cy="26" rx="15" ry="22" fill="url(#b)" ${t} transform="rotate(18 62 26)"/><path d="M92 62L99 66L91 70Z" fill="${PRUNE}" ${t}/><ellipse cx="54" cy="64" rx="38" ry="27" fill="url(#a)" ${t}/><path d="M52 38C58 50 58 78 52 90M70 42C77 52 77 76 70 86" stroke="${PRUNE}" stroke-width="10" fill="none"/>${oeil(28, 58, 6)}<path d="M22 72Q28 78 35 73" ${fin}/><path d="M28 40C24 30 18 26 12 28" ${fin}/><circle cx="12" cy="28" r="4" fill="${PRUNE}"/>`,
  ],
  papillon: [
    degrade('a', '#ff9bd0', '#b13bd6') + degrade('b', '#8fd6ff', '#3d6fe8'),
    `<path d="M50 50C44 22 18 6 8 18C0 30 14 56 50 54ZM50 50C56 22 82 6 92 18C100 30 86 56 50 54Z" fill="url(#a)" ${t}/><path d="M50 54C30 54 14 66 18 80C24 94 46 84 50 58ZM50 54C70 54 86 66 82 80C76 94 54 84 50 58Z" fill="url(#b)" ${t}/><circle cx="24" cy="30" r="7" fill="#ffe36b"/><circle cx="76" cy="30" r="7" fill="#ffe36b"/><circle cx="31" cy="74" r="5" fill="#fff" opacity=".85"/><circle cx="69" cy="74" r="5" fill="#fff" opacity=".85"/><path d="M50 34V86" stroke="${PRUNE}" stroke-width="10" stroke-linecap="round"/><path d="M50 34C46 22 42 16 36 14M50 34C54 22 58 16 64 14" ${fin}/>`,
  ],
  main: [
    degrade('a', '#ffe0c2', '#f4b184'),
    `<path d="M30 94C22 86 16 72 10 62C6 54 14 48 20 54L28 62V22C28 13 40 13 40 22V44V14C40 5 53 5 53 14V44V18C53 9 66 9 66 18V48V28C66 19 78 19 78 28V66C78 82 72 94 60 94Z" fill="url(#a)" ${t}/><path d="M34 74C42 68 54 68 64 74" ${fin} style="stroke:#c9825a"/>`,
  ],
  oeil: [
    degrade('a', '#8fd6ff', '#2f7be0'),
    `<path d="M18 22C32 10 68 10 82 22" ${fin} style="stroke-width:8"/><path d="M4 56C18 34 34 26 50 26C66 26 82 34 96 56C82 78 66 86 50 86C34 86 18 78 4 56Z" fill="#fff" ${t}/><circle cx="50" cy="56" r="23" fill="url(#a)" ${t}/><circle cx="50" cy="56" r="11" fill="${PRUNE}"/><circle cx="58" cy="47" r="6" fill="#fff"/>`,
  ],
  oreille: [
    degrade('a', '#ffe0c2', '#f4b184'),
    `<path d="M50 6C76 6 88 26 84 46C80 64 66 66 62 80C58 94 40 98 32 86C26 76 30 66 24 54C14 34 24 6 50 6Z" fill="url(#a)" ${t}/><path d="M36 48C30 30 38 20 52 20C68 20 72 34 66 46C60 56 52 52 50 62C48 72 42 72 40 68" ${fin} style="stroke-width:5"/>`,
  ],
  banane: [
    degrade('a', '#ffec7a', '#ffbf1f'),
    `<path d="M22 10L32 8C34 34 48 60 88 66C94 68 94 74 90 78C60 96 14 74 18 22C18 18 20 14 22 10Z" fill="url(#a)" ${t}/><path d="M22 10L32 8L33 18L21 20Z" fill="#8a6a1f" ${t} style="stroke-width:4"/><path d="M30 34C36 58 54 72 80 74" ${fin} style="stroke:#d9920f"/>`,
  ],
  pain: [
    degrade('a', '#ffcf8a', '#d98a3a'),
    `<path d="M10 76C2 66 8 56 18 46L46 18C56 8 72 2 84 14C96 26 92 42 82 52L54 80C44 90 20 90 10 76Z" fill="url(#a)" ${t}/><path d="M30 46Q42 48 48 60M46 30Q58 32 64 44M62 16Q74 18 79 30" stroke="#fff0cf" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M30 46Q42 48 48 60M46 30Q58 32 64 44M62 16Q74 18 79 30" ${fin} style="stroke-width:2;opacity:.5"/>`,
  ],
  lait: [
    degrade('a', '#ffffff', '#dfeaf7') + degrade('b', '#7fc4ff', '#3a7be0'),
    `<path d="M40 6H60V20C70 28 74 36 74 46V88Q74 95 66 95H34Q26 95 26 88V46C26 36 30 28 40 20Z" fill="url(#a)" ${t}/><rect x="37" y="4" width="26" height="13" rx="4" fill="url(#b)" ${t}/><path d="M26 52H74V76H26Z" fill="url(#b)" ${t} style="stroke-width:4"/><path d="M50 55C57 64 57 72 50 72C43 72 43 64 50 55Z" fill="#fff"/>${eclat(34, 40, 3, 8, 8, 0.9)}`,
  ],
  pull: [
    degrade('a', '#ff8f70', '#e0392f'),
    `<path d="M34 12Q50 24 66 12L84 22L96 70L80 76L74 54V92H26V54L20 76L4 70L16 22Z" fill="url(#a)" ${t}/><path d="M26 64H74" stroke="#ffe36b" stroke-width="9"/><path d="M34 12Q50 24 66 12" ${fin}/><path d="M26 92V54M74 92V54" ${fin}/>`,
  ],
  chaussure: [
    degrade('a', '#7fd0ff', '#2457d6'),
    `<path d="M10 28C16 34 28 34 36 24L58 50C66 56 88 54 92 68V76H8V40Z" fill="url(#a)" ${t}/><path d="M6 74H94V80Q94 88 84 88H16Q6 88 6 80Z" fill="#fff" ${t}/><path d="M40 40L50 32M48 50L58 42" ${fin} style="stroke:#fff;stroke-width:5"/><path d="M76 56Q72 66 76 74" ${fin} style="stroke:#fff"/>`,
  ],
  goutte: [
    degrade('a', '#9fe0ff', '#2f7be0'),
    `<path d="M50 5C62 28 84 46 84 66C84 84 68 95 50 95C32 95 16 84 16 66C16 46 38 28 50 5Z" fill="url(#a)" ${t}/>${eclat(34, 64, 6, 13, 18, 0.8)}`,
  ],
  glacon: [
    degrade('a', '#eafaff', '#9fd8f5'),
    `<path d="M50 8L90 28V72L50 92L10 72V28Z" fill="url(#a)" ${t}/><path d="M10 28L50 48L90 28M50 48V92" ${fin}/><path d="M20 40V58M66 52L80 45" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
  ],
  feu: [
    degrade('a', '#ffb52e', '#f0392b') + degrade('b', '#fff08a', '#ffb31a'),
    `<path d="M52 4C58 22 82 34 82 62C82 82 68 95 50 95C32 95 18 82 18 62C18 48 26 40 30 28C36 32 38 38 40 42C48 34 52 20 52 4Z" fill="url(#a)" ${t}/><path d="M52 48C56 58 66 62 66 74C66 85 59 91 50 91C41 91 34 85 34 74C34 66 40 62 42 56C46 60 46 62 47 64C51 60 52 54 52 48Z" fill="url(#b)"/>`,
  ],
  carotte: [
    degrade('a', '#ffb056', '#f0741a') + degrade('b', '#8fe06a', '#3da13f'),
    `<path d="M62 36C56 20 64 8 70 4C72 12 72 18 70 24C78 14 88 14 94 18C90 28 82 32 74 34C82 36 88 38 90 44C82 48 72 46 64 40Z" fill="url(#b)" ${t}/><path d="M50 26C62 28 74 40 74 52C62 74 34 90 8 94C12 68 28 38 50 26Z" fill="url(#a)" ${t}/><path d="M42 42L52 50M28 60L38 68M56 62L62 66" ${fin} style="stroke:#b8500c"/>`,
  ],
}

mkdirSync(SORTIE, { recursive: true })
const source = (nom) => {
  const [defs, corps] = DESSINS[nom]
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="192" height="192"><defs>${defs}</defs>${corps}</svg>`
}
for (const nom of Object.keys(DESSINS))
  await sharp(Buffer.from(source(nom)), { density: 144 }).resize(160, 160).webp({ quality: 82, alphaQuality: 90 }).toFile(path.join(SORTIE, `${nom}.webp`))
console.log(`${Object.keys(DESSINS).length} objets écrits dans public/images/primaire/objets/`)

if (process.argv[2] === 'planche') {
  const noms = Object.keys(DESSINS)
  const t2 = 170
  const compo = []
  for (let i = 0; i < noms.length; i++)
    compo.push({ input: path.join(SORTIE, `${noms[i]}.webp`), left: (i % 6) * t2 + 5, top: Math.floor(i / 6) * t2 + 5 })
  // La même chose à 38 px, la taille de l'écran.
  for (let i = 0; i < noms.length; i++)
    compo.push({ input: await sharp(path.join(SORTIE, `${noms[i]}.webp`)).resize(38, 38).toBuffer(), left: (i % 22) * 46 + 8, top: Math.ceil(noms.length / 6) * t2 + 12 + Math.floor(i / 22) * 44 })
  const image = await sharp({ create: { width: 6 * t2, height: Math.ceil(noms.length / 6) * t2 + 100, channels: 3, background: '#ffffff' } }).composite(compo).png().toBuffer()
  writeFileSync(process.argv[3] ?? 'planche-objets.png', image)
}
