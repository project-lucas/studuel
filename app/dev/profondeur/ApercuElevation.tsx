'use client'

import { useState } from 'react'
import CeremonieElevation from '@/components/profondeur/CeremonieElevation'
import { Button } from '@/components/ui/button'

/** Aperçu de la cérémonie d'élévation (dev seulement) : on la rejoue d'un tap. */
export default function ApercuElevation() {
  const [ouverte, setOuverte] = useState(true)
  return ouverte ? (
    <CeremonieElevation heros="elfe-rodeur" elevation={2} onFermer={() => setOuverte(false)} />
  ) : (
    <div className="flex min-h-[60dvh] items-center justify-center">
      <Button size="xl" onClick={() => setOuverte(true)}>
        Rejouer
      </Button>
    </div>
  )
}
