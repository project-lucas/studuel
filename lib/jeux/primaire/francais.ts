// LE FRANÇAIS DU PRIMAIRE : la Dictée de Marcel, le Tri des mots, la Conjugaison
// éclair et la Chasse à la faute, du CP à la 5e.
import { choisir, cranEcrit, melanger, rngDe, tirer, un, type Rng } from '@/lib/jeux/primaire/outils'
import type { Banque, Manche } from '@/lib/jeux/primaire/types'

// ---------------------------------------------------------------- la dictée

/** CP : le mot en syllabes, et son image. */
const SYLLABES: readonly (readonly [string, string])[] = [
  ['la-pin', 'lapin'], ['sa-pin', 'sapin'], ['ba-teau', 'bateau'], ['cha-peau', 'chapeau'], ['gâ-teau', 'gateau'],
  ['ca-deau', 'cadeau'], ['bou-gie', 'bougie'], ['sou-ris', 'souris'], ['mai-son', 'maison'], ['co-chon', 'cochon'],
  ['ci-tron', 'citron'], ['so-leil', 'soleil'], ['ca-nard', 'canard'], ['bal-lon', 'ballon'], ['pois-son', 'poisson'],
  ['vé-lo', 'velo'], ['bon-bon', 'bonbon'], ['chai-se', 'chaise'], ['ta-ble', 'table'], ['ba-na-ne', 'banane'],
  ['ca-rot-te', 'carotte'], ['voi-tu-re', 'voiture'], ['pa-pil-lon', 'papillon'], ['a-vion', 'avion'],
  ['cou-ron-ne', 'couronne'], ['a-beil-le', 'abeille'], ['gui-ta-re', 'guitare'], ['pa-ra-pluie', 'parapluie'],
  ['é-lé-phant', 'elephant'],
]
const SYLLABES_EN_TROP = ['mi', 'ro', 'bu', 'fa', 'li', 'tou', 'dou', 'né', 'cha', 'ma', 'ko', 'pé', 'vi', 'ran', 'jo']

/** CE1 : des mots courts, lettre par lettre, avec leur image. */
const MOTS_CE1: readonly (readonly [string, string])[] = [
  ['lune', 'lune'], ['robe', 'robe'], ['vélo', 'velo'], ['pain', 'pain'], ['main', 'main'], ['pomme', 'pomme'],
  ['poire', 'poire'], ['lapin', 'lapin'], ['avion', 'avion'], ['lait', 'lait'], ['pull', 'pull'], ['arbre', 'arbre'],
  ['fleur', 'fleur'], ['livre', 'livre'], ['étoile', 'etoile'], ['vache', 'vache'], ['souris', 'souris'],
  ['poule', 'poule'], ['chien', 'chien'], ['lion', 'lion'], ['table', 'table'], ['porte', 'porte'],
]
/** CE2 : les doubles consonnes, les lettres muettes. */
const MOTS_CE2: readonly (readonly [string, string])[] = [
  ['chaussure', 'chaussure'], ['papillon', 'papillon'], ['oreille', 'oreille'], ['abeille', 'abeille'],
  ['couronne', 'couronne'], ['carotte', 'carotte'], ['tortue', 'tortue'], ['poisson', 'poisson'], ['canard', 'canard'],
  ['gâteau', 'gateau'], ['bateau', 'bateau'], ['chapeau', 'chapeau'], ['fenêtre', 'fenetre'], ['escargot', 'escargot'],
  ['éléphant', 'elephant'], ['serpent', 'serpent'], ['cheval', 'cheval'], ['trompette', 'trompette'],
  ['tambour', 'tambour'], ['violon', 'violon'], ['bougie', 'bougie'], ['crayon', 'crayon'],
]
/** CM1 et au-delà : le mot dans sa phrase, et la règle que l'erreur apprend. */
const PHRASES: Record<number, readonly (readonly [phrase: string, mot: string, regle: string])[]> = {
  4: [
    ['Les petites ___ jouent dans la cour.', 'filles', 'Au pluriel, le nom prend un s.'],
    ['Nous ___ un gâteau.', 'mangeons', 'Avec nous, « manger » garde son e : mangeons.'],
    ['Il a acheté des ___ rouges.', 'stylos', 'Au pluriel, le nom prend un s.'],
    ['Les ___ galopent dans le pré.', 'chevaux', 'Un cheval, des chevaux.'],
    ['Elle porte une robe ___.', 'blanche', 'Blanc devient blanche au féminin.'],
    ['Les enfants ___ une chanson.', 'chantent', 'Ils chantent : on écrit -ent sans le dire.'],
    ['Tu ___ très vite.', 'cours', 'Avec tu, le verbe finit presque toujours par s.'],
    ['J’ai mal aux deux ___.', 'genoux', 'Un genou, des genoux : il prend un x.'],
    ['La voisine est très ___.', 'gentille', 'Gentil devient gentille au féminin.'],
    ['Des ___ chantent au printemps.', 'oiseaux', 'Les noms en -eau prennent un x.'],
    ['Nous ___ à l’école demain.', 'irons', 'Aller, au futur : nous irons.'],
    ['Il fait froid, mets ton ___.', 'manteau', 'Le son o, à la fin, s’écrit souvent -eau.'],
    ['Je prends le bus tous les ___.', 'jours', 'Tous les jours : c’est un pluriel.'],
    ['Les feuilles sont ___.', 'vertes', 'Féminin pluriel : vertes.'],
  ],
  5: [
    ['Elles sont ___ hier soir.', 'parties', 'Avec être, on accorde : elles sont parties.'],
    ['Ils ___ arrivés en retard.', 'sont', 'On peut dire « étaient » : c’est sont.'],
    ['Nous ___ le film demain.', 'verrons', 'Voir, au futur : nous verrons, avec deux r.'],
    ['Quand j’étais petit, je ___ beaucoup.', 'jouais', 'À l’imparfait, avec je : -ais.'],
    ['Il faut ___ ses dents.', 'brosser', 'Après « il faut », l’infinitif : vendre, brosser.'],
    ['La porte est ___.', 'fermée', 'Avec être, on accorde : la porte est fermée.'],
    ['Des filles ___ et souriantes.', 'joyeuses', 'Joyeux devient joyeuses au féminin pluriel.'],
    ['Vous ___ la vérité.', 'dites', 'Exception : vous dites.'],
    ['Tous les ___ du village sont fleuris.', 'balcons', 'Tous les : c’est un pluriel.'],
    ['Il travaille ___.', 'beaucoup', 'Beaucoup finit par un p qu’on n’entend pas.'],
    ['Nous ___ un bon repas.', 'finissons', 'Finir, avec nous : finissons, deux s.'],
    ['Les clés sont ___ sous le lit.', 'tombées', 'Les clés : féminin pluriel, donc -ées.'],
  ],
  6: [
    ['Les fleurs que j’ai ___ sentent bon.', 'cueillies', 'Avec avoir, on accorde avec le COD placé avant : les fleurs.'],
    ['Il faut ___ les invités.', 'accueillir', 'Accueillir : deux c, et u avant e.'],
    ['Nous visitons un bel ___.', 'appartement', 'Appartement : deux p, un seul t au milieu.'],
    ['J’ai ___ ta voix.', 'reconnu', 'Reconnu : deux n.'],
    ['Il faut que tu ___ courageux.', 'sois', 'Après « il faut que » : le subjonctif, que tu sois.'],
    ['Elle ___ la mer au loin.', 'aperçoit', 'Apercevoir : un seul p, et la cédille devant o.'],
    ['Si j’avais le temps, je ___.', 'lirais', 'Après « si j’avais » : le conditionnel, je lirais.'],
    ['Il court très ___.', 'rapidement', 'Rapide + ment : rapidement.'],
    ['Une ___ de chevaliers avance.', 'armée', 'Le son é d’un nom féminin s’écrit souvent -ée.'],
    ['Le ___ se lève très tôt.', 'boulanger', 'Les métiers en -er : le boulanger.'],
    ['Autrefois, ils ___ la terre.', 'cultivaient', 'À l’imparfait, avec ils : -aient.'],
    ['Les lettres que tu as ___ sont belles.', 'écrites', 'Le COD « les lettres » est avant : on accorde.'],
  ],
}

/** Des lettres qui se confondent : de quoi hésiter, sans piéger. */
const CONFONDUES: Record<string, string> = {
  é: 'è', è: 'é', e: 'é', s: 'c', c: 's', t: 'd', d: 't', m: 'n', n: 'm', p: 'b', b: 'p', f: 'v', v: 'f',
  o: 'u', i: 'y', g: 'j', a: 'â', l: 'r', r: 'l', u: 'o', x: 's', h: 'n',
}

function enLettres(r: Rng, mot: string, enTrop: number): { solution: string[]; tuiles: string[] } {
  const solution = [...mot]
  const plus = tirer(r, [...new Set(solution.map((l) => CONFONDUES[l] ?? 'e'))], enTrop)
  return { solution, tuiles: melanger(r, [...solution, ...plus]) }
}

export const banqueDictee: Banque = (graine, n, cran) => {
  const r = rngDe(`dictee:${graine}`)
  const c = cranEcrit(cran)
  if (c === 1) {
    return tirer(r, SYLLABES, n).map(([coupe, image]): Manche => {
      const solution = coupe.split('-')
      const mot = solution.join('')
      const plus = tirer(r, SYLLABES_EN_TROP.filter((s) => !solution.includes(s)), solution.length > 2 ? 1 : 2)
      return {
        type: 'lettres', consigne: 'Écris le mot', mot, image, solution, tuiles: melanger(r, [...solution, ...plus]),
        dire: ['Écris le mot :', mot], explication: `On écrit : ${mot}.`,
      }
    })
  }
  if (c <= 3) {
    return tirer(r, c === 2 ? MOTS_CE1 : MOTS_CE2, n).map(([mot, image]): Manche => ({
      type: 'lettres', consigne: 'Écris le mot', mot, image, ...enLettres(r, mot, c === 2 ? 1 : 2),
      dire: ['Écris le mot :', mot], explication: `On écrit : ${mot}.`,
    }))
  }
  return tirer(r, PHRASES[c], n).map(([phrase, mot, regle]): Manche => ({
    type: 'lettres', consigne: 'Écris le mot qui manque', mot, phrase, ...enLettres(r, mot, 2),
    dire: [phrase.replace('___', mot), mot], explication: regle,
  }))
}

// ------------------------------------------------------------- tri des mots

type Tri = { consigne: string; paniers: readonly string[]; mots: readonly string[] }

/** Par panier, ses mots séparés par `|` ; `@` devant une image ; le groupe à trier entre **étoiles**. */
const TRIS: Record<number, readonly Tri[]> = {
  1: [
    { consigne: 'Un ou une ?', paniers: ['un', 'une'], mots: ['@lapin|@chien|@velo|@livre|@chapeau|@gateau|@bateau|@ballon|@citron|@pull|@lit|@cadeau|@lion|@soleil', '@pomme|@maison|@voiture|@fleur|@poule|@banane|@robe|@souris|@tortue|@chaise|@table|@vache|@lune|@couronne'] },
    { consigne: 'Combien de syllabes ?', paniers: ['1', '2', '3'], mots: ['@pain|@lait|@main|@feu|@pull|@lit|@bus', '@lapin|@bateau|@cochon|@souris|@maison|@velo', '@papillon|@elephant|@parapluie'] },
  ],
  2: [
    { consigne: 'Un nom ou un verbe ?', paniers: ['Nom', 'Verbe'], mots: ['le chat|la maison|un arbre|des billes|la maîtresse|mon vélo|une fleur|les nuages|ton cartable|la neige', 'manger|courir|dormir|sauter|lire|chanter|écrire|jouer|finir|dessiner'] },
    { consigne: 'Un seul, ou plusieurs ?', paniers: ['Singulier', 'Pluriel'], mots: ['le chien|une pomme|ma sœur|un oiseau|la voiture|mon livre', 'les chiens|des pommes|mes sœurs|des oiseaux|les voitures|trois livres'] },
  ],
  3: [
    { consigne: 'Nom, verbe ou adjectif ?', paniers: ['Nom', 'Verbe', 'Adjectif'], mots: ['montagne|boulanger|courage|jardin|rivière|école|sorcière|lumière', 'grandir|tomber|choisir|réussir|voyager|apprendre|attendre|nager', 'joyeux|immense|rapide|gentille|fragile|curieux|énorme|lourd'] },
    { consigne: 'Passé, présent ou futur ?', paniers: ['Passé', 'Présent', 'Futur'], mots: ['Hier, j’ai couru.|Il pleuvait.|Elle a chanté.|Nous étions petits.|Tu as gagné.', 'Je mange une pomme.|Il pleut.|Nous jouons.|Tu dors.|Elles rient.', 'Demain, je partirai.|Il neigera.|Nous verrons.|Tu grandiras.|Elles viendront.'] },
  ],
  4: [
    { consigne: 'Quelle est sa nature ?', paniers: ['Nom', 'Déterminant', 'Adjectif', 'Pronom'], mots: ['Le **facteur** sonne.|Une **tempête** arrive.|J’aime la **musique**.|Il a du **courage**.', '**Cette** fleur sent bon.|**Mes** amis jouent.|Il lit **son** livre.|**Trois** chats dorment.', 'Un **grand** arbre.|Une robe **légère**.|Ils sont **contents**.|La soupe est **chaude**.', '**Nous** partons.|**Elle** dessine.|Je **le** vois.|**Ils** chantent fort.'] },
    { consigne: 'Sujet ou verbe ?', paniers: ['Sujet', 'Verbe'], mots: ['**Le petit chat** dort.|**Mes cousins** arrivent demain.|Dans le ciel volent **des hirondelles**.|**Tu** chantes bien.|**La voisine de Paul** rit.', 'Le chien **aboie**.|Les élèves **écoutent** la maîtresse.|Demain, nous **irons** à la mer.|Elle **adore** les fraises.|Où **dorment** les hérissons ?'] },
  ],
  5: [
    { consigne: 'Quelle est sa fonction ?', paniers: ['Sujet', 'Verbe', 'COD'], mots: ['**Le renard** guette sa proie.|**Léa et Tom** préparent le repas.|Là-haut brille **une étoile**.|**Ma grand-mère** tricote.', 'Le pirate **cache** son trésor.|Nous **regardons** un film.|Les pompiers **éteignent** le feu.|Il **finira** son devoir.', 'Le chat attrape **une souris**.|Nous mangeons **des crêpes**.|Elle lit **un roman policier**.|Tu connais **ma sœur**.'] },
    { consigne: 'Quoi, quand ou où ?', paniers: ['COD', 'CC de temps', 'CC de lieu'], mots: ['Il range **sa chambre**.|Tu écoutes **la radio**.|Nous avons vu **un cerf**.|Elle dessine **un cheval**.', '**Demain**, il neigera.|Il dort **pendant le film**.|**Chaque matin**, elle court.|Nous partons **à midi**.', 'Il joue **dans le jardin**.|**Sous la table** dort le chien.|Elle lit **à la bibliothèque**.|Le chat dort **sur le lit**.'] },
  ],
  6: [
    { consigne: 'Quelle est sa fonction ?', paniers: ['COD', 'COI', 'Attribut du sujet'], mots: ['Il raconte **une histoire**.|Je **les** connais.|Nous espérons **la victoire**.|Elle aime **le chocolat**.', 'Il parle **à son frère**.|Elle **lui** répond.|Nous pensons **aux vacances**.|Tu te souviens **de moi**.', 'Le lion semble **féroce**.|Ma tante est **médecin**.|Ils deviennent **grands**.|La nuit paraît **longue**.'] },
    { consigne: 'Quelle est sa nature ?', paniers: ['Adverbe', 'Préposition', 'Conjonction'], mots: ['Il court **vite**.|Elle parle **doucement**.|Il fait **très** froid.|Nous arrivons **bientôt**.', 'Il part **avec** toi.|Le chat est **sous** le lit.|Un cadeau **pour** Léa.|Elle vient **de** Nantes.', 'Il pleut, **mais** je sors.|Paul **et** Lina rient.|Je crois **que** tu as raison.|Je reste, **car** j’ai sommeil.'] },
    { consigne: 'Quel temps ?', paniers: ['Imparfait', 'Passé simple', 'Plus-que-parfait'], mots: ['Il marchait.|Nous chantions.|Elles dormaient.|Tu riais.', 'Il marcha.|Elles chantèrent.|Il prit son épée.|Le roi vint.', 'Il avait marché.|Nous avions chanté.|Elle était partie.|Ils avaient fini.'] },
  ],
}

export const banqueTri: Banque = (graine, n, cran) => {
  const r = rngDe(`tri:${graine}`)
  // Un tri puis un autre : une consigne par moitié de partie, pas une par carte.
  const ordre = melanger(r, TRIS[cranEcrit(cran)])
  const parTri = Math.ceil(n / ordre.length)
  return ordre
    .flatMap((t) => {
      const tout = t.mots.flatMap((liste, bonne) => liste.split('|').map((mot) => ({ mot, bonne })))
      return tirer(r, tout, parTri).map(({ mot, bonne }): Manche => {
        const image = mot.startsWith('@')
        const nu = mot.replace(/[@*]/g, '')
        const groupe = mot.match(/\*\*(.+?)\*\*/)?.[1] ?? nu.replace(/\.$/, '')
        return {
          type: 'tri',
          consigne: t.consigne,
          dire: image ? [t.consigne] : [t.consigne, nu],
          carte: image ? { image: nu } : { texte: mot },
          paniers: t.paniers,
          bonne,
          explication: image ? `C’est « ${t.paniers[bonne]} ».` : `« ${groupe} » → ${t.paniers[bonne]}`,
        }
      })
    })
    .slice(0, n)
}

// -------------------------------------------------------------- conjugaison

const PERSONNES = ['je', 'tu', 'il', 'nous', 'vous', 'elles'] as const
type Temps = 'présent' | 'futur' | 'imparfait' | 'passé composé' | 'passé simple' | 'conditionnel'

const PRESENT = ['e', 'es', 'e', 'ons', 'ez', 'ent']
const FUTUR = ['ai', 'as', 'a', 'ons', 'ez', 'ont']
const IMPARFAIT = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']
const SIMPLE = ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent']
const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont']
const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont']

type Verbe = { inf: string; present: readonly string[]; imp: string; fut: string; pp: string; ps: readonly string[]; etre?: boolean }

const regulier = (inf: string): Verbe => {
  const base = inf.slice(0, -2)
  return { inf, present: PRESENT.map((t) => base + t), imp: base, fut: inf, pp: `${base}é`, ps: SIMPLE.map((t) => base + t) }
}
const verbe = (inf: string, present: string, imp: string, fut: string, pp: string, ps: string, etre = false): Verbe => ({
  inf, present: present.split(' '), imp, fut, pp, ps: ps.split(' '), etre,
})

const REGULIERS = ['chanter', 'jouer', 'parler', 'sauter', 'danser', 'regarder', 'marcher', 'dessiner'].map(regulier)
const IRREGULIERS: readonly Verbe[] = [
  verbe('être', 'suis es est sommes êtes sont', 'ét', 'ser', 'été', 'fus fus fut fûmes fûtes furent'),
  verbe('avoir', 'ai as a avons avez ont', 'av', 'aur', 'eu', 'eus eus eut eûmes eûtes eurent'),
  verbe('aller', 'vais vas va allons allez vont', 'all', 'ir', 'allé', 'allai allas alla allâmes allâtes allèrent', true),
  verbe('faire', 'fais fais fait faisons faites font', 'fais', 'fer', 'fait', 'fis fis fit fîmes fîtes firent'),
  verbe('dire', 'dis dis dit disons dites disent', 'dis', 'dir', 'dit', 'dis dis dit dîmes dîtes dirent'),
  verbe('venir', 'viens viens vient venons venez viennent', 'ven', 'viendr', 'venu', 'vins vins vint vînmes vîntes vinrent', true),
  verbe('pouvoir', 'peux peux peut pouvons pouvez peuvent', 'pouv', 'pourr', 'pu', 'pus pus put pûmes pûtes purent'),
  verbe('vouloir', 'veux veux veut voulons voulez veulent', 'voul', 'voudr', 'voulu', 'voulus voulus voulut voulûmes voulûtes voulurent'),
  verbe('voir', 'vois vois voit voyons voyez voient', 'voy', 'verr', 'vu', 'vis vis vit vîmes vîtes virent'),
  verbe('prendre', 'prends prends prend prenons prenez prennent', 'pren', 'prendr', 'pris', 'pris pris prit prîmes prîtes prirent'),
  verbe('finir', 'finis finis finit finissons finissez finissent', 'finiss', 'finir', 'fini', 'finis finis finit finîmes finîtes finirent'),
]

export function formes(v: Verbe, temps: Temps): string[] {
  switch (temps) {
    case 'présent': return [...v.present]
    case 'imparfait': return IMPARFAIT.map((t) => v.imp + t)
    case 'futur': return FUTUR.map((t) => v.fut + t)
    case 'conditionnel': return IMPARFAIT.map((t) => v.fut + t)
    case 'passé simple': return [...v.ps]
    case 'passé composé':
      return (v.etre ? ETRE : AVOIR).map((a, p) => `${a} ${v.pp}${!v.etre ? '' : p === 5 ? 'es' : p >= 3 ? 's' : ''}`)
  }
}

/** « je ai » → « j’ai ». */
export function sujetDevant(sujet: string, forme: string): string {
  return sujet === 'je' && /^[aeiouéêh]/i.test(forme) ? 'j’' : `${sujet} `
}

const CONJUGAISONS: Record<number, { verbes: readonly Verbe[]; temps: readonly Temps[] }> = {
  1: { verbes: REGULIERS, temps: ['présent'] },
  2: { verbes: [...REGULIERS, ...IRREGULIERS.slice(0, 2)], temps: ['présent'] },
  3: { verbes: [...REGULIERS.slice(0, 5), ...IRREGULIERS.slice(0, 5)], temps: ['présent', 'futur'] },
  4: { verbes: [...REGULIERS.slice(0, 4), ...IRREGULIERS], temps: ['présent', 'futur', 'imparfait'] },
  5: { verbes: [...REGULIERS.slice(0, 3), ...IRREGULIERS], temps: ['futur', 'imparfait', 'passé composé'] },
  6: { verbes: [...REGULIERS.slice(0, 2), ...IRREGULIERS], temps: ['passé simple', 'conditionnel', 'passé composé'] },
}

export const banqueConjugaison: Banque = (graine, n, cran) => {
  const r = rngDe(`conjugaison:${graine}`)
  const { verbes, temps } = CONJUGAISONS[cranEcrit(cran)]
  const sortie: Manche[] = []
  const vus = new Set<string>()
  for (let i = 0; sortie.length < n; i++) {
    const v = un(r, verbes)
    const t = temps[i % temps.length]
    const toutes = formes(v, t)
    // Le passé simple ne s'apprend qu'à la troisième personne, celle des récits.
    const p = t === 'passé simple' ? un(r, [2, 5]) : Math.floor(r() * 6)
    const bonne = toutes[p]
    const cle = `${v.inf}:${t}:${p}`
    if (vus.has(cle) && i < n * 10) continue
    vus.add(cle)
    // « au passé simple, il finit » : le présent s'écrit pareil, on ne le piège pas.
    const autres = [...toutes, ...temps.map((x) => formes(v, x)[p]), formes(v, 'imparfait')[p], formes(v, 'futur')[p]].filter(
      (f, k, l) => f !== bonne && l.indexOf(f) === k && sujetDevant(PERSONNES[p], f) === sujetDevant(PERSONNES[p], bonne),
    )
    if (autres.length < 3) continue
    const sujet = sujetDevant(PERSONNES[p], bonne)
    sortie.push({
      type: 'choix',
      affichage: 'nombres',
      consigne: `${sujet.trim()} ___ (${v.inf}, ${t})`,
      dire: [`Le verbe ${v.inf}, au ${t}, avec ${PERSONNES[p]}.`],
      explication: `${sujet}${bonne}`,
      ...choisir(r, { texte: bonne }, melanger(r, autres).slice(0, 3).map((texte) => ({ texte }))),
    })
  }
  return sortie
}

// -------------------------------------------------------- chasse à la faute

/** La faute entre crochets : `[faux|juste|pourquoi]`. */
const FAUTES: Record<number, readonly string[]> = {
  1: [
    'Le [cha|chat|Chat finit par un t muet.] dort.',
    'Je [manje|mange|Le son j de manger s’écrit g.] une pomme.',
    'Il a un [velo|vélo|Vélo prend un accent.] rouge.',
    'La [pome|pomme|Pomme a deux m.] est verte.',
    'Tu [a|as|Tu as, avec un s.] un chien.',
    'Les [chien|chiens|Plusieurs chiens : un s.] courent.',
  ],
  2: [
    'Les [oiseau|oiseaux|Plusieurs oiseaux : un x.] chantent.',
    'Nous [jouont|jouons|Nous jouons : -ons.] au ballon.',
    'Ma [seur|sœur|Sœur s’écrit avec œ.] rit.',
    'Tu [mange|manges|Tu manges, avec un s.] trop vite.',
    'Il [fé|fait|Il fait, du verbe faire.] beau.',
    'Je suis [contant|content|Content s’écrit avec un e.] de toi.',
    'Elle a une robe [vert|verte|Une robe verte : au féminin.].',
  ],
  3: [
    'Les enfants [joue|jouent|Ils jouent : -ent.] dehors.',
    'Il [et|est|On peut dire « était » : est.] très grand.',
    'J’ai [mangai|mangé|Après « j’ai » : mangé.] du pain.',
    'Mon frère [à|a|On peut dire « avait » : a, sans accent.] sept ans.',
    'Je vais [a|à|On ne peut pas dire « avait » : à, avec un accent.] la piscine.',
    'Les petites [fille|filles|Les petites filles : pluriel.] dansent.',
    'Tu [prend|prends|Tu prends, avec un s.] le bus.',
    'Nous avons deux [cheval|chevaux|Un cheval, des chevaux.].',
    'Il y a [boucou|beaucoup|Beaucoup finit par un p muet.] de neige.',
    'La [metresse|maîtresse|Maîtresse : î et deux s.] écrit.',
  ],
  4: [
    'Les fleurs [son|sont|On peut dire « étaient » : sont.] jaunes.',
    'Il prend [sont|son|On peut dire « mon » : son.] manteau.',
    'Elles [finis|finissent|Elles finissent : -ent.] leur dessin.',
    'Demain, je [mangerez|mangerai|Au futur, avec je : -ai.] une glace.',
    'Des chemises [blanche|blanches|Féminin pluriel : blanches.] sèchent.',
    'Hier, il [jouer|jouait|Hier : c’est l’imparfait.] dans la cour.',
    'Vous [faisez|faites|Vous faites : c’est une exception.] du bruit.',
    'Les [journals|journaux|Un journal, des journaux.] arrivent.',
    'Il [ma|m’a|Il a donné à moi : m’a.] donné un livre.',
    'Je [voie|vois|Je vois, avec un s.] un avion.',
  ],
  5: [
    'Elle est [parti|partie|Avec être, on accorde : partie.] tôt.',
    'Il faut [rangé|ranger|On peut dire « vendre » : ranger.] ta chambre.',
    'Ils sont tous [perdu|perdus|Ils : perdus, avec un s.].',
    '[Ses|Ces|On montre : ces montagnes-là.] montagnes-là sont hautes.',
    'Il [c’est|s’est|Il s’est, du verbe « se tromper ».] trompé.',
    'Je ne sais pas [ou|où|C’est un lieu : où, avec un accent.] tu vas.',
    'Tous les [élève|élèves|Tous les : pluriel.] écoutent.',
    'Les valises sont [lourde|lourdes|Féminin pluriel : lourdes.].',
    'Il a [prit|pris|Une leçon apprise : pris, avec un s.] le train.',
    'Nous avons [chanter|chanté|Après avoir : chanté.] ensemble.',
  ],
  6: [
    'Les pommes que j’ai [mangé|mangées|Le COD « les pommes » est avant : on accorde.] étaient bonnes.',
    'Il faut qu’il [vient|vienne|Après « il faut que » : le subjonctif.] vite.',
    'Si tu [viendrais|venais|Les « si » n’aiment pas les « -rais ».], nous jouerions.',
    'La [plus-part|plupart|Plupart, en un seul mot.] des élèves rient.',
    'Il a [accepter|accepté|Après avoir : accepté.] ton cadeau.',
    'Elle [apperçoit|aperçoit|Apercevoir : un seul p.] la mer.',
    'Les chevaux [galopait|galopaient|Les chevaux : -aient.] au loin.',
    '[Malgrés|Malgré|Malgré ne prend jamais de s.] la pluie, il court.',
    'Elle lui a [parlée|parlé|« lui » n’est pas un COD : pas d’accord.] hier.',
    'Ce sont des histoires [vrais|vraies|Des histoires : féminin pluriel.].',
  ],
}

export const banqueFaute: Banque = (graine, n, cran) => {
  const r = rngDe(`faute:${graine}`)
  return tirer(r, FAUTES[cranEcrit(cran)], n).map((brut): Manche => {
    const m = /\[([^|]+)\|([^|]+)\|([^\]]+)\]/.exec(brut)!
    const mots = (s: string) => s.split(/\s+/).filter(Boolean)
    const gauche = mots(brut.slice(0, m.index))
    // « elle est perdue. » : la ponctuation qui suit reste collée au mot.
    const [, colle, suite] = /^([.,!?]*)(.*)$/.exec(brut.slice(m.index + m[0].length))!
    return {
      type: 'choix',
      affichage: 'phrase',
      consigne: 'Touche le mot mal écrit',
      cartes: [...gauche, m[1] + colle, ...mots(suite)].map((texte) => ({ texte })),
      bonne: gauche.length,
      explication: `${m[2]} : ${m[3]}`,
    }
  })
}
