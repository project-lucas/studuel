// -----------------------------------------------------------------------------
// QUAND L'APP S'EFFACE — les routes qui prennent l'écran entier.
//
// Le bandeau du haut (niveau, série, pièces, gemmes, réglages) et la barre
// d'onglets du bas sont montés par `app/layout.tsx` sur TOUTE l'app. Pendant un
// quiz, ils sont trois fois de trop :
//
//   1. Ils DISTRAIENT au pire moment. Une question demande l'attention entière ;
//      un compteur de pièces et une jauge de niveau à trois centimètres de
//      l'énoncé la reprennent. C'est le parti pris de Duolingo, et il est juste :
//      pendant l'exercice, l'app disparaît, il ne reste que l'exercice.
//
//   2. Ils MENTENT pendant la session. Le niveau, l'XP et la série affichés
//      datent du chargement de la page : ils ne bougent pas d'une réponse à
//      l'autre alors que c'est précisément ce que l'élève est en train de
//      gagner. Un compteur figé sur un écran où l'on marque des points est pire
//      qu'un compteur absent.
//
//   3. La barre du bas VOLE LA PLACE DU POUCE. Les réponses doivent tomber là
//      où la main tient le téléphone ; une barre d'onglets de 64 px les repousse
//      vers le haut de l'écran, et propose au passage cinq façons de quitter le
//      quiz par accident.
//
// Pur et testable — le layout ne fait que lire ce verdict.
// -----------------------------------------------------------------------------

/**
 * Les routes qui s'ouvrent en plein écran, chrome de l'app masqué.
 *
 * Une constante plutôt qu'une condition dans le layout : les sessions du carnet
 * et les jeux de salon la rejoindront, et il vaut mieux une ligne à ajouter
 * qu'un enchevêtrement de `if` à démêler là-haut.
 *
 * ⚠️ LA RÈGLE COMMUNE : un préfixe se termine par une barre, et le chemin doit
 * être STRICTEMENT plus long. C'est ce qui distingue une SESSION (`/test/<id>`,
 * `/reviser/francais/dictee/<slug>`) de la LISTE qui la contient (`/test`,
 * `/reviser/francais/dictee`) — la liste est une page de navigation, lui
 * retirer sa barre d'onglets enfermerait l'élève.
 */
const PREFIXES_PLEIN_ECRAN = [
  // La session de quiz.
  '/test/',
  // UN CHAPITRE DE LA CHRONIQUE (19/11/2026) : sa cinématique couvre l'écran
  // (comme le prologue de `/bienvenue`), puis sa lettre. La LISTE des
  // chapitres (`/chronique`, sans id) garde son chrome.
  '/chronique/',
  // UN ÉTAGE DE LA TOUR ET NOX, TON OMBRE (03/12/2026 — Lucas : « on voit les
  // onglets du bas, il faudrait les cacher ») : l'affiche du combat et le
  // combat lui-même. La LISTE des étages (`/tour`) garde son chrome.
  '/tour/',
  '/reviser/nox',
  // LA SESSION « MES ERREURS » (05/11/2026) : une session comme le quiz, avec
  // sa croix et sa feuille de verdict — le bandeau recouvrait son retour et la
  // barre d'onglets volait la place des réponses. Page exacte (sans barre).
  '/reviser/revoir',
  // APPELER MARCEL (30/11/2026) : l'appel couvre l'écran, comme un vrai appel
  // — on raccroche par le bouton rouge, pas par un onglet. Page exacte.
  '/marcel/appel',
  '/dev/appel',
  // Une DICTÉE — présentation et session. Elles portent leur propre héros
  // sombre et leur propre bouton en bas d'écran : gardées dans le gabarit de
  // l'app, elles héritaient de ses marges (pt-16, pb-24) par-dessus leur
  // `min-h-svh`, ce qui poussait le bouton « Commencer » SOUS la barre
  // d'onglets — invisible et inatteignable.
  //
  // ⚠️ La LISTE (`/reviser/francais/dictee`, sans slug) n'en fait pas partie :
  // c'est une page de navigation, elle garde sa barre d'onglets. C'est le
  // contrôle de longueur ci-dessous qui fait la différence.
  '/reviser/francais/dictee/',
  // LA COURSE du duel classé (`/defi/programme/<matière>`) : deux barres qui
  // se remplissent, un rival qui répond en même temps, un chrono. Le bandeau
  // du haut y mentirait (les trophées ne bougent qu'à la fin) et la barre
  // d'onglets volerait la place des réponses — les mêmes trois raisons que le
  // quiz, plus une : un duel qu'on peut quitter par un onglet n'est pas un
  // duel. Il n'y a pas de liste `/defi/programme` à protéger : le contrôle de
  // longueur ci-dessous la laisse de toute façon avec son chrome.
  '/defi/programme/',
  // L'APERÇU de l'écran de fin (`/dev/duel`, développement seulement) : rendu
  // avec le chrome, il héritait des marges du gabarit (pt-16, pb-24) et de la
  // barre d'onglets, et la carte du bilan paraissait dépasser alors que la
  // vraie course, plein écran, la loge entière (13/10/2026).
  '/dev/duel',
  // L'APERÇU DU DUEL DES HÉROS (29/10/2026) : la même course, peau Pokémon,
  // à juger sur téléphone — plein écran pour la même raison.
  '/dev/duel-heros',
  // L'APERÇU D'UNE DICTÉE (01/11/2026) : la vraie session, plein écran comme
  // celle de `/reviser/francais/dictee/<slug>/jouer`.
  '/dev/dictee',
  // L'APERÇU DU COMBAT DE GARDIEN (02/11/2026) : la Traque sous la peau du
  // combat des héros — plein écran comme la Traque elle-même.
  '/dev/combat-boss',
  // L'APERÇU DE LA VRAIE COURSE EN COMBAT DE HÉROS (02/11/2026) : DuelCourse
  // de production contre un robot — plein écran comme la course elle-même.
  '/dev/course-heros',
  // LE PILOTE DU DUEL EN 3D (11/11/2026) : la même course, dans la lice et avec
  // le Rôdeur fabriqués dans Blender — plein écran comme la course elle-même.
  '/dev/duel-3d',
  // L'APERÇU DE « MES ERREURS » (05/11/2026) : plein écran comme la session.
  '/dev/erreurs',
  // L'APERÇU DE L'ENTRÉE (23/11/2026) : le paysage et Marcel, plein écran
  // comme /bienvenue — un compte connecté y voyait la barre d'onglets.
  '/dev/portail',
  // L'APERÇU D'UNE PARTIE DE SALON (05/11/2026) : plein écran comme la partie.
  '/dev/jeu',
  // L'APERÇU DU QUIZ (`/dev/boucle?jouer=1`, 02/12/2026) : plein écran comme
  // `/test/<id>` — sinon le bandeau, les onglets et les quêtes passent dessus.
  '/dev/boucle',
  // L'APERÇU DU QUIZ DU PRIMAIRE (`/dev/primaire/quiz`, 08/12/2026) : idem. La
  // leçon (`/dev/primaire`) garde son chrome.
  '/dev/primaire/',
] as const

/**
 * UNE PARTIE D'UN JEU DE SALON (05/11/2026) : `/defi/jeux/<jeu>/<palier>` et
 * l'épreuve ultime `/defi/jeux/<jeu>/ultime` — les mêmes raisons que le quiz
 * (le bouton Quêtes se posait sur la zone de jeu, la barre d'onglets volait la
 * place des réponses). La CARTE DES PALIERS (`/defi/jeux/<jeu>`) n'en est pas :
 * c'est une page de navigation, elle garde son chrome. Un préfixe ne suffit
 * pas à les distinguer, d'où le compte exact des segments.
 */
const PARTIE_DE_SALON = /^\/defi\/jeux\/[^/]+\/[^/]+\/?$/

export function estPartieDeSalon(chemin: string): boolean {
  return PARTIE_DE_SALON.test(chemin)
}

/**
 * Cette route s'ouvre-t-elle en plein écran ?
 *
 * ⚠️ CE VERDICT SE PREND CÔTÉ CLIENT, sur `usePathname()`. Le layout racine
 * est SERVEUR et il n'est **pas re-rendu lors d'une navigation client** : un
 * verdict pris là-haut sur `x-pathname` reste figé sur la page par laquelle
 * l'élève est ENTRÉ dans l'app. C'est exactement ce qui s'est vu le
 * 2026-08-28 — quiz ouvert depuis la fiche d'un chapitre (donc par un
 * `<Link>`), avec bandeau, barre d'onglets, marges `pt-16 pb-24` et
 * `max-w-4xl` : le vert ne remplissait pas l'écran et « Valider » passait sous
 * la barre du bas. Rendu par une URL tapée à la main, le même écran était
 * juste. Le même piège est documenté dans `lib/top-hud-routes.ts` depuis
 * `/bienvenue`, il n'avait simplement jamais été étendu ici.
 *
 * Absent ou vide, on garde le chrome : mieux vaut une barre en trop qu'un
 * élève enfermé sans navigation.
 */
export function estPleinEcran(pathname: string): boolean {
  const p = typeof pathname === 'string' ? pathname : ''
  if (p.length === 0) return false
  // Une éventuelle chaîne de requête n'appartient pas au chemin.
  const chemin = p.split('?')[0]
  if (estPartieDeSalon(chemin)) return true
  return PREFIXES_PLEIN_ECRAN.some(
    (prefixe) =>
      // `startsWith(prefixe)` suffit — les préfixes portent déjà leur barre
      // finale, ce qui empêche « /tests-blancs » de passer pour « /test/ ».
      // Un préfixe SANS barre finale désigne une page EXACTE (`/dev/duel`).
      prefixe.endsWith('/') ? chemin.startsWith(prefixe) && chemin.length > prefixe.length : chemin === prefixe,
  )
}

/**
 * Le PARCOURS D'ACCUEIL (`/bienvenue`), lui aussi sans chrome — mais pour une
 * autre raison que le quiz, et il se traite séparément : l'onboarding garde
 * les marges de lecture du gabarit, seuls le bandeau et la barre d'onglets
 * disparaissent.
 */
export function estOnboarding(pathname: string): boolean {
  const p = typeof pathname === 'string' ? pathname : ''
  const chemin = p.split('?')[0]
  return chemin === '/bienvenue' || chemin.startsWith('/bienvenue/')
}

/**
 * L'ONBOARDING D'UN COMPTE CONNECTÉ (`/onboarding`, trois questions) prend
 * l'écran entier comme `/bienvenue`, dont il reprend les écrans depuis le
 * 22/09/2026. Il se termine par une redirection SERVEUR (Server Action), et
 * n'est PAS dans `isHudDataSkipped` : le bandeau doit exister quand l'élève
 * en ressort par le bouton retour (navigation client vers l'arène).
 */
export function estOnboardingCompte(pathname: string): boolean {
  const p = typeof pathname === 'string' ? pathname : ''
  const chemin = p.split('?')[0]
  return chemin === '/onboarding' || chemin.startsWith('/onboarding/')
}

/**
 * L'ESPACE PARENTS (`/parents`) n'a ni bandeau ni barre d'onglets élève
 * (22/09/2026). Un parent y lisait le niveau, la série et les gemmes de SON
 * compte — vides, puisqu'il ne joue pas — sous cinq onglets (Défi, Boutique…)
 * qui ne lui étaient pas destinés. L'espace porte son propre en-tête (compte,
 * déconnexion) : cf. components/parents/EnteteParents.
 */
export function estEspaceParents(pathname: string): boolean {
  const p = typeof pathname === 'string' ? pathname : ''
  const chemin = p.split('?')[0]
  return (
    chemin === '/parents' ||
    chemin.startsWith('/parents/') ||
    // son aperçu de développement, rendu dans le même chrome
    chemin === '/dev/parents'
  )
}

/**
 * L'ESPACE COACH (`/coach`, 13/10/2026, migration 560) : même raison que les
 * parents — un coach ne joue pas, et son tableau se lit sur un écran
 * d'ordinateur, sans bandeau ni barre d'onglets. Il porte son propre en-tête
 * (app/coach/layout.tsx).
 */
export function estEspaceCoach(pathname: string): boolean {
  const p = typeof pathname === 'string' ? pathname : ''
  const chemin = p.split('?')[0]
  return chemin === '/coach' || chemin.startsWith('/coach/')
}

/**
 * LA CONSOLE ADMIN (`/admin`, 16/10/2026) : comme l'espace coach, elle porte sa
 * propre barre latérale (components/console/ConsoleShell) et se lit sur un écran
 * d'ordinateur — ni bandeau ni barre d'onglets de l'app.
 */
/**
 * LA MESSAGERIE de l'élève et du parent (`/messages`, 16/10/2026) : un fil de
 * discussion prend tout l'écran, avec son propre en-tête (retour), comme une
 * application de messagerie.
 */
export function estEspaceMessages(pathname: string): boolean {
  const p = typeof pathname === 'string' ? pathname : ''
  const chemin = p.split('?')[0]
  return chemin === '/messages' || chemin.startsWith('/messages/')
}

export function estEspaceAdmin(pathname: string): boolean {
  const p = typeof pathname === 'string' ? pathname : ''
  const chemin = p.split('?')[0]
  // L'aperçu de la console (développement) porte la même coque.
  return chemin === '/admin' || chemin.startsWith('/admin/') || chemin === '/dev/console'
}

/**
 * Tous réunis : les routes où le CHROME de l'app (bandeau du haut + barre
 * d'onglets) ne s'affiche pas. C'est le verdict que lisent `Navigation` et
 * `TopHud`, tous deux clients — donc réévalué à chaque navigation.
 */
export function estChromeMasque(pathname: string): boolean {
  return (
    estPleinEcran(pathname) ||
    estOnboarding(pathname) ||
    estOnboardingCompte(pathname) ||
    estEspaceParents(pathname) ||
    estEspaceCoach(pathname) ||
    estEspaceAdmin(pathname) ||
    estEspaceMessages(pathname)
  )
}
