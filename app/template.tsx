// Remonté à chaque navigation (contrairement au layout) : transition de page.
//
// Un simple fondu, et court. Elle était un fondu + glissement de 300 ms : avec
// des onglets préchargés qui s'ouvrent en quelques dizaines de millisecondes,
// c'est l'animation elle-même qui devenait l'attente — trois dixièmes de
// seconde pendant lesquels la page suivante se cherche. Duolingo change
// d'onglet sans cérémonie ; on garde juste assez de fondu pour que le
// remplacement ne claque pas. Respecte prefers-reduced-motion (désactivé
// globalement dans globals.css).
//
// Et il part de 60 % d'opacité, plus de 0 (19/09/2026) : partant de zéro, même
// un onglet déjà en mémoire restait illisible 150 ms — une latence fabriquée
// par l'animation. Le contenu est lisible dès la première image.
//
// L'opacité seule depuis le 23/11/2026 (.fondu-page, globals.css) : un fondu
// qui anime aussi transform décadrait tout ce qui est en position fixe dans
// la page pendant 100 ms — le paysage de /bienvenue en premier.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="fondu-page">{children}</div>
}
