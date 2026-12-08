import Link from 'next/link'
import { redirect } from 'next/navigation'
import { iaFermeeA } from '@/lib/ia/consentement'
import PageHeader from '@/components/PageHeader'
import { CoachFilProvider } from '@/components/marcel/CoachFil'
import EnTeteMarcel from '@/components/marcel/accueil/EnTeteMarcel'
import CarteMarcel from '@/components/marcel/accueil/CarteMarcel'
import AidesMarcel from '@/components/marcel/accueil/AidesMarcel'
import BoutonAppelMarcel from '@/components/marcel/accueil/BoutonAppelMarcel'
import BlocControle from '@/components/marcel/accueil/BlocControle'
import PlusDeMarcel from '@/components/marcel/accueil/PlusDeMarcel'
import ContenuToi from '@/components/marcel/accueil/ContenuToi'
import accueilStyles from '@/components/marcel/accueil/accueil.module.css'
import PanneauExamen from '@/components/examen/onglet/PanneauExamen'
import VueHeader from '@/components/marcel/VueHeader'
import PointDuJourHero from '@/components/marcel/PointDuJourHero'
import SeanceCard from '@/components/marcel/SeanceCard'
import MethodePanel from '@/components/marcel/MethodePanel'
import EntrainementPanel from '@/components/marcel/EntrainementPanel'
import OralPanel from '@/components/marcel/OralPanel'
import ProgresPanel from '@/components/marcel/ProgresPanel'
import DemanderMarcel from '@/components/marcel/DemanderMarcel'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { getMarcelSnapshot } from '@/lib/coach/marcel-server'
import { getOralSnapshot } from '@/lib/coach/oral-server'
import { lireOngletExamen } from '@/lib/examen/onglet-server'
import { entrainementsFor } from '@/lib/coach/entrainement'
import { ONGLET_EXAMEN, aidesDuJour, bulleDeMarcel, poseDuMoment } from '@/lib/coach/bureau'
import { cafesMensuels } from '@/lib/coach/credits'
import { etatDemande } from '@/lib/coach/jetons'
import { sommeilDe } from '@/lib/coach/sommeil'
import { estAppPlay } from '@/lib/canal-server'
import { PREMIUM_TIERS } from '@/lib/gems'
import { parseVue, titreVue } from '@/lib/coach/marcel-vues'
import { visionDisponible } from '@/lib/coach/ia-vision'
import { JOURS_FR, MOIS_FR } from '@/lib/time'

export const metadata = { title: 'Marcel — Studuel' }
export const dynamic = 'force-dynamic'

// L'onglet Marcel — le prof. Il dit POURQUOI et COMMENT ; Réviser reste
// l'endroit OÙ on travaille (le bouton de la mission y renvoie).
//
// L'ACCUEIL EST UN SEUL ÉCRAN, MARCEL D'ABORD (19/11/2026, revu le soir) : une
// barre simple (retour, « Marcel », cafés, historique), puis trois plans — la
// carte de Marcel en grand avec sa phrase et UNE action (la séance), ce qu'il
// sait faire en quatre tuiles, le prochain contrôle (ou « Annoncer ») — et à
// plat « Ce que Marcel sait de toi » et le mode examen. Le champ flotte en bas,
// ses vingt-quatre outils dans la feuille du « + ». Les autres vues
// (`?vue=mission`, méthode, oral, entraînement, progrès) ont leur page.
//
// Aucune logique ici : la décision est pure et testée (lib/coach/*), le serveur
// ne fait qu'assembler et afficher. Aucun appel IA au rendu — tout ce qu'on lit
// sur cet écran est déterministe ; seul le champ, à la demande, coûte.

function dateDuJour(): string {
  const now = new Date()
  return `${JOURS_FR[now.getDay()]} ${now.getDate()} ${MOIS_FR[now.getMonth()]}`
}

export default async function MarcelPage({
  searchParams,
}: {
  searchParams: Promise<{ vue?: string; matiere?: string; onglet?: string }>
}) {
  const { vue: vueRaw, matiere: matiereRaw, onglet: ongletRaw } = await searchParams
  const vue = parseVue(vueRaw)

  const user = await getCurrentUser()
  if (!user) {
    return (
      <div>
        <PageHeader title="Marcel" description="Ton prof" />
        <div className="p-4">
          <p className="carte text-muted-foreground p-5 text-center text-[13px] leading-relaxed font-semibold">
            Connecte-toi pour que je puisse regarder ton travail.
          </p>
          <Link
            href="/login"
            className="font-heading bg-primary text-primary-foreground mt-3 flex min-h-12 items-center justify-center rounded-2xl px-4 font-extrabold shadow-[0_4px_0_color-mix(in_oklch,var(--primary),black_28%)]"
          >
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  const supabase = await createClient()
  // Du CP au CM2, Marcel ne discute pas (lib/ia/consentement, 08/12/2026).
  const { data: classe } = await supabase
    .from('profiles')
    .select('grade_level')
    .eq('id', user.id)
    .maybeSingle<{ grade_level: string | null }>()
  if (iaFermeeA(classe?.grade_level)) redirect('/reviser')

  // LE MODE EXAMEN (3e, 1re, Tle) a gardé son adresse, `/marcel?onglet=examen`
  // (Réviser, l'outil « Mode examen », les remarques de Marcel y mènent) : il
  // ne se lit QUE là, en même temps que le reste ; `null` hors classe à examen,
  // et l'élève retombe sur l'écran de Marcel.
  const snapshotP = getMarcelSnapshot(supabase, user.id)
  const examenP =
    vue === 'aujourdhui' && ongletRaw === ONGLET_EXAMEN ? lireOngletExamen(supabase, user.id) : Promise.resolve(null)
  const [, ongletExamen] = await Promise.all([snapshotP, examenP])
  const {
    point,
    matieres,
    catalogueVide,
    disponiblesBySlug,
    chapitresCouverts,
    slugsExamen,
    oral: oralDescriptif,
    demande,
    bureau,
    annonce,
  } = await snapshotP

  // Marcel est ouvert à Studuel+ ; le gratuit voit tout le bureau, mais les
  // outils, les notes et le champ y sont couronnés.
  const ouvert = PREMIUM_TIERS.includes(demande.tier)
  // LES CAFÉS (25/10/2026) : ce qu'il reste à boire, du mois et de recharge.
  const cafes = ouvert
    ? Math.max(0, cafesMensuels(demande.tier) - demande.depensesMois) + demande.jetons
    : null
  // MARCEL EST RÉVEILLÉ ! — les cafés du mois bus, un café de recharge le
  // tient debout : il le dit d'abord, la tasse à la main.
  const sommeil = sommeilDe(etatDemande(demande), cafesMensuels(demande.tier), new Date(), await estAppPlay())
  const reveille = sommeil.etat === 'reveille'
  // SA PHRASE dépend de l'élève (lib/coach/bureau, `bulleDeMarcel`) : le
  // contrôle proche, la séance faite, la séance à faire.
  const controle = bureau.controles[0] ?? null
  const bulle = bulleDeMarcel({
    heure: bureau.heure,
    aujourdhui: bureau.aujourdhui,
    controle,
    seance: bureau.seance,
    actifAujourdhui: bureau.actifAujourdhui,
    reveil: reveille ? `${sommeil.titre} Merci pour le café.` : null,
  }).texte
  const matieresOptions = matieres.map((m) => ({ slug: m.slug, name: m.name }))

  // L'échelle de l'oral n'est chargée QUE sur sa vue : c'est deux requêtes de
  // plus, et l'écran d'accueil n'en a aucun besoin.
  const oral = vue === 'oral' ? await getOralSnapshot(supabase, user.id) : null

  // La matière du panneau Méthode : celle de l'URL, sinon celle de la mission du
  // jour, sinon la première que Marcel sait coacher.
  const demandee = matieres.find((m) => m.slug === matiereRaw)
  const courante = demandee ?? matieres[0] ?? null

  // Les entraînements sont dérivés pour la vue « S'entraîner », et leur compte
  // sert de repère sur la carte du rail — même calcul, une seule fois.
  const entrainements = entrainementsFor({ matieres, disponiblesBySlug })
  const titre = titreVue(vue)

  return (
    <div className={vue === 'aujourdhui' ? 'pb-0' : 'pb-6'}>
      {/* Pas de bandeau sur /marcel (lib/top-hud-routes) : l’en-tête de l’accueil
          gère lui-même l’encoche, les autres vues gardent sa marge. */}
      <div className={vue === 'aujourdhui' ? 'px-4' : 'px-4 pt-[calc(0.75rem+env(safe-area-inset-top))]'}>
        {vue === 'aujourdhui' ? (
          // Le fil en cours est partagé par la pastille d'historique (en haut)
          // et par le champ (tout en bas) : le contexte les relie sans obliger
          // la page à devenir un composant client.
          <CoachFilProvider>
            {/* L'ÉCRAN DE MARCEL (19/11/2026, un seul écran à la place des
                quatre onglets du bureau). La colonne prend exactement la
                hauteur libre au-dessus de la barre d'onglets : l'en-tête
                compact reste en haut, l'accueil défile dessous, le champ flotte
                en bas. Sur grand écran, la page reprend sa hauteur naturelle. */}
            <div className="flex h-[calc(100dvh-4.5rem)] min-h-[26rem] flex-col md:h-auto md:min-h-0">
              {/* Le fond de l’écran : un crème uni éclairé d’en haut, par-dessus
                  le papier quadrillé de l’app (Lucas : « le décor devrait être retiré »). */}
              <div aria-hidden="true" className={accueilStyles.fond} />
              <EnTeteMarcel cafes={cafes} />

              <DemanderMarcel
                tier={demande.tier}
                utilisesAujourdhui={demande.utilisesAujourdhui}
                depensesMois={demande.depensesMois}
                jetons={demande.jetons}
                matieres={matieresOptions}
                matiereParDefaut={point.matiere?.slug ?? null}
                // Lire une photo demande un modèle qui en est capable, et il est
                // configuré à part (lib/coach/ia-vision). Quand il manque, on ne
                // propose pas la porte : un bouton qui échoue à tous les coups est
                // pire que pas de bouton.
                vision={visionDisponible()}
                retourAccueil={ongletExamen ? 'Revenir au mode examen' : 'Revenir à l’accueil'}
                accueil={
                  ongletExamen ? (
                    // LE MODE EXAMEN : une sous-vue du même écran, le champ en
                    // dessous (« Corrige ma copie » et l'oral blanc l'arment).
                    <div className="space-y-2.5 pt-3">
                      <div className="flex items-center justify-between gap-2 px-1">
                        <h2 className="titre-section text-[18px]">Mode examen</h2>
                        <Link href="/marcel" className="text-primary inline-flex min-h-10 items-center text-[12.5px] font-extrabold">
                          Retour à Marcel
                        </Link>
                      </div>
                      <PanneauExamen vue={ongletExamen} ouvert={ouvert} />
                    </div>
                  ) : (
                    <div className="space-y-5 pb-2">
                      <CarteMarcel
                        bulle={bulle}
                        pose={reveille ? 'cafe' : poseDuMoment(bureau.heure)}
                        seance={bureau.seance}
                      />
                      <BoutonAppelMarcel />
                      {catalogueVide && (
                        <p className="text-muted-foreground px-2 text-center text-[13.5px] leading-relaxed font-semibold">
                          Je n’ai pas encore de chapitres pour ta classe. Choisis tes matières dans Réviser et je
                          m’occupe du reste.
                        </p>
                      )}
                      <AidesMarcel aides={aidesDuJour(bureau.seance)} />
                      <BlocControle controles={bureau.controles} aujourdhui={bureau.aujourdhui} annonce={annonce} />
                      <PlusDeMarcel
                        examen={slugsExamen.length > 0}
                        toi={
                          <ContenuToi
                            identite={bureau.identite}
                            notes={bureau.notes}
                            matieres={matieresOptions}
                            ouvert={ouvert}
                            carnetPret={bureau.carnetPret}
                            maintenant={new Date().toISOString()}
                          />
                        }
                      />
                    </div>
                  )
                }
              />
            </div>
          </CoachFilProvider>
        ) : (
          <>
            {titre ? <VueHeader titre={titre} /> : null}

            {vue === 'mission' ? (
              <>
                <time className="text-muted-foreground mx-0.5 mb-2 block text-[13px] font-extrabold">
                  {dateDuJour()}
                </time>
                <PointDuJourHero point={point} />
                <SeanceCard etapes={point.seance} minutes={point.minutes} />
              </>
            ) : vue === 'methode' ? (
              <MethodePanel matieres={matieres} courante={courante} />
            ) : vue === 'oral' && oral ? (
              <OralPanel snapshot={oral} />
            ) : vue === 'entrainement' ? (
              <EntrainementPanel matieres={entrainements} />
            ) : (
              <ProgresPanel
                chapitres={chapitresCouverts}
                slugsExamen={slugsExamen}
                oral={oralDescriptif}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}
