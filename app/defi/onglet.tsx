import { redirect } from 'next/navigation'
import { accorde } from '@/lib/bosses'
import { PREMIUM_TIERS } from '@/lib/gems'
import type { Tier } from '@/lib/subscription'
import ModesSheet from '@/components/defi/ModesSheet'
import CombatButton from '@/components/defi/CombatButton'
import SubjectPlate from '@/components/defi/SubjectPlate'
import ArenaActionBar from '@/components/defi/ArenaActionBar'
import ClassementSheet from '@/components/defi/ClassementSheet'
import CompteTropheesArene from '@/components/defi/CompteTropheesArene'
import { cleEtatCompte, topPourcent } from '@/lib/defi/classement-arene'
import { lireMaPlace } from '@/lib/ligue-server'
import type { MaPlaceLigue } from '@/lib/ligue-place'
import DuelSubjectProvider from '@/components/defi/DuelSubjectProvider'
import { buildDuelBoard } from '@/lib/defi/duel-board'
import {
  buildRoster,
  trophyMap,
  type RosterSubject,
} from '@/lib/defi/roster'
import type { GameTrophyRow } from '@/lib/trophy-road'
import PremiumPill from '@/components/defi/PremiumPill'
import ArenaHud, {
  type OrbItem,
  type RailTile,
} from '@/components/defi/ArenaHud'
import ArenaHero from '@/components/defi/ArenaHero'
import FigerArene from '@/components/defi/FigerArene'
import {
  buildSubjectLadders,
  defaultSubject,
  type SubjectLadder,
} from '@/lib/subject-rank'
import { unlockedSubjectSlugs } from '@/lib/subject-unlock'
import { getChapterMastery } from '@/lib/mastery-server'
import { fetchAreneVague1 } from '@/lib/arene-vague1'
import { reviewQueue } from '@/lib/srs'
import DuelHistory from '@/components/defi/DuelHistory'
import ParametresPopup from '@/components/defi/ParametresPopup'
import CoffreSemaine from '@/components/quetes/CoffreSemaine'
import { lireEtatSemaine } from '@/lib/quetes-semaine-server'
import { lireDus, type Dus } from '@/lib/profondeur/server'
import { entreeMenuSemaine, vueSemaine, type EtatSemaine } from '@/lib/quetes-semaine'
import { MOCK_TROPHIES } from '@/lib/defi/mock-data'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import {
  buildLiveSessions,
  mapFriendsOverview,
} from '@/lib/social'
import BossSheet from '@/components/defi/BossSheet'
import BossFlash from '@/components/defi/BossFlash'
import {
  countdownLabel,
  featuredCard,
  readyCount,
  type TraqueCard,
} from '@/lib/traque'
import {
  getSubjectsCached,
  getGradeChaptersCached,
  getSubjectLevelsCached,
} from '@/lib/catalog'
import { subjectsWithContentAt } from '@/lib/subject-visibility'
import { normalizeRankedHistory } from '@/lib/defi/history'
import { toDayKey } from '@/lib/streak'
import { normalizeRanking } from '@/lib/clan'
import {
  lastWeekKey,
} from '@/lib/clan-week-server'
import { buildTraqueBoard } from '@/lib/traque-server'
import { resolveCurrentChapter } from '@/lib/chapitre-courant-server'
import { reasonLabel } from '@/lib/chapitre-courant'
import { fetchMyPalmares } from '@/lib/palmares/palmares-server'
import type { LignePalmares } from '@/lib/palmares/palmares'

/**
 * Onglet Défi (route /defi) — l'écran d'arène VERSION FINALE, façon Clash
 * Royale : l'arène plein viewport (aucun scroll), le PERSONNAGE du joueur sur
 * son socle au centre de la scène, et les systèmes qui réclament leur visite
 * depuis les rails latéraux — à gauche le duo missions (Quêtes, Boss), à
 * droite la barrette de l'angle (Amis, puis le burger tout au bord) — le Pass
 * de saison, lui, s'ouvre depuis son bandeau. Les entrées de second rang
 * (ligue, classements, historique, tournoi, coffre) restent derrière le
 * burger. En bas, LA RANGÉE DE
 * COMBAT : le bouton COMBAT en or, seul objet brillant de l'écran, encadré par
 * ses deux satellites carrés et sombres (Modes, Route des trophées). Trophées et classements
 * sont RÉELS (migrations 079/159) ; le tournoi
 * et la ligue dégradent en vitrine mockée sans leurs migrations.
 */
/**
 * L'ONGLET DÉFI (l’arène), construit dès l'ouverture de l'app et gardé vivant,
 * comme les écrans de Clash Royale : il est rendu par la mise en page racine
 * (`app/layout.tsx`, via `components/OngletsVivants`), jamais par une page —
 * `app/defi/page.tsx` ne porte que le titre. Voir `lib/nav-tabs`
 * (`ongletVivant`) et `docs/latence.md`.
 */
export default async function OngletDefi() {
  const [supabase, user] = await Promise.all([createClient(), getCurrentUser()])

  // Valeurs par défaut (visiteur non connecté : démo mockée).
  let trophies = MOCK_TROPHIES
  // Mon rang parmi TOUS les élèves (`national_ranking`, 159) : la bande
  // « Top 90 % » du compte de trophées et de l'écran Classement. Null pour un
  // visiteur ou tant que la base n'a rien dit.
  let classementNational: { rank: number | null; total: number } | null = null
  // Ma division de ligue et ma place (562) : la plaque « Mon rang » du Classement.
  let maPlace: MaPlaceLigue | null = null
  let duelEntries: ReturnType<typeof normalizeRankedHistory> = []
  let reviewCount = 0
  // Mon palmarès des modes (352) — vide pour un visiteur ou tant que la
  // migration dort ; la feuille des modes n'affiche alors aucune place.
  let palmaresLignes: LignePalmares[] = []
  // Le roster de la Route des trophées. Construit à vide pour le visiteur : les
  // tuiles s'affichent à zéro plutôt que de disparaître — on montre ce qu'il y
  // a à gagner avant de demander de se connecter.
  let roster: RosterSubject[] = buildRoster(new Map())
  // LE LADDER PAR MATIÈRE : un rang, un compteur et un pic par matière. Vide
  // pour le visiteur — le module classé ne s'affiche qu'une fois connecté, il
  // n'aurait rien à montrer d'autre que des zéros.
  let ladders: SubjectLadder[] = []
  let activeSubjectSlug: string | null = null
  // Couleur de chaque matière (`subjects.color`) — elle teinte le médaillon de
  // la roulette. Vide pour le visiteur : les médaillons prennent alors le crème
  // neutre, jamais rien.
  let subjectColors = new Map<string, string>()
  const todayKey = toDayKey(new Date())

  // Les trois piliers de la boucle quotidienne, chacun tolérant à l'absence de
  // sa migration (204/205) : la carte disparaît, l'arène reste jouable.
  let duelReason: string | undefined
  // Présence sociale : le prénom d'UN ami en session (RPC friends_live) pour
  // le chip au-dessus du CTA duel. Rien si personne n'est en ligne.
  let onlineFriendName: string | undefined
  // Le coffre de la semaine (617) : null pour un visiteur ou tant que la
  // migration dort — l'entrée du menu dit alors « bientôt ».
  let etatSemaine: EtatSemaine | null = null
  // LA PROFONDEUR (629) : ce qui attend l'élève à la saison et au jardin, en
  // une lecture. null tant que la migration dort : les entrées restent, sans pastille.
  let dus: Dus | null = null
  // Série, gemmes, niveau, boost et multiplicateur ne se lisent plus ici : la
  // carte du joueur est partie le 03/10/2026, le bandeau du haut (TopHudLoader)
  // les porte sur l'arène comme ailleurs.
  // LA TRAQUE (212) : une jauge par matière, remplie en révisant. Vide tant que
  // la migration n'est pas passée — la tuile Boss affiche alors une carte
  // d'invitation à réviser, jamais une erreur.
  let traqueBoard: TraqueCard[] = []
  // Demandes d'amis REÇUES : la pastille du jeton Amis de l'angle haut-droit.
  // Une demande en attente est un dû, comme un coffre — elle doit se voir
  // depuis l'arène, pas seulement en ouvrant l'onglet Amis.
  let friendRequests = 0
  // Abonné Studuel+ ? Décide de la pastille d'appel du HUD. `false` par défaut :
  // un visiteur non connecté est justement la cible du message.
  let isPremium = false
  // La classe de l'élève : les salons du supérieur ne vont qu'à leurs étudiants.
  let classeEleve: string | null = null
  let nomComplet: string | null = null
  let palierAbonnement = 'free'
  let estAdmin = false
  let estCoach = false


  if (user) {
    // Semaine écoulée : borne du coffre de clan, connue sans aucune requête.
    const previousWeek = lastWeekKey(todayKey)

    // --- VAGUE 1 : le profil ET tout ce qui ne dépend pas de la classe --------
    // L'arène enchaînait TROIS vagues (profil → classements → quêtes/saison)
    // alors qu'une seule requête sur les huit du 2e paquet et une seule sur les
    // sept du 3e dépendent réellement du cycle scolaire de l'élève. Le reste
    // attendait pour rien : il part maintenant avec le profil.
    //
    // Le profil lui-même tenait en deux requêtes sur la même ligne, pour isoler
    // les colonnes de migrations tardives (trophies de la 079, les school_id de
    // la 159). `readRowTolerant` assure la même tolérance en une seule.
    // La vague 1 tient désormais en UNE lecture groupée (`arene_accueil`,
    // migration 322) au lieu de vingt. La latence était déjà bonne — elles
    // étaient parallélisées — mais le NOMBRE ne l'était pas : à cent mille
    // élèves, ~180 pages/s au pic, cette seule page aurait demandé ~4 500
    // requêtes/s à la base. `lib/arene-vague1.ts` porte le détail et le repli
    // sur les vingt lectures tant que la 322 n'est pas exécutée.
    //
    // Restent à côté : les quêtes (chaîne de lecture propre), le catalogue
    // (cache serveur, gratuit) et la maîtrise (son propre agrégat depuis la
    // 321).
    //
    // PLUS DE SECONDE VAGUE (19/09/2026, chantier latence). Ce qui dépend de
    // la classe ou de l'école est CHAÎNÉ sur la seule lecture groupée : il part
    // dès qu'elle rend le profil, sans attendre les quêtes, les gemmes ni la
    // maîtrise. Le palmarès et les couples (matière, niveau), qui ne dépendent
    // de rien, partent d'emblée. Le chapitre courant reçoit la maîtrise déjà
    // demandée ici au lieu de la relire, et les quiz de la classe viennent du
    // cache serveur.
    const vague1P = fetchAreneVague1(supabase, user.id, todayKey, previousWeek)
    const masteryP = getChapterMastery(supabase, user.id)
    // Le tournoi des écoles et le coffre du clan ont quitté l'arène le
    // 17/10/2026 (entrée des joueurs de basket de Lucas : pas d'écoles à faire
    // concourir) — l'école et le classement du tournoi ne se lisent plus ici.
    const selonClasseP = vague1P.then(async (v) => {
      const p = v.profile
      return Promise.all([
        // Chapitre courant : dépend de la classe (migration 203).
        p.grade_level
          ? resolveCurrentChapter(supabase, user.id, p.grade_level, todayKey, masteryP)
          : Promise.resolve(null),
        // Chapitres de la classe (cache serveur, gratuit) : ils rattachent une
        // maîtrise de chapitre à SA matière, donc disent quelles matières sont
        // ouvertes au duel classé.
        p.grade_level
          ? getGradeChaptersCached(p.grade_level)
          : Promise.resolve([]),
      ])
    })
    const [
      vague1,
      catalogSubjects,
      quizMastery,
      subjectLevels,
      palmaresRes,
      [chapterRes, gradeChapters],
      placeLigue,
      adminRow,
      semaine,
      dusLus,
    ] = await Promise.all([
      vague1P,
      getSubjectsCached(),
      masteryP,
      // Couples (matière, niveau) ayant du contenu (cache serveur, gratuit) :
      // ils disent quelles matières ont VRAIMENT de quoi réviser — une matière
      // vide n'aurait pas de gardien à traquer, sa jauge serait un cul-de-sac.
      // Tous les niveaux, pas seulement celui de l'élève : une matière
      // hors-niveau (culture générale) range son contenu ailleurs.
      getSubjectLevelsCached(),
      // Mon palmarès des modes (352) : chaque billet de la feuille des modes
      // porte ma place de la semaine. Vide tant que la migration dort.
      fetchMyPalmares(supabase),
      selonClasseP,
      // Ma division de ligue et ma place dans mon groupe (562), en une lecture
      // légère : depuis le 13/10/2026 c'est LE rang de l'arène, les trophées
      // n'étant plus qu'un score. Null tant que la migration dort.
      lireMaPlace(supabase),
      supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', user.id)
        .maybeSingle<{ is_admin?: boolean }>(),
      // Le coffre de la semaine (617) : jours bouclés, coffre, constellation.
      lireEtatSemaine(supabase),
      lireDus(supabase),
    ])
    maPlace = placeLigue
    etatSemaine = semaine
    dus = dusLus

    const {
      profile,
      natRes,
      liveRes,
      matchesRes,
      reviews,
      gaugesRes,
      overviewRes,
      gameTrophyRes,
      subjectPeaks,
    } = vague1

    // L'arène est désormais la page d'accueil de l'app : un compte PARENT y
    // atterrit au lancement. Il n'a ni classe, ni trophées, ni quêtes — son
    // espace est ailleurs. (Même garde que `/reviser`, qui portait ce rôle
    // quand c'était lui la porte d'entrée.)
    if (profile.profile_type === 'parent') redirect('/parents')

    isPremium = PREMIUM_TIERS.includes(
      (profile.subscription_tier ?? 'free') as Tier,
    )
    trophies = Math.max(0, Number(profile.trophies) || 0)
    classeEleve = profile.grade_level ?? null
    nomComplet = profile.full_name ?? null
    palierAbonnement = profile.subscription_tier ?? 'free'
    estAdmin = adminRow.data?.is_admin === true
    estCoach = estAdmin || profile.profile_type === 'coach'
    const apercuAmis = mapFriendsOverview(
      Array.isArray(overviewRes.data) ? overviewRes.data : [],
    )
    friendRequests = apercuAmis.incoming.length

    duelEntries = normalizeRankedHistory(matchesRes.data)
    reviewCount = reviewQueue(reviews, todayKey).length
    palmaresLignes = palmaresRes

    // LA ROUTE DES TROPHÉES : compteurs par (matière × jeu), plus la liste des
    // matières dont le « Programme » a de quoi tourner. Formes revalidées — la
    // 238 peut ne pas être passée, auquel cas tout part de zéro sans casser.
    const trophyRows: GameTrophyRow[] = (
      Array.isArray(gameTrophyRes?.data) ? gameTrophyRes.data : []
    ).flatMap((row) => {
      const subject = row?.subject_slug
      const gameId = row?.game_id
      const value = Number(row?.trophies)
      if (!subject || !gameId || !Number.isFinite(value)) return []
      return [{ subject: String(subject), gameId: String(gameId), trophies: value }]
    })

    roster = buildRoster(trophyMap(trophyRows), { classe: classeEleve })

    // LE LADDER PAR MATIÈRE. Il se DÉDUIT des compteurs déjà lus : le total
    // d'une matière est la somme de ses jeux, et le rang n'est qu'une lecture
    // de ce total (cf. lib/subject-rank). Aucune table de classement en plus —
    // un second compteur de trophées par matière aurait dû rester synchronisé
    // avec le premier, et l'app a déjà payé ce prix une fois.
    const slugBySubjectId = new Map(
      catalogSubjects.map((s) => [s.id, s.slug]),
    )
    subjectColors = new Map(
      catalogSubjects.flatMap((s) => (s.color ? [[s.slug, s.color]] : [])),
    )
    const unlocked = unlockedSubjectSlugs(
      quizMastery,
      gradeChapters.flatMap((chapter) => {
        const slug = slugBySubjectId.get(chapter.subject_id)
        return slug ? [{ chapterId: chapter.id, subjectSlug: slug }] : []
      }),
    )

    ladders = buildSubjectLadders({
      subjects: roster.map((entry) => ({
        subject: entry.subject,
        slug: entry.slug,
        emoji: entry.emoji,
      })),
      rows: trophyRows,
      peaks: subjectPeaks,
      unlockedSlugs: unlocked,
    })

    // La matière du chapitre en cours passe devant : c'est celle que l'élève
    // travaille, donc celle sur laquelle un duel a du sens tout de suite.
    // `chapter.subject` porte déjà le SLUG (cf. lib/chapitre-courant).
    activeSubjectSlug =
      defaultSubject(ladders, chapterRes?.chapter?.subject ?? null)?.slug ?? null

    // LA TRAQUE : une carte par matière AYANT DU CONTENU à ce niveau. Une
    // matière déclarée mais vide (migration 193) donnerait une jauge qu'on ne
    // peut pas remplir — un cul-de-sac de plus.
    traqueBoard = buildTraqueBoard(
      gaugesRes,
      subjectsWithContentAt(
        catalogSubjects,
        subjectLevels,
        profile.grade_level ?? '',
      ).map((s) => ({
        name: s.name,
        slug: s.slug,
      })),
      todayKey,
    )
    // MON RANG PARMI TOUS LES ÉLÈVES (national_ranking, 159) : c'est lui que
    // le compte de trophées de l'arène traduit en « Top 90 % ». Les tableaux
    // du menu (clan, national, amis) sont partis avec l'entrée « Classements »
    // du burger (22/09/2026) : l'école se lit dans l'onglet Amis.
    const national = normalizeRanking(natRes.data)
    classementNational = { rank: national.myRank, total: national.total }

    duelReason = chapterRes?.chapter
      ? reasonLabel(chapterRes.chapter, todayKey)
      : undefined
    onlineFriendName = buildLiveSessions(liveRes.data)[0]?.friend.name
  }

  // LE BURGER — la porte unique du second rang, façon Clash Royale. La colonne
  // droite portait une cartouche de rang, une grappe de deux objets ET un
  // rouleau : quatre cibles empilées sur le bord d'un écran de jeu. Le rang est
  // parti rejoindre le niveau à gauche (colonne d'identité), et TOUT le reste
  // est ici, en deux groupes : ce qui se LIT (historique, ligue), puis le
  // compte (amis, réglages — l'engrenage a quitté le bandeau du haut). Le
  // tournoi des écoles et le coffre du clan en sont partis le 17/10/2026.
  const menuSemaine = entreeMenuSemaine(etatSemaine ? vueSemaine(etatSemaine) : null)
  const menuItems: OrbItem[] = [
    {
      id: 'historique',
      label: 'Historique',
      image: '/images/defi/icones/historique-v3.webp',
      sheetTitle: 'Mes derniers matchs',
      sheetFormat: 'popup',
      sheetContent: (
        <DuelHistory
          entries={duelEntries}
          reviewCount={reviewCount}
          todayKey={todayKey}
        />
      ),
    },
    {
      // Médaille (pas une couronne : la couronne appartient à la SAISON —
      // le bandeau du haut — et deux couronnes pour deux concepts se lisaient
      // comme un doublon).
      //
      // LA LIGUE VIT DANS L'ONGLET AMIS depuis le 24/09/2026 (la ligue de la
      // semaine façon Duolingo, lib/ligue) : l'entrée y mène au lieu d'ouvrir
      // l'ancienne feuille, qui en faisait une seconde, concurrente.
      id: 'ligue',
      label: 'Ligue',
      image: '/images/defi/icones/ligues-v3.webp',
      href: '/amis',
    },
    ...(user
      ? [
          {
            // LES QUÊTES DE LA SEMAINE (19/11/2026, migration 617) : boucler ses
            // quêtes du jour 5 jours sur 7 ouvre le coffre de la semaine, qui
            // allume une étoile de la constellation (Genshin Impact). Le jeton
            // dit l'avancement « 3/5 » ; la pastille corail, un coffre à ouvrir.
            id: 'quetes-semaine',
            label: 'Quêtes de la semaine',
            image: '/images/quetes/coffre-ferme.webp',
            sub: menuSemaine.sub,
            badge: menuSemaine.badge,
            badgeTone: 'alert' as const,
            sheetTitle: 'Quêtes de la semaine',
            sheetFormat: 'popup' as const,
            sheetContent: <CoffreSemaine initial={etatSemaine} />,
          },
          {
            // LE COURRIER (19/11/2026) : l'enveloppe flottante a quitté l'arène
            // pour le menu ; sa pastille corail (non lus : une lettre, un cadeau,
            // un DÉFI D'AMI à relever) se relit dans le navigateur et remonte
            // sur le burger fermé (ArenaHud, `pastilleCourrier`).
            id: 'courrier',
            label: 'Courrier',
            image: '/images/courrier/enveloppe.webp',
            pastilleCourrier: true,
            href: '/courrier',
          },
          {
            // LA CHRONIQUE DE HAUTECIME (19/11/2026, saison 1 « La première année ») :
            // l'histoire de l'Académie en chapitres et le grimoire des
            // profs ; pastille corail quand un chapitre s'ouvre
            // (components/chronique/store).
            id: 'chronique',
            label: 'La Chronique',
            image: '/images/fiche/rouleau.webp',
            pastilleChronique: true,
            href: '/chronique',
          },
          {
            // LA PROFONDEUR (25/11/2026, migrations 626 → 629) : la saison
            // (défis de la semaine, carnet du mois, Proviseur du mois), la Tour
            // aux douze étages et l'Atelier (héros, reliques, sac, jardin).
            // Pastille corail : une récompense à prendre, une fleur mûre.
            id: 'saison',
            label: 'La saison',
            image: '/images/profondeur/sceau.webp',
            badge: dus && dus.saison > 0 ? String(dus.saison) : undefined,
            badgeTone: 'alert' as const,
            dividerBefore: true,
            href: '/saison',
          },
          {
            // LE DÉFI DU JOUR (25/11/2026, migration 638) : un prof par jour,
            // la même grille pour toute la classe, à force égale.
            id: 'defi-du-jour',
            label: 'Défi du jour',
            image: '/images/profondeur/journal.webp',
            href: '/defi-du-jour',
          },
          {
            id: 'tour',
            label: 'La Tour',
            image: '/images/profondeur/tour-icone.webp',
            href: '/tour',
          },
          {
            id: 'atelier',
            label: 'L’Atelier',
            image: '/images/profondeur/relique-grimoire.webp',
            badge: dus && dus.jardin > 0 ? String(dus.jardin) : undefined,
            badgeTone: 'alert' as const,
            href: dus && dus.jardin > 0 ? '/atelier?onglet=jardin' : '/atelier',
          },
        ]
      : []),
    {
      // AMIS REVIENT DANS LE MENU (Lucas, 16/09/2026 : « supprime ce bloc ») :
      // sa plaque de l'angle droit est retirée. Le dû qu'elle portait (une
      // demande reçue) ne se perd pas : la pastille remonte sur le burger tant
      // que le menu est fermé (menuAlertCount), et se lit ici dès qu'il s'ouvre.
      id: 'amis',
      label: 'Amis',
      image: '/images/defi/icones/amis-v3.webp',
      badge: friendRequests > 0 ? String(friendRequests) : undefined,
      badgeTone: 'alert',
      dividerBefore: true,
      href: '/amis',
    },
    {
      // L'engrenage du bandeau a déménagé ici (lib/top-hud-routes) : sur
      // l'arène, le haut de l'écran est rendu au jeu. S'ouvre désormais en
      // pop-up compact façon Clash Royale par-dessus le fond d'écran de l'accueil.
      id: 'reglages',
      label: user ? 'Paramètres' : 'Se connecter',
      image: '/images/defi/icones/reglages-v3.webp',
      ...(user
        ? {
            sheetTitle: 'Paramètres',
            sheetFormat: 'popup' as const,
            sheetContent: (
              <ParametresPopup
                fullName={nomComplet}
                email={user.email ?? null}
                tier={palierAbonnement}
                gradeLevel={classeEleve}
                isAdmin={estAdmin}
                isCoach={estCoach}
              />
            ),
          }
        : { href: '/login' }),
    },
  ]


  // Rail GAUCHE — le duo missions, tuiles libres. Les quêtes du jour ne se
  // lisent plus ici (03/10/2026) : la tuile ouvre LA feuille des quêtes de
  // toute l'app (components/quetes), et sa pastille — le dû en corail, le
  // reste à faire en violet (lib/arene-hud.questTileBadge) — se calcule dans
  // le navigateur, sur le magasin que relit le bandeau. Deux lectures de
  // moins par rendu de l'arène. Le boss de la semaine change chaque lundi :
  // sa tuile est vivante toute seule, le minuteur crée le rendez-vous.
  // LA TRAQUE — la tuile Boss n'ouvre plus un mode de jeu : elle ouvre la CARTE
  // DES GARDIENS. Le boss le plus avancé (ou celui qui vient de sortir) donne
  // son visage à la tuile, la pastille compte ceux qui attendent, et le
  // minuteur dit l'essentiel d'un coup d'œil : le temps qui reste s'il est
  // sorti, l'avancement de la jauge sinon.
  const traqueReady = readyCount(traqueBoard)
  const traqueFeatured = featuredCard(traqueBoard)
  const traqueLead = traqueFeatured ?? traqueBoard[0] ?? null
  const traqueTimer = traqueFeatured
    ? countdownLabel(traqueFeatured.remainingMs)
    : traqueLead && traqueLead.percent > 0
      ? `${traqueLead.percent} %`
      : undefined
  const leftTiles: RailTile[] = [
    // La tuile disparaît tant que la migration 212 n'est pas exécutée
    // (traqueBoard vide) : mieux vaut pas de tuile qu'une carte de jauges qui
    // ne monteraient jamais.
    ...(traqueBoard.length > 0
      ? [
          {
            id: 'boss',
            label: traqueFeatured
              ? `${traqueFeatured.boss.name} est ${accorde(traqueFeatured.boss, 'sorti', 'sortie')} de sa tanière — ouvrir la carte des gardiens`
              : 'Les gardiens — remplis leur jauge en révisant',
            // Le VISAGE du gardien n'apparaît que s'il est SORTI ; tant qu'il
            // rôde, la tuile ne montre que le sceau des gardiens. C'est ce
            // contraste qui fait l'événement — d'où deux illustrations, et pas
            // une seule : le buste (posé sur la tuile ambre de l'urgence) ou le
            // médaillon, qui porte déjà son propre cadre.
            image: traqueFeatured?.boss.image ?? '/images/defi/icones/boss-v3.webp',
            family: traqueFeatured ? ('amber' as const) : undefined,
            badge: traqueReady > 0 ? String(traqueReady) : undefined,
            badgeTone: 'alert' as const,
            timer: traqueTimer,
            sheetTitle: 'La Traque',
            sheetContent: <BossSheet cards={traqueBoard} />,
            // Un grand pop-up crème, pas la feuille violette (13/10/2026,
            // Lucas : « le fond violet c'est froid… plus un pop-up mais grand »).
            sheetFormat: 'popup' as const,
          } satisfies RailTile,
        ]
      : []),
  ]

  // LE PLATEAU DU DUEL — une seule liste de matières pour les TROIS objets qui
  // en parlent : la roulette qui la choisit, le bouton COMBAT qui la lance, la
  // Route des trophées qui la raconte (cf. lib/defi/duel-board). Le roster en
  // fait la colonne vertébrale, donc un visiteur non connecté voit lui aussi
  // les sept matières — fermées, mais présentes.
  const duelBoard = buildDuelBoard(roster, ladders, {
    colorBySlug: subjectColors,
  })

  // PLUS DE BANDE DE SAISON SUR L'ARÈNE (Lucas, 17/09/2026 : « supprime le
  // bloc Saison 3, il est inutile »). La piste du Pass (lib/saison,
  // SeasonTrack) reste en place, sans porte sur cet écran.

  // Niveau + XP vivent UNIQUEMENT dans la pastille du HUD (ProfileChip, qui
  // lit l'XP du portefeuille) ; le socle du personnage ne porte que le prénom.
  return (
    <div className="-mx-4 -mt-16 -mb-24 flex h-dvh flex-col overflow-hidden px-3 pt-14 pb-[calc(5.75rem+env(safe-area-inset-bottom))] md:mx-0 md:-my-10 md:pt-4 md:pb-4">
      {/* L'arène ne défile pas : le document est figé le temps de cet écran. */}
      <FigerArene />
      {/* Rythme vertical : gap-4 (2x) entre la scène/le podium et le groupe
          d'action du bas, qui règle son espacement interne sur gap-2 (x).

          Le PROVIDER enveloppe la scène ET la rangée du bas : la matière
          courante est partagée par la roulette (rangée du bas), le bouton
          COMBAT (à côté d'elle) et la Route des trophées (dans le HUD, en
          haut à droite). Trois branches de rendu, un seul choix. */}
      <DuelSubjectProvider board={duelBoard} initialSlug={activeSubjectSlug}>
        <div className="mx-auto flex h-full w-full max-w-md flex-col gap-4">
          {/* La scène : arène plein cadre, le PERSONNAGE sur son socle ancré en
              bas au centre. Façon Clash Royale (22/09/2026) : une bande vide en
              haut, puis la carte du joueur dans l'angle gauche FACE au burger
              et à Studuel+ dans l'angle droit, le compte de trophées en or sous
              la carte, puis le rail des missions. Aucun bandeau de titre :
              l'arène DIT déjà où l'on est. */}
          <ArenaHud
            leftTiles={leftTiles}
            menuItems={menuItems}
            // L'appel Studuel+ n'existe que pour qui n'est pas (encore) abonné.
            premiumSlot={isPremium ? null : <PremiumPill key="premium" />}
            // Le COMPTE DE TROPHÉES sous la carte du joueur (22/09/2026) : la
            // coupe, le total en or, la bande « Top 90 % » en jaune — et la
            // fête du retour quand ils ont bougé. Rien pour un visiteur.
            tropheesSlot={
              user ? (
                <CompteTropheesArene
                  key="trophees"
                  trophees={trophies}
                  top={topPourcent(classementNational?.rank, classementNational?.total)}
                  cle={cleEtatCompte(user.id)}
                />
              ) : null
            }
            // La plaque CLASSEMENT, sous Studuel+ : l'écran clair qui a absorbé
            // la Route des trophées — moi, mes matières, mes jeux, le barème.
            classementSlot={
              <ClassementSheet
                key="classement"
                trophees={user ? trophies : undefined}
                classement={classementNational}
                ligue={maPlace}
                palmares={palmaresLignes}
              />
            }
          >
            <ArenaHero />
          </ArenaHud>

          {/* Le GROUPE d'action du bas : CTA duel + ligne CLASSÉ / MODES, soudés
              par un espacement x (gap-2). */}
          <div className="flex flex-col gap-2">
            {/* LE MESSAGE ÉCLAIR (façon 7DS) — il ne s'affiche QUE quand un
                gardien vient d'être débusqué, et il prend alors la première
                place du groupe d'action : ce qui se joue dans l'heure passe
                devant tout le reste. Un tap mène droit au combat. */}
            {traqueFeatured ? <BossFlash card={traqueFeatured} /> : null}

            {/* Ni jauges de gardiens, ni bulle des quêtes entre la scène et le
                bouton : l'arène n'a QU'UN appel à l'action. La traque se lit dans
                la tuile Boss du rail gauche, les quêtes dans la tuile Quêtes —
                chacune a déjà sa porte, et sa pastille pour dire ce qui attend. */}

            {/* LA BARRE D'ACTION, façon home Clash Royale : COMBAT en or au
                centre, encadré par ses deux plaques sombres. Une seule ligne, un
                seul objet brillant — et depuis cette passe, une seule FAMILLE de
                formes : trois plaques rectangulaires de même hauteur, de même
                rayon et de même ombre portée. Ce qui distingue le centre est sa
                couleur et sa largeur, jamais sa profondeur.

                La matière courante est RENTRÉE dans le bouton, en second rang
                sous le mot. La ligne d'information qui la portait au-dessus
                flottait entre le socle et la barre, et son fond sombre la
                faisait passer pour un quatrième bouton.

                Le flanc droit ne mène plus à la Route des trophées (partie dans
                le HUD) : il porte la MATIÈRE, et un tap ouvre la feuille de
                sélection.

                01/11/2026, demande de Lucas : la MATIÈRE passe à GAUCHE et le dé
                des modes à DROITE. On lit « Maths · DUEL » (la matière qualifie
                le combat) et le pouce droit atteint les jeux sans s'étirer. */}
            <ArenaActionBar
              left={<SubjectPlate />}
              center={
                <CombatButton
                  reason={duelReason}
                  onlineFriendName={onlineFriendName}
                />
              }
              right={
                <ModesSheet
                  todayKey={todayKey}
                  liveDuel={!!user}
                  palmares={palmaresLignes}
                  // L'accès Studuel+ ouvre tous les jeux d'une matière. (Le
                  // total de trophées a quitté la feuille pour l'arène, sous
                  // la carte du joueur — 22/09/2026.)
                  premium={isPremium}
                  classe={classeEleve}
                />
              }
            />
          </div>
        </div>
      </DuelSubjectProvider>
    </div>
  )
}
