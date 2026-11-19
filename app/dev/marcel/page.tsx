import { notFound } from 'next/navigation'
import Link from 'next/link'
import DemanderMarcel from '@/components/marcel/DemanderMarcel'
import { CoachFilProvider } from '@/components/marcel/CoachFil'
import EnTeteMarcel from '@/components/marcel/accueil/EnTeteMarcel'
import CarteMarcel from '@/components/marcel/accueil/CarteMarcel'
import AidesMarcel from '@/components/marcel/accueil/AidesMarcel'
import BlocControle from '@/components/marcel/accueil/BlocControle'
import PlusDeMarcel from '@/components/marcel/accueil/PlusDeMarcel'
import ContenuToi from '@/components/marcel/accueil/ContenuToi'
import accueilStyles from '@/components/marcel/accueil/accueil.module.css'
import type { DonneesAnnonce } from '@/components/marcel/accueil/BoutonAnnoncer'
import PanneauExamen from '@/components/examen/onglet/PanneauExamen'
import { ongletExamenDemo } from './examen-demo'
import { CAFES_MENSUELS, cafesMensuels } from '@/lib/coach/credits'
import { etatDemande } from '@/lib/coach/jetons'
import { sommeilDe } from '@/lib/coach/sommeil'
import {
  ONGLET_EXAMEN,
  aidesDuJour,
  bulleDeMarcel,
  poseDuMoment,
  seanceDuJour,
  type ControleBureau,
} from '@/lib/coach/bureau'
import { normaliserIdentite } from '@/lib/coach/carnet-marcel'
import type { Mission } from '@/lib/mission'
import type { Tier } from '@/lib/subscription'

export const dynamic = 'force-dynamic'

// L'APERÇU DE L'ÉCRAN DE MARCEL — en développement seulement, sans base ni compte.
//
//   /dev/marcel                  un abonné éveillé, contrôle de maths dans 3 jours
//   /dev/marcel?heure=21         la séance express du soir (15 h, 18 h, 21 h…)
//   /dev/marcel?controle=0       aucun contrôle annoncé (la ligne « Annoncer »)
//   /dev/marcel?controle=loin    un contrôle dans 12 jours (la bulle parle de la séance)
//   /dev/marcel?examen=1         une classe à examen (la ligne « Mode examen »)
//   /dev/marcel?fait=1           l'élève a déjà travaillé aujourd'hui (séance faite)
//   /dev/marcel?matieres=0       aucune matière commencée, rien à rattraper
//   /dev/marcel?etat=gratuit     le gratuit : écran offert, outils couronnés
//   /dev/marcel?etat=fatigue     il bâille (12 cafés, aucune recharge)
//   /dev/marcel?etat=endormi     il dort jusqu'au 1er, animé, la tasse « Réveiller Marcel »
//   /dev/marcel?etat=reveille    les cafés du mois bus, 40 cafés de recharge
//   /dev/marcel?etat=repos       le plafond du jour (50 appels)
//   /dev/marcel?toi=vide         la première rencontre pas encore faite, rien de confié
//   /dev/marcel?onglet=examen&classe=3e|1re|Tle   le mode examen (&jours=, &dossier=0)
// Envoyer une question appelle la vraie action : sans session, elle refuse.
const ETATS: Record<string, { tier: Tier; depenses: number; jetons: number; utilises: number }> = {
  eveille: { tier: 'tier1', depenses: 26, jetons: 0, utilises: 3 },
  fatigue: { tier: 'tier1', depenses: CAFES_MENSUELS - 12, jetons: 0, utilises: 3 },
  endormi: { tier: 'tier1', depenses: CAFES_MENSUELS, jetons: 0, utilises: 3 },
  reveille: { tier: 'tier1', depenses: CAFES_MENSUELS, jetons: 40, utilises: 3 },
  repos: { tier: 'tier1', depenses: 20, jetons: 0, utilises: 50 },
  gratuit: { tier: 'free', depenses: 0, jetons: 0, utilises: 0 },
}

const AUJOURDHUI = '2026-10-16'

const m = (chapterId: string, chapterTitle: string, extra: Partial<Mission> = {}): Mission => ({
  kind: 'reprise',
  subjectSlug: 'maths',
  subjectName: 'Mathématiques',
  chapterId,
  chapterTitle,
  minutes: 5,
  progress: 0.42,
  countdown: null,
  controleId: null,
  isNew: false,
  ...extra,
})

const PLAN = {
  mission: m('plur', 'Le pluriel des noms', { subjectSlug: 'francais', subjectName: 'Français', progress: 0.38 }),
  ensuite: [
    m('frac', 'Diviser des fractions', { kind: 'controle', countdown: 'J-3', progress: null }),
    m('pui', 'Puissances de 10', { kind: 'decouverte', isNew: true, progress: 0, minutes: 6 }),
    m('volc', 'Les volcans', { subjectSlug: 'svt', subjectName: 'SVT', progress: 0.55 }),
    m('pers', 'La perspective', { subjectSlug: 'arts-plastiques', subjectName: 'Arts plastiques', progress: 0.2 }),
  ],
  autresControles: [],
}
// Comme lib/mission : un contrôle actif fait de SA séance la mission du jour.
const PLAN_CONTROLE = {
  mission: m('frac', 'Diviser des fractions', { kind: 'controle', countdown: 'J-3', progress: null }),
  ensuite: [PLAN.mission, ...PLAN.ensuite.filter((x) => x.chapterId !== 'frac')],
  autresControles: [],
}
const PLAN_VIDE = { mission: null, ensuite: [], autresControles: [] }

const CONTROLES: ControleBureau[] = [
  { matiere: 'Mathématiques', slug: 'maths', chapitreId: 'frac', dans: 3, chapitres: ['Diviser des fractions', 'Puissances de 10'], pret: 62 },
  { matiere: 'Histoire-Géographie', slug: 'histoire-geo', chapitreId: 'rev', dans: 8, chapitres: ['La Révolution française'], pret: 31 },
  { matiere: 'Anglais', slug: 'anglais', chapitreId: null, dans: 12, chapitres: ['Le prétérit'], pret: 84 },
]

// La feuille « Nouveau contrôle » (la création échoue sans session : aperçu seulement).
const ANNONCE: DonneesAnnonce = {
  matieres: [
    { slug: 'maths', name: 'Mathématiques', icon: '📐' },
    { slug: 'francais', name: 'Français', icon: '📖' },
    { slug: 'svt', name: 'SVT', icon: '🌱' },
  ],
  chapitres: {
    maths: [
      { id: 'frac', title: 'Diviser des fractions' },
      { id: 'pui', title: 'Puissances de 10' },
    ],
    francais: [{ id: 'plur', title: 'Le pluriel des noms' }],
    svt: [{ id: 'volc', title: 'Les volcans' }],
  },
  dejaAnnonces: ['frac'],
  objectifMinutes: 15,
}

const MATIERES = [
  { slug: 'maths', name: 'Mathématiques' },
  { slug: 'francais', name: 'Français' },
  { slug: 'svt', name: 'SVT' },
  { slug: 'histoire-geo', name: 'Histoire-Géographie' },
  { slug: 'anglais', name: 'Anglais' },
  { slug: 'arts-plastiques', name: 'Arts plastiques' },
]

type Parametres = {
  etat?: string
  onglet?: string
  heure?: string
  toi?: string
  classe?: string
  jours?: string
  dossier?: string
  controle?: string
  fait?: string
  matieres?: string
  examen?: string
}

export default async function ApercuMarcel({ searchParams }: { searchParams: Promise<Parametres> }) {
  if (process.env.NODE_ENV === 'production') notFound()
  const p = await searchParams
  const e = ETATS[p.etat ?? 'eveille'] ?? ETATS.eveille
  const ouvert = e.tier !== 'free'
  const heure = Math.max(0, Math.min(23, Number(p.heure ?? '16') || 16))
  // Le mode examen : ?onglet=examen&classe=3e|1re|Tle (autre classe : l'écran de Marcel).
  const examen = p.onglet === ONGLET_EXAMEN ? ongletExamenDemo(p.classe ?? '3e', p.jours, p.dossier === '0') : null

  const sansRien = p.matieres === '0'
  const controles = p.controle === '0' ? [] : p.controle === 'loin' ? CONTROLES.slice(2) : CONTROLES
  const seance = seanceDuJour(sansRien ? PLAN_VIDE : controles.length > 0 ? PLAN_CONTROLE : PLAN, heure)
  const controle = controles[0] ?? null

  const identite =
    p.toi === 'vide' ? {} : normaliserIdentite({ passion: 'hand', preferee: 'svt', beteNoire: 'maths', objectif: 'moyenne', moment: 'soir' })
  const notes =
    p.toi === 'vide'
      ? []
      : [
          { id: 'n1', texte: 'Tu as peur de l’oral, surtout en anglais', creeLe: '2026-10-13T18:00:00Z' },
          { id: 'n2', texte: 'Ta prof de maths note sévèrement la rédaction', creeLe: '2026-10-09T18:00:00Z' },
          { id: 'n3', texte: 'Exposé sur les volcans le 28 octobre', creeLe: '2026-10-15T18:00:00Z' },
        ]
  const cafes = ouvert ? CAFES_MENSUELS - e.depenses + e.jetons : null
  // Comme app/marcel/page.tsx : réveillé par un café, Marcel le dit d'abord.
  const sommeil = sommeilDe(
    etatDemande({ tier: e.tier, utilisesAujourdhui: e.utilises, depensesMois: e.depenses, jetons: e.jetons }),
    cafesMensuels(e.tier),
    new Date(),
  )
  const reveille = sommeil.etat === 'reveille'
  const bulle = bulleDeMarcel({
    heure,
    aujourdhui: AUJOURDHUI,
    controle,
    seance,
    actifAujourdhui: p.fait === '1',
    reveil: reveille ? `${sommeil.titre} Merci pour le café.` : null,
  }).texte

  return (
    <div className="px-4">
      <CoachFilProvider>
        <div className="flex h-[calc(100dvh-4.5rem)] min-h-[26rem] flex-col md:h-auto md:min-h-0">
          <div aria-hidden="true" className={accueilStyles.fond} />
          <EnTeteMarcel avecHistorique={false} cafes={cafes} />
          <DemanderMarcel
            tier={e.tier}
            utilisesAujourdhui={e.utilises}
            depensesMois={e.depenses}
            jetons={e.jetons}
            matieres={MATIERES}
            matiereParDefaut="francais"
            vision={false}
            retourAccueil={examen ? 'Revenir au mode examen' : 'Revenir à l’accueil'}
            accueil={
              examen ? (
                <div className="space-y-2.5 pt-3">
                  <div className="flex items-center justify-between gap-2 px-1">
                    <h2 className="titre-section text-[18px]">Mode examen</h2>
                    <Link href="/dev/marcel" className="text-primary inline-flex min-h-10 items-center text-[12.5px] font-extrabold">
                      Retour à Marcel
                    </Link>
                  </div>
                  <PanneauExamen vue={examen} ouvert={ouvert} />
                </div>
              ) : (
                <div className="space-y-5 pb-2">
                  <CarteMarcel bulle={bulle} pose={reveille ? 'cafe' : poseDuMoment(heure)} seance={seance} />
                  <AidesMarcel aides={aidesDuJour(seance)} />
                  <BlocControle controles={controles} aujourdhui={AUJOURDHUI} annonce={ANNONCE} />
                  <PlusDeMarcel
                    examen={p.examen === '1'}
                    toi={
                      <ContenuToi
                        identite={identite}
                        notes={ouvert ? notes : []}
                        matieres={MATIERES}
                        ouvert={ouvert}
                        carnetPret={false}
                        maintenant="2026-10-16T18:00:00Z"
                      />
                    }
                  />
                </div>
              )
            }
          />
        </div>
      </CoachFilProvider>
    </div>
  )
}
