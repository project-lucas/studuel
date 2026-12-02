import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pastille « N » de développement (indicateur de route Next) : masquée. Elle
  // se posait en bas à gauche et chevauchait la barre d'onglets. Dev-only par
  // nature (jamais dans un build de prod) — on la coupe aussi en dev pour ne
  // pas polluer l'aperçu mobile. Les erreurs de compilation restent affichées.
  devIndicators: false,
  // Le téléphone de Lucas sur le Wi-Fi de la maison (29/10/2026) : sans cette
  // ligne, le serveur de dev refuse ses requêtes vers les ressources de dev
  // (la page s'affiche sans JavaScript). Sans effet en production.
  allowedDevOrigins: ['192.168.1.22'],
  // L'APP n'a rien à faire dans Google (30/11/2026) : en tapant « studuel »,
  // on tombait sur « Bienvenue — Studuel » (studuel.app) et « Connexion —
  // Studuel » (studuel.vercel.app) avant le site vitrine studuel.fr. La
  // vitrine est la seule porte d'entrée des moteurs ; l'app reste ouverte à
  // tous, seul l'index l'ignore (stores, liens de parrainage : inchangés).
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]
  },
  // Le carnet a quitté Réviser le 15/09/2026 : ses cours vivent sous
  // `/carnet/cours`. Les anciens liens (favoris, notifications, historique
  // du navigateur) continuent de mener au bon écran.
  async redirects() {
    return [
      { source: '/reviser/cours/:path*', destination: '/carnet/cours/:path*', permanent: true },
    ]
  },
  // L'app Android du Play Store (25/10/2026) : Android lit la preuve de
  // propriété à cette adresse fixe ; elle est calculée par app/api/assetlinks
  // depuis les variables d'environnement (lib/twa.ts).
  async rewrites() {
    return [{ source: '/.well-known/assetlinks.json', destination: '/api/assetlinks' }]
  },
  experimental: {
    // Cache client du router : un onglet revisité dans les 30 s se raffiche
    // instantanément sans repasser par le serveur (le défaut est 0 s depuis
    // Next 15). `static` couvre les segments entièrement préchargés.
    // Porté de 30 s à 2 min le 22/08/2026. Chaque onglet est une page
    // entièrement dynamique (10 à 15 requêtes Supabase) : revenir dessus au
    // bout de 40 s la faisait entièrement recalculer, alors que rien n'avait
    // bougé. Deux minutes couvrent un aller-retour normal entre onglets, et les
    // mutations qui comptent (XP, gemmes, trophées) appellent déjà
    // `revalidatePath`, donc elles cassent le cache quand il le faut.
    // Porté à 5 min le 02/12/2026 (chantier latence) : les dossiers de
    // matière préchargés pendant les temps morts (lib/temps-morts) restaient
    // prêts deux minutes seulement ; un élève qui lit un cours trois minutes
    // retrouvait un dossier à recharger. Les mutations revalident toujours.
    staleTimes: {
      dynamic: 300,
      static: 300,
    },
    // Le corps d'une Server Action est plafonné à 1 Mo par défaut. Or deux
    // écrans envoient des PHOTOS : la génération de questions du carnet, et le
    // « + » de Marcel (la photo d'un exercice ou d'un cours). Les images sont
    // réduites dans le navigateur avant l'envoi (lib/coach/piece-jointe :
    // 1 400 px, JPEG 0,72 — 200 à 400 Ko), mais le plafond doit laisser passer
    // une photo brute d'iPhone quand la réduction n'a pas pu se faire.
    serverActions: {
      bodySizeLimit: '8mb',
    },
  },
};

export default nextConfig;
