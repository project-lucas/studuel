// LE MEMORY : le jeu de toutes les matières. Au CP, deux images pareilles ou une
// image et son mot ; puis la table et son résultat, l'anglais et le français.
import { cranEcrit, melanger, rngDe, un } from '@/lib/jeux/primaire/outils'
import type { Banque, Carte, Manche } from '@/lib/jeux/primaire/types'

type Jeu = { consigne: string; paires: readonly (readonly [string, string])[] }

const enCarte = (s: string): Carte => (s.startsWith('@') ? { image: s.slice(1) } : { texte: s })
const couples = (l: string): [string, string][] => l.split('|').map((p) => p.split('=') as [string, string])

const tables = (de: readonly number[]): [string, string][] => {
  const vus = new Set<number>()
  // Deux cartes qui donnent le même nombre feraient une paire fausse.
  return de.flatMap((a) => [3, 4, 5, 6, 7, 8, 9].flatMap((b): [string, string][] => (vus.has(a * b) ? [] : (vus.add(a * b), [[`${a} × ${b}`, String(a * b)]]))))
}

export const JEUX_MEMORY: Record<number, { taille: number; jeux: readonly Jeu[] }> = {
  1: {
    taille: 3,
    jeux: [
      { consigne: 'Trouve les images pareilles', paires: 'chaton chien lapin lion grenouille elephant oiseau tortue vache cochon'.split(' ').map((i) => [`@${i}`, `@${i}`] as const) },
      { consigne: 'Trouve les images pareilles', paires: 'pomme banane fraise soleil lune etoile fleur ballon voiture velo'.split(' ').map((i) => [`@${i}`, `@${i}`] as const) },
      { consigne: 'L’image et son mot', paires: couples('@lune=lune|@velo=vélo|@robe=robe|@lapin=lapin|@pomme=pomme|@lit=lit|@main=main|@souris=souris') },
      { consigne: 'Combien de ronds ?', paires: couples('●●=2|●●●=3|●●●●=4|●●●●●=5|●●●●●●=6|●=1') },
    ],
  },
  2: {
    taille: 4,
    jeux: [
      { consigne: 'Le calcul et son résultat', paires: couples('3 + 4=7|5 + 5=10|6 + 2=8|9 + 3=12|7 + 7=14|8 + 3=11|4 + 2=6|9 + 4=13|8 + 7=15|6 + 3=9') },
      { consigne: 'L’image et son mot', paires: couples('@chaussure=chaussure|@papillon=papillon|@couronne=couronne|@chapeau=chapeau|@gateau=gâteau|@poisson=poisson|@maison=maison|@voiture=voiture') },
      { consigne: 'L’image et le mot anglais', paires: couples('@chaton=cat|@chien=dog|@poisson=fish|@oiseau=bird|@cheval=horse|@lapin=rabbit|@pomme=apple|@soleil=sun') },
    ],
  },
  3: {
    taille: 6,
    jeux: [
      { consigne: 'La table et son résultat', paires: tables([2, 3, 4, 5]) },
      { consigne: 'L’image et le mot anglais', paires: couples('@livre=book|@chaise=chair|@porte=door|@fenetre=window|@lit=bed|@cle=key|@pain=bread|@lait=milk|@voiture=car|@velo=bike|@content=happy|@triste=sad') },
      { consigne: 'Les contraires', paires: couples('grand=petit|jour=nuit|chaud=froid|lent=rapide|plein=vide|vieux=jeune|lourd=léger|ouvert=fermé|propre=sale') },
    ],
  },
  4: {
    taille: 6,
    jeux: [
      { consigne: 'La table et son résultat', paires: tables([6, 7, 8, 9]) },
      { consigne: 'Le pays et sa capitale', paires: couples('France=Paris|Espagne=Madrid|Italie=Rome|Allemagne=Berlin|Portugal=Lisbonne|Belgique=Bruxelles|Grèce=Athènes|Irlande=Dublin') },
      { consigne: 'L’anglais et le français', paires: couples('red=rouge|blue=bleu|green=vert|yellow=jaune|black=noir|white=blanc|pink=rose|brown=marron') },
      { consigne: 'Le verbe et son futur', paires: couples('être=je serai|avoir=j’aurai|aller=j’irai|faire=je ferai|voir=je verrai|venir=je viendrai|pouvoir=je pourrai') },
    ],
  },
  5: {
    taille: 8,
    jeux: [
      { consigne: 'La fraction et le nombre', paires: couples('1/2=0,5|1/4=0,25|3/4=0,75|1/10=0,1|3/10=0,3|1/5=0,2|2/5=0,4|7/10=0,7|1/100=0,01') },
      { consigne: 'L’anglais et le français', paires: couples('mother=mère|father=père|brother=frère|sister=sœur|Monday=lundi|Friday=vendredi|spring=printemps|winter=hiver|school=école|friend=ami') },
      { consigne: 'La date et l’événement', paires: couples('800=Charlemagne|1492=Christophe Colomb|1515=Marignan|1789=La Bastille|1804=Napoléon|1882=Jules Ferry|1914=Grande Guerre|1945=Fin de la guerre|1969=La Lune') },
    ],
  },
  6: {
    taille: 8,
    jeux: [
      { consigne: 'Le pourcentage et la fraction', paires: couples('50 %=1/2|25 %=1/4|75 %=3/4|10 %=1/10|20 %=1/5|100 %=1|1 %=1/100|40 %=2/5|30 %=3/10') },
      { consigne: 'Le verbe et son prétérit', paires: couples('go=went|see=saw|eat=ate|take=took|have=had|do=did|make=made|come=came|run=ran|write=wrote') },
      { consigne: 'Le dieu grec et le dieu romain', paires: couples('Zeus=Jupiter|Poséidon=Neptune|Aphrodite=Vénus|Arès=Mars|Hermès=Mercure|Athéna=Minerve|Artémis=Diane|Dionysos=Bacchus|Hadès=Pluton') },
      { consigne: 'Le calcul et son résultat', paires: couples('3 − 8=−5|−4 + 6=2|2 × 3 + 4=10|2 + 3 × 4=14|−2 − 1=−3|5² =25|3² =9|12 ÷ 0,5=24|−7 + 7=0') },
    ],
  },
}

export const banqueMemory: Banque = (graine, n, cran) => {
  const r = rngDe(`memory:${graine}`)
  const { taille, jeux } = JEUX_MEMORY[cranEcrit(cran)]
  const ordre = melanger(r, jeux)
  return Array.from({ length: n }, (_, i): Manche => {
    const jeu = ordre[i % ordre.length] ?? un(r, jeux)
    const paires = melanger(r, jeu.paires).slice(0, taille).map(([a, b]) => ({ a: enCarte(a), b: enCarte(b) }))
    return {
      type: 'memory',
      consigne: jeu.consigne,
      paires,
      melange: melanger(r, Array.from({ length: paires.length * 2 }, (_, k) => k)),
      erreurs: paires.length * 2,
      explication: 'Retiens où sont les cartes déjà vues.',
    }
  })
}
