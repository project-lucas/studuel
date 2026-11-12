// Règles de français — le salon d'orthographe, conjugaison et accords inspiré
// du Projet Voltaire, ouvert à toutes les classes (de la 6e au Master).
//
// Chaque item présente une phrase réaliste comportant un point de règle précis
// (homophones, accord du participe passé, conjugaison du futur vs conditionnel,
// subjonctif, verbes pronominaux, adjectifs de couleur, syntaxe Voltaire) et
// quatre formes candidates, suivies de la « Règle d'or » explicative.
//
// La banque est graduée en 5 paliers :
//   · Palier 1 : Fondamentaux (homophones, présent, futur vs conditionnel)
//   · Palier 2 : Consolidation (infinitif/participe, leur/leurs, tout/tous)
//   · Palier 3 : Brevet & Lycée (COD placé avant, verbes pièges, subjonctif)
//   · Palier 4 : Supérieur & Certificat Voltaire (pronominaux, nombres, même)
//   · Palier 5 : Excellence Voltaire (après que, pallier, couleurs, collectifs)

import { seededRng, type ModeQuestion } from '@/lib/defi-modes'
import { DEFAULT_PALIER, clampPalier } from '@/lib/jeux/paliers'
import { shuffleWith } from '@/lib/jeux/shuffle'

export type RegleFrancaisItem = {
  id: string
  tier: 1 | 2 | 3 | 4 | 5
  prompt: string
  /** La première option est toujours la forme correcte. */
  options: readonly [string, string, string, string]
  regle: string
}

export const REGLES_FRANCAIS: readonly RegleFrancaisItem[] = [
  // ======================== PALIER 1 : FONDAMENTAUX =========================
  {
    id: 'futur-ferai',
    tier: 1,
    prompt: 'Complète : « Demain matin, je ___ tout mon possible. »',
    options: ['ferai', 'ferais', 'faisais', 'fera'],
    regle: 'Règle Voltaire : au futur simple (« Demain »), la 1re personne du singulier prend -ai sans s (« je ferai »). Avec un s, c’est le conditionnel.',
  },
  {
    id: 'homophone-a',
    tier: 1,
    prompt: 'Complète : « Il ___ oublié de fermer la porte ___ clé. »',
    options: ['a … à', 'à … a', 'a … a', 'à … à'],
    regle: 'Règle Voltaire : on écrit « a » sans accent quand on peut remplacer par « avait » (« Il avait oublié »), et « à » avec accent sinon.',
  },
  {
    id: 'present-appeler',
    tier: 1,
    prompt: 'Complète au présent : « Tu ___ ton ami dès que tu arrives. »',
    options: ['appelles', 'appeles', 'appelle', 'appels'],
    regle: 'Règle Voltaire : le verbe « appeler » double le l devant un e muet (« tu appelles ») et prend un s avec « tu ».',
  },
  {
    id: 'homophone-son-sont',
    tier: 1,
    prompt: 'Complète : « Ses cousins ___ arrivés avec ___ chien. »',
    options: ['sont … son', 'son … sont', 'sont … sont', 'son … son'],
    regle: 'Règle Voltaire : « sont » est le verbe être (« étaient arrivés ») ; « son » est le déterminant possessif (« mon chien »).',
  },
  {
    id: 'present-manger',
    tier: 1,
    prompt: 'Complète au présent : « Chaque midi, nous ___ à la cantine. »',
    options: ['mangeons', 'mangons', 'mangeont', 'mangions'],
    regle: 'Règle Voltaire : les verbes en -ger gardent un e après le g devant a et o (« nous mangeons ») pour conserver le son [ʒ].',
  },
  {
    id: 'homophone-ce-se',
    tier: 1,
    prompt: 'Complète : « ___ matin, elle ___ prépare très vite. »',
    options: ['Ce … se', 'Se … ce', 'Ce … ce', 'Se … se'],
    regle: 'Règle Voltaire : « ce » accompagne un nom (« ce matin »), tandis que « se » précède un verbe pronominal (« se préparer »).',
  },
  {
    id: 'present-lancer',
    tier: 1,
    prompt: 'Complète au présent : « Nous ___ le défi maintenant. »',
    options: ['lançons', 'lancons', 'lançont', 'lancions'],
    regle: 'Règle Voltaire : les verbes en -cer prennent une cédille (ç) devant a et o (« nous lançons ») pour garder le son [s].',
  },
  {
    id: 'homophone-ou',
    tier: 1,
    prompt: 'Complète : « Dans la ville ___ tu habites, prends le bus ___ le tram. »',
    options: ['où … ou', 'ou … où', 'où … où', 'ou … ou'],
    regle: 'Règle Voltaire : « ou » sans accent peut être remplacé par « ou bien » ; « où » avec accent indique le lieu ou le temps.',
  },

  // ======================= PALIER 2 : CONSOLIDATION =========================
  {
    id: 'er-ou-e',
    tier: 2,
    prompt: 'Complète : « Il a ___ sa montre avant d’all___ nag___. »',
    options: ['ôté … aller … nager', 'ôter … aller … nager', 'ôté … allé … nagé', 'ôter … allé … nager'],
    regle: 'Règle Voltaire : remplace par un verbe du 3e groupe comme « mordre / mordu ». « Il a mordu » → -é ; « avant de mordre » → -er.',
  },
  {
    id: 'leur-leurs',
    tier: 2,
    prompt: 'Complète : « Je ___ ai demandé de ranger ___ affaires. »',
    options: ['leur … leurs', 'leurs … leur', 'leur … leur', 'leurs … leurs'],
    regle: 'Règle Voltaire : placé devant un verbe, « leur » (= à eux) est invariable ! Devant un nom pluriel (« affaires »), il prend un s.',
  },
  {
    id: 'imperatif-s',
    tier: 2,
    prompt: 'À l’impératif présent, quelle phrase est correctement écrite ?',
    options: ['Mange ta soupe et écoute bien !', 'Manges ta soupe et écoutes bien !', 'Mange ta soupe et écoutes bien !', 'Manges ta soupe et écoute bien !'],
    regle: 'Règle Voltaire : à l’impératif présent (2e pers. du singulier), les verbes en -er ne prennent jamais de s final (sauf devant en et y : « Manges-en »).',
  },
  {
    id: 'imperatif-vas-y',
    tier: 2,
    prompt: 'Complète à l’impératif : « ___-y vite et ___ chercher ton sac ! »',
    options: ['Vas … va', 'Va … va', 'Vas … vas', 'Va … vas'],
    regle: 'Règle Voltaire : « Va » prend un s euphonique uniquement quand il est suivi du pronom « y » (« Vas-y ! », mais « Va voir ! »).',
  },
  {
    id: 'tout-toute',
    tier: 2,
    prompt: 'Complète : « ___ les semaines, ils révisent ___ la journée. »',
    options: ['Toutes … toute', 'Toute … toute', 'Tous … toute', 'Toutes … toutes'],
    regle: 'Règle Voltaire : le déterminant « tout » s’accorde en genre et en nombre avec le nom qu’il accompagne (« les semaines » fém. plur., « la journée » fém. sing.).',
  },
  {
    id: 'sujet-eloigne',
    tier: 2,
    prompt: 'Complète : « La boîte de chocolats que tu vois ___ sur la table. »',
    options: ['est posée', 'sont posés', 'sont posées', 'est posé'],
    regle: 'Règle Voltaire : ne t’accorde pas avec le complément « de chocolats » ! Le noyau du sujet est « La boîte » (féminin singulier).',
  },
  {
    id: 'ces-ses',
    tier: 2,
    prompt: 'Complète : « Léa a rangé ___ propres cahiers et ___ livres-là. »',
    options: ['ses … ces', 'ces … ses', 'ses … ses', 'ces … ces'],
    regle: 'Règle Voltaire : « ses » est possessif (les siens) ; « ces » est démonstratif (ceux-là, que l’on montre).',
  },

  // ====================== PALIER 3 : BREVET & LYCÉE =========================
  {
    id: 'cod-avant-avoir',
    tier: 3,
    prompt: 'Complète : « Quelles belles photos tu as ___ pendant ce voyage ! »',
    options: ['prises', 'pris', 'prise', 'prit'],
    regle: 'Règle Voltaire : avec l’auxiliaire « avoir », le participe passé s’accorde avec le COD (« Quelles belles photos », fém. plur.) lorsqu’il est placé AVANT le verbe.',
  },
  {
    id: 'futur-courir-mourir',
    tier: 3,
    prompt: 'Complète au futur : « Il ___ le marathon et ___ ses amis à l’arrivée. »',
    options: ['courra … verra', 'courera … verra', 'courra … voirra', 'courera … voira'],
    regle: 'Règle Voltaire : « courir », « mourir » et « voir » doublent le r au futur et au conditionnel : il courra, il mourra, il verra.',
  },
  {
    id: 'subjonctif-bien-que',
    tier: 3,
    prompt: 'Complète : « Bien qu’elle ___ raison, il refuse de l’admettre. »',
    options: ['ait', 'a', 'avait', 'aurait'],
    regle: 'Règle Voltaire : « bien que » et « quoique » gouvernent toujours le subjonctif (« bien qu’elle ait », « bien qu’il soit »).',
  },
  {
    id: 'cense-sense',
    tier: 3,
    prompt: 'Complète : « Nul n’est ___ ignorer la loi : c’est un principe très ___. »',
    options: ['censé … sensé', 'sensé … censé', 'censé … censé', 'sensé … sensé'],
    regle: 'Règle Voltaire : « censé » (suivi d’un infinitif) signifie « supposé » ; « sensé » signifie « plein de bon sens ».',
  },
  {
    id: 'davantage',
    tier: 3,
    prompt: 'Complète : « Il travaille ___ cette année et n’y voit que plus ___. »',
    options: ['davantage … d’avantages', 'd’avantage … davantage', 'davantage … davantage', 'd’avantages … d’avantages'],
    regle: 'Règle Voltaire : « davantage » en un mot signifie « plus » ; « d’avantages » en deux mots signifie « des bénéfices / privilèges ».',
  },
  {
    id: 'futur-envoyer',
    tier: 3,
    prompt: 'Complète au futur simple : « Je t’___ le dossier dès ce soir. »',
    options: ['enverrai', 'envoyerai', 'enverrais', 'envoie'],
    regle: 'Règle Voltaire : le verbe « envoyer » est irrégulier au futur : « j’enverrai » (avec deux r et sans s au futur).',
  },
  {
    id: 'avoir-sans-cod-avant',
    tier: 3,
    prompt: 'Complète : « Les candidats ont ___ trois heures pour rédiger. »',
    options: ['eu', 'eus', 'eues', 'eue'],
    regle: 'Règle Voltaire : le COD « trois heures » est placé APRÈS le verbe « ont eu » : le participe passé employé avec « avoir » reste donc invariable.',
  },

  // ================ PALIER 4 : SUPÉRIEUR & CERTIFICAT VOLTAIRE ==============
  {
    id: 'pronominal-laver-mains',
    tier: 4,
    prompt: 'Complète : « Elles se sont ___ tôt, puis elles se sont ___ les mains. »',
    options: ['levées … lavé', 'levées … lavées', 'levé … lavé', 'levé … lavées'],
    regle: 'Règle Voltaire : dans « elles se sont lavé les mains », le COD est « les mains » (placé APRÈS le verbe) : « lavé » reste donc invariable !',
  },
  {
    id: 'pronominal-parler-succeder',
    tier: 4,
    prompt: 'Complète : « Les deux avocats se sont ___ et se sont ___ à la barre. »',
    options: ['parlé … succédé', 'parlés … succédés', 'parlé … succédés', 'parlés … succédé'],
    regle: 'Règle Voltaire : on parle À quelqu’un, on succède À quelqu’un (COI, jamais de COD direct). Leurs participes passés sont toujours invariables !',
  },
  {
    id: 'nombres-vingt-cent',
    tier: 4,
    prompt: 'Quelle écriture en lettres du nombre 280 et du nombre 283 est exacte ?',
    options: ['deux cent quatre-vingts / deux cent quatre-vingt-trois', 'deux cents quatre-vingts / deux cent quatre-vingt-trois', 'deux cent quatre-vingt / deux cent quatre-vingt-trois', 'deux cents quatre-vingt / deux cents quatre-vingt-trois'],
    regle: 'Règle Voltaire : « vingt » et « cent » prennent un s quand ils sont multipliés ET qu’ils terminent le nombre (« deux cent quatre-vingts », mais « quatre-vingt-trois »).',
  },
  {
    id: 'quelque-quel-que',
    tier: 4,
    prompt: 'Complète : « ___ soient tes difficultés, tu as ___ chances de réussir. »',
    options: ['Quelles que … quelques', 'Quelque … quelques', 'Quelles que … quelque', 'Quel que … quelques'],
    regle: 'Règle Voltaire : devant le verbe « être » au subjonctif, on écrit « quel(le)s que » en deux mots et on accorde avec le sujet (« tes difficultés »).',
  },
  {
    id: 'meme-adverbe',
    tier: 4,
    prompt: 'Complète : « ___ les experts ont hésité face à ces ___ questions. »',
    options: ['Même … mêmes', 'Mêmes … mêmes', 'Même … même', 'Mêmes … même'],
    regle: 'Règle Voltaire : placé devant un nom avec déterminant (« Même les experts »), « même » est adverbe (= aussi) et reste invariable !',
  },
  {
    id: 'tout-adverbe-honteuse',
    tier: 4,
    prompt: 'Complète : « Elle est ___ heureuse, mais ___ honteuse de son retard. »',
    options: ['tout … toute', 'toute … toute', 'tout … tout', 'toute … tout'],
    regle: 'Règle Voltaire : l’adverbe « tout » (= entièrement) est invariable devant une voyelle ou un h muet (« tout heureuse »), mais s’accorde devant une consonne ou un h aspiré (« toute honteuse ») !',
  },
  {
    id: 'laBaisser-infinitif',
    tier: 4,
    prompt: 'Complète : « Elle s’est ___ convaincre, mais elle les a ___ partir. »',
    options: ['laissé … laissés', 'laissée … laissés', 'laissé … laissé', 'laissée … laissé'],
    regle: 'Règle Voltaire : « se laisser + infinitif » est invariable (« elle s’est laissé convaincre ») ; dans « elle les a laissés partir », « les » fait l’action de partir → accord !',
  },

  // =================== PALIER 5 : EXCELLENCE VOLTAIRE =======================
  {
    id: 'apres-que-indicatif',
    tier: 5,
    prompt: 'Complète : « Avant qu’il ne ___ trop tard et après qu’il ___ terminé. »',
    options: ['soit … a', 'soit … ait', 'est … a', 'est … ait'],
    regle: 'Règle Voltaire : « avant que » exprime l’incertain → subjonctif (« soit ») ; « après que » exprime un fait accompli → indicatif (« après qu’il a terminé ») !',
  },
  {
    id: 'pallier-transitif',
    tier: 5,
    prompt: 'Quelle formulation respecte la syntaxe académique et le Certificat Voltaire ?',
    options: ['Pallier un manque et se rappeler ce détail.', 'Pallier à un manque et se rappeler de ce détail.', 'Pallier un manque et se rappeler de ce détail.', 'Pallier à un manque et se rappeler ce détail.'],
    regle: 'Règle Voltaire : « pallier » et « se rappeler » sont transitifs directs ! On dit « pallier un problème » (jamais « pallier à ») et « je me rappelle cette règle » (ou « je me souviens de »).',
  },
  {
    id: 'couleurs-invariables',
    tier: 5,
    prompt: 'Complète : « Il porte des chaussures ___ et des chemises ___. »',
    options: ['marron … bleu marine', 'marrons … bleues marines', 'marron … bleues marine', 'marrons … bleu marine'],
    regle: 'Règle Voltaire : les noms employés comme couleurs (« marron, orange, noisette ») et les adjectifs de couleur composés (« bleu marine, vert clair ») sont totalement invariables !',
  },
  {
    id: 'ci-joint-demi',
    tier: 5,
    prompt: 'Complète : « Vous trouverez ___ les deux ___ pages demandées. »',
    options: ['ci-joint … demi-heures de', 'ci-jointes … demies', 'ci-joint … demies', 'ci-joints … demi'],
    regle: 'Règle Voltaire : placé après le verbe mais DEVANT un nom avec déterminant (« ci-joint les pages »), « ci-joint » reste invariable ; « demi » placé avant un nom est invariable.',
  },
  {
    id: 'la-plupart',
    tier: 5,
    prompt: 'Complète : « La plupart ___ candidats ___ réussi l’épreuve. »',
    options: ['des … ont', 'des … a', 'du … a', 'de … ont'],
    regle: 'Règle Voltaire : après « la plupart », le verbe s’accorde toujours avec le complément au pluriel : « La plupart des candidats ont réussi ».',
  },
  {
    id: 'en-termes-de',
    tier: 5,
    prompt: 'Quelle phrase emploie correctement le participe passé de « coûter » et « valoir » ?',
    options: ['Les efforts que ce projet m’a coûtés et les éloges qu’il m’a valus.', 'Les mille euros que cette voiture m’a coûtés.', 'Les deux heures que ce trajet m’a coûtées.', 'Les sommes que cette maison a values.'],
    regle: 'Règle Voltaire : « coûter » et « valoir » sont invariables au sens propre (prix, durée), mais s’accordent au sens figuré (« les efforts qu’il m’a coûtés », « les éloges qu’il m’a valus ») !',
  },
]

export function buildReglesFrancaisPool(
  seed: string,
  count = 30,
  tier: number = DEFAULT_PALIER,
): ModeQuestion[] {
  const palier = clampPalier(tier)
  const rng = seededRng(`regles-francais:${seed}:p${palier}`)

  // On sert en priorité les règles jusqu'au palier choisi (en commençant par
  // celles du palier), puis le reste pour garantir `count` questions sans recyclage.
  const duPalier = shuffleWith(
    rng,
    REGLES_FRANCAIS.filter((r) => r.tier === palier),
  )
  const sousPalier = shuffleWith(
    rng,
    REGLES_FRANCAIS.filter((r) => r.tier < palier),
  )
  const auDessus = shuffleWith(
    rng,
    REGLES_FRANCAIS.filter((r) => r.tier > palier),
  )

  const ordonnees = [...duPalier, ...sousPalier, ...auDessus].slice(
    0,
    Math.min(count, REGLES_FRANCAIS.length),
  )

  return ordonnees.map((item) => {
    const bonne = item.options[0]
    const options = shuffleWith(rng, [...item.options])
    return {
      id: `jx-voltaire-${item.id}`,
      prompt: item.prompt,
      options,
      correctIndex: options.indexOf(bonne),
      explanation: item.regle,
      subject: 'Français',
    }
  })
}
