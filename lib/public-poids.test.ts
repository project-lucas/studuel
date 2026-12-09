import { readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const PUBLIC = path.join(ROOT, 'public')

// -----------------------------------------------------------------------------
// LE GARDE-FOU DE `public/` (31/08/2026).
//
// CE QUI S'EST PASSÉ. Les générateurs d'images (scripts/*.mjs) déposaient leurs
// SOURCES 4K dans `public/`, à côté des webp qu'elles produisent. Le dossier a
// atteint 285 Mo pour 9 Mo réellement servis : 276 Mo de masters PNG que Next
// exposait publiquement, puisqu'il sert `public/` tel quel.
//
// Le dépôt était protégé — mais par SEPT règles `.gitignore` écrites une par
// une, au fil des lots. C'est une protection qui se périme : le huitième
// générateur oublie sa ligne, et 20 Mo partent en production sans que rien ne
// le signale. Le masquage traitait le symptôme (le dépôt) et pas la cause (des
// sources rangées dans un dossier servi).
//
// LA RÈGLE, DONC : `public/` ne contient que ce qui est SERVI. Les sources
// vivent dans `assets-sources/`. Ce test le vérifie sur deux plans — aucun
// fichier lourd, et aucun PNG hors des icônes PWA — pour que l'oubli soit
// rouge en CI plutôt que découvert sur une facture de bande passante.
// -----------------------------------------------------------------------------

/** Un fichier servi qui dépasse ça est presque sûrement une source oubliée. */
const POIDS_MAX_KO = 600

/**
 * Les seuls PNG légitimes : les icônes PWA, référencées par `app/manifest.ts`.
 * Tout le reste de l'app est en webp — un PNG qui apparaît ailleurs est une
 * source qui a échappé au rangement.
 */
// Les icônes « maskable » (25/10/2026, Google Play) : la même icône avec sa
// marge de sécurité, pour les masques ronds d'Android.
const PNG_AUTORISES = new Set([
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-192.png',
  'icons/icon-maskable-512.png',
])

/**
 * LES SUJETS D'ANNALES (public/annales/*.pdf, 25/09/2026) sont des DOCUMENTS
 * SERVIS, pas des sources oubliées : le sujet officiel habillé par
 * scripts/annales-sujets.mjs, que l'élève lit ou télécharge. Un sujet de
 * physique-chimie à schémas pèse ~1 Mo sans rien de superflu. Ils ont donc leur
 * propre budget, compté à part : 2 Mo par sujet, 25 Mo pour le dossier.
 */
const ANNALES = 'annales/'
const ANNALE_MAX_KO = 2048
const ANNALES_MAX_MO = 25

/**
 * LA BOUCLE VIDÉO DE LA FENÊTRE (public/images/arene/fenetre/*.mp4, 05/11/2026)
 * est un fichier SERVI, pas une source oubliée : la vue de l'arène, où seuls
 * les élèves de la cour, le duel, le dragon et le moulin bougent
 * (lib/arena-fenetre.ts). Une vidéo ne se convertit pas en webp ; elle a donc
 * son propre plafond, 2 Mo par boucle. Elle ne se charge qu'APRÈS l'affiche
 * (webp, ~225 ko), jamais en économie de données ni en mouvement réduit.
 */
const BOUCLES = 'images/arene/fenetre/'
const BOUCLE_MAX_KO = 2048

type Fichier = { chemin: string; ko: number }

function fichiersDe(dir: string, base = ''): Fichier[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const abs = path.join(dir, e.name)
    // Chemin relatif à `public/`, toujours en séparateurs POSIX : le message
    // d'erreur doit être copiable tel quel, y compris depuis Windows.
    const rel = base ? `${base}/${e.name}` : e.name
    if (e.isDirectory()) return fichiersDe(abs, rel)
    return [{ chemin: rel, ko: Math.round(statSync(abs).size / 1024) }]
  })
}

describe('poids de public/', () => {
  const tous = fichiersDe(PUBLIC)
  const annales = tous.filter((f) => f.chemin.startsWith(ANNALES) && f.chemin.endsWith('.pdf'))
  const fichiers = tous.filter((f) => !annales.includes(f))
  const boucles = fichiers.filter((f) => f.chemin.startsWith(BOUCLES) && f.chemin.endsWith('.mp4'))

  it('ne sert aucun fichier de plus de 600 ko', () => {
    const lourds = fichiers
      .filter((f) => !boucles.includes(f))
      .filter((f) => f.ko > POIDS_MAX_KO)
      .sort((a, b) => b.ko - a.ko)
      .map((f) => `${f.chemin} (${f.ko} ko)`)

    // Le message porte la marche à suivre : sans elle, le prochain à croiser
    // ce test le contournera en montant le seuil, ce qui rouvre exactement la
    // porte qu'il ferme.
    expect(
      lourds,
      lourds.length === 0
        ? ''
        : `Fichier(s) trop lourd(s) dans public/ :\n  ${lourds.join('\n  ')}\n` +
            `\nSi c'est une SOURCE de générateur : range-la dans assets-sources/` +
            ` et fais pointer le script dessus (voir scripts/serie-quizz.mjs).` +
            `\nSi elle est vraiment SERVIE : convertis-la en webp.`,
    ).toEqual([])
  })

  it('ne contient pas de PNG hors des icônes PWA', () => {
    const intrus = fichiers
      .filter((f) => f.chemin.toLowerCase().endsWith('.png'))
      .filter((f) => !PNG_AUTORISES.has(f.chemin))
      .map((f) => `${f.chemin} (${f.ko} ko)`)

    expect(
      intrus,
      intrus.length === 0
        ? ''
        : `PNG inattendu(s) dans public/ :\n  ${intrus.join('\n  ')}\n` +
            `\nL'app sert du webp. Un PNG ici est presque toujours une source` +
            ` de générateur : range-la dans assets-sources/.`,
    ).toEqual([])
  })

  // Le budget total suit le contenu SERVI, jamais une source oubliée (les deux
  // tests ci-dessus restent les vrais garde-fous). 20 Mo le 31/08/2026 ;
  // 24 Mo le 25/10/2026 : le chantier « jeu vivant » a ajouté ~1 Mo réellement
  // affiché (13 portraits en pied de 600 px, 5 tableaux de la cinématique,
  // le café de Marcel, le rouleau de fiche, l'enveloppe du courrier) et
  // public/ était déjà à 20 Mo. 30 Mo le 27/10/2026 : LE BUREAU DU JOUEUR —
  // 78 scènes peintes (13 portraits × 6 heures du jour, 752 × 1344, ~95 Ko
  // chacune, 7,2 Mo en tout), dont chaque élève n'en charge qu'une à la fois.
  // 33 Mo le 31/10/2026 : LES HÉROS DE L'ACADÉMIE — 15 scènes 9:16 (720 px,
  // ~105 Ko) et leurs 15 visages (384 px, ~20 Ko), 1,9 Mo en tout
  // (scripts/heros-eleves.mjs) ; public/ était déjà à 29,4 Mo.
  // 34 Mo le 01/11/2026 : les 15 héros s'assoient au bureau de nuit de /joueur
  // (752 × 1344, ~90 Ko, 1,4 Mo) et les boss deviennent les profs du lore
  // (51 images remplacées, 4,1 → 4,7 Mo, scripts/boss-profs.mjs).
  // 42 Mo le 02/11/2026 : LE COMBAT DES HÉROS (docs/CADRAGE-COMBAT-HEROS.md) —
  // 15 héros × 6 poses et 17 profs-boss × 3 poses détourés (640 px de haut,
  // ~33 Ko, 6,2 Mo, scripts/combat-sprites.mjs) et leurs 32 attaques fétiches
  // (projectile + impact, 300 px, 2,2 Mo). Un combat n'en charge que DEUX
  // personnages (~0,5 Mo), préchargés pendant la recherche d'adversaire.
  // 45 Mo le 03/11/2026 : LE SUPÉRIEUR (docs/CADRAGE-SUPERIEUR.md) — 60 vignettes
  // de matières d'étudiants (320 px, ~30 Ko, 1,7 Mo, scripts/vignettes-superieur.mjs)
  // et trois gardiens de secteur (buste, scène, en pied : 0,4 Mo) ; un étudiant
  // ne charge que les vignettes de son année. Marge pour la scène et le talon
  // des jeux du supérieur et les sprites de combat des trois gardiens.
  // 48 Mo le 05/11/2026 : le SON au choix et les DRAPEAUX — deux thèmes de
  // fond de plus (« Le rempart », « La taverne », 45 s à 96 kb/s, 1,06 Mo,
  // scripts/musiques-themes.mjs), dont l'élève ne charge que celui qu'il a
  // choisi, et les 81 drapeaux de « Capitales du monde » (320 px, 0,24 Mo,
  // scripts/drapeaux.mjs) ; public/ était déjà à 45,3 Mo.
  // 50 Mo le 05/11/2026 : LA FENÊTRE VIVANTE de l'arène (lib/arena-fenetre.ts) —
  // la boucle vidéo de la vue (1,7 Mo), son affiche (0,22 Mo), le cadre de
  // pierre détouré (0,12 Mo) et trois nuages (0,04 Mo) ; public/ était à 46,7 Mo.
  // 52 Mo le 11/11/2026 : LE PILOTE DU DUEL EN 3D (/dev/duel-3d, scripts/combat-3d.mjs) —
  // le Rôdeur animé par Blender (8 planches, 1,3 Mo) et la lice vivante (décor,
  // ciel, boucles des bannières et des flammes, nuages : 0,25 Mo). Un pilote :
  // si Lucas ne le retient pas, public/images/combat3d/ se supprime et le
  // plafond redescend à 50.
  // 54 Mo le 12/11/2026 : LE COMBAT DE BOSS À LA MANIÈRE DU DUEL (lib/combat/boss-scene) —
  // la musique de boss (45 s, 0,53 Mo) et le modèle Grammatork : son repaire
  // (1170 × 2096, 0,21 Mo), six poses (0,26 Mo), l'impact du super (0,07 Mo),
  // cinq bruitages (0,1 Mo) ; ses anciennes poses rangées dans assets-sources/.
  // Un combat ne charge que SON boss. La série des seize autres (~0,65 Mo
  // chacun) demandera de relever encore ce plafond, ou d'alléger les repaires.
  // 61 Mo le 12/11/2026 au soir : LA SÉRIE DES BOSS — les seize autres profs
  // ont leur repaire et leurs trois tableaux (768 × 1376, ~0,4 Mo par boss,
  // 6,5 Mo en tout, assets-sources/heros/boss/combat/convertir-tableaux.py) et
  // Grammatork ses tableaux du thé (0,2 Mo). Un combat ne charge toujours que
  // SON boss : quatre images.
  // 63 Mo le même soir : LES SCÈNES DE FIN — la carte de l'onglet Boss de
  // chaque prof repeinte gagnée et perdue (1280 × 720, ~90 Ko l'une, 2,8 Mo
  // pour les seize, assets-sources/heros/boss/combat/convertir-scenes-fin.py).
  // L'écran de fin n'en charge qu'UNE.
  // 64 Mo le 13/11/2026 : L'ÉVOLUTION DU HÉROS, le modèle (/dev/evolution,
  // docs/CADRAGE-EVOLUTION-HEROS.md) — trophées, diplôme, livre, fanion, coupe,
  // vitrine, trois familiers en quatre stades, six couvre-chefs et les quatre
  // tenues du Rôdeur (0,85 Mo, scripts/evolution-modele.mjs) ; les 14 chambres
  // de jour remplacent celles de nuit (rangées dans assets-sources/). La série
  // (~800 images) ira sur R2, pas ici.
  // 75 Mo le 25/11/2026 : le plafond n'avait plus été relevé depuis le 13/11 et
  // public/ pesait 75,0 Mo. Ce qui est entré depuis : les repaires, tableaux et
  // scènes des chantiers commités du 19/11 (lore, Marcel qui parle, coffre),
  // LE RÔDEUR EN RENDU STUDIO (public/images/combat3d/elfe-rodeur, 7,5 Mo, pilote
  // du 22/11 : si Lucas ne le retient pas, il se supprime et le plafond
  // redescend d'autant), le paysage d'entrée du 23/11 (1,6 Mo), les 54 vignettes
  // des six cursus de la vague 2 du supérieur (1 Mo) et les 27 images de la
  // profondeur (0,46 Mo), puis le sceau animé de la cérémonie d'élévation (0,4 Mo,
  // scripts/flamme-animee.mjs --source assets-sources/profondeur/anime/sceau.mp4).
  // 76 Mo le 03/12/2026 : public/ touchait les 75 Mo ; LE MÉGA COFFRE DES CLÉS
  // (public/images/semaine : la clé, le méga coffre fermé et ouvert, 75 Ko).
  // 77 Mo le 05/12/2026 : LA VEILLÉE (public/images/famille, 1,25 Mo : les icônes
  // des onze jeux et de l'app du parent, les pièces des plateaux, les catégories
  // de l'Inventaire, les mises, le trophée et le fond de la carte de résultat —
  // des webp de 288 px, 20 Ko pièce, tous servis et tenus par les tests de
  // lib/famille/catalogue.test.ts et lib/famille/images.test.ts).
  // 78 Mo le 08/12/2026 : LE PRIMAIRE (public/images/primaire, 1,4 Mo : les cartes
  // de géographie et les objets à compter de lib/figures).
  // 81 Mo le 09/12/2026 : LES JEUX DU PRIMAIRE (public/images/primaire/jeux, les
  // objets et les planches à toucher ; onze scènes et onze talons de billet).
  const TOTAL_MAX_MO = 81

  it(`garde public/ sous ${TOTAL_MAX_MO} Mo au total`, () => {
    const totalMo = fichiers.reduce((s, f) => s + f.ko, 0) / 1024
    expect(
      Math.round(totalMo),
      `public/ pèse ${totalMo.toFixed(1)} Mo. Ce dossier part en entier dans` +
        ` chaque déploiement : il ne doit contenir que ce qui est servi.`,
    ).toBeLessThanOrEqual(TOTAL_MAX_MO)
  })

  it('garde chaque boucle vidéo du décor sous 2 Mo', () => {
    const lourdes = boucles.filter((f) => f.ko > BOUCLE_MAX_KO).map((f) => `${f.chemin} (${f.ko} ko)`)
    expect(lourdes, 'Boucle trop lourde : ré-encode-la (moins d’images, CRF plus haut).').toEqual([])
  })

  it('garde chaque sujet d’annale sous 2 Mo, et le dossier sous 25 Mo', () => {
    const lourds = annales.filter((f) => f.ko > ANNALE_MAX_KO).map((f) => `${f.chemin} (${f.ko} ko)`)
    expect(lourds, 'Sujet trop lourd : recompresse ses images (voir scripts/annales-sujets.mjs).').toEqual([])
    const totalMo = annales.reduce((s, f) => s + f.ko, 0) / 1024
    expect(Math.round(totalMo)).toBeLessThanOrEqual(ANNALES_MAX_MO)
  })
})
