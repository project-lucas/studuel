// LES PAGES LÉGALES (25/10/2026) — l'identité de l'éditeur et des
// prestataires, en UN endroit : CGU, confidentialité, mentions légales et la
// page de suppression de compte la lisent toutes ici.
//
// Une valeur qui commence par `A_COMPLETER` s'affiche en surligné jaune sur
// les pages : elle attend une décision ou une information de Lucas. Aucune
// page légale ne doit partir en production avec une de ces valeurs.

export const A_COMPLETER = 'À compléter'

export function aCompleter(valeur: string): boolean {
  return valeur.startsWith(A_COMPLETER)
}

export const EDITEUR = {
  marque: 'Studuel',
  raisonSociale: 'Lucas Potier, entrepreneur individuel',
  forme: 'Entreprise individuelle (micro-entreprise), immatriculée le 1er juin 2024',
  siret: '890 776 388 00039 (SIREN 890 776 388)',
  adresse: '21 rue des Jonquilles, 77360 Vaires-sur-Marne, France',
  directeurPublication: 'Lucas Potier',
  email: 'contact@studuel.app',
  site: 'studuel.app',
  // Obligatoire dès la première vente à un consommateur (art. L612-1 du Code
  // de la consommation). Pressenti : CM2C — adhésion À FAIRE par Lucas.
  mediateur: `${A_COMPLETER} : adhésion au médiateur de la consommation en cours (CM2C, cm2c.net)`,
} as const

/** La date de la dernière mise à jour des pages légales, affichée en tête. */
export const MISE_A_JOUR_LEGALE = '30 novembre 2026'

export type Prestataire = {
  nom: string
  role: string
  lieu: string
  donnees: string
}

/**
 * Les sous-traitants qui reçoivent des données des élèves. Toute nouvelle
 * intégration (un modèle d'IA, un service d'e-mail, une mesure d'audience)
 * s'ajoute ICI avant d'être mise en production.
 */
export const PRESTATAIRES: readonly Prestataire[] = [
  {
    nom: 'Vercel Inc.',
    role: 'hébergement de l’application',
    lieu: 'serveurs à Paris ; société aux États-Unis',
    donnees: 'toutes les requêtes, le temps de les traiter',
  },
  {
    nom: 'Supabase Inc.',
    role: 'base de données, connexion au compte, fichiers',
    lieu: 'serveurs à Francfort (Allemagne) ; société aux États-Unis',
    donnees: 'le compte et toutes les données de l’app',
  },
  {
    nom: 'Cloudflare Inc.',
    role: 'le stockage des fiches de révision en PDF',
    lieu: 'serveurs en Europe de l’Ouest ; société aux États-Unis',
    donnees: 'l’adresse IP, le temps de télécharger une fiche offerte depuis le site ; rien depuis l’app (c’est notre serveur qui lit le fichier)',
  },
  {
    nom: 'DeepSeek',
    role: 'Marcel, l’assistant de révision (réponses et corrections)',
    lieu: 'Chine',
    donnees: 'les questions posées à Marcel, les fichiers texte joints, les copies d’exercice à corriger, le texte de cours à transformer en questions et le contexte scolaire utile (classe, matières), sans nom ni e-mail',
  },
  {
    nom: 'OpenAI',
    role: 'la lecture des photos (cahier, cours, descriptif de l’oral)',
    lieu: 'États-Unis',
    donnees: 'la photo jointe, sans nom ni e-mail',
  },
  {
    nom: 'Google (Gemini)',
    role: 'le dessin de l’avatar',
    lieu: 'États-Unis',
    donnees: 'la description choisie pour l’avatar, sans photo ni nom',
  },
  {
    // 30/11/2026 : « Appeler Marcel », l'appel vocal — la voix de l'élève
    // devient du texte, la réponse de Marcel devient une voix. Rien n'est gardé.
    nom: 'ElevenLabs',
    role: 'la voix de Marcel et l’écoute de l’élève pendant un appel à Marcel',
    lieu: 'États-Unis',
    donnees: 'la voix de l’élève pendant l’appel et le texte que Marcel lui répond, sans nom ni e-mail ; rien n’est gardé par Studuel',
  },
  {
    nom: 'Stripe Payments Europe Ltd',
    role: 'le paiement de Studuel+ sur le site (carte, factures, résiliation)',
    lieu: 'Irlande ; société du groupe Stripe aux États-Unis',
    donnees: 'l’adresse e-mail, le nom et la carte du payeur (saisie chez Stripe, jamais chez nous), l’identifiant du compte Studuel',
  },
  {
    // 27/11/2026 : Studuel+ s'achète aussi dans l'app iPhone, par l'App Store.
    // Apple encaisse (vendeur, responsable de son propre traitement) ;
    // RevenueCat tient pour nous l'état des abonnements.
    nom: 'RevenueCat, Inc.',
    role: 'le suivi des abonnements Studuel+ pris dans l’app iPhone (le paiement, lui, est fait par Apple)',
    lieu: 'États-Unis',
    donnees: 'l’identifiant du compte Studuel et les reçus d’achat transmis par Apple (formule, dates, pays), sans nom, ni e-mail, ni moyen de paiement',
  },
  {
    nom: 'Anthropic (Claude)',
    role: 'l’assistant de la console des coachs',
    lieu: 'États-Unis',
    donnees: 'des données de suivi pseudonymisées, sans nom d’élève',
  },
  {
    nom: 'Services de notification (Google, Apple, Mozilla)',
    role: 'l’envoi des notifications, si tu les as activées',
    lieu: 'États-Unis',
    donnees: 'une adresse technique de notification et le texte du rappel',
  },
]

export const HEBERGEUR = {
  nom: 'Vercel Inc.',
  adresse: '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
  site: 'vercel.com',
} as const
