// LE NOM D'UNE MATIÈRE AVEC SON ARTICLE (19/11/2026, Lucas : le bouton de
// l'affiche d'un gardien doit dire « Réviser l'espagnol », pas « Réviser le
// Taureau des Terres du Soleil »).
//
// Pur et sans base : les noms viennent du catalogue (`subjects.name`, du
// collège au supérieur). Les cas que la règle ne devine pas sont écrits à la
// main ; la règle couvre le reste (élision devant une voyelle ou un h muet,
// pluriel, terminaisons féminines). Un sigle inconnu garde sa graphie, sans
// article : « Réviser PASS » vaut mieux qu'un genre inventé.

/** Clés normalisées (sans accents, minuscules) → forme écrite à l'écran. */
const PARTICULIERS: Readonly<Record<string, string>> = {
  mathematiques: 'les maths',
  maths: 'les maths',
  francais: 'le français',
  svt: 'les SVT',
  'sciences de la vie et de la terre': 'les SVT',
  ses: 'les SES',
  'sciences economiques et sociales': 'les SES',
  nsi: 'la NSI',
  emc: 'l’EMC',
  eps: 'l’EPS',
  hggsp: 'l’HGGSP',
  hlp: 'l’HLP',
  llcer: 'la LLCER',
  sport: 'le sport',
  'physique-chimie': 'la physique-chimie',
  'histoire-geographie': 'l’histoire-géo',
  'histoire-geo': 'l’histoire-géo',
  'histoire geographie': 'l’histoire-géo',
}

function normaliser(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

const VOYELLE = /^[aeiouyh]/
// Le premier mot dit le genre : « Culture générale », « Gestion de projet ».
const FEMININ = /(ie|ique|ure|ion|ite|ence|ance|ose)$/
// « Sciences… », « Statistiques » sont des pluriels ; « Chinois », « Japonais » non.
const PLURIEL = /[sx]$/
const SINGULIER_EN_S = /(ais|ois)$/

/** « Espagnol » → « l'espagnol », « Mathématiques » → « les maths ». */
export function matiereAvecArticle(nom: string): string {
  const propre = nom.trim().replace(/\s+/g, ' ')
  if (!propre) return ''
  const cle = normaliser(propre)
  const ecrit = PARTICULIERS[cle]
  if (ecrit) return ecrit
  // Un sigle inconnu (« PASS ») : sa graphie, sans deviner son genre.
  if (propre === propre.toUpperCase() && /[A-Z]/.test(propre)) return propre

  const minuscule = propre.charAt(0).toLowerCase() + propre.slice(1)
  if (VOYELLE.test(cle)) return `l’${minuscule}`
  const premierMot = cle.split(/[\s-]/)[0]
  if (PLURIEL.test(premierMot) && !SINGULIER_EN_S.test(premierMot)) return `les ${minuscule}`
  if (FEMININ.test(premierMot)) return `la ${minuscule}`
  return `le ${minuscule}`
}
