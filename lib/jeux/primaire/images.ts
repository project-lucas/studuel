import { OBJETS } from '@/lib/figures/figures'

/** Les images propres aux jeux (Google Flow, assets-sources/primaire/jeux/decouper.py). */
export const IMAGES_JEUX = (
  'guitare piano trompette tambour violon flute maracas xylophone cloche ' +
  'courir sauter nager dormir manger boire lire chanter pedaler ' +
  'jour-reveil jour-dejeuner jour-chemin jour-classe jour-cantine jour-recre jour-bain jour-dents jour-nuit ' +
  'h-prehistoire h-egypte h-gaulois h-romains h-chateau h-caravelle h-roi h-train h-lune ' +
  'lion elephant grenouille serpent aigle baleine araignee escargot cheval ' +
  's-seul s-dispute s-blesse s-dechets s-vase s-robinet s-rue s-casque s-portefeuille ' +
  's-moquerie s-message s-inconnu s-feu s-bus s-nouveau s-fille-foot s-vote s-marianne ' +
  'content triste colere froid chaud fatigue pluie neige vent ' +
  'caillou jus buche vapeur huile bouteille bocal carton trognon ' +
  'table chaise lit porte fenetre cartable bus oiseau tshirt'
).split(' ')

const JEUX = new Set(IMAGES_JEUX)
const OBJ = new Set<string>(OBJETS)

/** L'adresse d'une image de jeu par son nom, ou null si elle n'existe pas. */
export function imageJeu(nom: string): string | null {
  if (JEUX.has(nom)) return `/images/primaire/jeux/${nom}.webp`
  if (OBJ.has(nom)) return `/images/primaire/objets/${nom}.webp`
  return null
}
