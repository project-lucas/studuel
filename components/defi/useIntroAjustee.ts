'use client'

import { useLayoutEffect, type RefObject } from 'react'

/**
 * L'AFFICHE D'UN GARDIEN TIENT DANS L'ÉCRAN, ET NE BOUGE PLUS (25/11/2026,
 * Lucas, sur l'étage 1 de la Tour : « je peux déplacer le bloc »).
 *
 * Les pages de combat (Tour, Traque, défi du jour) posent `min-h-dvh` sous les
 * marges du gabarit : le document dépassait l'écran de 7,5 rem au moins, plus
 * la hauteur fixe du lieu du gardien (jusqu'à 28 rem). L'affiche défilait :
 * la plaque, les pastilles et « C'est parti » glissaient sous le pouce, et le
 * bouton finissait sous la barre d'onglets.
 *
 * Le crochet donne à l'affiche la hauteur EXACTE qui reste entre son haut et
 * la barre d'onglets (ou le bas de l'écran, sans barre), pose
 * `data-intro-ajuste` — le lieu du gardien (BossEnPied) prend alors la place
 * libre au lieu d'une hauteur fixe — et fige le document le temps de
 * l'affiche, comme l'arène (`html.arene-figee`). Si l'écran est trop petit
 * pour tout loger, il ne fige rien : la page défile, plutôt que de cacher le
 * bouton.
 */
export function useIntroAjustee(ref: RefObject<HTMLElement | null>, actif: boolean) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!actif || !el) return
    const html = document.documentElement
    // Une marge sous le bouton « Retour », au-dessus de la barre d'onglets.
    const MARGE_BAS = 12

    const ajuster = () => {
      el.style.height = ''
      el.removeAttribute('data-intro-ajuste')
      html.classList.remove('arene-figee')
      window.scrollTo(0, 0)
      const haut = el.getBoundingClientRect().top
      const barre = document.querySelector<HTMLElement>('nav.tab-bar')
      const rectBarre = barre?.getBoundingClientRect()
      const bas = rectBarre && rectBarre.height > 0 ? rectBarre.top : window.innerHeight
      const hauteur = Math.floor(bas - haut - MARGE_BAS)
      if (hauteur <= 0) return
      el.style.height = `${hauteur}px`
      el.setAttribute('data-intro-ajuste', 'true')
      // Trop petit pour tout loger : on rend la hauteur et le défilement.
      if (el.scrollHeight > el.clientHeight + 1) {
        el.style.height = ''
        el.removeAttribute('data-intro-ajuste')
        return
      }
      html.classList.add('arene-figee')
    }

    ajuster()
    window.addEventListener('resize', ajuster)
    // Au premier affichage, les polices ne sont pas toujours là : le texte
    // tient sur plus de lignes, l'affiche « ne loge pas » et restait défilante
    // (03/12/2026, Nox). On remesure une fois les polices arrivées.
    let vivant = true
    void document.fonts?.ready.then(() => {
      if (vivant) ajuster()
    })
    return () => {
      vivant = false
      window.removeEventListener('resize', ajuster)
      html.classList.remove('arene-figee')
      el.style.height = ''
      el.removeAttribute('data-intro-ajuste')
    }
  }, [ref, actif])
}
