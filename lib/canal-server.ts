import { cookies } from 'next/headers'
import { COOKIE_CANAL, estCanalIos, estCanalPlay } from '@/lib/canal'

/** La page est-elle servie à l'app d'un store (Android du Play Store ou iPhone) ? Voir lib/canal.ts. */
export async function estAppPlay(): Promise<boolean> {
  const jar = await cookies()
  return estCanalPlay(jar.get(COOKIE_CANAL)?.value)
}

/**
 * La page est-elle servie à l'app iPhone ? Seule celle-ci vend Studuel+ par
 * l'App Store — et seulement si sa coque porte l'extension d'achat, ce que
 * l'écran vérifie lui-même (`lib/natif/achats.ts`).
 */
export async function estAppIos(): Promise<boolean> {
  const jar = await cookies()
  return estCanalIos(jar.get(COOKIE_CANAL)?.value)
}
