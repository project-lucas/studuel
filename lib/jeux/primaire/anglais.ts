// L'ANGLAIS DU PRIMAIRE : Écoute et touche (un mot, puis une petite phrase), et
// la Phrase en vrac des CM.
import { EN_ANGLAIS } from '@/lib/primaire'
import { choisir, cranEcrit, melanger, rngDe, tirer, vraiMelange } from '@/lib/jeux/primaire/outils'
import type { Banque, Manche } from '@/lib/jeux/primaire/types'

/** Par thème : les images se ressemblent, l'oreille fait la différence. */
const THEMES: Record<string, readonly (readonly [anglais: string, image: string, francais: string])[]> = {
  animaux: [['cat', 'chaton', 'le chat'], ['dog', 'chien', 'le chien'], ['rabbit', 'lapin', 'le lapin'], ['fish', 'poisson', 'le poisson'], ['bird', 'oiseau', 'l’oiseau'], ['horse', 'cheval', 'le cheval'], ['cow', 'vache', 'la vache'], ['pig', 'cochon', 'le cochon'], ['duck', 'canard', 'le canard'], ['lion', 'lion', 'le lion'], ['frog', 'grenouille', 'la grenouille'], ['snake', 'serpent', 'le serpent'], ['mouse', 'souris', 'la souris'], ['elephant', 'elephant', 'l’éléphant']],
  aVoir: [['sun', 'soleil', 'le soleil'], ['moon', 'lune', 'la lune'], ['star', 'etoile', 'l’étoile'], ['tree', 'arbre', 'l’arbre'], ['flower', 'fleur', 'la fleur'], ['rain', 'pluie', 'la pluie'], ['snow', 'neige', 'la neige'], ['wind', 'vent', 'le vent']],
  manger: [['apple', 'pomme', 'la pomme'], ['banana', 'banane', 'la banane'], ['lemon', 'citron', 'le citron'], ['pear', 'poire', 'la poire'], ['strawberry', 'fraise', 'la fraise'], ['carrot', 'carotte', 'la carotte'], ['bread', 'pain', 'le pain'], ['milk', 'lait', 'le lait'], ['egg', 'oeuf', 'l’œuf'], ['cake', 'gateau', 'le gâteau'], ['juice', 'jus', 'le jus']],
  maison: [['table', 'table', 'la table'], ['chair', 'chaise', 'la chaise'], ['bed', 'lit', 'le lit'], ['door', 'porte', 'la porte'], ['window', 'fenetre', 'la fenêtre'], ['house', 'maison', 'la maison'], ['book', 'livre', 'le livre'], ['key', 'cle', 'la clé'], ['bag', 'cartable', 'le sac']],
  rouler: [['car', 'voiture', 'la voiture'], ['bus', 'bus', 'le bus'], ['bike', 'velo', 'le vélo'], ['plane', 'avion', 'l’avion'], ['boat', 'bateau', 'le bateau'], ['train', 'h-train', 'le train']],
  habits: [['hat', 'chapeau', 'le chapeau'], ['dress', 'robe', 'la robe'], ['shoe', 'chaussure', 'la chaussure'], ['T-shirt', 'tshirt', 'le T-shirt'], ['sweater', 'pull', 'le pull'], ['umbrella', 'parapluie', 'le parapluie']],
  verbes: [['run', 'courir', 'courir'], ['jump', 'sauter', 'sauter'], ['swim', 'nager', 'nager'], ['sleep', 'dormir', 'dormir'], ['eat', 'manger', 'manger'], ['drink', 'boire', 'boire'], ['read', 'lire', 'lire'], ['sing', 'chanter', 'chanter']],
  emotions: [['happy', 'content', 'content'], ['sad', 'triste', 'triste'], ['angry', 'colere', 'en colère'], ['cold', 'froid', 'froid'], ['hot', 'chaud', 'chaud'], ['tired', 'fatigue', 'fatigué']],
}

/** Des phrases dont la réponse est une image, et les images qui font hésiter. */
const PHRASES: Record<number, readonly (readonly [anglais: string, image: string, leurres: string, francais: string])[]> = {
  4: [
    ['The boy is sleeping.', 'dormir', 'lire courir manger', 'Le garçon dort.'],
    ['She is running.', 'courir', 'nager lire pedaler', 'Elle court.'],
    ['He is drinking milk.', 'boire', 'manger lait dormir', 'Il boit du lait.'],
    ['She is reading a book.', 'lire', 'livre chanter manger', 'Elle lit un livre.'],
    ['He is singing a song.', 'chanter', 'boire sauter lire', 'Il chante une chanson.'],
    ['I am swimming.', 'nager', 'courir poisson sauter', 'Je nage.'],
    ['It is raining.', 'pluie', 'neige vent soleil', 'Il pleut.'],
    ['It is snowing.', 'neige', 'pluie vent soleil', 'Il neige.'],
    ['I am tired.', 'fatigue', 'content triste colere', 'Je suis fatigué.'],
    ['He is angry.', 'colere', 'content triste fatigue', 'Il est en colère.'],
    ['I like apples.', 'pomme', 'poire banane fraise', 'J’aime les pommes.'],
    ['I go to school by bus.', 'bus', 'velo voiture h-train', 'Je vais à l’école en bus.'],
  ],
  5: [
    ['It is an animal. It can fly.', 'oiseau', 'poisson cheval grenouille', 'C’est un animal qui vole.'],
    ['It is yellow. You can eat it. Monkeys love it.', 'banane', 'soleil citron fraise', 'C’est jaune, et les singes en raffolent.'],
    ['You wear it on your head.', 'chapeau', 'chaussure pull robe', 'On le porte sur la tête.'],
    ['You sleep in it.', 'lit', 'chaise table porte', 'On y dort.'],
    ['It is very big and it lives in the sea.', 'baleine', 'elephant poisson canard', 'C’est très grand et ça vit dans la mer.'],
    ['You open it to enter the house.', 'porte', 'fenetre cle lit', 'On l’ouvre pour entrer.'],
    ['It has got two wheels.', 'velo', 'voiture bus avion', 'Il a deux roues.'],
    ['You use it when it rains.', 'parapluie', 'chapeau tshirt soleil', 'On s’en sert quand il pleut.'],
    ['It gives us milk.', 'vache', 'cochon poule cheval', 'Elle nous donne du lait.'],
    ['It has got eight legs.', 'araignee', 'abeille chien tortue', 'Elle a huit pattes.'],
    ['You can see it at night.', 'lune', 'soleil arbre fleur', 'On la voit la nuit.'],
    ['She is eating a slice of pizza.', 'manger', 'boire lire gateau', 'Elle mange une part de pizza.'],
  ],
  6: [
    ['Yesterday, he broke a vase.', 's-vase', 's-portefeuille s-robinet s-dispute', 'Hier, il a cassé un vase.'],
    ['He has just found a wallet.', 's-portefeuille', 's-vase s-dechets s-blesse', 'Il vient de trouver un portefeuille.'],
    ['Somebody forgot to turn off the water.', 's-robinet', 's-feu jour-bain pluie', 'Quelqu’un a oublié de couper l’eau.'],
    ['They are fighting over a ball.', 's-dispute', 's-vote s-seul jour-recre', 'Ils se disputent un ballon.'],
    ['He usually brushes his teeth before going to bed.', 'jour-dents', 'jour-nuit jour-bain jour-dejeuner', 'Il se brosse les dents avant de dormir.'],
    ['He must wait before crossing the street.', 's-rue', 's-bus jour-chemin s-casque', 'Il doit attendre avant de traverser.'],
    ['They lived in caves a long time ago.', 'h-prehistoire', 'h-romains h-roi h-lune', 'Ils vivaient dans des grottes.'],
    ['He was the first man to walk there.', 'h-lune', 'h-caravelle h-train h-roi', 'Le premier à y marcher.'],
    ['He looks lonely: nobody is playing with him.', 's-seul', 's-nouveau content jour-recre', 'Il a l’air seul.'],
    ['The kitchen is on fire!', 's-feu', 's-robinet vapeur soleil', 'La cuisine brûle !'],
  ],
}
const THEMES_PAR_CRAN: Record<number, readonly string[]> = {
  1: ['animaux', 'manger'],
  2: ['animaux', 'manger', 'rouler', 'aVoir'],
  3: ['maison', 'habits', 'verbes', 'emotions', 'aVoir'],
}

export const banqueEcoute: Banque = (graine, n, cran) => {
  const r = rngDe(`ecoute:${graine}`)
  const c = cranEcrit(cran)
  if (c <= 3) {
    const mots = THEMES_PAR_CRAN[c].flatMap((t) => THEMES[t].map((m) => ({ m, voisins: THEMES[t] })))
    return tirer(r, mots, n).map(({ m: [anglais, image, francais], voisins }): Manche => ({
      type: 'choix',
      affichage: 'images',
      consigne: 'Écoute et touche',
      ecoute: anglais,
      dire: [EN_ANGLAIS + anglais],
      explication: `${anglais}, c’est « ${francais} ».`,
      ...choisir(r, { image }, melanger(r, voisins.filter((v) => v[0] !== anglais)).slice(0, 3).map((v) => ({ image: v[1] }))),
    }))
  }
  return tirer(r, PHRASES[c], n).map(([anglais, image, leurres, francais], i): Manche => c === 6 && i % 2 === 1 ? {
    // Au collège, une phrase sur deux se traduit : le jeu rejoint Traduction flash.
    type: 'choix',
    affichage: 'liste',
    consigne: 'Écoute et traduis',
    ecoute: anglais,
    dire: [EN_ANGLAIS + anglais],
    explication: francais,
    ...choisir(r, { texte: francais }, melanger(r, PHRASES[6].filter((p) => p[0] !== anglais)).slice(0, 3).map((p) => ({ texte: p[3] }))),
  } : ({
    type: 'choix',
    affichage: 'images',
    consigne: 'Écoute et touche',
    ecoute: anglais,
    dire: [EN_ANGLAIS + anglais],
    explication: francais,
    ...choisir(r, { image }, leurres.split(' ').map((i) => ({ image: i }))),
  }))
}

// ------------------------------------------------------------ phrase en vrac

/** Une seule remise en ordre possible : pas de mot qui se déplace. */
const VRAC: Record<number, readonly (readonly [string, string])[]> = {
  3: [['I like cats', 'J’aime les chats.'], ['My name is Tom', 'Je m’appelle Tom.'], ['I am ten', 'J’ai dix ans.'], ['She is happy', 'Elle est contente.'], ['I can swim', 'Je sais nager.'], ['He likes apples', 'Il aime les pommes.']],
  4: [['I have got a dog', 'J’ai un chien.'], ['I do not like milk', 'Je n’aime pas le lait.'], ['My favourite colour is blue', 'Ma couleur préférée est le bleu.'], ['She can play the guitar', 'Elle sait jouer de la guitare.'], ['There is a cat', 'Il y a un chat.'], ['We are at school', 'Nous sommes à l’école.'], ['I live in France', 'J’habite en France.'], ['He has got blue eyes', 'Il a les yeux bleus.'], ['This is my red bag', 'Voici mon sac rouge.'], ['They play in the garden', 'Ils jouent dans le jardin.']],
  5: [['What is your name', 'Comment t’appelles-tu ?'], ['Do you like football', 'Aimes-tu le football ?'], ['Where do you live', 'Où habites-tu ?'], ['Have you got a sister', 'As-tu une sœur ?'], ['She does not eat meat', 'Elle ne mange pas de viande.'], ['I get up at seven', 'Je me lève à sept heures.'], ['How old are you', 'Quel âge as-tu ?'], ['Can you open the window', 'Peux-tu ouvrir la fenêtre ?'], ['My brother is reading a book', 'Mon frère lit un livre.'], ['There are two birds outside', 'Il y a deux oiseaux dehors.']],
  6: [['She has never been to London', 'Elle n’est jamais allée à Londres.'], ['We did not see the film', 'Nous n’avons pas vu le film.'], ['What are you going to do', 'Que vas-tu faire ?'], ['He is taller than his father', 'Il est plus grand que son père.'], ['I was watching TV when you called', 'Je regardais la télé quand tu as appelé.'], ['You must not run here', 'Tu ne dois pas courir ici.'], ['Did you sleep well', 'As-tu bien dormi ?'], ['It is the best game ever', 'C’est le meilleur jeu de tous les temps.'], ['My mother went to the market', 'Ma mère est allée au marché.'], ['Who wrote this book', 'Qui a écrit ce livre ?']],
}

export const banquePhrase: Banque = (graine, n, cran) => {
  const r = rngDe(`phrase:${graine}`)
  return tirer(r, VRAC[Math.max(3, cranEcrit(cran))], n).map(([anglais, francais]): Manche => {
    const mots = anglais.split(' ')
    return {
      type: 'ordre',
      affichage: 'mots',
      consigne: francais,
      dire: [francais],
      explication: anglais,
      cartes: mots.map((texte) => ({ texte })),
      melange: vraiMelange(r, mots.length),
    }
  })
}
