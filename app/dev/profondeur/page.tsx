import { notFound } from 'next/navigation'
import TableauRevision from '@/components/examen/TableauRevision'
import EcranAtelier from '@/components/profondeur/EcranAtelier'
import { ongletAtelier } from '@/lib/profondeur/onglets'
import EcranTour from '@/components/profondeur/EcranTour'
import ApercuElevation from './ApercuElevation'
import DefiJourCombat from '@/components/profondeur/DefiJourCombat'
import { bossById } from '@/lib/bosses'
import { normalizeAvatarConfig } from '@/lib/avatar'
import { avatarAffiche } from '@/lib/avatar-affiche'
import { normaliserDefiJour, profDuJour } from '@/lib/profondeur/defi-jour'
import { forceDansLAtelier, type Atelier } from '@/lib/profondeur/server'
import { normaliserProgres } from '@/lib/profondeur/heros'
import { normaliserSac } from '@/lib/profondeur/objets'
import { normaliserReliques } from '@/lib/profondeur/reliques'
import { normaliserJardin } from '@/lib/profondeur/recolte'
import { normaliserTour } from '@/lib/profondeur/tour'
import { OBJETS_D_ETUDE, normaliserTableau } from '@/lib/tableau-revision'
import { toDayKey } from '@/lib/streak'

export const dynamic = 'force-dynamic'

// L'APERÇU DE LA PROFONDEUR ET DU TABLEAU DE RÉVISION — en développement
// seulement, sans base ni compte (les gestes répondent « très bientôt »).
//
//   /dev/profondeur                      l'Atelier, rayon Héros
//   /dev/profondeur?onglet=reliques      … Reliques, Sac, Jardin
//   /dev/profondeur?vue=tour             la Tour, quatre étages faits
//   /dev/profondeur?vue=tour&v2=1        la Tour de la matière du mois (656), le 10 du mois ;
//                                        &choix=1 : le choix de la matière ; &jour=03 : autre jour
//   /dev/profondeur?vue=defi             le défi du jour (douze questions factices)
//   /dev/profondeur?vue=elevation        la cérémonie d’élévation
//   /dev/profondeur?vue=tableau          le tableau de révision d'un élève de 3e
//   /dev/profondeur?vue=tableau&examen=bac-francais   celui d'une Première

function maintenant(): number {
  return Date.now()
}

function atelierDemo(t: number): Atelier {
  const dans = (minutes: number) => new Date(t + minutes * 60_000).toISOString()
  return {
    sac: normaliserSac({
      ess_lettres_1: 34, ess_lettres_2: 6, ess_lettres_3: 1,
      ess_nombres_1: 52, ess_nombres_2: 9,
      ess_nature_1: 18, ess_nature_2: 2,
      ess_monde_1: 27, ess_monde_2: 4, ess_monde_3: 1,
      ess_langues_1: 12,
      ess_arts_1: 7, ess_arts_2: 1,
      fleur_lys: 8, fleur_campanule: 5, fleur_edelweiss: 3, fleur_givre: 1,
      insigne_1: 6, insigne_2: 2, insigne_3: 1,
      poussiere: 240,
    }),
    heros: normaliserProgres([
      { heros: 'elfe-rodeur', xp: 3200, elevation: 1, talent: 2 },
      { heros: 'demi-elfe-mage', xp: 400, elevation: 0, talent: 1 },
    ]),
    reliques: normaliserReliques([
      { id: 'r1', serie: 'nombres', emplacement: 'plume', rarete: 4, niveau: 5, principale: 'atq', sous: [{ stat: 'crit', valeur: 40 }, { stat: 'recolte', valeur: 60 }], heros: 'elfe-rodeur' },
      { id: 'r2', serie: 'nombres', emplacement: 'grimoire', rarete: 3, niveau: 2, principale: 'crit', sous: [{ stat: 'atq', valeur: 30 }], heros: 'elfe-rodeur' },
      { id: 'r3', serie: 'lettres', emplacement: 'sablier', rarete: 5, niveau: 0, principale: 'super', sous: [{ stat: 'atq', valeur: 50 }, { stat: 'pv', valeur: 1 }], heros: null },
      { id: 'r4', serie: 'monde', emplacement: 'medaillon', rarete: 3, niveau: 0, principale: 'pv', sous: [], heros: null },
    ]),
    jardin: normaliserJardin(
      {
        a_travaille: true,
        ouvertes: 3,
        parcelles: [
          { parcelle: 1, plante_le: dans(-300), prete_le: dans(-60), plantations: 1 },
          { parcelle: 2, plante_le: dans(-90), prete_le: dans(150), plantations: 1 },
        ],
      },
      t,
    ),
    actif: 'elfe-rodeur',
  }
}

function tableauDemo(examen: 'brevet' | 'bac-francais') {
  const ligne = (id: number, matiere: string, mp: number, titre: string, maitrise: number, position: number) => ({
    id: `00000000-0000-4000-8000-${String(id).padStart(12, '0')}`,
    matiere,
    matiere_position: mp,
    titre,
    maitrise,
    position,
    chapter_id: null,
  })
  if (examen === 'bac-francais') {
    return normaliserTableau(
      {
        initialise: true,
        lignes: [
          ligne(1, OBJETS_D_ETUDE[0], 0, 'Rimbaud, « Le Dormeur du val »', 4, 0),
          ligne(2, OBJETS_D_ETUDE[0], 0, 'Rimbaud, « Ma bohème »', 2, 1),
          ligne(3, OBJETS_D_ETUDE[1], 1, 'Rabelais, Gargantua, l’abbaye de Thélème', 1, 0),
        ],
      },
      examen,
    )
  }
  return normaliserTableau(
    {
      initialise: true,
      lignes: [
        ligne(1, 'Maths', 0, 'Théorème de Thalès', 4, 0),
        ligne(2, 'Maths', 0, 'Calcul littéral et identités remarquables', 3, 1),
        ligne(3, 'Maths', 0, 'Fonctions affines', 2, 2),
        ligne(4, 'Maths', 0, 'Probabilités', 0, 3),
        ligne(5, 'Français', 1, 'Se raconter, se représenter', 3, 0),
        ligne(6, 'Français', 1, 'Dénoncer les travers de la société', 1, 1),
        ligne(7, 'Histoire-géographie', 2, 'La Première Guerre mondiale', 4, 0),
        ligne(8, 'Histoire-géographie', 2, 'Les aires urbaines en France', 0, 1),
      ],
    },
    examen,
  )
}

export default async function ApercuProfondeur({
  searchParams,
}: {
  searchParams: Promise<{ vue?: string; onglet?: string; examen?: string; v2?: string; choix?: string; jour?: string }>
}) {
  if (process.env.NODE_ENV === 'production') notFound()
  const params = await searchParams
  const { vue, onglet, examen } = params
  const t = maintenant()
  const atelier = atelierDemo(t)

  if (vue === 'tableau') {
    const tableau = tableauDemo(examen === 'bac-francais' ? 'bac-francais' : 'brevet')
    if (!tableau) notFound()
    return <TableauRevision tableau={tableau} />
  }
  if (vue === 'elevation') return <ApercuElevation />
  if (vue === 'defi') {
    const jour = toDayKey(new Date(t))
    const defi = normaliserDefiJour({ jour, etoiles: 0, serie: 4, joueurs: 23, parfaits: 6 })
    const boss = bossById(profDuJour(jour))
    if (!defi || !boss) notFound()
    const pool = Array.from({ length: 12 }, (_, i) => ({
      id: 'q' + i,
      prompt: 'Combien font ' + (i + 2) + ' × 7 ?',
      options: [String((i + 2) * 7), String((i + 2) * 7 + 1), String((i + 2) * 6), String((i + 3) * 7)],
      correctIndex: 0,
      explanation: null,
      subject: 'Maths',
    }))
    return (
      <div className="traque-salle -mt-16 min-h-dvh px-4 pt-20 pb-24 md:-mt-10 md:pt-10">
        <DefiJourCombat
          defi={defi}
          boss={boss}
          pool={pool}
          heros={{ cle: 'elfe-rodeur', moi: { nom: 'Toi', photo: avatarAffiche(normalizeAvatarConfig(null), 160), rang: null, rangLabel: null } }}
        />
      </div>
    )
  }
  if (vue === 'tour' && params.v2 === '1') {
    const mois = toDayKey(new Date(t)).slice(0, 7)
    const jourDuMois = /^\d{2}$/.test(params.jour ?? '') ? params.jour : '10'
    const tour = normaliserTour({
      version: 2,
      mois,
      jour: `${mois}-${jourDuMois}`,
      matiere: params.choix === '1' ? null : 'mathematiques',
      changements: 0,
      coffres: [],
      etages: [1, 2, 3, 4].map((etage) => ({ etage, etoiles: 3 })).concat([{ etage: 5, etoiles: 2 }]),
    })
    if (!tour) notFound()
    const matieres = [
      { slug: 'mathematiques', nom: 'Mathématiques', nbChapitres: 14 },
      { slug: 'francais', nom: 'Français', nbChapitres: 12 },
      { slug: 'anglais', nom: 'Anglais', nbChapitres: 9 },
      { slug: 'histoire-geo', nom: 'Histoire-Géographie', nbChapitres: 11 },
      { slug: 'physique-chimie', nom: 'Physique-Chimie', nbChapitres: 8 },
      { slug: 'svt', nom: 'SVT', nbChapitres: 7 },
    ]
    const chapitres = [
      'Nombres relatifs', 'Fractions', 'Puissances', 'Calcul littéral', 'Équations', 'Proportionnalité',
      'Statistiques', 'Probabilités', 'Théorème de Pythagore', 'Thalès', 'Fonctions', 'Tout le programme du mois',
    ]
    return (
      <EcranTour
        tour={tour}
        force={forceDansLAtelier(atelier, atelier.actif)}
        jour={toDayKey(new Date(t))}
        matieres={matieres}
        matiereNom="Mathématiques"
        chapitres={chapitres}
      />
    )
  }
  if (vue === 'tour') {
    const tour = normaliserTour({
      mois: toDayKey(new Date(t)).slice(0, 7),
      etages: [
        { etage: 1, etoiles: 3 },
        { etage: 2, etoiles: 3 },
        { etage: 3, etoiles: 2 },
        { etage: 4, etoiles: 1 },
      ],
    })
    if (!tour) notFound()
    return <EcranTour tour={tour} force={forceDansLAtelier(atelier, atelier.actif)} jour={toDayKey(new Date(t))} />
  }
  return <EcranAtelier atelier={atelier} onglet={ongletAtelier(onglet)} />
}
