// LES SCIENCES ET L'HISTOIRE DU PRIMAIRE : Classe-moi ça, la Frise folle.
// (Les planches à toucher — le corps, les cartes — sont dans planches.ts.)
import { cranEcrit, melanger, rngDe, tirer, vraiMelange } from '@/lib/jeux/primaire/outils'
import type { Banque, Carte, Manche } from '@/lib/jeux/primaire/types'

const enCarte = (s: string): Carte => (s.startsWith('@') ? { image: s.slice(1) } : { texte: s })

// ------------------------------------------------------------ classe-moi ça

type Classement = { consigne: string; pourquoi: string; paniers: readonly string[]; cartes: readonly string[] }

const CLASSEMENTS: Record<number, readonly Classement[]> = {
  1: [
    { consigne: 'Vivant ou pas vivant ?', pourquoi: 'Un être vivant naît, grandit, se nourrit et meurt.', paniers: ['Vivant', 'Pas vivant'], cartes: ['@chaton|@arbre|@fleur|@oiseau|@escargot|@grenouille|@sapin|@papillon|@cheval', '@caillou|@voiture|@chaise|@livre|@velo|@bouteille|@table|@cle|@ballon'] },
    { consigne: 'Animal ou plante ?', pourquoi: 'Un animal se déplace et mange ; une plante pousse dans la terre.', paniers: ['Animal', 'Plante'], cartes: ['@chien|@poule|@serpent|@baleine|@abeille|@tortue|@lion', '@arbre|@fleur|@sapin'] },
  ],
  2: [
    { consigne: 'Solide ou liquide ?', pourquoi: 'Un liquide coule et prend la forme du verre.', paniers: ['Solide', 'Liquide'], cartes: ['@caillou|@buche|@glacon|@cle|@bougie|@livre|@crayon', '@lait|@jus|@huile|@goutte'] },
    { consigne: 'Où vit-il ?', pourquoi: 'Chaque animal a son milieu de vie.', paniers: ['Dans l’eau', 'Sur la terre'], cartes: ['@poisson|@baleine', '@lion|@cheval|@elephant|@lapin|@vache|@cochon'] },
    { consigne: 'Dans quelle poubelle ?', pourquoi: 'Le verre, les emballages et les restes ne vont pas ensemble.', paniers: ['Emballages', 'Verre', 'Compost'], cartes: ['@carton|@bouteille', '@bocal', '@trognon|@carotte|@banane|@oeuf'] },
  ],
  3: [
    { consigne: 'Que mange-t-il ?', pourquoi: 'Herbivore : des plantes. Carnivore : des animaux. Omnivore : des deux.', paniers: ['Herbivore', 'Carnivore', 'Omnivore'], cartes: ['@vache|@cheval|@lapin|@elephant|@escargot', '@lion|@aigle|@serpent|@araignee', '@cochon|@poule|@souris'] },
    { consigne: 'Solide, liquide ou gaz ?', pourquoi: 'La vapeur est un gaz : elle se mélange à l’air.', paniers: ['Solide', 'Liquide', 'Gaz'], cartes: ['@glacon|@caillou|@buche', '@lait|@jus|@huile', '@vapeur|l’air|l’hélium d’un ballon'] },
    { consigne: 'Comment naît son petit ?', pourquoi: 'Ovipare : d’un œuf. Vivipare : du ventre de sa mère.', paniers: ['Dans un œuf', 'Du ventre'], cartes: ['@poule|@tortue|@canard|@grenouille|@aigle|@papillon', '@vache|@chaton|@lapin|@elephant|@cheval|@souris|@baleine'] },
  ],
  4: [
    { consigne: 'Dans quel groupe ?', pourquoi: 'Vertébré : il a une colonne vertébrale. Invertébré : il n’en a pas.', paniers: ['Vertébré', 'Invertébré'], cartes: ['@poisson|@grenouille|@serpent|@aigle|@souris|@baleine|@tortue', '@escargot|@araignee|@abeille|@papillon|un ver de terre|une méduse'] },
    { consigne: 'D’où vient cette énergie ?', pourquoi: 'Une énergie renouvelable ne s’épuise pas.', paniers: ['Renouvelable', 'Non renouvelable'], cartes: ['@soleil|@vent|un barrage|la marée|la chaleur de la Terre', 'le pétrole|le charbon|le gaz naturel|l’uranium'] },
    { consigne: 'Conducteur ou isolant ?', pourquoi: 'Les métaux laissent passer l’électricité.', paniers: ['Conducteur', 'Isolant'], cartes: ['@cle|un clou en fer|un fil de cuivre|une pièce de monnaie|du papier d’aluminium', '@buche|@bocal|@pull|une gomme|une règle en plastique'] },
  ],
  5: [
    { consigne: 'Quelle famille ?', pourquoi: 'Poils : mammifère. Plumes : oiseau. Écailles soudées : reptile. Nageoires et branchies : poisson.', paniers: ['Mammifère', 'Oiseau', 'Reptile', 'Poisson'], cartes: ['@baleine|@souris|@lion|une chauve-souris', '@aigle|@poule|@canard|un manchot', '@serpent|@tortue|un lézard|un crocodile', '@poisson|un requin|une truite|un hippocampe'] },
    { consigne: 'Mélange ou corps pur ?', pourquoi: 'Un corps pur ne contient qu’une seule matière.', paniers: ['Mélange', 'Corps pur'], cartes: ['l’eau salée|@jus|@lait|l’air|la soupe|l’eau de mer', 'l’or pur|le sucre|le fer pur|l’eau distillée'] },
    { consigne: 'Planète ou étoile ?', pourquoi: 'Une étoile brille d’elle-même ; une planète tourne autour d’elle.', paniers: ['Étoile', 'Planète', 'Satellite'], cartes: ['@soleil|Sirius|Bételgeuse', 'Mars|Jupiter|Saturne|Vénus|la Terre', '@lune|Titan|Europe'] },
  ],
  6: [
    { consigne: 'Dans quel groupe ?', pourquoi: 'Insecte : 6 pattes. Arachnide : 8 pattes. Mollusque : corps mou. Crustacé : carapace et antennes.', paniers: ['Insecte', 'Arachnide', 'Mollusque', 'Crustacé'], cartes: ['@abeille|@papillon|une fourmi|une coccinelle', '@araignee|un scorpion|un acarien', '@escargot|une moule|une pieuvre|une huître', 'un crabe|une crevette|un cloporte|un homard'] },
    { consigne: 'Quelle transformation ?', pourquoi: 'Physique : la matière reste la même. Chimique : une nouvelle matière apparaît.', paniers: ['Physique', 'Chimique'], cartes: ['la glace fond|l’eau bout|du sucre se dissout|la neige devient eau|le beurre fond', 'le bois brûle|le fer rouille|le gâteau cuit|le lait caille|une pomme brunit'] },
    { consigne: 'Dans quel milieu de la chaîne ?', pourquoi: 'Producteur : il fabrique sa matière. Consommateur : il mange. Décomposeur : il recycle.', paniers: ['Producteur', 'Consommateur', 'Décomposeur'], cartes: ['@arbre|@fleur|une algue|l’herbe', '@lion|@lapin|@aigle|@vache', 'un champignon|une bactérie|un ver de terre'] },
  ],
}

export const banqueClasse: Banque = (graine, n, cran) => {
  const r = rngDe(`classe:${graine}`)
  const ordre = melanger(r, CLASSEMENTS[cranEcrit(cran)])
  const par = Math.ceil(n / ordre.length)
  return ordre
    .flatMap((c) =>
      tirer(r, c.cartes.flatMap((l, bonne) => l.split('|').map((carte) => ({ carte, bonne }))), par).map(
        ({ carte, bonne }): Manche => ({
          type: 'tri',
          consigne: c.consigne,
          dire: carte.startsWith('@') ? [c.consigne] : [c.consigne, carte],
          carte: enCarte(carte),
          paniers: c.paniers,
          bonne,
          explication: `${c.paniers[bonne]}. ${c.pourquoi}`,
        }),
      ),
    )
    .slice(0, n)
}

// ------------------------------------------------------------- frise folle

/** Dans l'ordre : `@image` ou texte, puis le repère qui se dévoile après `:`. */
const FRISES: Record<number, readonly (readonly [consigne: string, etapes: string])[]> = {
  1: [
    ['Ma journée : qu’est-ce qui vient d’abord ?', '@jour-reveil:le matin|@jour-classe:en classe|@jour-cantine:à midi|@jour-nuit:la nuit'],
    ['Le matin', '@jour-reveil:je me lève|@jour-dejeuner:je mange|@jour-chemin:je pars'],
    ['Le soir', '@jour-bain:le bain|@jour-dents:les dents|@jour-nuit:dodo'],
    ['À l’école', '@jour-chemin:le chemin|@jour-classe:la classe|@jour-cantine:la cantine'],
    ['De l’œuf à la poule', '@oeuf:d’abord|@poule:ensuite'],
    ['Une fleur pousse', 'une graine:d’abord|une pousse:ensuite|@fleur:enfin'],
    ['Les moments du jour', 'le matin:1|midi:2|le soir:3|la nuit:4'],
  ],
  2: [
    ['Ma journée', '@jour-reveil:le lever|@jour-dejeuner:le petit déjeuner|@jour-classe:la classe|@jour-bain:le bain|@jour-nuit:la nuit'],
    ['Les saisons de l’année', 'le printemps:mars|l’été:juin|l’automne:septembre|l’hiver:décembre'],
    ['Les jours', 'lundi:1|mardi:2|mercredi:3|jeudi:4|vendredi:5'],
    ['Les mois', 'janvier:1|février:2|mars:3|avril:4'],
    ['Les mois, la suite', 'mai:5|juin:6|juillet:7|août:8'],
    ['La fin de l’année', 'septembre:9|octobre:10|novembre:11|décembre:12'],
    ['La vie', 'un bébé:0 an|un enfant:7 ans|un adulte:30 ans|une grand-mère:70 ans'],
  ],
  3: [
    ['Du plus ancien au plus récent', '@h-prehistoire:la préhistoire|@h-chateau:le Moyen Âge|@h-train:le temps des trains|@h-lune:1969'],
    ['Qui vivait avant ?', '@h-prehistoire:la préhistoire|@h-egypte:l’Égypte|@h-gaulois:les Gaulois|@h-chateau:les chevaliers'],
    ['Les moyens de transport', 'le cheval:il y a très longtemps|@h-train:il y a 200 ans|@voiture:il y a 130 ans|@avion:il y a 120 ans'],
    ['Les lumières', '@feu:la préhistoire|@bougie:le Moyen Âge|l’ampoule:1879'],
    ['Les maisons', 'la grotte:la préhistoire|@h-chateau:le Moyen Âge|le gratte-ciel:aujourd’hui'],
    ['Du plus petit au plus long', 'une minute:60 secondes|une heure:60 minutes|un jour:24 heures|une année:365 jours'],
  ],
  4: [
    ['Les grandes périodes', '@h-prehistoire:la préhistoire|@h-romains:l’Antiquité|@h-chateau:le Moyen Âge|@h-roi:les Temps modernes|@h-lune:l’époque contemporaine'],
    ['Aux origines de la France', 'Lascaux:il y a 20 000 ans|@h-gaulois:Vercingétorix, 52 av. J.-C.|Clovis:vers 500|Charlemagne:800'],
    ['Rois et chevaliers', 'Clovis:vers 500|Charlemagne:800|Saint Louis:1226|Jeanne d’Arc:1429'],
    ['Les rois', 'Saint Louis:1226|François Ier:1515|Henri IV:1589|Louis XIV:1643'],
    ['Les grandes découvertes', 'l’imprimerie:vers 1450|@h-caravelle:Colomb, 1492|François Ier:1515'],
    ['La Révolution', '@h-roi:Louis XIV, 1643|la prise de la Bastille:1789|Napoléon empereur:1804'],
  ],
  5: [
    ['Vers la République', 'la prise de la Bastille:1789|Napoléon empereur:1804|la IIe République:1848|la IIIe République:1870'],
    ['Le temps de l’école', 'l’école de Jules Ferry:1882|la loi de 1905:1905|la Première Guerre mondiale:1914|le vote des femmes:1944'],
    ['Les deux guerres', 'le début de la Grande Guerre:1914|l’armistice:1918|le début de la Seconde Guerre:1939|la Libération:1944'],
    ['L’Europe', 'la fin de la guerre:1945|le traité de Rome:1957|la chute du mur de Berlin:1989|l’euro dans les poches:2002'],
    ['Les inventions', 'la machine à vapeur:1769|@h-train:vers 1830|l’ampoule:1879|le premier avion:1903|@h-lune:1969'],
    ['La France', '@h-gaulois:les Gaulois|@h-chateau:les seigneurs|@h-roi:le Roi-Soleil|@s-marianne:la République'],
  ],
  6: [
    ['Les premières civilisations', 'l’invention de l’écriture:vers −3300|les pyramides de Gizeh:vers −2500|la fondation de Rome:−753|le Parthénon:vers −438'],
    ['Le monde romain', 'la fondation de Rome:−753|la mort de César:−44|l’éruption du Vésuve:79|la fin de l’Empire d’Occident:476'],
    ['Le Moyen Âge', 'l’Hégire:622|le couronnement de Charlemagne:800|la première croisade:1095|la chute de Constantinople:1453'],
    ['La monarchie', 'Bouvines:1214|François Ier:1515|l’édit de Nantes:1598|Louis XIV règne seul:1661'],
    ['L’homme', 'les premiers outils:−3 millions d’années|la maîtrise du feu:−400 000|Lascaux:−20 000|l’agriculture:−9 000'],
  ],
}

export const banqueFrise: Banque = (graine, n, cran) => {
  const r = rngDe(`frise:${graine}`)
  return tirer(r, FRISES[cranEcrit(cran)], n).map(([consigne, etapes]): Manche => {
    const cartes = etapes.split('|').map((e) => {
      const [quoi, repere] = e.split(':')
      return { ...enCarte(quoi), repere }
    })
    return {
      type: 'ordre',
      affichage: 'frise',
      consigne,
      dire: [consigne, 'Touche dans l’ordre, du premier au dernier.'],
      cartes,
      melange: vraiMelange(r, cartes.length),
    }
  })
}
