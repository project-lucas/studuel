import EnTetePage from '@/components/reviser/EnTetePage'

/**
 * L'écran d'attente de la profondeur : la migration de cet écran n'est pas
 * encore passée en base. On le dit sans détour, et le retour ramène d'où l'on
 * vient — jamais une page d'erreur pour une fonction qui arrive.
 */
export default function Bientot({ titre, retour }: { titre: string; retour: string }) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 pb-8">
      <EnTetePage retour={{ fallback: retour }} titre={titre} enLigne />
      <p className="carte p-5 text-center text-sm font-bold">Ça ouvre très bientôt. Continue de réviser : rien de ce que tu gagnes ne sera perdu.</p>
    </div>
  )
}
