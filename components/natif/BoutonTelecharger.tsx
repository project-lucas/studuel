'use client'

import type { ComponentProps, ReactNode } from 'react'
import { Download, Share } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { partagerNatif } from '@/lib/natif/coque'
import { useAppliIos } from './useAppliIos'

/**
 * TÉLÉCHARGER UN PDF — le seul bouton de téléchargement de l'app.
 *
 * Sur le site et dans l'app Android : un lien `<a download>`, comme avant.
 *
 * Dans l'app iPhone, la WebView n'a AUCUN gestionnaire de téléchargement : le
 * lien ne fait rien, ou remplace l'app par le PDF plein écran, sans retour.
 * Le bouton ouvre donc la feuille de partage de l'iPhone sur l'adresse
 * complète du PDF (l'élève l'envoie, la copie ou l'ouvre dans Safari, qui
 * sait l'enregistrer et l'imprimer). Un PDF qui demande d'être connecté ne se
 * partage pas — Safari n'a pas la session de l'app : `partageable` reste faux
 * et le bouton disparaît.
 */
export default function BoutonTelecharger({
  href,
  nomFichier,
  partageable = false,
  titre,
  label,
  labelPartage,
  size,
  variant,
  className,
  sansIcone = false,
  children,
}: {
  /** Chemin du PDF sur le site (`/api/…?dl=1`). */
  href: string
  /** Attribut `download` du lien web : un nom de fichier, ou `true` pour celui du serveur. */
  nomFichier?: string | true
  /** Le PDF se lit-il sans être connecté (donc hors de l'app) ? */
  partageable?: boolean
  /** Titre montré par la feuille de partage. */
  titre?: string
  /** Nom accessible du lien web (bouton sans texte). */
  label?: string
  /** Nom accessible dans l'app iPhone. */
  labelPartage?: string
  size?: ComponentProps<typeof Button>['size']
  variant?: ComponentProps<typeof Button>['variant']
  className?: string
  /** Bouton de texte seul (le repli du lecteur de PDF). */
  sansIcone?: boolean
  /** Le texte du bouton, s'il en a un : l'icône est posée ici. */
  children?: ReactNode
}) {
  const ios = useAppliIos()

  if (!ios) {
    return (
      <Button asChild size={size} variant={variant} className={className} aria-label={label}>
        <a href={href} download={nomFichier}>
          {sansIcone ? null : <Download aria-hidden="true" />}
          {children}
        </a>
      </Button>
    )
  }

  if (!partageable) return null

  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      className={className}
      aria-label={labelPartage ?? label}
      onClick={() => {
        // Adresse complète : la feuille de partage ne connaît pas le site.
        void partagerNatif({ titre, url: new URL(href, window.location.origin).toString() })
      }}
    >
      {sansIcone ? null : <Share aria-hidden="true" />}
      {children}
    </Button>
  )
}
