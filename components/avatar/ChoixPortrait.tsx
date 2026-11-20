'use client'

import { useId, useState } from 'react'
import { Check, Mars, Sparkles, Venus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTablist } from '@/components/useTablist'
import { OptionGroup } from '@/components/welcome/OnbBits'
import { herosEleve, herosParGenre, herosSceneSrc, herosVisageSrc, isHerosKey, type HerosKey } from '@/lib/heros/eleves'
import { portraitActuel, type GenrePortrait, type PortraitKey } from '@/lib/portraits'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'
import { useVersionStore } from '@/components/canal/CanalStore'
import s from './ChoixPortrait.module.css'

// -----------------------------------------------------------------------------
// LE CHOIX DU PORTRAIT (25/10/2026, chantier « le jeu vivant » — Lucas : « un
// gabarit de choix d'avatar propre, clair, masculin d'un côté / féminin de
// l'autre »). UN composant, partagé par l'écran « Ton avatar » de l'onboarding
// et l'onglet Portrait du vestiaire :
//
//   · en haut, le GRAND aperçu du portrait choisi — le personnage EN PIED
//     (lib/portraits : portraitPiedSrc), sur son socle d'ombre, devant le mur
//     crème quadrillé de l'app (`.tab-bg`) ; il entre d'un petit bond à chaque
//     changement ;
//   · au milieu, deux onglets « Garçons » / « Filles » (♂ ♀) — la répartition
//     est dans lib/portraits (PORTRAITS_GARCONS / PORTRAITS_FILLES) ;
//   · dessous, la grille des bustes sur quatre colonnes, le choisi cerné de
//     violet avec sa coche, les autres en plaque blanche ;
//   · en bas, « Confirmer » — SEULEMENT si l'appelant passe `onConfirmer` :
//     l'onboarding garde son bouton de pied (« C'est moi », WelcomeFlow), le
//     vestiaire enregistre au « Confirmer ».
//
// LES HÉROS AU VESTIAIRE (01/11/2026, Lucas : « on doit voir maintenant les
// nouveaux perso ») : dans chaque onglet, les HÉROS d'abord (leur visage ; à
// l'aperçu, leur scène, leur surnom et leur caractère), puis les anciens
// blasons. Un compte d'avant les héros peut ainsi en prendre un.
//
// PLUS DE BLASONS (05/11/2026, Lucas : « on voit toujours les anciens avatars
// humains ») : seuls les héros se choisissent ; un ancien blason arrive ici
// déjà converti en son héros (lib/portraits : portraitActuel).
//
// Le composant ne sait rien du compte : il reçoit le choix et le rend. Un seul
// geste de confirmation, pas de texte sous les vignettes (« un visage se
// reconnaît, il ne se lit pas »).
// -----------------------------------------------------------------------------

const ONGLETS: readonly { id: GenrePortrait; label: string; Icone: typeof Mars }[] = [
  { id: 'garcons', label: 'Garçons', Icone: Mars },
  { id: 'filles', label: 'Filles', Icone: Venus },
]

export default function ChoixPortrait({
  choisi: choisiBrut,
  actuel: actuelBrut,
  onChoisir,
  onConfirmer,
  onCreerAvatar: onCreerAvatarBrut,
  abonne = false,
  libelleConfirmer = 'Valider',
  enCours = false,
  className,
}: {
  /** Le portrait retenu en aperçu (ou null : rien encore). */
  choisi: PortraitKey | null
  /** Le portrait déjà équipé sur le compte (optionnel, pour le vestiaire). */
  actuel?: PortraitKey | null
  onChoisir: (key: PortraitKey) => void
  /** Rend le bouton « Confirmer » ; absent, l'écran parent porte le sien. */
  onConfirmer?: () => void
  /** Ouvre l'atelier de création d'avatar sur mesure (Studuel+). */
  onCreerAvatar?: () => void
  /** Indique si l'élève est abonné Studuel+. */
  abonne?: boolean
  libelleConfirmer?: string
  /** L'enregistrement est en route : le bouton attend. */
  enCours?: boolean
  className?: string
}) {
  const id = useId()
  // Version d'un store : la case « Ton avatar » (Studuel+) n'existe que pour
  // un compte qui l'a déjà (lib/canal) — pas de vitrine sans achat derrière.
  const versionStore = useVersionStore()
  const onCreerAvatar = versionStore && !abonne ? undefined : onCreerAvatarBrut
  const normalise = portraitActuel(choisiBrut)
  const choisi = isHerosKey(normalise) ? normalise : null
  const actuelNormalise = actuelBrut !== undefined ? portraitActuel(actuelBrut) : null
  const equipe = actuelNormalise && isHerosKey(actuelNormalise) ? actuelNormalise : null
  const [modeStuduelPlus, setModeStuduelPlus] = useState(false)
  const dejaEquipe = Boolean(!modeStuduelPlus && choisi && equipe && choisi === equipe)
  const herosChoisi = choisi ? herosEleve(choisi) : null
  // L'onglet ouvert : celui du héros déjà choisi, puis au doigt.
  const [genre, setGenre] = useState<GenrePortrait>(() => herosChoisi?.genre ?? 'garcons')
  const tabs = useTablist(ONGLETS.length, (i) => setGenre(ONGLETS[i].id))
  const heros = herosParGenre(genre)

  return (
    <div className={className}>
      {/* --- 1. Garçons / Filles AU-DESSUS de l'image ---------------------- */}
      <div role="tablist" aria-label="Garçons ou filles" className={s.onglets}>
        {ONGLETS.map((o, i) => {
          const actif = o.id === genre
          const nb = herosParGenre(o.id).length
          return (
            <button
              key={o.id}
              type="button"
              role="tab"
              id={`${id}-onglet-${o.id}`}
              aria-selected={actif}
              aria-controls={`${id}-grille`}
              {...tabs.props(i, actif)}
              onClick={() => {
                if (actif) return
                sfx.tap()
                setGenre(o.id)
              }}
              className={cn(s.onglet, actif && s.ongletActif)}
            >
              <o.Icone className="size-4.5" strokeWidth={2.6} aria-hidden="true" />
              <span>{o.label}</span>
              <span className={cn(s.ongletCompte, actif && s.ongletCompteActif)}>{nb}</span>
            </button>
          )
        })}
      </div>

      {/* --- 2. La grande carte verticale du personnage (ou de l'atelier Studuel+) --- */}
      <div className={cn('tab-bg', s.scene, modeStuduelPlus && s.sceneStuduelPlus)} aria-live="polite">
        <span aria-hidden="true" className={s.halo} />
        <span aria-hidden="true" className={s.socle} />
        {modeStuduelPlus ? (
          <div className={s.apercuStuduelPlus}>
            <span className={cn(s.etiquette, s.etiquetteEquipe)}>✨ Studuel+</span>
            <div className={s.iconeEtoileGeante} aria-hidden="true">
              <Sparkles className="size-12 text-highlight" strokeWidth={2.2} />
            </div>
            <div className={s.plaqueHeros}>
              <div className={s.plaqueTexte}>
                <span className={s.peupleHeros}>AVATAR SUR MESURE · STUDUEL+</span>
                <span className={cn('font-heading font-extrabold', s.nomHeros)}>Crée ton propre personnage</span>
                <p className={s.texteStuduelPlus}>
                  Décris ton héros idéal (peuple, tenue, accessoires, ambiance) et Marcel le dessine en exclusivité
                  pour ton profil via <strong>Studuel+</strong>.
                </p>
                <div className={s.traitsHeros}>
                  <span className={s.pillQualite}>100 % Unique</span>
                  <span className={s.pillQualite}>Dessiné par Marcel</span>
                  <span className={s.pillTravers}>{abonne ? 'Inclus dans ton abo' : 'Avantage Studuel+'}</span>
                </div>
              </div>
            </div>
          </div>
        ) : herosChoisi ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- scène peinte servie telle quelle */}
            <img
              key={herosChoisi.cle}
              src={herosSceneSrc(herosChoisi.cle as HerosKey)}
              alt=""
              draggable={false}
              className={s.sceneHeros}
              style={{ objectPosition: herosChoisi.cadrageScene }}
            />
            <span aria-hidden="true" className={s.voileHeros} />
            <span className={cn(s.etiquette, dejaEquipe && s.etiquetteEquipe)}>
              {dejaEquipe ? '✓ Personnage actuel' : 'Aperçu du héros'}
            </span>
            <div className={s.plaqueHeros}>
              <div className={s.plaqueTexte}>
                <span className={s.peupleHeros}>{herosChoisi.peuple}</span>
                <span className={cn('font-heading font-extrabold', s.nomHeros)}>{herosChoisi.titre}</span>
                <div className={s.traitsHeros}>
                  {herosChoisi.qualites.map((q) => (
                    <span key={q} className={s.pillQualite}>
                      {q}
                    </span>
                  ))}
                  <span className={s.pillTravers}>{herosChoisi.travers.toLowerCase()}</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <span role="img" aria-label="Aucun personnage choisi" className={s.vide}>
            ?
          </span>
        )}
        {!modeStuduelPlus && !herosChoisi ? (
          <span aria-hidden="true" className={s.etiquette}>
            Choisis ton héros
          </span>
        ) : null}
      </div>

      {/* --- 3. La grille compacte des personnages + la case étoile Studuel+ --- */}
      <div id={`${id}-grille`} role="tabpanel" aria-labelledby={`${id}-onglet-${genre}`}>
        <div key={genre} className={s.grille}>
          <OptionGroup
            label={`Héros ${genre === 'garcons' ? 'garçons' : 'filles'}`}
            className="grid grid-cols-5 gap-2 pt-0.5"
          >
            {heros.map((h) => {
              const selected = !modeStuduelPlus && h.cle === choisi
              const estEquipe = h.cle === equipe
              const titreCourt = h.titre.replace(/^(Le |La |L’|L')/i, '')
              return (
                <button
                  key={h.cle}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={`${h.titre}, ${h.peuple.toLowerCase()}`}
                  onClick={() => {
                    sfx.tap()
                    setModeStuduelPlus(false)
                    if (h.cle !== choisi) onChoisir(h.cle as HerosKey)
                  }}
                  className={cn(s.case, selected && s.caseChoisie)}
                >
                  <span className={s.casePortrait}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- visage recadré servi tel quel */}
                    <img
                      src={`${herosVisageSrc(h.cle as HerosKey)}?v=3`}
                      alt=""
                      width={384}
                      height={384}
                      loading="lazy"
                      draggable={false}
                    />
                    {estEquipe ? <span className={s.badgeActuel}>Actuel</span> : null}
                  </span>
                  <span className={s.caseTitre}>{titreCourt}</span>
                  {selected ? (
                    <span aria-hidden="true" className={s.coche}>
                      <Check className="size-3" strokeWidth={3.5} />
                    </span>
                  ) : null}
                </button>
              )
            })}

            {/* Case spéciale avec l'icône étoile : créer son propre avatar via Studuel+ */}
            {onCreerAvatar ? (
              <button
                type="button"
                role="radio"
                aria-checked={modeStuduelPlus}
                aria-label="Créer mon propre avatar avec Studuel+"
                onClick={() => {
                  sfx.tap()
                  if (modeStuduelPlus) {
                    onCreerAvatar()
                  } else {
                    setModeStuduelPlus(true)
                  }
                }}
                className={cn(s.case, s.caseEtoile, modeStuduelPlus && s.caseChoisie)}
              >
                <span className={cn(s.casePortrait, s.casePortraitEtoile)}>
                  <Sparkles className="size-7 text-highlight drop-shadow" strokeWidth={2.3} aria-hidden="true" />
                  <span className={s.badgeStuduelPlus}>Studuel+</span>
                </span>
                <span className={cn(s.caseTitre, s.caseTitreEtoile)}>Ton avatar</span>
                {modeStuduelPlus ? (
                  <span aria-hidden="true" className={s.coche}>
                    <Check className="size-3" strokeWidth={3.5} />
                  </span>
                ) : null}
              </button>
            ) : null}
          </OptionGroup>
        </div>
      </div>

      {/* --- 4. Bouton Valider en bas -------------------------------------- */}
      {modeStuduelPlus && onCreerAvatar ? (
        <Button type="button" size="lg" className="mt-3 w-full gap-2" onClick={onCreerAvatar}>
          <Sparkles className="size-4.5 text-highlight" strokeWidth={2.4} aria-hidden="true" />
          <span>Créer mon avatar avec Studuel+</span>
        </Button>
      ) : onConfirmer ? (
        <Button
          type="button"
          size="lg"
          className="mt-3 w-full"
          disabled={!choisi || enCours || dejaEquipe}
          onClick={onConfirmer}
        >
          {enCours ? 'Un instant…' : dejaEquipe ? '✓ Personnage équipé' : libelleConfirmer}
        </Button>
      ) : null}
    </div>
  )
}
