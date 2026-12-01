import Link from 'next/link'
import PageLegale, { Section, Valeur } from '@/components/legal/PageLegale'
import { EDITEUR } from '@/lib/legal/editeur'
import { estAppIos, estAppPlay } from '@/lib/canal-server'

export const metadata = { title: 'Conditions d’utilisation — Studuel' }

// LES CONDITIONS GÉNÉRALES D'UTILISATION ET DE VENTE (25/10/2026) — celles
// que l'inscription fait accepter (components/welcome/SignUpStep). Le « tu »
// de l'app ; la partie vente s'adresse au parent qui paie.
//
// Version d'un store (lib/canal, 20/11/2026) : l'app n'y vend rien, la page ne
// parle donc ni de l'abonnement, ni d'achat, ni d'une boutique d'applications
// (règle 3.1.1 d'Apple : aucun renvoi vers un paiement extérieur).
//
// App iPhone (27/11/2026) : Studuel+ s'y achète par l'App Store ; la page y
// donne les conditions de CET achat (règle 3.1.2 d'Apple), et seulement elles.
export default async function CguPage() {
  const [versionStore, appIos] = await Promise.all([estAppPlay(), estAppIos()])
  return (
    <PageLegale
      titre="Conditions d’utilisation"
      intro={
        <p>
          Les règles du jeu de {EDITEUR.marque}. En créant un compte, tu les acceptes. Si tu as moins de 15 ans, lis-les
          avec un de tes parents.
        </p>
      }
    >
      <Section titre="1. Ce qu’est Studuel">
        <p>
          {EDITEUR.marque} est une application de révision de la 6e à la Terminale : cours, fiches, quiz, exercices,
          annales, jeux, duels et un assistant de révision, Marcel. Elle est éditée par{' '}
          <Valeur v={EDITEUR.raisonSociale} /> (voir les{' '}
          <Link href="/mentions-legales" className="font-bold text-primary underline underline-offset-4">
            mentions légales
          </Link>
          ).{versionStore ? null : ' Une grande partie est gratuite ; l’abonnement Studuel+ ouvre le reste.'}
        </p>
        <p>
          {EDITEUR.marque} aide à réviser : il ne remplace ni un professeur, ni les cours de ton établissement.
        </p>
      </Section>

      <Section titre="2. Ton compte">
        <ul className="list-disc space-y-1 pl-5">
          <li>Avant 15 ans, il te faut l’accord d’un de tes parents pour créer un compte.</li>
          <li>Un compte est personnel : ne partage pas ton mot de passe.</li>
          <li>
            Ton pseudo et ton avatar sont visibles des autres joueurs : pas de vrai nom complet, pas d’insulte, rien de
            choquant.
          </li>
          <li>
            Tu peux supprimer ton compte quand tu veux, dans Mon compte. Voir la{' '}
            <Link href="/confidentialite" className="font-bold text-primary underline underline-offset-4">
              politique de confidentialité
            </Link>
            .
          </li>
        </ul>
      </Section>

      <Section titre="3. Les règles entre joueurs">
        <ul className="list-disc space-y-1 pl-5">
          <li>Respecte les autres : pas de harcèlement, de moquerie, de propos haineux ni de contenu choquant.</li>
          <li>Pas de triche : pas de programme, de compte multiple ni de faille exploitée pour gagner.</li>
          <li>
            Un problème avec un joueur ou un message ? Signale-le dans l’app ou écris à {EDITEUR.email}.
          </li>
        </ul>
        <p>
          Si ces règles ne sont pas respectées, nous pouvons retirer un contenu, remettre à zéro un classement,
          suspendre ou supprimer un compte.
        </p>
      </Section>

      <Section titre="4. Marcel, l’assistant de révision">
        <p>
          Marcel est une intelligence artificielle. Il peut se tromper : vérifie ce qu’il dit avec ton cours. Ne lui
          confie rien de personnel (nom complet, adresse, téléphone). Il ne fait pas tes devoirs à ta place : il
          t’aide à comprendre.
        </p>
      </Section>

      <Section titre="5. XP, gemmes et objets">
        <p>
          L’XP, les gemmes, les trophées et les objets de l’app sont des éléments de jeu. Ils n’ont aucune valeur en
          argent, ne s’échangent pas contre de l’argent et ne se transfèrent pas à un autre compte. Ils disparaissent
          avec le compte.
        </p>
      </Section>

      {appIos ? (
        <Section titre="6. Studuel+ dans l’app iPhone" id="achats">
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Dans l’app iPhone, Studuel+ s’achète par l’App Store, avec ton identifiant Apple : un abonnement d’un mois
              ou d’un an. Le prix, dans ta devise et toutes taxes comprises, est affiché par l’App Store avant l’achat.
              Si tu as moins de 18 ans, demande l’accord d’un parent.
            </li>
            <li>
              Une semaine d’essai gratuit pour un premier abonnement. Sans résiliation au moins 24 heures avant la fin
              de l’essai, l’abonnement payant démarre et le prix est débité sur ton compte Apple.
            </li>
            <li>
              L’abonnement se renouvelle automatiquement, au même prix, pour la même durée, sauf si tu le résilies au
              moins 24 heures avant la fin de la période en cours. Apple débite le renouvellement dans les 24 heures
              qui précèdent cette fin.
            </li>
            <li>
              Gérer ou résilier : dans les Réglages de ton iPhone (ton nom, puis Abonnements), ou depuis Mon compte,
              « Gérer mon abonnement sur l’App Store ». Studuel+ reste ouvert jusqu’à la fin de la période déjà payée.
              Supprimer ton compte {EDITEUR.marque} n’arrête pas un abonnement pris sur l’App Store : résilie-le aussi
              chez Apple.
            </li>
            <li>
              Le paiement, les reçus et les remboursements sont gérés par Apple, selon ses propres conditions.
            </li>
            <li>
              L’abonnement s’ouvre sur ton compte {EDITEUR.marque} : tu le retrouves partout où tu te connectes avec
              ce compte. « Restaurer mes achats » retrouve un abonnement pris avec ton identifiant Apple.
            </li>
            <li>
              Le{' '}
              <a
                href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
                className="font-bold text-primary underline underline-offset-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                contrat de licence d’Apple pour les apps
              </a>{' '}
              s’applique aussi, avec ces conditions.
            </li>
          </ul>
        </Section>
      ) : versionStore ? (
        <Section titre="6. Les achats">
          <p>Cette version de l’app ne propose aucun achat.</p>
        </Section>
      ) : (
      <Section titre="6. Studuel+ et les achats" id="achats">
        <ul className="list-disc space-y-1 pl-5">
          <li>Studuel+ et les recharges sont achetés par un adulte, le plus souvent un parent.</li>
          <li>
            Le prix, la durée et ce que comprend l’offre sont affichés avant l’achat, toutes taxes comprises.
          </li>
          <li>
            Un abonnement se renouvelle seulement si c’est indiqué au moment de l’achat ; il s’arrête quand tu veux
            pour la période suivante.
          </li>
          <li>
            Sur le site, Studuel+ se paie par carte bancaire, sur une page sécurisée de notre prestataire Stripe :
            nous ne voyons jamais les numéros de carte. Trois formules : 9,99 € par mois, 47,99 € par an, ou 27,99 €
            par an au tarif Bourse élève (proposé une seule fois), toutes taxes comprises.
          </li>
          <li>
            Les 7 premiers jours sont gratuits, une seule fois par compte. Sans résiliation avant la fin de l’essai,
            le premier paiement est prélevé le 8e jour, puis l’abonnement se renouvelle seul chaque mois ou chaque
            année, au même prix, jusqu’à ce que tu l’arrêtes.
          </li>
          <li>
            Résilier : depuis Mon compte, « Gérer mon abonnement », à tout moment et en quelques clics. L’abonnement
            reste ouvert jusqu’à la fin de la période déjà payée, puis s’arrête ; rien n’est plus prélevé. Un reçu et
            une facture sont envoyés par e-mail à chaque paiement.
          </li>
          <li>
            Si un paiement échoue, nous réessayons pendant quelques jours ; s’il échoue toujours, l’abonnement s’arrête
            et le compte repasse à la version gratuite, sans rien perdre de sa progression.
          </li>
          <li>
            Droit de rétractation : Studuel+ est un contenu numérique fourni tout de suite. Au moment de payer, tu
            demandes expressément qu’il démarre immédiatement et tu renonces à ton droit de rétractation de 14 jours
            (article L221-28 13° du Code de la consommation) ; c’est la case à cocher avant le paiement, et la
            confirmation t’est envoyée par e-mail. L’essai gratuit, lui, s’annule sans frais jusqu’à son dernier jour.
          </li>
          <li>
            Un abonnement pris sur le site s’ouvre sur ton compte : tu le retrouves en te connectant avec le même
            compte, sur le site comme dans l’app.
          </li>
          <li>
            Un achat fait dans une boutique d’applications (Google Play, App Store) suit en plus les règles de
            paiement et de remboursement de cette boutique.
          </li>
        </ul>
      </Section>
      )}

      <Section titre="7. Nos contenus">
        <p>
          Les cours, fiches, quiz, exercices, corrigés et illustrations appartiennent à {EDITEUR.marque}. Tu peux les
          utiliser pour réviser, les imprimer pour toi ; pas les revendre ni les republier ailleurs.
        </p>
        <p>
          Ce que tu écris toi-même (dossiers de cours, notes) reste à toi. Tu nous autorises seulement à le stocker et
          à l’afficher pour faire marcher l’app.
        </p>
      </Section>

      <Section titre="8. Disponibilité et responsabilité">
        <p>
          Nous faisons de notre mieux pour que l’app marche et que les contenus soient exacts, et nous corrigeons les
          erreurs signalées. L’app peut être interrompue pour une mise à jour ou une panne. Nous ne sommes pas
          responsables d’un résultat scolaire.
        </p>
      </Section>

      <Section titre="9. Changements">
        <p>
          Ces conditions peuvent évoluer. En cas de changement important, nous te prévenons dans l’app avant qu’il
          s’applique.
        </p>
      </Section>

      <Section titre="10. Droit applicable et litiges">
        <p>
          Ces conditions sont soumises au droit français. En cas de désaccord, écris-nous d’abord à {EDITEUR.email} :
          on cherche une solution ensemble. Un consommateur peut aussi recourir gratuitement au médiateur de la
          consommation : <Valeur v={EDITEUR.mediateur} />.
        </p>
      </Section>
    </PageLegale>
  )
}
