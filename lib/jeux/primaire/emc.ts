// L'EMC DU PRIMAIRE : le Bon Réflexe (une scène dessinée, que faire ?) et les
// Panneaux (la rue, à pied et à vélo).
import { choisir, cranEcrit, melanger, rngDe, tirer } from '@/lib/jeux/primaire/outils'
import type { Banque, Manche } from '@/lib/jeux/primaire/types'

// ----------------------------------------------------------- le bon réflexe

/** Image, question, la bonne réponse puis les mauvaises, et pourquoi. */
type Reflexe = readonly [image: string | null, question: string, reponses: readonly string[], pourquoi: string]

const REFLEXES: Record<number, readonly Reflexe[]> = {
  1: [
    ['s-seul', 'Il est tout seul.', ['Je l’invite à jouer', 'Je le laisse'], 'Jouer à plusieurs, c’est mieux.'],
    ['s-dispute', 'Ils veulent le même ballon.', ['On joue ensemble', 'On se tape'], 'On partage, ou chacun son tour.'],
    ['s-blesse', 'Il s’est fait mal.', ['J’appelle un adulte', 'Je rigole'], 'Un adulte peut le soigner.'],
    ['s-dechets', 'Il y a des déchets.', ['Je les jette à la poubelle', 'Je les laisse par terre'], 'La poubelle, c’est pour tout le monde.'],
    ['s-robinet', 'L’eau coule toute seule.', ['Je ferme le robinet', 'Je pars jouer'], 'L’eau est précieuse.'],
    ['s-rue', 'Je veux traverser.', ['J’attends et je regarde', 'Je cours vite'], 'On regarde à gauche, puis à droite.'],
    ['s-casque', 'Je fais du vélo.', ['Je mets mon casque', 'Je pars sans casque'], 'Le casque protège la tête.'],
    ['s-vase', 'J’ai cassé le vase.', ['Je le dis', 'Je me cache'], 'Dire la vérité, c’est courageux.'],
    ['s-nouveau', 'Un nouveau arrive.', ['Je lui dis bonjour', 'Je l’ignore'], 'Un sourire aide à se sentir bien.'],
  ],
  2: [
    ['s-moquerie', 'On se moque de lui.', ['Je dis stop et je préviens', 'Je ris avec eux', 'Je fais comme si de rien'], 'Se taire, c’est laisser faire.'],
    ['s-portefeuille', 'Il trouve un portefeuille.', ['Il le rend', 'Il garde l’argent', 'Il le cache'], 'Ce qu’on trouve n’est pas à nous.'],
    ['s-feu', 'La cuisine brûle.', ['Je sors et j’appelle le 18', 'Je me cache sous le lit', 'J’éteins tout seul'], 'Le 18, ce sont les pompiers.'],
    ['s-bus', 'Une dame âgée est debout.', ['Je lui laisse ma place', 'Je regarde ailleurs', 'Je fais semblant de dormir'], 'C’est de la politesse.'],
    ['s-fille-foot', 'Elle veut jouer au foot.', ['Elle joue avec nous', 'Le foot, c’est pour les garçons', 'Elle regarde'], 'Filles et garçons ont les mêmes droits.'],
    ['s-dispute', 'La dispute continue.', ['On se parle calmement', 'On crie plus fort', 'On casse le ballon'], 'Les mots règlent mieux que les cris.'],
    ['s-robinet', 'Que faire pour la planète ?', ['Couper l’eau en me lavant les dents', 'Laisser la lumière', 'Prendre un bain plein'], 'De petits gestes, beaucoup d’eau gagnée.'],
    ['s-blesse', 'Il saigne au genou.', ['Je vais chercher un adulte', 'Je le relève de force', 'Je pars'], 'Reste près de lui, et demande de l’aide.'],
  ],
  3: [
    ['s-inconnu', 'Un inconnu m’écrit sur l’ordinateur.', ['Je ne réponds pas, j’en parle à mes parents', 'Je donne mon adresse', 'Je lui envoie ma photo'], 'On ne sait pas qui est derrière l’écran.'],
    ['s-message', 'Je reçois un message méchant.', ['Je le montre à un adulte', 'Je réponds une insulte', 'Je garde tout pour moi'], 'Ce n’est pas ta faute, et on peut t’aider.'],
    ['s-vote', 'La classe choisit un délégué.', ['Chacun vote en secret', 'Le plus fort décide', 'La maîtresse choisit'], 'Une personne, une voix : c’est la démocratie.'],
    ['s-dechets', 'Où va une bouteille en plastique ?', ['Dans le bac de tri', 'Dans la nature', 'Dans l’évier'], 'Triée, elle peut resservir.'],
    ['s-nouveau', 'Il ne parle pas français.', ['Je l’aide avec des gestes', 'Je me moque', 'Je l’évite'], 'Accueillir, c’est respecter.'],
    ['s-moquerie', 'La moquerie revient chaque jour.', ['C’est du harcèlement : j’en parle', 'C’est un jeu', 'C’est sa faute'], 'Le numéro 3018 aide les enfants harcelés.'],
    ['s-casque', 'Le casque à vélo, avant 12 ans…', ['est obligatoire', 'est un conseil', 'est interdit'], 'C’est la loi, même comme passager.'],
    ['s-marianne', 'Qui est-ce ?', ['Marianne', 'Jeanne d’Arc', 'La reine de France'], 'Marianne représente la République.'],
  ],
  4: [
    ['s-marianne', 'Que représente Marianne ?', ['La République française', 'La royauté', 'La ville de Paris'], 'On la voit dans chaque mairie.'],
    ['s-vote', 'À quel âge vote-t-on en France ?', ['18 ans', '16 ans', '21 ans'], 'À 18 ans, on devient majeur.'],
    ['s-fille-foot', 'La devise dit : Liberté, Égalité…', ['Fraternité', 'Solidarité', 'Amitié'], 'Liberté, Égalité, Fraternité.'],
    [null, 'Que fête-t-on le 14 juillet ?', ['La fête nationale', 'L’armistice', 'Le travail'], 'On se souvient de la Bastille, en 1789.'],
    [null, 'Comment s’appelle l’hymne français ?', ['La Marseillaise', 'Le Chant du départ', 'L’Hymne à la joie'], 'Elle date de 1792.'],
    [null, 'Aller à l’école, c’est…', ['un droit', 'une chance pour les riches', 'une punition'], 'C’est dans la Convention des droits de l’enfant.'],
    ['s-message', 'Puis-je publier la photo d’un ami ?', ['Seulement s’il est d’accord', 'Oui, toujours', 'Oui, si elle est drôle'], 'Chacun a un droit à l’image.'],
    ['s-portefeuille', 'Prendre ce qui n’est pas à soi, c’est…', ['un vol', 'de la chance', 'un emprunt'], 'La loi l’interdit.'],
    ['s-feu', 'Quel numéro marche dans toute l’Europe ?', ['Le 112', 'Le 18', 'Le 36'], 'Le 112 marche partout en Europe.'],
  ],
  5: [
    [null, 'Qui dirige une commune ?', ['Le maire', 'Le préfet', 'Le président'], 'Le maire est élu par le conseil municipal.'],
    [null, 'Où travaille le président de la République ?', ['À l’Élysée', 'À Versailles', 'Au Louvre'], 'Le palais de l’Élysée est à Paris.'],
    [null, 'Qui vote les lois ?', ['Le Parlement', 'La police', 'Le juge'], 'Les députés et les sénateurs.'],
    [null, 'La laïcité, c’est…', ['être libre de croire ou de ne pas croire', 'interdire les religions', 'choisir une seule religion'], 'L’État ne favorise aucune religion.'],
    ['s-vote', 'Pourquoi vote-t-on en secret ?', ['Pour être libre de son choix', 'Pour aller plus vite', 'Pour tricher'], 'Personne ne peut faire pression.'],
    ['s-inconnu', 'Un bon mot de passe est…', ['long et secret', 'mon prénom', 'le même partout'], 'On ne le donne à personne.'],
    ['s-marianne', 'Quel animal symbolise la France ?', ['Le coq', 'Le lion', 'L’aigle'], 'Coq et Gaulois se disent pareil en latin.'],
    ['s-fille-foot', 'Refuser quelqu’un pour son origine, c’est…', ['de la discrimination', 'une opinion', 'un choix d’équipe'], 'La loi la punit.'],
    [null, 'Combien y a-t-il d’étoiles sur le drapeau européen ?', ['12', '27', '15'], 'Douze étoiles en cercle : l’union.'],
  ],
  6: [
    [null, 'Que protège la CNIL ?', ['Nos données personnelles', 'Les animaux', 'Les monuments'], 'Elle veille sur ce que les sites gardent de nous.'],
    [null, 'À partir de quel âge un mineur peut-il aller en prison ?', ['13 ans', '18 ans', '10 ans'], 'La justice des mineurs cherche d’abord à éduquer.'],
    [null, 'Quelle loi sépare les Églises et l’État ?', ['Celle de 1905', 'Celle de 1789', 'Celle de 1958'], 'C’est la base de la laïcité.'],
    [null, 'Qui élit les députés ?', ['Les citoyens', 'Le président', 'Les maires'], 'Au suffrage universel direct.'],
    [null, 'La solidarité nationale, c’est par exemple…', ['la Sécurité sociale', 'le Tour de France', 'le bac'], 'Chacun cotise pour que tous soient soignés.'],
    ['s-message', 'Partager une rumeur sur un élève, c’est…', ['participer au harcèlement', 'sans conséquence', 'un droit'], 'Celui qui partage est aussi responsable.'],
    [null, 'Quand les femmes ont-elles obtenu le vote en France ?', ['En 1944', 'En 1848', 'En 1968'], 'Elles ont voté pour la première fois en 1945.'],
    [null, 'Une infox, c’est…', ['une fausse information', 'un journal', 'une information secrète'], 'On vérifie la source avant de partager.'],
    ['s-feu', 'Que veut dire « porter assistance » ?', ['Aider quelqu’un en danger', 'Filmer la scène', 'Attendre'], 'Ne pas aider est puni par la loi.'],
  ],
}

export const banqueReflexe: Banque = (graine, n, cran) => {
  const r = rngDe(`reflexe:${graine}`)
  return tirer(r, REFLEXES[cranEcrit(cran)], n).map(([image, question, [bonne, ...autres], pourquoi]): Manche => {
    const c = choisir(r, { texte: bonne }, autres.map((texte) => ({ texte })))
    return {
      type: 'choix',
      affichage: 'liste',
      modele: image ? { image } : undefined,
      consigne: question,
      dire: [question, ...c.cartes.map((x) => `${x.texte} ?`)],
      explication: pourquoi,
      ...c,
    }
  })
}

// -------------------------------------------------------------- les panneaux

/** Chaque panneau dessiné (components/jeux/primaire/Panneau), ce qu'il veut dire, et le premier cran où on le rencontre. */
export const PANNEAUX: Record<string, { sens: string; cran: number }> = {
  'bonhomme-vert': { sens: 'Je peux traverser', cran: 1 },
  'bonhomme-rouge': { sens: 'J’attends', cran: 1 },
  'feu-rouge': { sens: 'Les voitures s’arrêtent', cran: 1 },
  'feu-vert': { sens: 'Les voitures roulent', cran: 1 },
  'passage-pieton': { sens: 'On traverse ici', cran: 1 },
  stop: { sens: 'Arrêt obligatoire', cran: 1 },
  'interdit-pieton': { sens: 'Interdit aux piétons', cran: 2 },
  'piste-cyclable': { sens: 'Chemin pour les vélos', cran: 2 },
  'arret-bus': { sens: 'Arrêt de bus', cran: 2 },
  'danger-enfants': { sens: 'Attention, enfants', cran: 2 },
  parking: { sens: 'Place pour se garer', cran: 2 },
  'interdit-velo': { sens: 'Interdit aux vélos', cran: 3 },
  'sens-interdit': { sens: 'Sens interdit', cran: 3 },
  'feu-orange': { sens: 'Le feu va passer au rouge', cran: 3 },
  hopital: { sens: 'Hôpital', cran: 3 },
  cedez: { sens: 'Cédez le passage', cran: 4 },
  'vitesse-30': { sens: 'Pas plus de 30 km/h', cran: 4 },
  'aire-pietonne': { sens: 'Aire réservée aux piétons', cran: 4 },
  'danger-velo': { sens: 'Attention, des vélos', cran: 4 },
  priorite: { sens: 'Route prioritaire', cran: 5 },
  'danger-feux': { sens: 'Feux tricolores bientôt', cran: 5 },
  'tourne-droite': { sens: 'Obligation de tourner à droite', cran: 5 },
  'sens-unique': { sens: 'Rue à sens unique', cran: 5 },
  interdit: { sens: 'Interdit à tous les véhicules', cran: 6 },
  'double-sens': { sens: 'Route à double sens', cran: 6 },
  glissant: { sens: 'Chaussée glissante', cran: 6 },
  danger: { sens: 'Danger', cran: 6 },
}

const FORMES: readonly Reflexe[] = [
  [null, 'Un panneau rond et rouge…', ['interdit', 'conseille', 'indique un danger'], 'Rond bordé de rouge : interdiction.'],
  [null, 'Un panneau triangulaire…', ['prévient d’un danger', 'interdit', 'oblige'], 'Le triangle dit : attention.'],
  [null, 'Un panneau rond et bleu…', ['oblige', 'interdit', 'prévient d’un danger'], 'Rond et bleu : obligation.'],
  [null, 'Un panneau carré et bleu…', ['donne une information', 'interdit', 'oblige'], 'Le carré renseigne.'],
  [null, 'À vélo, on roule…', ['à droite', 'au milieu', 'à gauche'], 'En France, on roule à droite.'],
  [null, 'À vélo, la nuit, il faut…', ['des lumières devant et derrière', 'rouler plus vite', 'un klaxon de voiture'], 'Blanc devant, rouge derrière.'],
  [null, 'À vélo, je tourne à gauche…', ['je tends le bras gauche', 'je crie', 'je ferme les yeux'], 'Le bras prévient les autres.'],
  [null, 'À pied, sur une route sans trottoir…', ['je marche face aux voitures', 'je marche dos aux voitures', 'je marche au milieu'], 'Ainsi, je les vois arriver.'],
]

// Des panneaux qui veulent dire presque la même chose ne se proposent jamais ensemble.
const VOISINS: readonly (readonly string[])[] = [
  ['bonhomme-rouge', 'feu-rouge', 'feu-orange', 'stop'],
  ['bonhomme-vert', 'passage-pieton', 'feu-vert', 'aire-pietonne'],
  ['danger', 'danger-enfants', 'danger-velo', 'danger-feux', 'glissant', 'double-sens'],
  ['interdit', 'sens-interdit', 'interdit-velo'],
]
const voisins = (a: string, b: string) => VOISINS.some((g) => g.includes(a) && g.includes(b))

export const banquePanneaux: Banque = (graine, n, cran) => {
  const r = rngDe(`panneaux:${graine}`)
  const c = cranEcrit(cran)
  const connus = Object.entries(PANNEAUX).filter(([, p]) => p.cran <= c)
  // Les nouveaux du cran, puis assez d'anciens pour faire une partie.
  const jeu = [...connus.filter(([, p]) => p.cran === c), ...melanger(r, connus.filter(([, p]) => p.cran < c))].slice(0, Math.max(6, n))
  const regles = c >= 5 ? tirer(r, FORMES, Math.floor(n / 3)) : []
  const manches = tirer(r, jeu, n - regles.length).map(([id, p], i): Manche => {
    const autres = melanger(r, connus.filter(([x]) => x !== id && !voisins(x, id))).slice(0, 3)
    // Une fois sur deux, on retrouve le panneau d'après ce qu'il veut dire.
    if (i % 2 === 0) {
      return { type: 'choix', affichage: 'images', consigne: `Trouve : ${p.sens.toLowerCase()}`, explication: p.sens, ...choisir(r, { panneau: id }, autres.map(([x]) => ({ panneau: x }))) }
    }
    const t = choisir(r, { texte: p.sens }, autres.slice(0, 2).map(([, x]) => ({ texte: x.sens })))
    return { type: 'choix', affichage: 'liste', modele: { panneau: id }, consigne: 'Que veut dire ce panneau ?', dire: ['Que veut dire ce panneau ?', ...t.cartes.map((x) => `${x.texte} ?`)], explication: p.sens, ...t }
  })
  const questions = regles.map(([, q, [bonne, ...autres], pourquoi]): Manche => ({
    type: 'choix', affichage: 'liste', consigne: q, explication: pourquoi, ...choisir(r, { texte: bonne }, autres.map((texte) => ({ texte }))),
  }))
  return melanger(r, [...manches, ...questions])
}
