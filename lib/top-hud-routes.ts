// Où le bandeau du haut (TopHud) doit rester invisible — logique pure, partagée
// par le chargeur serveur et le composant client.
//
// DEUX VERDICTS, ET IL NE FAUT PAS LES CONFONDRE.
//
//   - `isHudHidden` dit s'il faut MASQUER le bandeau. Il est lu par le
//     composant CLIENT, donc réévalué à chaque navigation. C'est le seul qui
//     décide de l'affichage.
//
//   - `isHudDataSkipped` dit si le chargeur SERVEUR peut se dispenser de
//     l'authentification et des 5 requêtes Supabase. Il est volontairement
//     PLUS ÉTROIT, et ce n'est pas une négligence : le layout racine n'étant
//     pas re-rendu en navigation client, un bandeau sauté au rendu initial
//     n'existe pour le reste de la session. Économiser les requêtes sur une
//     route revient donc à dire « on ne reviendra pas de cette route sans
//     recharger la page ». Vrai de l'onboarding, qui se termine par une
//     redirection serveur. FAUX du quiz, qu'on quitte par un bouton — d'où
//     `/test/` présent dans le premier verdict et absent du second.

import { estChromeMasque, estOnboarding } from '@/lib/quiz-chrome'

/**
 * L'ONGLET MOI N'A PAS DE BANDEAU. La carte de joueur porte déjà le niveau,
 * la série, les trophées et les monnaies gagnées : les quatre pastilles du
 * bandeau, juste au-dessus, les redisaient (Lucas, 04/09/2026 : « cela fait
 * doublon, je veux que le bloc violet prenne la place du haut »). Exactement
 * `/moi` : le vestiaire et les habitudes gardent leur bandeau.
 */
export function estOngletMoi(pathname: string): boolean {
  return pathname === '/moi'
}

/**
 * LE BUREAU DE MARCEL N’A PAS DE BANDEAU NON PLUS (16/10/2026, Lucas : « as-tu
 * besoin de montrer la barre de niveau ici ? je ne pense pas — que le fond
 * d’écran occupe plus de place et habille plus l’interface »). Son décor peint
 * monte jusqu’en haut de l’écran à la place. `/dev/marcel` suit, pour que
 * l’aperçu ressemble à l’écran.
 */
export function estBureauMarcel(pathname: string): boolean {
  return pathname === '/marcel' || pathname === '/dev/marcel'
}

/**
 * LA PAGE DU JOUEUR N'A PAS DE BANDEAU (25/10/2026, chantier « le jeu
 * vivant ») : c'est l'écran qu'ouvre l'avatar du bandeau, et il redit tout ce
 * que la gélule porte — l'avatar dans l'anneau de son rang, le niveau et sa
 * barre — en grand, plein écran, avec son propre retour et ses Paramètres.
 * Deux fois le même niveau à dix pixels d'écart, c'est l'erreur du 04/09/2026
 * sur Moi. `/dev/joueur` suit, pour que l'aperçu ressemble à l'écran.
 */
export function estPageJoueur(pathname: string): boolean {
  return pathname === '/joueur' || pathname === '/dev/joueur'
}

/**
 * PENDANT UN DUEL, PAS DE FÊTE DE NIVEAU (29/10/2026, Lucas : « le gain de
 * niveau peut apparaître n'importe où sauf durant un duel »). Le duel classé
 * (`/defi/programme/<matière>`, lancé par le bouton DUEL), le duel rapide et
 * leurs aperçus. La fête n'est pas perdue : le navigateur retient le dernier
 * niveau fêté, elle s'ouvre sur la page suivante.
 */
export function estDuel(pathname: string): boolean {
  const chemin = (typeof pathname === 'string' ? pathname : '').split('?')[0]
  return (
    chemin.startsWith('/defi/programme/') ||
    chemin === '/defi/duel-rapide' ||
    chemin === '/dev/duel' ||
    chemin === '/dev/duel-heros'
  )
}

/** Le bandeau du haut doit-il être masqué sur ce chemin ? */
export function isHudHidden(pathname: string): boolean {
  return (
    // L'ARÈNE A RETROUVÉ LE BANDEAU le 03/10/2026 (Lucas : la carte du joueur
    // sombre est remplacée « proprement » par la gélule lavande) : elle n'est
    // plus dans cette liste.
    estChromeMasque(pathname) || estOngletMoi(pathname) || estBureauMarcel(pathname) || estPageJoueur(pathname)
  )
}

/**
 * Le chargeur serveur peut-il sauter ses requêtes ? Voir l'avertissement en
 * tête de fichier avant d'ajouter une route ici.
 */
export function isHudDataSkipped(pathname: string): boolean {
  return estOnboarding(pathname)
}

/**
 * Sur l'écran d'arène (/defi exactement), la pastille « Niveau » du bandeau se
 * replie : l'arène porte déjà SA pastille niveau + barre d'XP (ProfileChip,
 * haut-gauche) et deux compteurs de niveau à quelques pixels d'écart se
 * contredisaient (anneau en % contre libellé 750/1000). Pièces et réglages
 * restent ; les sous-pages du Défi (/defi/jouer…) gardent le bandeau complet.
 */
export function isHudLevelHidden(pathname: string): boolean {
  return pathname === '/defi'
}

/**
 * L'ENGRENAGE DES RÉGLAGES A QUITTÉ LE BANDEAU. Il n'y a plus qu'une porte vers
 * `/compte` pour un élève connecté : la carte de profil de l'onglet **Moi**.
 *
 * Il y en avait quatre — l'engrenage du bandeau (sur tous les écrans), le menu
 * de l'arène, la carte de profil, et la sidebar du bureau. Trois de trop pour
 * un écran qu'on ouvre une fois par mois, et la quatrième coûtait cher : le
 * bandeau est une rangée d'objets `shrink-0`, si bien que le carré de 44 px de
 * l'engrenage se payait sur le SEUL élément élastique, la pastille de niveau.
 * Mesuré sur un iPhone 14 (390 px) : elle tombait à 74 px au lieu de 149, son
 * libellé « NIVEAU 7 » réduit à 10 px de large et sa barre d'XP à 10 px. Le
 * réglage le plus rare de l'app écrasait le compteur le plus regardé.
 *
 * ⚠️ LE VISITEUR, LUI, GARDE SON BOUTON — et ce n'est pas une exception, c'est
 * la même règle : ce bouton-là n'est pas un engrenage mais un « Se connecter »,
 * la seule porte d'entrée du bandeau pour qui n'a pas de compte. D'où le
 * paramètre `connected` : la règle porte sur les RÉGLAGES, pas sur la case.
 *
 * `/defi` reste dans la règle pour le visiteur : l'arène a son propre
 * « Se connecter » dans le menu.
 */
export function isHudAccountHidden(pathname: string, connected: boolean): boolean {
  return connected || pathname === '/defi'
}

/**
 * Routes dont le fond est une SCÈNE SOMBRE (l'arène et ses salles de jeu), par
 * opposition au fond crème du reste de l'app.
 *
 * Le bandeau y flottait en pastilles crème et jaune plein : posé sur le ciel
 * violet de l'arène, il se lisait comme de l'interface web collée sur une
 * illustration — la seule chose de l'écran qui n'avait pas l'air dessinée. Sur
 * ces routes, il prend le même matériau que le reste du HUD de jeu : le verre
 * de nuit hérité de l'écran de chargement (`.olympe-glass`), l'or réservé aux
 * VALEURS (chiffres, barres).
 */
export function isHudOverDarkScene(pathname: string): boolean {
  return pathname === '/defi' || pathname.startsWith('/defi/')
}

/**
 * MARCEL FLOTTE PARTOUT (03/12/2026, Lucas : « seul Marcel sera flottant, sur
 * chaque onglet sauf aux endroits où cela cache quelque chose d'important »).
 * Il se tait là où le bandeau se cache (quiz, duel, Moi, son propre bureau,
 * page du joueur, onboarding), et là où le coin bas-droit est déjà pris par
 * un bouton qui compte : le « + » de la bibliothèque (`/carnet`), l'arrêt
 * d'une session de jeu (`/defi/jouer`), une partie de duel ; et la Boutique
 * (`/tresor`), où sa tête couvrait les prix de la colonne de droite.
 */
export function marcelFlotte(pathname: string): boolean {
  const chemin = (typeof pathname === 'string' ? pathname : '').split('?')[0]
  if (isHudHidden(chemin) || estDuel(chemin)) return false
  return chemin !== '/carnet' && !chemin.startsWith('/tresor') && !chemin.startsWith('/defi/jouer')
}

/** Sur une page de matière (`/reviser/<matière>/…`), la matière à passer à Marcel. */
export function matiereDeLAdresse(pathname: string): string | undefined {
  const morceaux = (typeof pathname === 'string' ? pathname : '').split('?')[0].split('/')
  return morceaux[1] === 'reviser' && morceaux[2] ? decodeURIComponent(morceaux[2]) : undefined
}
