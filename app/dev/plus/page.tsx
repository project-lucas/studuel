import { notFound } from 'next/navigation'
import EcranPlus from '@/components/plus/EcranPlus'
import RayonRecharges from '@/components/boutique/RayonRecharges'
import CarteFiliere from '@/components/plus/CarteFiliere'
import FausseCoqueApple from './FausseCoqueApple'
import { etatsDesPiliers } from '@/lib/studuel-plus/etats'
import { RENTE_JOUR_GEMMES } from '@/lib/studuel-plus/rente-jour'
import { examenDe, joursAvantExamen } from '@/lib/examen/parcours'
import { FILIERES } from '@/lib/prepa-sup/catalogue'
import { toDayKey } from '@/lib/streak'

export const dynamic = 'force-dynamic'

// L'APERÇU DE STUDUEL+ — en développement seulement, sans base ni compte.
//
//   /dev/plus                    un abonné de 3e, sa rente du jour à recevoir
//   /dev/plus?rente=recue        la rente du jour déjà reçue
//   /dev/plus?rente=absente      la 616 n'est pas passée
//   /dev/plus?abonne=0           le visage du gratuit (les piliers à vendre)
//   /dev/plus?classe=Tle         un autre jour J
//   /dev/plus?vue=recharges      le rayon « Recharger Marcel » de la Boutique
//                                (&date=2026-05-20 : en période d'examens)
//   /dev/plus?vue=prepa          les huit filières de la prépa du supérieur
//   /dev/plus?apple=1            le gratuit dans l'app iPhone : l'achat par
//                                l'App Store (fausse coque, prix de la France)
// « Ouvrir ma bourse » verse pour de faux ; « Ça m'intéresse » appelle la vraie action : sans
// session, elles refusent poliment.
export default async function ApercuPlus({
  searchParams,
}: {
  searchParams: Promise<{ abonne?: string; rente?: string; classe?: string; vue?: string; date?: string; apple?: string }>
}) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { abonne = '1', rente = 'arecevoir', classe = '3e', vue, date, apple } = await searchParams

  if (vue === 'recharges') {
    return (
      <div className="py-6">
        <RayonRecharges connecte={false} aujourdhuiIso={date ? new Date(`${date}T12:00:00Z`).toISOString() : new Date().toISOString()} />
      </div>
    )
  }

  if (vue === 'prepa') {
    return (
      <div className="mx-auto flex w-full max-w-md flex-col gap-3 p-4">
        {FILIERES.map((f, i) => (
          <CarteFiliere key={f.id} filiere={f} coche={i === 1} />
        ))}
      </div>
    )
  }

  const examen = examenDe(classe)

  if (apple === '1') {
    return (
      <>
        <FausseCoqueApple />
        <EcranPlus
          abonne={false}
          achatPossible={false}
          achatApple={{ cle: 'appl_apercu', userId: 'apercu' }}
          rente={null}
          etatDe={etatsDesPiliers({
            abonne: false,
            classe,
            creditsRestants: 0,
            creditsRecharge: 0,
            examen: examen ? { nom: examen.nom, jours: joursAvantExamen(examen, toDayKey(new Date())) } : null,
            annales: 42,
          })}
        />
      </>
    )
  }

  return (
    <EcranPlus
      abonne={abonne !== '0'}
      achatPossible
      renteApercu
      rente={
        rente === 'absente'
          ? null
          : {
              abonne: true,
              jour: toDayKey(new Date()),
              recue: rente === 'recue',
              montant: RENTE_JOUR_GEMMES,
              restants: 23,
              total: 180,
            }
      }
      etatDe={etatsDesPiliers({
        abonne: abonne !== '0',
        classe,
        creditsRestants: 143,
        creditsRecharge: 50,
        examen: examen ? { nom: examen.nom, jours: joursAvantExamen(examen, toDayKey(new Date())) } : null,
        annales: 42,
      })}
    />
  )
}
