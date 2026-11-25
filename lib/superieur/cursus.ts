// -----------------------------------------------------------------------------
// LES CURSUS DU SUPÉRIEUR (03/11/2026, étendu L1 → M2).
// Cadrage complet : docs/CADRAGE-SUPERIEUR.md.
//
// LE PARETO. Les cinq formations qui pèsent le plus sur Parcoursup :
// la santé (PASS puis L2 → M2), le droit (L1 → M2), STAPS (L1 → M2),
// la psychologie (L1 → M2) et l'économie-gestion (L1 → M2).
//
// LE MODÈLE, CALQUÉ SUR LA VOIE TECHNO. Une CLASSE par cursus et par année
// (« L1 droit », « L2 droit », « M1 droit », « M2 droit »…), comme « 1re techno » :
// c'est elle qui décide des matières (`subjects.levels`), de la cohorte, du
// classement. Le CONTENU vit à cette classe exacte (`chapters.level = 'L1 droit'`).
//
// Logique PURE : aucun import de Supabase ni du catalogue en base.
// -----------------------------------------------------------------------------

export type IdCursus = 'droit' | 'eco' | 'psycho' | 'staps' | 'sante' | 'sportbiz' | 'bio' | 'info' | 'histoire' | 'lea' | 'aes' | 'socio'

/** Les années d'un cursus universitaire : Licence (L1-L3), Master (M1-M2) et PASS. */
export type Annee = 'L1' | 'L2' | 'L3' | 'M1' | 'M2' | 'PASS'

/** Couleur d'une matière : une clé de THEMES (lib/subject-style). */
export type CouleurMatiere =
  | 'blue'
  | 'red'
  | 'orange'
  | 'green'
  | 'purple'
  | 'indigo'
  | 'teal'
  | 'pink'
  | 'yellow'
  | 'slate'

export type MatiereSup = {
  slug: string
  nom: string
  annees: readonly Annee[]
  couleur: CouleurMatiere
  /** Ce qu'on y étudie, année par année — la trame des chapitres du dossier. */
  programme: Partial<Record<Annee, readonly string[]>>
}

export type Cursus = {
  id: IdCursus
  /** Le nom du cursus tel qu'on le dit (« Droit »). */
  nom: string
  /** Écriture courte pour la puce de classe (« Droit », « Éco-gestion », « Psycho »). */
  court: string
  annees: readonly Annee[]
  /** Le gardien du secteur (id de lib/bosses). */
  gardien: string
  matieres: readonly MatiereSup[]
}

export const CURSUS: readonly Cursus[] = [
  {
    id: 'droit',
    nom: 'Droit',
    court: 'Droit',
    annees: [
      'L1',
      'L2',
      'L3',
      'M1',
      'M2'
    ],
    gardien: 'themistor',
    matieres: [
      {
        slug: 'droit-civil',
        nom: 'Droit civil',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'indigo',
        programme: {
          L1: [
            'Introduction au droit : la règle de droit',
            'Les sources du droit et la hiérarchie des normes',
            'La preuve des droits',
            'Les personnes physiques : la personnalité juridique',
            'L’état civil : nom, domicile, actes',
            'Les incapacités : mineurs et majeurs protégés',
            'Les personnes morales',
            'Le couple : mariage, PACS, concubinage',
            'Le divorce',
            'La filiation',
            'L’autorité parentale'
          ],
          L2: [
            'Le contrat : définition et classifications',
            'La formation du contrat : offre et acceptation',
            'Les conditions de validité du contrat',
            'Les nullités',
            'Les effets du contrat',
            'L’inexécution du contrat',
            'La responsabilité extracontractuelle : le fait personnel',
            'La responsabilité du fait des choses',
            'La responsabilité du fait d’autrui',
            'Les accidents de la circulation (loi Badinter)',
            'Les quasi-contrats'
          ],
          L3: [
            'Le régime général des obligations',
            'Les droits réels et la propriété',
            'La possession et l’usucapion',
            'La vente',
            'Le bail',
            'Le contrat d’entreprise et le mandat',
            'Les sûretés',
            'Les successions et les libéralités'
          ],
          M1: [
            'Droit patrimonial de la famille : les régimes matrimoniaux',
            'La liquidation de la communauté et des indivisions',
            'Le droit des sûretés réelles et personnelles approfondi',
            'Droit des contrats spéciaux approfondi',
            'Responsabilité civile approfondie et régimes spéciaux',
            'Droit immobilier et de la construction'
          ],
          M2: [
            'Ingénierie patrimoniale et transmission d’entreprise',
            'Contentieux civil complexe et stratégie procédurale',
            'Droit comparé des obligations et harmonisation européenne',
            'Séminaire de jurisprudence de la Cour de cassation',
            'Rédaction d’actes et pratique contractuelle avancée',
            'Mémoire de recherche et grand oral civiliste'
          ]
        }
      },
      {
        slug: 'droit-constitutionnel',
        nom: 'Droit constitutionnel',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'blue',
        programme: {
          L1: [
            'L’État : définition et éléments constitutifs',
            'La Constitution et le pouvoir constituant',
            'La séparation des pouvoirs',
            'Les régimes parlementaire et présidentiel',
            'La souveraineté et la représentation',
            'Les constitutions françaises de 1789 à 1958',
            'La Ve République : le président de la République',
            'Le Gouvernement et le Premier ministre',
            'Le Parlement et la procédure législative',
            'Le Conseil constitutionnel et le contrôle de constitutionnalité',
            'La QPC'
          ],
          L2: [
            'Les systèmes constitutionnels étrangers comparés',
            'Le fédéralisme et la décentralisation territoriale',
            'La justice constitutionnelle en Europe',
            'Les droits fondamentaux dans la jurisprudence constitutionnelle'
          ],
          L3: [
            'Droit parlementaire et procédure législative approfondie',
            'Le contentieux électoral devant le Conseil constitutionnel',
            'Constitution et intégration européenne',
            'Les révisions constitutionnelles et le pouvoir constituant dérivé'
          ],
          M1: [
            'Contentieux constitutionnel approfondi et stratégie QPC',
            'Théorie générale de l’État et souveraineté contemporaine',
            'Droit constitutionnel comparé (États-Unis, Allemagne, Royaume-Uni)',
            'Les états d’urgence et les régimes d’exception'
          ],
          M2: [
            'Séminaire de contentieux devant le Conseil constitutionnel',
            'Articulation des cours suprêmes (CC, CE, Cass., CEDH, CJUE)',
            'Légistique et rédaction des textes normatifs',
            'Mémoire et clinique de droit constitutionnel'
          ]
        }
      },
      {
        slug: 'histoire-du-droit',
        nom: 'Histoire du droit et des institutions',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'orange',
        programme: {
          L1: [
            'Le droit romain et son héritage',
            'Les royaumes francs',
            'La féodalité',
            'Le renouveau du pouvoir royal',
            'Les coutumes et leur rédaction',
            'La monarchie absolue',
            'La Révolution et le droit',
            'Le Code civil de 1804'
          ],
          L2: [
            'Histoire du droit des obligations (de Rome au Code civil)',
            'Histoire du droit des biens et de la propriété',
            'Histoire de la justice et de la procédure sous l’Ancien Régime',
            'Histoire du droit pénal et de la peine'
          ],
          L3: [
            'Histoire des idées politiques de l’Antiquité aux Lumières',
            'Histoire des idées politiques contemporaines (XIXe-XXe siècles)',
            'Histoire du droit social et du travail',
            'Histoire du droit de la famille'
          ],
          M1: [
            'Sources romaines et tradition civiliste européenne',
            'Histoire constitutionnelle comparée',
            'Histoire du droit canonique et des institutions ecclésiastiques',
            'Histoire du droit commercial et des marchands'
          ],
          M2: [
            'Épistémologie et théorie historique du droit',
            'Paléographie juridique et étude des sources d’archives',
            'Codifications modernes et circulation des modèles juridiques',
            'Séminaire de recherche en histoire du droit'
          ]
        }
      },
      {
        slug: 'institutions-juridictionnelles',
        nom: 'Institutions juridictionnelles',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'purple',
        programme: {
          L1: [
            'Les principes de la justice',
            'L’ordre judiciaire : les juridictions civiles',
            'Les juridictions pénales',
            'L’ordre administratif',
            'Le Tribunal des conflits',
            'Les magistrats et les auxiliaires de justice',
            'Les juridictions européennes'
          ],
          L2: [
            'Organisation et compétence des juridictions spécialisées',
            'Le statut de la magistrature et le Conseil supérieur de la magistrature',
            'Les professions réglementées du droit (avocats, notaires, commissaires de justice)',
            'L’aide juridictionnelle et l’accès au juge'
          ],
          L3: [
            'Les modes alternatifs de règlement des différends (médiation, conciliation, arbitrage)',
            'La Cour de cassation : pourvoi, filtrage et contrôle de proportionnalité',
            'Le Conseil d’État : juge de cassation et conseiller du Gouvernement',
            'L’exécution des décisions de justice et le juge de l’exécution'
          ],
          M1: [
            'Droit du procès équitable (article 6 CEDH)',
            'Procédures d’urgence et référés civils et administratifs',
            'Coopération judiciaire civile et pénale en Europe',
            'Déontologie des magistrats et des avocats'
          ],
          M2: [
            'Pratique des voies de recours ordinaires et extraordinaires',
            'Arbitrage interne et international',
            'Préparation aux concours juridictionnels (ENM, CRFPA)',
            'Clinique contentieuse et simulation d’audience'
          ]
        }
      },
      {
        slug: 'science-politique',
        nom: 'Science politique',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'teal',
        programme: {
          L1: [
            'Le pouvoir et la légitimité',
            'L’État et la nation',
            'Les partis politiques',
            'Les élections et le vote',
            'Les groupes d’intérêt',
            'L’opinion publique et les médias'
          ],
          L2: [
            'Sociologie électorale et comportements politiques',
            'Sociologie des organisations et de l’action collective',
            'Politiques publiques : mise sur agenda et mise en œuvre',
            'Relations internationales : acteurs et théories'
          ],
          L3: [
            'Sociologie de l’État et des élites politico-administratives',
            'Régimes politiques comparés et transitions démocratiques',
            'Communication politique et espace public numérique',
            'Études européennes et gouvernance multiniveaux'
          ],
          M1: [
            'Évaluation des politiques publiques',
            'Philosophie et théorie politique contemporaine',
            'Sociologie des mouvements sociaux et des crises politiques',
            'Géopolitique et sécurité internationale'
          ],
          M2: [
            'Ingénierie de la concertation et affaires publiques',
            'Enquêtes qualitatives et quantitatives en sciences sociales',
            'Conseil politique, plaidoyer et relations institutionnelles',
            'Mémoire de recherche en science politique'
          ]
        }
      },
      {
        slug: 'economie-politique',
        nom: 'Introduction à l’économie',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'yellow',
        programme: {
          L1: [
            'Les grands courants de la pensée économique',
            'Le marché, l’offre et la demande',
            'La monnaie',
            'La croissance et ses mesures',
            'Le rôle de l’État dans l’économie',
            'Le commerce international'
          ],
          L2: [
            'Économie monétaire et financement de l’économie',
            'Politiques économiques conjoncturelles et structurelles',
            'Économie européenne et gouvernance de la zone euro',
            'Économie du secteur public et de la fiscalité'
          ],
          L3: [
            'Analyse économique du droit (Law and Economics)',
            'Économie de la concurrence et régulation des marchés',
            'Économie du travail et de la protection sociale',
            'Commerce international et mondialisation'
          ],
          M1: [
            'Régulation sectorielle (énergie, télécoms, transports, numérique)',
            'Économie des contrats et des asymétries d’information',
            'Évaluation économique des préjudices en contentieux',
            'Finances internationales et crises souveraines'
          ],
          M2: [
            'Droit et économie de la régulation bancaire et financière',
            'Analyse d’impact économique des normes et de la concurrence',
            'Économie de la transition écologique et du climat',
            'Séminaire Law & Economics avancé'
          ]
        }
      },
      {
        slug: 'droit-administratif',
        nom: 'Droit administratif',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'blue',
        programme: {
          L2: [
            'Les sources du droit administratif',
            'Le principe de légalité',
            'L’organisation administrative : centralisation et décentralisation',
            'Le service public',
            'La police administrative',
            'L’acte administratif unilatéral',
            'Les contrats administratifs',
            'La responsabilité administrative'
          ],
          L3: [
            'Le contentieux administratif : le recours pour excès de pouvoir',
            'Les référés administratifs',
            'Le domaine public',
            'L’expropriation',
            'La fonction publique'
          ],
          L1: [
            'Introduction au droit public et à l’administration',
            'Les grandes juridictions administratives et le dualisme juridictionnel',
            'Les autorités administratives centrales et déconcentrées',
            'Les collectivités territoriales : commune, département, région'
          ],
          M1: [
            'Droit des contrats publics et de la commande publique',
            'Droit des propriétés publiques et domanialité',
            'Droit de l’urbanisme et de l’aménagement du territoire',
            'Contentieux administratif approfondi'
          ],
          M2: [
            'Pratique du contentieux des marchés publics et concessions',
            'Droit public économique et régulation des entreprises publiques',
            'Droit de l’environnement et des installations classées',
            'Rédaction de mémoires en requête et en défense devant le juge administratif'
          ]
        }
      },
      {
        slug: 'droit-penal',
        nom: 'Droit pénal',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'red',
        programme: {
          L2: [
            'Le principe de légalité criminelle',
            'L’application de la loi pénale dans le temps et l’espace',
            'L’élément matériel de l’infraction',
            'L’élément moral de l’infraction',
            'La tentative',
            'La complicité',
            'Les causes d’irresponsabilité pénale',
            'La responsabilité pénale des personnes morales',
            'Les peines'
          ],
          L3: [
            'Les atteintes à la vie',
            'Les atteintes à l’intégrité physique',
            'Le vol, l’escroquerie, l’abus de confiance',
            'La procédure pénale : l’enquête',
            'L’action publique et l’instruction',
            'Le jugement'
          ],
          L1: [
            'Introduction aux sciences criminelles et à la justice pénale',
            'Classification tripartite des infractions : contraventions, délits, crimes',
            'Les acteurs de la chaîne pénale : parquet, instruction, juridictions de jugement',
            'Les grands principes directeurs du droit pénal'
          ],
          M1: [
            'Droit pénal des affaires (abus de biens sociaux, banqueroute, blanchiment, corruption)',
            'Procédure pénale approfondie : nullités, détention provisoire, cour d’assises et cour criminelle',
            'Droit de l’exécution des peines et criminologie',
            'Droit pénal international et coopération pénale européenne'
          ],
          M2: [
            'Droit pénal financier, boursier et fiscal',
            'Cybercriminalité et preuve numérique en matière pénale',
            'Pratique de la défense pénale et plaidoirie',
            'Contentieux pénal devant la chambre criminelle et la CEDH'
          ]
        }
      },
      {
        slug: 'finances-publiques',
        nom: 'Finances publiques',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'green',
        programme: {
          L2: [
            'Les principes budgétaires',
            'La LOLF et la loi de finances',
            'Le vote et l’exécution du budget',
            'Le contrôle des finances publiques',
            'Les finances locales',
            'Les finances sociales'
          ],
          L1: [
            'Introduction au budget de l’État et aux prélèvements obligatoires',
            'Histoire des finances publiques et consentement à l’impôt',
            'Les grandes catégories de dépenses et de recettes publiques',
            'Les acteurs financiers publics : Parlement, Bercy, Cour des comptes'
          ],
          L3: [
            'Finances publiques européennes et budget de l’Union européenne',
            'Dette publique, déficit et règles budgétaires européennes',
            'Comptabilité publique et responsabilité des gestionnaires publics',
            'Audit et évaluation des politiques publiques'
          ],
          M1: [
            'Ingénierie financière des collectivités territoriales',
            'Financement de la protection sociale (LFSS et CADES)',
            'Contrôle juridictionnel et non juridictionnel de la Cour des comptes',
            'Fiscalité publique et incitations budgétaires'
          ],
          M2: [
            'Gestion de la dette souveraine et Agence France Trésor',
            'Pilotage de la performance publique et contrôle interne financier',
            'Contentieux financier public approfondi',
            'Préparation aux concours financiers (IRA, Inspecteur des finances publiques)'
          ]
        }
      },
      {
        slug: 'droit-des-affaires',
        nom: 'Droit des affaires',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'purple',
        programme: {
          L2: [
            'Les actes de commerce',
            'Le commerçant',
            'Le fonds de commerce',
            'Le bail commercial',
            'Les contrats commerciaux'
          ],
          L3: [
            'Le contrat de société',
            'La SARL',
            'La société anonyme',
            'La SAS',
            'Les dirigeants et leur responsabilité',
            'Les entreprises en difficulté'
          ],
          L1: [
            'Introduction à la vie juridique de l’entreprise',
            'Distinction entre commerçant, artisan, agriculteur et professionnel libéral',
            'La liberté d’entreprendre et la loyauté de la concurrence',
            'Les juridictions commerciales et la preuve en matière commerciale'
          ],
          M1: [
            'Droit des entreprises en difficulté (sauvegarde, redressement, liquidation)',
            'Droit de la concurrence interne et européen (ententes, abus de position dominante)',
            'Instruments de paiement et de crédit et garanties bancaires',
            'Gouvernance des sociétés cotées et non cotées'
          ],
          M2: [
            'Fusions-acquisitions (M&A), pactes d’actionnaires et capital-investissement',
            'Droit boursier et marchés financiers (AMF)',
            'Restructurations d’entreprises et dette privée',
            'Négociation et rédaction de contrats d’affaires internationaux'
          ]
        }
      },
      {
        slug: 'droit-europeen',
        nom: 'Droit de l’Union européenne',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'indigo',
        programme: {
          L2: [
            'La construction européenne',
            'Les institutions de l’Union',
            'Les sources du droit de l’Union',
            'La primauté et l’effet direct',
            'Le renvoi préjudiciel',
            'Le marché intérieur et les libertés de circulation'
          ],
          L1: [
            'Histoire de la construction européenne (de 1951 au traité de Lisbonne)',
            'Le triangle institutionnel : Commission, Conseil, Parlement européen',
            'La Cour de justice de l’Union européenne et la BCE',
            'Citoyenneté européenne et espace Schengen'
          ],
          L3: [
            'Droit matériel de l’Union européenne : les quatre grandes libertés',
            'Le contentieux de l’Union : recours en manquement, en annulation, en carence',
            'La Charte des droits fondamentaux de l’Union européenne',
            'L’espace de liberté, de sécurité et de justice'
          ],
          M1: [
            'Droit européen de la concurrence et contrôle des aides d’État',
            'Politique commerciale commune et relations extérieures de l’Union',
            'Droit européen du numérique (RGPD, DSA, DMA, IA Act)',
            'Droit européen de l’environnement et pacte vert'
          ],
          M2: [
            'Pratique du renvoi préjudiciel et plaidoirie devant la CJUE',
            'Régulation européenne des marchés financiers et Union bancaire',
            'Droit européen de la consommation et du marché unique',
            'Séminaire de contentieux européen approfondi'
          ]
        }
      },
      {
        slug: 'droit-international',
        nom: 'Droit international public',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'teal',
        programme: {
          L3: [
            'Les sujets du droit international',
            'Les traités',
            'La coutume internationale',
            'La responsabilité internationale',
            'Le règlement pacifique des différends',
            'L’ONU et le maintien de la paix'
          ],
          L1: [
            'Introduction à la société internationale et à ses acteurs',
            'L’État souverain, le territoire et la reconnaissance internationale',
            'Les organisations internationales et le système onusien',
            'Introduction aux droits de l’homme à l’échelle internationale'
          ],
          L2: [
            'Le droit des traités (Convention de Vienne de 1969)',
            'Les relations diplomatiques et consulaires',
            'Le droit international de la mer et des espaces internationaux',
            'L’interdiction du recours à la force et la légitime défense'
          ],
          M1: [
            'Droit international privé : conflits de lois et conflits de juridictions',
            'Droit international humanitaire et droit des conflits armés',
            'Droit international économique (OMC, investissements internationaux)',
            'Justice pénale internationale (Cour pénale internationale)'
          ],
          M2: [
            'Arbitrage transnational et contentieux devant la CIJ et le CIRDI',
            'Contrats internationaux et règlements européens Rome I et Bruxelles I bis',
            'Droit international de l’environnement et du climat',
            'Clinique de droit international et concours de plaidoirie (Cassassin, Jessup)'
          ]
        }
      },
      {
        slug: 'droit-du-travail',
        nom: 'Droit du travail',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'orange',
        programme: {
          L3: [
            'Les sources du droit du travail',
            'Le contrat de travail',
            'Le CDD et le travail temporaire',
            'Le temps de travail et le salaire',
            'La rupture du contrat de travail',
            'Le licenciement',
            'Les représentants du personnel',
            'La grève'
          ],
          L1: [
            'Histoire du mouvement ouvrier et naissance du droit du travail',
            'Les sources internationales, légales et conventionnelles du travail',
            'L’inspection du travail et le conseil de prud’hommes',
            'Embauche, période d’essai et exécution loyale du contrat'
          ],
          L2: [
            'Pouvoir de direction, pouvoir réglementaire et pouvoir disciplinaire de l’employeur',
            'Santé, sécurité au travail et obligation de prévention',
            'Durée du travail, repos, congés payés et télétravail',
            'Modification du contrat de travail et changement des conditions de travail'
          ],
          M1: [
            'Relations collectives : syndicats, négociation collective et CSE',
            'Licenciement pour motif économique et plan de sauvegarde de l’emploi (PSE)',
            'Droit de la protection sociale et de la Sécurité sociale',
            'Transfert d’entreprise (article L. 1224-1) et restructurations'
          ],
          M2: [
            'Contentieux prud’homal, accidents du travail et maladies professionnelles',
            'Protection sociale complémentaire, épargne salariale et retraites',
            'Audit social, conformité RH et droit pénal du travail',
            'Mobilité internationale des salariés et détachement'
          ]
        }
      },
      {
        slug: 'libertes-fondamentales',
        nom: 'Libertés fondamentales',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'pink',
        programme: {
          L3: [
            'Les sources des libertés',
            'La Convention européenne des droits de l’homme',
            'Le droit à la vie et à la dignité',
            'La liberté d’expression',
            'La liberté de religion et la laïcité',
            'Le droit au respect de la vie privée'
          ],
          L1: [
            'La Déclaration des droits de l’homme et du citoyen de 1789',
            'Les générations de droits fondamentaux (droits-libertés, droits-créances, droits de 3e génération)',
            'Les garanties constitutionnelles et juridictionnelles des libertés',
            'Liberté d’aller et venir et sûreté individuelle'
          ],
          L2: [
            'Le système de la Convention européenne des droits de l’homme',
            'Le Défenseur des droits et les autorités indépendantes (CNIL, CGLPL)',
            'Liberté de réunion, de manifestation et d’association',
            'Le principe d’égalité et la non-discrimination'
          ],
          M1: [
            'Contrôle de proportionnalité et conciliation des droits fondamentaux',
            'Libertés numériques, protection des données personnelles et vie privée',
            'Bioéthique, fin de vie et intégrité du corps humain',
            'Droit d’asile, droit des étrangers et rétention administrative'
          ],
          M2: [
            'Pratique de la requête individuelle devant la Cour européenne des droits de l’homme',
            'Référé-liberté et référé-suspension devant le juge administratif',
            'Contentieux stratégique des libertés publiques',
            'Clinique des droits humains et libertés fondamentales'
          ]
        }
      },
      {
        slug: 'droit-fiscal',
        nom: 'Droit fiscal',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'yellow',
        programme: {
          L3: [
            'Les principes du droit fiscal',
            'L’impôt sur le revenu',
            'L’impôt sur les sociétés',
            'La TVA',
            'La fiscalité du patrimoine',
            'Le contrôle fiscal'
          ],
          L1: [
            'Introduction à l’impôt : définition, fonctions et grands principes',
            'La distinction entre impôt, taxe et redevance',
            'Panorama du système fiscal français (IR, IS, TVA, impôts locaux)',
            'L’administration fiscale et le contribuable'
          ],
          L2: [
            'Technique de l’assiette, de la liquidation et du recouvrement de l’impôt',
            'Les catégories de revenus à l’impôt sur le revenu (traitements, BIC, BNC, revenus fonciers)',
            'Mécanisme général de la TVA : collectée, déductible, territorialité',
            'Les droits d’enregistrement et l’impôt sur la fortune immobilière (IFI)'
          ],
          M1: [
            'Fiscalité approfondie des sociétés et intégration fiscale',
            'Fiscalité des groupes, fusions et restructurations',
            'Procédures fiscales : contrôle sur pièces, vérification de comptabilité et garanties',
            'Fiscalité patrimoniale et transmission à titre gratuit'
          ],
          M2: [
            'Fiscalité internationale, conventions fiscales et prix de transfert (pilier 2 OCDE)',
            'Abus de droit fiscal (articles L. 64 et L. 64 A du LPF) et contentieux fiscal',
            'Structuration fiscale des opérations de LBO et d’investissement immobilier',
            'Audit fiscal et gestion du risque fiscal d’entreprise'
          ]
        }
      },
      {
        slug: 'procedure-civile',
        nom: 'Procédure civile',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'slate',
        programme: {
          L3: [
            'L’action en justice',
            'La compétence des juridictions',
            'L’instance',
            'Les principes directeurs du procès',
            'Le jugement',
            'Les voies de recours'
          ],
          L1: [
            'Introduction au procès civil et au droit d’agir en justice',
            'Intérêt et qualité à agir : les conditions de recevabilité de l’action',
            'Demandes en justice, défenses au fond, exceptions de procédure et fins de non-recevoir',
            'Les règles de compétence matérielle et territoriale'
          ],
          L2: [
            'Les principes directeurs du procès civil (articles 1 à 24 du CPC)',
            'L’introduction de l’instance et l’assignation devant le tribunal judiciaire',
            'La mise en état et la communication des pièces',
            'L’autorité de la chose jugée et l’exécution provisoire de droit'
          ],
          M1: [
            'Procédure d’appel avec représentation obligatoire (déclaration, délais Magendie)',
            'Les procédures spéciales : référés, ordonnances sur requête, injonction de payer',
            'Les voies civiles d’exécution (saisies mobilières, saisie immobilière, astreinte)',
            'L’expertise judiciaire civile'
          ],
          M2: [
            'Stratégie procédurale, incidents d’instance et rédaction de conclusions structurées',
            'Pourvoi en cassation et technique de cassation en matière civile',
            'Modes amiables intégrés à l’instance (MARD, césure, procédure participative)',
            'Pratique du procès civil et simulation d’audience de mise en état'
          ]
        }
      },
      {
        slug: 'methodologie-juridique',
        nom: 'Méthodologie juridique',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'slate',
        programme: {
          L1: [
            'Lire et ficher un arrêt',
            'La fiche d’arrêt',
            'Le cas pratique',
            'La dissertation juridique'
          ],
          L2: [
            'Le commentaire d’arrêt',
            'Le commentaire de texte',
            'La note de synthèse'
          ],
          L3: [
            'La consultation juridique',
            'Le grand oral',
            'Préparer les concours (CRFPA, ENM)'
          ],
          M1: [
            'Rédaction du mémoire de recherche et recherche documentaire avancée',
            'La note de synthèse juridique (format CRFPA / ENM)',
            'Rédaction de conclusions et de consultations professionnelles',
            'Veille juridique et analyse critique des réformes'
          ],
          M2: [
            'Soutenance de mémoire et préparation au Grand Oral du CRFPA',
            'Technique de plaidoirie, éloquence et art oratoire',
            'Legal design, rédaction contractuelle claire et déontologie',
            'Insertion professionnelle et préparation aux entretiens en cabinet ou juridiction'
          ]
        }
      }
    ]
  },
  {
    id: 'sante',
    nom: 'Santé',
    court: 'Santé',
    annees: [
      'PASS',
      'L2',
      'L3',
      'M1',
      'M2'
    ],
    gardien: 'asclepion',
    matieres: [
      {
        slug: 'chimie-sante',
        nom: 'Chimie générale et organique',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'teal',
        programme: {
          PASS: [
            'L’atome et la classification',
            'Les liaisons chimiques',
            'Les équilibres et le pH',
            'L’oxydoréduction',
            'La stéréochimie',
            'Les grandes fonctions organiques'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de chimie générale et organique',
            'Modèles théoriques et méthodes d’analyse en chimie générale et organique',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en chimie générale et organique',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : chimie générale et organique',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en chimie générale et organique',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'biochimie',
        nom: 'Biochimie',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'green',
        programme: {
          PASS: [
            'Les glucides',
            'Les lipides',
            'Les acides aminés et les protéines',
            'Les enzymes',
            'Le métabolisme énergétique'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de biochimie',
            'Modèles théoriques et méthodes d’analyse en biochimie',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en biochimie',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : biochimie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en biochimie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'biologie-cellulaire',
        nom: 'Biologie cellulaire',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'pink',
        programme: {
          PASS: [
            'La membrane plasmique',
            'Les organites',
            'Le cytosquelette',
            'Le cycle cellulaire',
            'La mort cellulaire'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de biologie cellulaire',
            'Modèles théoriques et méthodes d’analyse en biologie cellulaire',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en biologie cellulaire',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : biologie cellulaire',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en biologie cellulaire',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'genetique',
        nom: 'Biologie moléculaire et génétique',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'purple',
        programme: {
          PASS: [
            'L’ADN et sa réplication',
            'La transcription',
            'La traduction',
            'La régulation de l’expression des gènes',
            'L’hérédité et les maladies génétiques'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de biologie moléculaire et génétique',
            'Modèles théoriques et méthodes d’analyse en biologie moléculaire et génétique',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en biologie moléculaire et génétique',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : biologie moléculaire et génétique',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en biologie moléculaire et génétique',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'biophysique',
        nom: 'Biophysique',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'blue',
        programme: {
          PASS: [
            'Les solutions et l’osmose',
            'Les rayonnements',
            'La radioactivité',
            'L’imagerie médicale',
            'L’optique de l’œil'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de biophysique',
            'Modèles théoriques et méthodes d’analyse en biophysique',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en biophysique',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : biophysique',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en biophysique',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'physiologie',
        nom: 'Physiologie',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'red',
        programme: {
          PASS: [
            'Le milieu intérieur',
            'La physiologie cardiaque',
            'La respiration',
            'La fonction rénale',
            'Le système nerveux'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de physiologie',
            'Modèles théoriques et méthodes d’analyse en physiologie',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en physiologie',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : physiologie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en physiologie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'anatomie',
        nom: 'Anatomie',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'orange',
        programme: {
          PASS: [
            'L’anatomie générale et la terminologie',
            'L’appareil locomoteur',
            'Le cœur et les vaisseaux',
            'L’appareil digestif',
            'Le système nerveux central'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de anatomie',
            'Modèles théoriques et méthodes d’analyse en anatomie',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en anatomie',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : anatomie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en anatomie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'histologie-embryologie',
        nom: 'Histologie et embryologie',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'yellow',
        programme: {
          PASS: [
            'Les tissus épithéliaux',
            'Les tissus conjonctifs',
            'La gamétogenèse',
            'La fécondation',
            'Les premières semaines du développement'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de histologie et embryologie',
            'Modèles théoriques et méthodes d’analyse en histologie et embryologie',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en histologie et embryologie',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : histologie et embryologie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en histologie et embryologie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'biostatistiques',
        nom: 'Biostatistiques',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'slate',
        programme: {
          PASS: [
            'Les probabilités',
            'Les lois de probabilité',
            'L’estimation',
            'Les tests statistiques',
            'La sensibilité et la spécificité d’un test'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de biostatistiques',
            'Modèles théoriques et méthodes d’analyse en biostatistiques',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en biostatistiques',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : biostatistiques',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en biostatistiques',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'sante-societe',
        nom: 'Santé, société, humanité',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'indigo',
        programme: {
          PASS: [
            'La santé publique',
            'L’éthique médicale',
            'L’histoire de la médecine',
            'Le système de santé français'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de santé, société, humanité',
            'Modèles théoriques et méthodes d’analyse en santé, société, humanité',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en santé, société, humanité',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : santé, société, humanité',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en santé, société, humanité',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'pharmacologie',
        nom: 'Initiation à la connaissance du médicament',
        annees: [
          'PASS',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'green',
        programme: {
          PASS: [
            'Le médicament : définition et cycle de vie',
            'La pharmacocinétique',
            'La pharmacodynamie',
            'Les effets indésirables'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de initiation à la connaissance du médicament',
            'Modèles théoriques et méthodes d’analyse en initiation à la connaissance du médicament',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en initiation à la connaissance du médicament',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : initiation à la connaissance du médicament',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en initiation à la connaissance du médicament',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      }
    ]
  },
  {
    id: 'staps',
    nom: 'STAPS',
    court: 'STAPS',
    annees: [
      'L1',
      'L2',
      'L3',
      'M1',
      'M2'
    ],
    gardien: 'coach-turbo',
    matieres: [
      {
        slug: 'anatomie-fonctionnelle',
        nom: 'Anatomie fonctionnelle',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'red',
        programme: {
          L1: [
            'Le squelette',
            'Les articulations',
            'Les muscles du membre supérieur',
            'Les muscles du membre inférieur',
            'Le tronc et la posture'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de anatomie fonctionnelle',
            'Modèles théoriques et méthodes d’analyse en anatomie fonctionnelle',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en anatomie fonctionnelle',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : anatomie fonctionnelle',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en anatomie fonctionnelle',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'physiologie-exercice',
        nom: 'Physiologie de l’exercice',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'pink',
        programme: {
          L1: [
            'La contraction musculaire',
            'Les filières énergétiques',
            'Le système cardiovasculaire à l’effort',
            'La respiration à l’effort'
          ],
          L2: [
            'La VO2max',
            'La fatigue',
            'La thermorégulation'
          ],
          L3: [
            'L’adaptation à l’entraînement',
            'L’effort en altitude',
            'La nutrition du sportif'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : physiologie de l’exercice',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en physiologie de l’exercice',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'biomecanique',
        nom: 'Biomécanique',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'blue',
        programme: {
          L1: [
            'La cinématique',
            'Les forces et les lois de Newton',
            'Le centre de masse'
          ],
          L2: [
            'Les leviers et les moments',
            'La biomécanique de la course',
            'Le saut'
          ],
          L3: [
            'L’analyse vidéo du mouvement',
            'La prévention des blessures'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : biomécanique',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en biomécanique',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'psycho-sport',
        nom: 'Psychologie du sport',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'purple',
        programme: {
          L1: [
            'La motivation',
            'L’anxiété et la performance',
            'La confiance en soi'
          ],
          L2: [
            'La dynamique de groupe',
            'L’attention et la concentration'
          ],
          L3: [
            'La préparation mentale',
            'Le burn-out du sportif'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : psychologie du sport',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en psychologie du sport',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'sciences-sociales-sport',
        nom: 'Sociologie et histoire du sport',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'orange',
        programme: {
          L1: [
            'La naissance du sport moderne',
            'Pierre de Coubertin et les Jeux olympiques',
            'Le sport et l’école'
          ],
          L2: [
            'Le sport et les inégalités',
            'Le sport et les médias'
          ],
          L3: [
            'Le sport et la politique',
            'Le dopage'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : sociologie et histoire du sport',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en sociologie et histoire du sport',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'entrainement',
        nom: 'Théorie de l’entraînement',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'green',
        programme: {
          L1: [
            'Les qualités physiques',
            'Les principes de l’entraînement',
            'L’échauffement'
          ],
          L2: [
            'La planification',
            'Le développement de la force',
            'L’endurance'
          ],
          L3: [
            'La périodisation',
            'La récupération',
            'Le suivi de la charge'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : théorie de l’entraînement',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en théorie de l’entraînement',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'apprentissage-moteur',
        nom: 'Contrôle et apprentissage moteur',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'teal',
        programme: {
          L2: [
            'Le contrôle moteur',
            'Les étapes de l’apprentissage',
            'La rétroaction'
          ],
          L3: [
            'Le transfert d’apprentissage',
            'L’enseignement des APSA'
          ],
          L1: [
            'Introduction générale : objet et méthodes de contrôle et apprentissage moteur',
            'Concepts fondamentaux et vocabulaire de référence en contrôle et apprentissage moteur',
            'Repères historiques et grands auteurs de contrôle et apprentissage moteur',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : contrôle et apprentissage moteur',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en contrôle et apprentissage moteur',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'management-sport',
        nom: 'Management du sport',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'yellow',
        programme: {
          L3: [
            'L’organisation du sport en France',
            'Les fédérations et les clubs',
            'Le marketing du sport',
            'L’événementiel sportif'
          ],
          L1: [
            'Introduction générale : objet et méthodes de management du sport',
            'Concepts fondamentaux et vocabulaire de référence en management du sport',
            'Repères historiques et grands auteurs de management du sport',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de management du sport',
            'Modèles théoriques et méthodes d’analyse en management du sport',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : management du sport',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en management du sport',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'apa',
        nom: 'Activité physique adaptée',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'indigo',
        programme: {
          L3: [
            'Le handicap et l’activité physique',
            'Le sport santé',
            'Les maladies chroniques et l’activité physique',
            'Le vieillissement et l’activité physique'
          ],
          L1: [
            'Introduction générale : objet et méthodes de activité physique adaptée',
            'Concepts fondamentaux et vocabulaire de référence en activité physique adaptée',
            'Repères historiques et grands auteurs de activité physique adaptée',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de activité physique adaptée',
            'Modèles théoriques et méthodes d’analyse en activité physique adaptée',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : activité physique adaptée',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en activité physique adaptée',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      }
    ]
  },
  {
    id: 'psycho',
    nom: 'Psychologie',
    court: 'Psycho',
    annees: [
      'L1',
      'L2',
      'L3',
      'M1',
      'M2'
    ],
    gardien: 'psyche',
    matieres: [
      {
        slug: 'psycho-developpement',
        nom: 'Psychologie du développement',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'green',
        programme: {
          L1: [
            'Les grandes théories : Piaget, Vygotski, Wallon',
            'Le développement du nourrisson',
            'L’attachement',
            'Le développement du langage'
          ],
          L2: [
            'Le développement cognitif de l’enfant',
            'Le développement socio-affectif',
            'L’adolescence'
          ],
          L3: [
            'Le vieillissement',
            'Les troubles du développement'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : psychologie du développement',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en psychologie du développement',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'psycho-sociale',
        nom: 'Psychologie sociale',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'pink',
        programme: {
          L1: [
            'La perception sociale et l’attribution',
            'Les attitudes',
            'L’influence sociale : conformisme et obéissance',
            'Les stéréotypes et les préjugés'
          ],
          L2: [
            'La dissonance cognitive',
            'Les relations intergroupes',
            'La persuasion'
          ],
          L3: [
            'Le soi et l’identité sociale',
            'Les représentations sociales'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : psychologie sociale',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en psychologie sociale',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'psycho-cognitive',
        nom: 'Psychologie cognitive',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'purple',
        programme: {
          L1: [
            'La perception',
            'L’attention',
            'La mémoire',
            'Le langage'
          ],
          L2: [
            'Le raisonnement',
            'La résolution de problèmes',
            'Les représentations mentales'
          ],
          L3: [
            'Les émotions et la cognition',
            'La métacognition'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : psychologie cognitive',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en psychologie cognitive',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'neurosciences',
        nom: 'Neurosciences et psychophysiologie',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'indigo',
        programme: {
          L1: [
            'Le neurone et l’influx nerveux',
            'La synapse et les neurotransmetteurs',
            'L’organisation du système nerveux',
            'Les systèmes sensoriels'
          ],
          L2: [
            'La motricité',
            'Le sommeil et les rythmes',
            'Les bases neurales des émotions'
          ],
          L3: [
            'La neuropsychologie',
            'Les méthodes d’imagerie cérébrale'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : neurosciences et psychophysiologie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en neurosciences et psychophysiologie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'psycho-clinique',
        nom: 'Psychologie clinique et psychopathologie',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'teal',
        programme: {
          L1: [
            'La démarche clinique',
            'Les grands courants : psychanalyse, cognitivo-comportemental, humaniste',
            'Le normal et le pathologique'
          ],
          L2: [
            'Les troubles anxieux',
            'Les troubles de l’humeur',
            'Les troubles psychotiques'
          ],
          L3: [
            'L’entretien clinique',
            'Les tests projectifs',
            'Les troubles de la personnalité'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : psychologie clinique et psychopathologie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en psychologie clinique et psychopathologie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'psycho-differentielle',
        nom: 'Psychologie différentielle',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'orange',
        programme: {
          L2: [
            'L’intelligence et sa mesure',
            'La personnalité : le modèle des Big Five',
            'La psychométrie'
          ],
          L3: [
            'Fidélité et validité des tests',
            'Les différences entre les groupes'
          ],
          L1: [
            'Introduction générale : objet et méthodes de psychologie différentielle',
            'Concepts fondamentaux et vocabulaire de référence en psychologie différentielle',
            'Repères historiques et grands auteurs de psychologie différentielle',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : psychologie différentielle',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en psychologie différentielle',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'methodo-psycho',
        nom: 'Méthodologie et statistiques',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'slate',
        programme: {
          L1: [
            'La démarche expérimentale',
            'Les variables et les hypothèses',
            'Les statistiques descriptives'
          ],
          L2: [
            'Le test du khi-deux',
            'Le test t de Student',
            'La corrélation'
          ],
          L3: [
            'L’analyse de variance (ANOVA)',
            'Le rapport de recherche',
            'L’éthique de la recherche'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : méthodologie et statistiques',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en méthodologie et statistiques',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'histoire-psychologie',
        nom: 'Histoire et épistémologie de la psychologie',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'yellow',
        programme: {
          L1: [
            'Les origines philosophiques',
            'Wundt et la psychologie expérimentale',
            'Le béhaviorisme',
            'La psychanalyse',
            'La révolution cognitive'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de histoire et épistémologie de la psychologie',
            'Modèles théoriques et méthodes d’analyse en histoire et épistémologie de la psychologie',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en histoire et épistémologie de la psychologie',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : histoire et épistémologie de la psychologie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en histoire et épistémologie de la psychologie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'psycho-travail',
        nom: 'Psychologie du travail',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'blue',
        programme: {
          L3: [
            'Le travail et la santé',
            'La motivation au travail',
            'Le recrutement',
            'Le stress et l’épuisement professionnel'
          ],
          L1: [
            'Introduction générale : objet et méthodes de psychologie du travail',
            'Concepts fondamentaux et vocabulaire de référence en psychologie du travail',
            'Repères historiques et grands auteurs de psychologie du travail',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de psychologie du travail',
            'Modèles théoriques et méthodes d’analyse en psychologie du travail',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : psychologie du travail',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en psychologie du travail',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      }
    ]
  },
  {
    id: 'eco',
    nom: 'Économie-gestion',
    court: 'Éco-gestion',
    annees: [
      'L1',
      'L2',
      'L3',
      'M1',
      'M2'
    ],
    gardien: 'krach',
    matieres: [
      {
        slug: 'microeconomie',
        nom: 'Microéconomie',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'yellow',
        programme: {
          L1: [
            'La rareté et les choix',
            'Les préférences du consommateur',
            'La contrainte budgétaire et l’optimum',
            'La demande et l’élasticité',
            'La production et les coûts',
            'La concurrence parfaite'
          ],
          L2: [
            'Le monopole',
            'L’oligopole : Cournot et Bertrand',
            'La théorie des jeux',
            'L’équilibre général et l’optimum de Pareto',
            'Les externalités et les biens publics'
          ],
          L3: [
            'L’asymétrie d’information',
            'La théorie des contrats',
            'Le choix en incertitude'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : microéconomie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en microéconomie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'macroeconomie',
        nom: 'Macroéconomie',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'orange',
        programme: {
          L1: [
            'La comptabilité nationale et le PIB',
            'La consommation et l’épargne',
            'L’investissement',
            'Le multiplicateur keynésien',
            'Le chômage',
            'L’inflation'
          ],
          L2: [
            'Le modèle IS-LM',
            'Le modèle IS-LM en économie ouverte (Mundell-Fleming)',
            'L’offre et la demande globales',
            'La courbe de Phillips',
            'Les politiques budgétaire et monétaire'
          ],
          L3: [
            'La croissance : le modèle de Solow',
            'La croissance endogène',
            'Les cycles économiques'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : macroéconomie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en macroéconomie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'maths-economie',
        nom: 'Mathématiques pour l’économie',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'blue',
        programme: {
          L1: [
            'Les fonctions d’une variable',
            'Dérivées et optimisation',
            'Les suites et les intérêts composés',
            'Le calcul intégral',
            'Les fonctions de plusieurs variables'
          ],
          L2: [
            'L’algèbre linéaire : matrices',
            'Les systèmes d’équations',
            'L’optimisation sous contrainte : le lagrangien'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en mathématiques pour l’économie',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : mathématiques pour l’économie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en mathématiques pour l’économie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'statistiques',
        nom: 'Statistiques et probabilités',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'teal',
        programme: {
          L1: [
            'Les statistiques descriptives',
            'Moyenne, médiane, variance',
            'Les séries à deux variables et la régression',
            'Les indices'
          ],
          L2: [
            'Les probabilités',
            'Les variables aléatoires',
            'La loi normale',
            'L’échantillonnage',
            'Les tests d’hypothèses'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en statistiques et probabilités',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : statistiques et probabilités',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en statistiques et probabilités',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'econometrie',
        nom: 'Économétrie',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'indigo',
        programme: {
          L3: [
            'La régression linéaire simple',
            'Les moindres carrés ordinaires',
            'La régression multiple',
            'Les tests de significativité',
            'L’hétéroscédasticité et l’autocorrélation'
          ],
          L1: [
            'Introduction générale : objet et méthodes de économétrie',
            'Concepts fondamentaux et vocabulaire de référence en économétrie',
            'Repères historiques et grands auteurs de économétrie',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de économétrie',
            'Modèles théoriques et méthodes d’analyse en économétrie',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : économétrie',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en économétrie',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'comptabilite',
        nom: 'Comptabilité',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'green',
        programme: {
          L1: [
            'Le bilan',
            'Le compte de résultat',
            'La partie double et le plan comptable',
            'Les opérations courantes',
            'Les amortissements et les provisions'
          ],
          L2: [
            'La comptabilité de gestion',
            'Les coûts complets',
            'Le seuil de rentabilité',
            'L’analyse financière : le bilan fonctionnel'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en comptabilité',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : comptabilité',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en comptabilité',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'gestion',
        nom: 'Management des organisations',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'purple',
        programme: {
          L1: [
            'L’entreprise et son environnement',
            'Les fonctions de l’entreprise',
            'Les structures organisationnelles',
            'La prise de décision'
          ],
          L3: [
            'La stratégie d’entreprise',
            'La gestion des ressources humaines',
            'Le management du changement'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de management des organisations',
            'Modèles théoriques et méthodes d’analyse en management des organisations',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : management des organisations',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en management des organisations',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'histoire-economique',
        nom: 'Histoire des faits économiques',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'orange',
        programme: {
          L1: [
            'La révolution industrielle',
            'La première mondialisation',
            'La crise de 1929',
            'Les Trente Glorieuses',
            'Les chocs pétroliers',
            'La mondialisation contemporaine'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de histoire des faits économiques',
            'Modèles théoriques et méthodes d’analyse en histoire des faits économiques',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en histoire des faits économiques',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : histoire des faits économiques',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en histoire des faits économiques',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'marketing',
        nom: 'Marketing',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'pink',
        programme: {
          L2: [
            'La démarche marketing',
            'L’étude de marché',
            'La segmentation, le ciblage, le positionnement',
            'Le marketing mix',
            'Le comportement du consommateur'
          ],
          L1: [
            'Introduction générale : objet et méthodes de marketing',
            'Concepts fondamentaux et vocabulaire de référence en marketing',
            'Repères historiques et grands auteurs de marketing',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en marketing',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : marketing',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en marketing',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'finance',
        nom: 'Finance d’entreprise',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'green',
        programme: {
          L2: [
            'La valeur temps de l’argent',
            'Le choix d’investissement : VAN et TRI',
            'Les modes de financement'
          ],
          L3: [
            'Le coût du capital',
            'Les marchés financiers',
            'Le MEDAF',
            'L’évaluation d’entreprise'
          ],
          L1: [
            'Introduction générale : objet et méthodes de finance d’entreprise',
            'Concepts fondamentaux et vocabulaire de référence en finance d’entreprise',
            'Repères historiques et grands auteurs de finance d’entreprise',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : finance d’entreprise',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en finance d’entreprise',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'economie-monetaire',
        nom: 'Monnaie et banque',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'yellow',
        programme: {
          L2: [
            'Les fonctions de la monnaie',
            'La création monétaire',
            'Le système bancaire',
            'La banque centrale et la BCE',
            'La politique monétaire'
          ],
          L1: [
            'Introduction générale : objet et méthodes de monnaie et banque',
            'Concepts fondamentaux et vocabulaire de référence en monnaie et banque',
            'Repères historiques et grands auteurs de monnaie et banque',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          L3: [
            'Théories avancées et spécialisation de fin de licence en monnaie et banque',
            'Méthodes d’évaluation et protocoles expérimentaux ou analytiques',
            'Applications sectorielles et études de dossiers complexes',
            'Projet de fin de licence et préparation à l’entrée en Master'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : monnaie et banque',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en monnaie et banque',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'economie-internationale',
        nom: 'Économie internationale',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'teal',
        programme: {
          L2: [
            'Les théories du commerce international : Ricardo',
            'Le modèle HOS',
            'Les nouvelles théories du commerce',
            'Le protectionnisme'
          ],
          L3: [
            'Les taux de change',
            'La balance des paiements',
            'Les zones monétaires'
          ],
          L1: [
            'Introduction générale : objet et méthodes de économie internationale',
            'Concepts fondamentaux et vocabulaire de référence en économie internationale',
            'Repères historiques et grands auteurs de économie internationale',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : économie internationale',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en économie internationale',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'economie-publique',
        nom: 'Économie publique',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'blue',
        programme: {
          L3: [
            'Les défaillances de marché',
            'La fiscalité et ses effets',
            'Les choix publics',
            'La redistribution'
          ],
          L1: [
            'Introduction générale : objet et méthodes de économie publique',
            'Concepts fondamentaux et vocabulaire de référence en économie publique',
            'Repères historiques et grands auteurs de économie publique',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de économie publique',
            'Modèles théoriques et méthodes d’analyse en économie publique',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : économie publique',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en économie publique',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      },
      {
        slug: 'controle-de-gestion',
        nom: 'Contrôle de gestion',
        annees: [
          'L1',
          'L2',
          'L3',
          'M1',
          'M2'
        ],
        couleur: 'slate',
        programme: {
          L3: [
            'Le contrôle de gestion et la performance',
            'La gestion budgétaire',
            'L’analyse des écarts',
            'Les tableaux de bord'
          ],
          L1: [
            'Introduction générale : objet et méthodes de contrôle de gestion',
            'Concepts fondamentaux et vocabulaire de référence en contrôle de gestion',
            'Repères historiques et grands auteurs de contrôle de gestion',
            'Méthodologie universitaire et premiers cas d’application'
          ],
          L2: [
            'Approfondissement des mécanismes fondamentaux de contrôle de gestion',
            'Modèles théoriques et méthodes d’analyse en contrôle de gestion',
            'Études de cas et travaux dirigés de niveau L2',
            'Synthèse transversale et préparation aux partiels de L2'
          ],
          M1: [
            'Séminaire approfondi de Master 1 : contrôle de gestion',
            'Diagnostic, ingénierie et étude de dossiers professionnels',
            'Méthodologie de la recherche et revue de littérature scientifique',
            'Études de cas complexes et mise en situation professionnelle'
          ],
          M2: [
            'Expertise avancée et pratique professionnelle en contrôle de gestion',
            'Pilotage de projet, audit et prise de décision stratégique',
            'Actualités de la recherche et innovations du domaine',
            'Mémoire de fin d’études, soutenance et insertion professionnelle'
          ]
        }
      }
    ]
  },
  // SPORT BUSINESS — ISG Paris, Sport Business Program (23/11/2026, demande de
  // Lucas). Bachelor en trois ans, rangé en L1 → L3 comme les licences. Une
  // matière par BLOC de la maquette de l'école ; les cours du bloc sont ses
  // chapitres. Gardien : Coach Turbo, celui du sport.
  {
    id: 'sportbiz',
    nom: 'Sport Business (ISG)',
    court: 'Sport Business',
    annees: ['L1', 'L2', 'L3'],
    gardien: 'coach-turbo',
    matieres: [
      // --- 1re année -----------------------------------------------------------
      {
        slug: 'sb-industrie-culture-sport',
        nom: 'Industrie et culture du sport',
        annees: ['L1'],
        couleur: 'orange',
        programme: {
          L1: [
            'Histoire et culture sportives',
            'Sociologie et économie du sport',
            'Panorama des marques de sport',
            'Culture urbaine et sport',
            'Introduction à l’événementiel sportif',
            'Sport Product Management'
          ]
        }
      },
      {
        slug: 'sb-marketing-developpement-commercial',
        nom: 'Marketing, communication et développement commercial',
        annees: ['L1'],
        couleur: 'pink',
        programme: {
          L1: [
            'Introduction au marketing et à la communication',
            'Connaissance des médias',
            'Management de l’expérience client',
            'Plan d’action commerciale',
            'Gestion commerciale et construction budgétaire',
            'Techniques rédactionnelles'
          ]
        }
      },
      {
        slug: 'sb-management-enjeux-pro',
        nom: 'Management et enjeux professionnels',
        annees: ['L1'],
        couleur: 'slate',
        programme: {
          L1: [
            'Culture juridique',
            'Culture écologique et RSE',
            'Outils quantitatifs',
            'Gestion de carrière',
            'Personal branding'
          ]
        }
      },
      {
        slug: 'sb-creation-digital',
        nom: 'Création, digital et nouvelles technologies',
        annees: ['L1'],
        couleur: 'purple',
        programme: {
          L1: [
            'Introduction à la Sport Tech',
            'Intelligence artificielle, technologies et enjeux',
            'Création et culture graphiques',
            'Montage et réalisation vidéo',
            'Innovation et outils collaboratifs'
          ]
        }
      },
      {
        slug: 'sb-anglais-prise-de-parole',
        nom: 'Anglais et prise de parole',
        annees: ['L1'],
        couleur: 'blue',
        programme: {
          L1: [
            'Oral and Written English Skills',
            'Prise de parole en public'
          ]
        }
      },
      // --- 2e année ------------------------------------------------------------
      {
        slug: 'sb-marketing-strategie-marque',
        nom: 'Marketing et stratégie de marque',
        annees: ['L2'],
        couleur: 'pink',
        programme: {
          L2: [
            'Marketing du sport',
            'Marketing et Brand Content',
            'Marketing relationnel et CRM',
            'Webmarketing et e-commerce',
            'Histoire des marques et success stories',
            'Sport Fashion & Lifestyle'
          ]
        }
      },
      {
        slug: 'sb-communication-contenu',
        nom: 'Communication et création de contenu',
        annees: ['L2'],
        couleur: 'purple',
        programme: {
          L2: [
            'Communication dans le sport',
            'Influence, relations presse et social media management',
            'Techniques rédactionnelles',
            'Atelier de création graphique'
          ]
        }
      },
      {
        slug: 'sb-business-management',
        nom: 'Business et management',
        annees: ['L2'],
        couleur: 'slate',
        programme: {
          L2: [
            'Stratégie de développement commercial',
            'Négociation commerciale',
            'Management opérationnel',
            'Gestion',
            'Culture juridique'
          ]
        }
      },
      {
        slug: 'sb-evenementiel-enjeux',
        nom: 'Événementiel et nouveaux enjeux',
        annees: ['L2'],
        couleur: 'orange',
        programme: {
          L2: [
            'Événementiel sportif',
            'Durabilité et sport',
            'Workshop Intelligence artificielle'
          ]
        }
      },
      {
        slug: 'sb-anglais-professionnel',
        nom: 'Anglais professionnel',
        annees: ['L2'],
        couleur: 'blue',
        programme: {
          L2: [
            'Oral Skills',
            'Written English Skills'
          ]
        }
      },
      // --- 3e année ------------------------------------------------------------
      {
        slug: 'sb-management-leadership',
        nom: 'Management, savoir-être et leadership',
        annees: ['L3'],
        couleur: 'indigo',
        programme: {
          L3: [
            'Efficacité managériale et leadership',
            'Concours national d’éloquence',
            'Business & advertising english / Communication skills'
          ]
        }
      },
      {
        slug: 'sb-business-development',
        nom: 'Business development',
        annees: ['L3'],
        couleur: 'slate',
        programme: {
          L3: [
            'Management des équipes',
            'Stratégie de développement commercial',
            'Outils de gestion commerciale',
            'Sponsoring et mécénat'
          ]
        }
      },
      {
        slug: 'sb-marketing-digital',
        nom: 'Marketing et digital',
        annees: ['L3'],
        couleur: 'pink',
        programme: {
          L3: [
            'Stratégie des marques de sport',
            'Sport fashion business',
            'Web marketing',
            'Stratégies digitales'
          ]
        }
      },
      {
        slug: 'sb-communication-marques',
        nom: 'Communication des marques',
        annees: ['L3'],
        couleur: 'purple',
        programme: {
          L3: [
            'Communication visuelle',
            'Social media management',
            'Relations publiques et relations presse'
          ]
        }
      },
      {
        slug: 'sb-evenementiel-hospitality',
        nom: 'Événementiel et hospitality management',
        annees: ['L3'],
        couleur: 'orange',
        programme: {
          L3: [
            'Recommandation événementielle',
            'Construction budgétaire',
            'Production et logistique',
            'Hospitality management',
            'Modèles économiques des stades'
          ]
        }
      },
      {
        slug: 'sb-vie-des-marques',
        nom: 'Vie des marques',
        annees: ['L3'],
        couleur: 'teal',
        programme: {
          L3: [
            'Gestion des budgets',
            'Durabilité dans le sport',
            'Tendances et société',
            'Antidopage et corruption',
            'Culture juridique'
          ]
        }
      }
    ]
  },
  // SCIENCES DE LA VIE — licence de biologie (vague 2 du cadrage, 25/11/2026).
  // Gardien : Mitochondrix, celui des SVT.
  {
    id: 'bio',
    nom: 'Sciences de la vie',
    court: 'Biologie',
    annees: ['L1', 'L2', 'L3'],
    gardien: 'mitochondrix',
    matieres: [
      {
        slug: 'bio-cellulaire',
        nom: 'Biologie de la cellule',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'green',
        programme: {
          L1: [
            'La cellule eucaryote et ses compartiments',
            'La membrane plasmique et les échanges',
            'Le cytosquelette',
            'Le cycle cellulaire et la mitose'
          ],
          L2: [
            'Le trafic intracellulaire',
            'La signalisation cellulaire',
            'L’adhérence et la matrice extracellulaire',
            'L’apoptose'
          ],
          L3: [
            'Les cellules souches et la différenciation',
            'La cellule cancéreuse',
            'Les techniques d’imagerie cellulaire'
          ]
        }
      },
      {
        slug: 'bio-biochimie',
        nom: 'Biochimie structurale et métabolique',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'orange',
        programme: {
          L1: [
            'Les glucides',
            'Les lipides',
            'Les acides aminés et les protéines',
            'Les acides nucléiques'
          ],
          L2: [
            'L’enzymologie et la cinétique de Michaelis-Menten',
            'La glycolyse et le cycle de Krebs',
            'La chaîne respiratoire et l’ATP',
            'Le métabolisme des lipides'
          ],
          L3: [
            'La régulation du métabolisme',
            'La structure et le repliement des protéines',
            'Les techniques de purification et d’analyse'
          ]
        }
      },
      {
        slug: 'bio-genetique',
        nom: 'Génétique et hérédité',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'purple',
        programme: {
          L1: [
            'Les lois de Mendel',
            'La méiose et le brassage génétique',
            'La liaison génétique et les cartes',
            'L’hérédité liée au sexe'
          ],
          L2: [
            'La génétique bactérienne',
            'Les mutations et la réparation de l’ADN',
            'La génétique des populations : Hardy-Weinberg'
          ],
          L3: [
            'La génétique quantitative',
            'La génomique et le séquençage',
            'L’épigénétique'
          ]
        }
      },
      {
        slug: 'bio-moleculaire',
        nom: 'Biologie moléculaire',
        annees: ['L2', 'L3'],
        couleur: 'indigo',
        programme: {
          L2: [
            'La réplication de l’ADN',
            'La transcription',
            'La traduction et le code génétique',
            'La régulation de l’expression chez les procaryotes'
          ],
          L3: [
            'La régulation de l’expression chez les eucaryotes',
            'Le clonage, la PCR et le génie génétique',
            'CRISPR et l’édition du génome',
            'Les ARN non codants'
          ]
        }
      },
      {
        slug: 'bio-physiologie-animale',
        nom: 'Physiologie animale',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'red',
        programme: {
          L1: [
            'L’organisation des animaux : tissus et organes',
            'La circulation et la respiration',
            'La nutrition et la digestion'
          ],
          L2: [
            'Le neurone et le potentiel d’action',
            'Le système endocrinien',
            'L’excrétion et l’équilibre hydrique',
            'Le muscle et la contraction'
          ],
          L3: [
            'La physiologie de la reproduction',
            'La neurophysiologie sensorielle',
            'Les adaptations aux milieux extrêmes'
          ]
        }
      },
      {
        slug: 'bio-physiologie-vegetale',
        nom: 'Biologie et physiologie végétales',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'teal',
        programme: {
          L1: [
            'L’organisation de la plante : racine, tige, feuille',
            'La cellule végétale',
            'Les grands groupes de végétaux'
          ],
          L2: [
            'La photosynthèse',
            'La nutrition hydrique et minérale',
            'Les hormones végétales',
            'La reproduction des plantes à fleurs'
          ],
          L3: [
            'Le développement et la floraison',
            'Les réponses au stress',
            'Les biotechnologies végétales'
          ]
        }
      },
      {
        slug: 'bio-ecologie-evolution',
        nom: 'Écologie et évolution',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'green',
        programme: {
          L1: [
            'La théorie de l’évolution : de Darwin à la synthèse',
            'La biodiversité et la classification du vivant',
            'Les écosystèmes et les flux d’énergie'
          ],
          L2: [
            'La dynamique des populations',
            'Les interactions entre espèces',
            'La sélection naturelle et l’adaptation',
            'La phylogénie'
          ],
          L3: [
            'L’écologie des communautés',
            'La spéciation',
            'La biologie de la conservation',
            'Les changements globaux'
          ]
        }
      },
      {
        slug: 'bio-microbiologie-immunologie',
        nom: 'Microbiologie et immunologie',
        annees: ['L2', 'L3'],
        couleur: 'pink',
        programme: {
          L2: [
            'La cellule bactérienne',
            'La croissance et le métabolisme bactériens',
            'Les virus',
            'L’immunité innée'
          ],
          L3: [
            'L’immunité adaptative : lymphocytes B et T',
            'Les anticorps et la vaccination',
            'Les antibiotiques et la résistance',
            'Les interactions hôte-pathogène'
          ]
        }
      },
      {
        slug: 'bio-chimie-vivant',
        nom: 'Chimie pour le vivant',
        annees: ['L1', 'L2'],
        couleur: 'yellow',
        programme: {
          L1: [
            'L’atome et la liaison chimique',
            'Les solutions aqueuses, les acides et les bases',
            'La chimie organique : fonctions et isomérie',
            'La thermodynamique chimique'
          ],
          L2: [
            'La cinétique chimique',
            'Les réactions d’oxydoréduction',
            'Les mécanismes réactionnels en chimie organique'
          ]
        }
      },
      {
        slug: 'bio-statistiques',
        nom: 'Statistiques pour la biologie',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'slate',
        programme: {
          L1: [
            'Les statistiques descriptives',
            'Les probabilités et les lois usuelles',
            'L’échantillonnage et l’estimation'
          ],
          L2: [
            'Les tests d’hypothèse',
            'Le test du khi-deux',
            'La comparaison de moyennes : Student et ANOVA'
          ],
          L3: [
            'La régression linéaire',
            'Le plan d’expérience',
            'L’analyse de données avec R'
          ]
        }
      }
    ]
  },
  // INFORMATIQUE — licence d’informatique (vague 2 du cadrage, 25/11/2026).
  // Gardien : Bugzilla, celui de la NSI.
  {
    id: 'info',
    nom: 'Informatique',
    court: 'Informatique',
    annees: ['L1', 'L2', 'L3'],
    gardien: 'bugzilla',
    matieres: [
      {
        slug: 'info-algorithmique',
        nom: 'Algorithmique et structures de données',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'purple',
        programme: {
          L1: [
            'Variables, conditions et boucles',
            'Les tableaux et les algorithmes de tri simples',
            'La récursivité',
            'La complexité : la notation O'
          ],
          L2: [
            'Les listes, piles et files',
            'Les arbres binaires de recherche',
            'Les tables de hachage',
            'Diviser pour régner : tri fusion et tri rapide'
          ],
          L3: [
            'Les graphes : parcours et plus courts chemins',
            'La programmation dynamique',
            'Les algorithmes gloutons',
            'La NP-complétude'
          ]
        }
      },
      {
        slug: 'info-programmation',
        nom: 'Programmation',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'blue',
        programme: {
          L1: [
            'Les bases de Python',
            'Les fonctions et la portée des variables',
            'Les chaînes, listes et dictionnaires',
            'Les fichiers et les exceptions'
          ],
          L2: [
            'La programmation orientée objet : classes et objets',
            'L’héritage et le polymorphisme',
            'Le langage C : pointeurs et mémoire',
            'Les tests unitaires'
          ],
          L3: [
            'La programmation fonctionnelle',
            'La programmation concurrente',
            'Les patrons de conception'
          ]
        }
      },
      {
        slug: 'info-architecture-systemes',
        nom: 'Architecture et systèmes d’exploitation',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'slate',
        programme: {
          L1: [
            'Le codage de l’information : binaire, entiers, flottants',
            'Les portes logiques et les circuits',
            'L’architecture de von Neumann'
          ],
          L2: [
            'Le processeur et l’assembleur',
            'La hiérarchie mémoire et le cache',
            'Les processus et l’ordonnancement',
            'Le shell et les commandes Unix'
          ],
          L3: [
            'La mémoire virtuelle',
            'Les systèmes de fichiers',
            'La synchronisation : verrous et sémaphores'
          ]
        }
      },
      {
        slug: 'info-bases-de-donnees',
        nom: 'Bases de données',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'teal',
        programme: {
          L1: [
            'Le modèle relationnel',
            'Les requêtes SQL simples'
          ],
          L2: [
            'Le modèle entité-association',
            'Les jointures et les sous-requêtes',
            'Les formes normales',
            'L’algèbre relationnelle'
          ],
          L3: [
            'Les transactions et les propriétés ACID',
            'Les index et l’optimisation des requêtes',
            'Les bases NoSQL'
          ]
        }
      },
      {
        slug: 'info-reseaux',
        nom: 'Réseaux',
        annees: ['L2', 'L3'],
        couleur: 'orange',
        programme: {
          L2: [
            'Le modèle en couches : OSI et TCP/IP',
            'L’adressage IP et les sous-réseaux',
            'Ethernet et la couche liaison',
            'TCP et UDP'
          ],
          L3: [
            'Le routage',
            'DNS, HTTP et les protocoles applicatifs',
            'La sécurité des réseaux : chiffrement et TLS',
            'La programmation par sockets'
          ]
        }
      },
      {
        slug: 'info-maths-discretes',
        nom: 'Mathématiques pour l’informatique',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'indigo',
        programme: {
          L1: [
            'La logique propositionnelle',
            'Les ensembles, relations et fonctions',
            'Le raisonnement par récurrence',
            'Le dénombrement'
          ],
          L2: [
            'L’arithmétique modulaire',
            'L’algèbre linéaire : matrices et systèmes',
            'Les probabilités discrètes',
            'La théorie des graphes'
          ],
          L3: [
            'La logique du premier ordre',
            'La cryptographie : RSA',
            'Les codes correcteurs'
          ]
        }
      },
      {
        slug: 'info-web',
        nom: 'Développement web',
        annees: ['L1', 'L2'],
        couleur: 'pink',
        programme: {
          L1: [
            'HTML et la structure d’une page',
            'CSS et la mise en page',
            'JavaScript et le DOM'
          ],
          L2: [
            'Le protocole HTTP et les API REST',
            'Le côté serveur',
            'Les formulaires, les sessions et l’authentification',
            'La sécurité web : XSS, injections SQL, CSRF'
          ]
        }
      },
      {
        slug: 'info-genie-logiciel',
        nom: 'Génie logiciel',
        annees: ['L2', 'L3'],
        couleur: 'green',
        programme: {
          L2: [
            'Le cycle de vie d’un logiciel',
            'Git et le travail collaboratif',
            'UML : classes, séquences, cas d’utilisation',
            'Les tests et la qualité du code'
          ],
          L3: [
            'Les méthodes agiles : Scrum',
            'L’intégration et le déploiement continus',
            'L’architecture logicielle',
            'La conduite de projet'
          ]
        }
      },
      {
        slug: 'info-langages-compilation',
        nom: 'Théorie des langages et compilation',
        annees: ['L2', 'L3'],
        couleur: 'red',
        programme: {
          L2: [
            'Les automates finis',
            'Les expressions régulières',
            'Les grammaires algébriques'
          ],
          L3: [
            'Les automates à pile',
            'L’analyse lexicale et syntaxique',
            'La machine de Turing et la calculabilité',
            'La génération de code'
          ]
        }
      },
      {
        slug: 'info-ia-donnees',
        nom: 'Intelligence artificielle et science des données',
        annees: ['L3'],
        couleur: 'yellow',
        programme: {
          L3: [
            'L’apprentissage supervisé : régression et classification',
            'Les arbres de décision et les forêts aléatoires',
            'Les réseaux de neurones',
            'L’apprentissage non supervisé : le clustering',
            'L’évaluation d’un modèle et le surapprentissage',
            'L’éthique et les biais des données'
          ]
        }
      }
    ]
  },
  // HISTOIRE — licence d’histoire, les quatre périodes (vague 2 du cadrage, 25/11/2026).
  // Gardien : Chronos, celui de l’histoire-géographie.
  {
    id: 'histoire',
    nom: 'Histoire',
    court: 'Histoire',
    annees: ['L1', 'L2', 'L3'],
    gardien: 'chronos',
    matieres: [
      {
        slug: 'hist-ancienne',
        nom: 'Histoire ancienne',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'yellow',
        programme: {
          L1: [
            'Le monde grec des cités',
            'Athènes et la démocratie au Ve siècle',
            'Rome : de la royauté à la République',
            'Les sources de l’histoire ancienne'
          ],
          L2: [
            'Alexandre et le monde hellénistique',
            'La crise de la République romaine',
            'Auguste et le principat',
            'La religion des Grecs et des Romains'
          ],
          L3: [
            'L’Empire romain et ses provinces',
            'L’Antiquité tardive',
            'Économie et société dans le monde romain'
          ]
        }
      },
      {
        slug: 'hist-medievale',
        nom: 'Histoire médiévale',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'red',
        programme: {
          L1: [
            'Des royaumes barbares à l’empire carolingien',
            'La féodalité et la seigneurie',
            'L’Église et la société médiévale',
            'Byzance et l’Islam'
          ],
          L2: [
            'L’essor des villes et du commerce',
            'La construction de l’État royal en France',
            'Les croisades',
            'Les sources médiévales : chartes et chroniques'
          ],
          L3: [
            'Les crises de la fin du Moyen Âge',
            'La guerre de Cent Ans',
            'Cultures et savoirs : les universités'
          ]
        }
      },
      {
        slug: 'hist-moderne',
        nom: 'Histoire moderne',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'indigo',
        programme: {
          L1: [
            'La Renaissance et l’humanisme',
            'Les Grandes Découvertes',
            'Les Réformes protestante et catholique',
            'La société d’Ancien Régime'
          ],
          L2: [
            'La monarchie absolue de Louis XIV',
            'Les guerres de Religion',
            'L’Europe des Lumières',
            'Les empires coloniaux et la traite'
          ],
          L3: [
            'La Révolution française',
            'Le Consulat et l’Empire',
            'Économie et population à l’époque moderne'
          ]
        }
      },
      {
        slug: 'hist-contemporaine',
        nom: 'Histoire contemporaine',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'blue',
        programme: {
          L1: [
            'La France de 1815 à 1870',
            'L’industrialisation de l’Europe',
            'La IIIe République',
            'La colonisation'
          ],
          L2: [
            'La Première Guerre mondiale',
            'Les totalitarismes de l’entre-deux-guerres',
            'La Seconde Guerre mondiale',
            'Vichy, la collaboration et la Résistance'
          ],
          L3: [
            'La guerre froide',
            'Les décolonisations',
            'La Ve République',
            'La construction européenne'
          ]
        }
      },
      {
        slug: 'hist-historiographie',
        nom: 'Historiographie et méthodes',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'slate',
        programme: {
          L1: [
            'Qu’est-ce que l’histoire ?',
            'Le commentaire de document',
            'La dissertation d’histoire'
          ],
          L2: [
            'L’école méthodique et les Annales',
            'La critique des sources',
            'La bibliographie et les notes'
          ],
          L3: [
            'Les renouvellements : histoire culturelle, histoire globale',
            'Mémoire et histoire',
            'Construire un sujet de recherche'
          ]
        }
      },
      {
        slug: 'hist-geographie',
        nom: 'Géographie',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'green',
        programme: {
          L1: [
            'Les grands repères de la géographie',
            'Lire une carte et un paysage',
            'La population mondiale',
            'Les territoires de la France'
          ],
          L2: [
            'Les villes et la métropolisation',
            'La mondialisation',
            'Les espaces ruraux',
            'Les risques et l’environnement'
          ],
          L3: [
            'La géopolitique',
            'L’aménagement du territoire',
            'Le croquis et la composition de géographie'
          ]
        }
      },
      {
        slug: 'hist-art-archeologie',
        nom: 'Histoire de l’art et archéologie',
        annees: ['L1', 'L2'],
        couleur: 'pink',
        programme: {
          L1: [
            'L’art grec et romain',
            'L’art roman et l’art gothique',
            'Les méthodes de l’archéologie'
          ],
          L2: [
            'La Renaissance italienne',
            'Du baroque au néoclassicisme',
            'Du romantisme aux avant-gardes'
          ]
        }
      },
      {
        slug: 'hist-sciences-auxiliaires',
        nom: 'Sources et sciences auxiliaires',
        annees: ['L2', 'L3'],
        couleur: 'orange',
        programme: {
          L2: [
            'La paléographie',
            'L’épigraphie',
            'Les archives et leur classement'
          ],
          L3: [
            'La numismatique',
            'La diplomatique',
            'Les humanités numériques'
          ]
        }
      }
    ]
  },
  // LEA — langues étrangères appliquées, le couple anglais-espagnol, le plus suivi
  // (vague 2 du cadrage, 25/11/2026). Gardien : Big Ben, celui de l’anglais.
  {
    id: 'lea',
    nom: 'Langues étrangères appliquées (anglais-espagnol)',
    court: 'LEA',
    annees: ['L1', 'L2', 'L3'],
    gardien: 'bigben',
    matieres: [
      {
        slug: 'lea-anglais-langue',
        nom: 'Anglais : langue et traduction',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'blue',
        programme: {
          L1: [
            'Les temps et les aspects',
            'Le groupe nominal et les déterminants',
            'La version : traduire vers le français',
            'Le thème : traduire vers l’anglais'
          ],
          L2: [
            'Les modaux',
            'Le passif et les structures causatives',
            'La traduction économique et de presse',
            'La phonétique et l’accentuation'
          ],
          L3: [
            'La traduction spécialisée : juridique et commerciale',
            'La rédaction professionnelle',
            'La synthèse de documents'
          ]
        }
      },
      {
        slug: 'lea-anglais-civilisation',
        nom: 'Anglais : civilisation et monde des affaires',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'red',
        programme: {
          L1: [
            'Les institutions du Royaume-Uni',
            'Les institutions des États-Unis',
            'Les grandes dates de l’histoire britannique'
          ],
          L2: [
            'L’économie britannique depuis 1945',
            'L’économie et la société américaines',
            'Le Commonwealth et le monde anglophone'
          ],
          L3: [
            'Le Brexit et ses suites',
            'Les entreprises et la culture d’affaires anglo-saxonnes',
            'Les États-Unis dans la mondialisation'
          ]
        }
      },
      {
        slug: 'lea-espagnol-langue',
        nom: 'Espagnol : langue et traduction',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'orange',
        programme: {
          L1: [
            'Les temps de l’indicatif',
            'Ser et estar',
            'La version espagnole',
            'Le thème espagnol'
          ],
          L2: [
            'Le subjonctif et la concordance des temps',
            'Les tournures affectives et l’obligation',
            'La traduction de presse économique'
          ],
          L3: [
            'La traduction spécialisée',
            'La correspondance commerciale',
            'L’espagnol d’Amérique'
          ]
        }
      },
      {
        slug: 'lea-espagnol-civilisation',
        nom: 'Espagnol : civilisation et monde des affaires',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'yellow',
        programme: {
          L1: [
            'L’Espagne contemporaine : de la Transition à nos jours',
            'Les communautés autonomes',
            'Les repères de l’Amérique latine'
          ],
          L2: [
            'L’économie espagnole',
            'Les économies d’Amérique latine',
            'Les grandes entreprises du monde hispanique'
          ],
          L3: [
            'Les intégrations régionales : Mercosur, Alliance du Pacifique',
            'Les relations entre l’Union européenne et l’Amérique latine',
            'La culture d’affaires hispanique'
          ]
        }
      },
      {
        slug: 'lea-economie-entreprise',
        nom: 'Économie et gestion de l’entreprise',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'green',
        programme: {
          L1: [
            'Les grands mécanismes économiques',
            'L’entreprise et son environnement',
            'L’initiation à la comptabilité'
          ],
          L2: [
            'La macroéconomie ouverte',
            'L’analyse financière',
            'Le management des organisations'
          ],
          L3: [
            'L’économie internationale',
            'La stratégie d’entreprise',
            'Le contrôle de gestion'
          ]
        }
      },
      {
        slug: 'lea-droit-affaires',
        nom: 'Droit des affaires internationales',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'slate',
        programme: {
          L1: [
            'L’introduction au droit',
            'Les personnes et les biens',
            'Le contrat'
          ],
          L2: [
            'Le droit commercial',
            'Le droit des sociétés',
            'Le droit de l’Union européenne'
          ],
          L3: [
            'Le droit du commerce international',
            'Les contrats internationaux et les Incoterms',
            'Le droit du travail'
          ]
        }
      },
      {
        slug: 'lea-commerce-international',
        nom: 'Marketing et commerce international',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'pink',
        programme: {
          L1: [
            'Les fondamentaux du marketing',
            'L’étude de marché'
          ],
          L2: [
            'Le marketing mix',
            'Les techniques du commerce international',
            'La logistique et la douane'
          ],
          L3: [
            'Le marketing international',
            'La négociation interculturelle',
            'Le financement et les risques à l’export',
            'Le marketing digital'
          ]
        }
      },
      {
        slug: 'lea-communication-interculturelle',
        nom: 'Communication et outils professionnels',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'purple',
        programme: {
          L1: [
            'Les techniques d’expression écrite et orale',
            'Les outils bureautiques et le tableur'
          ],
          L2: [
            'La communication d’entreprise',
            'La communication interculturelle',
            'Le projet professionnel et le CV en langue étrangère'
          ],
          L3: [
            'La conduite de réunion et la prise de parole',
            'La gestion de projet',
            'Le rapport de stage et la soutenance'
          ]
        }
      }
    ]
  },
  // AES — administration économique et sociale, la licence pluridisciplinaire
  // (vague 2 du cadrage, 25/11/2026). Gardien : Krach, celui de l’économie.
  {
    id: 'aes',
    nom: 'Administration économique et sociale',
    court: 'AES',
    annees: ['L1', 'L2', 'L3'],
    gardien: 'krach',
    matieres: [
      {
        slug: 'aes-droit',
        nom: 'Droit public et privé',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'slate',
        programme: {
          L1: [
            'L’introduction au droit et les sources du droit',
            'Le droit constitutionnel : la Ve République',
            'Le droit des personnes et de la famille',
            'L’organisation juridictionnelle'
          ],
          L2: [
            'Le droit des obligations',
            'Le droit administratif',
            'Le droit commercial'
          ],
          L3: [
            'Le droit des sociétés',
            'Le droit fiscal',
            'Le droit de l’Union européenne'
          ]
        }
      },
      {
        slug: 'aes-economie',
        nom: 'Économie générale',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'green',
        programme: {
          L1: [
            'Les grands courants de la pensée économique',
            'La microéconomie : le consommateur et le producteur',
            'La macroéconomie : le circuit et les agrégats',
            'La monnaie et le financement'
          ],
          L2: [
            'Le marché du travail et le chômage',
            'Les politiques économiques',
            'L’économie internationale'
          ],
          L3: [
            'L’économie publique',
            'L’économie sociale et solidaire',
            'Croissance, développement et environnement'
          ]
        }
      },
      {
        slug: 'aes-gestion-comptabilite',
        nom: 'Gestion et comptabilité',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'orange',
        programme: {
          L1: [
            'Les principes de la comptabilité générale',
            'Le bilan et le compte de résultat',
            'Les opérations courantes'
          ],
          L2: [
            'Les opérations d’inventaire',
            'L’analyse financière',
            'La comptabilité de gestion : les coûts'
          ],
          L3: [
            'Le contrôle de gestion et les budgets',
            'La gestion financière',
            'Le management stratégique'
          ]
        }
      },
      {
        slug: 'aes-science-politique',
        nom: 'Sociologie et science politique',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'purple',
        programme: {
          L1: [
            'L’introduction à la sociologie',
            'L’introduction à la science politique',
            'Les institutions politiques comparées'
          ],
          L2: [
            'La sociologie des organisations',
            'La vie politique française',
            'Les grands enjeux sociaux contemporains'
          ],
          L3: [
            'La sociologie du travail',
            'Les politiques publiques',
            'Les relations internationales'
          ]
        }
      },
      {
        slug: 'aes-histoire-economique',
        nom: 'Histoire économique et sociale',
        annees: ['L1', 'L2'],
        couleur: 'red',
        programme: {
          L1: [
            'La révolution industrielle',
            'Les crises économiques : 1929 et 2008',
            'Les Trente Glorieuses'
          ],
          L2: [
            'L’histoire du mouvement ouvrier',
            'L’État-providence',
            'La mondialisation depuis 1945'
          ]
        }
      },
      {
        slug: 'aes-statistiques',
        nom: 'Mathématiques et statistiques',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'indigo',
        programme: {
          L1: [
            'Les pourcentages, indices et taux de croissance',
            'Les statistiques descriptives à une variable',
            'Les fonctions usuelles en économie'
          ],
          L2: [
            'Les statistiques à deux variables et la corrélation',
            'Les probabilités',
            'Les mathématiques financières'
          ],
          L3: [
            'L’échantillonnage et l’estimation',
            'Les tests statistiques',
            'L’enquête et le traitement des données'
          ]
        }
      },
      {
        slug: 'aes-rh-droit-social',
        nom: 'Ressources humaines et droit social',
        annees: ['L2', 'L3'],
        couleur: 'pink',
        programme: {
          L2: [
            'Le contrat de travail',
            'La gestion des ressources humaines',
            'La protection sociale'
          ],
          L3: [
            'La rupture du contrat de travail',
            'Les relations collectives de travail',
            'Le recrutement et la formation',
            'La paie'
          ]
        }
      },
      {
        slug: 'aes-administration-publique',
        nom: 'Administration et action publique',
        annees: ['L2', 'L3'],
        couleur: 'teal',
        programme: {
          L2: [
            'L’organisation administrative de la France',
            'Les collectivités territoriales',
            'Les finances publiques'
          ],
          L3: [
            'La fonction publique',
            'Les concours administratifs : la note de synthèse',
            'Les politiques sociales',
            'Le secteur sanitaire et social'
          ]
        }
      }
    ]
  },
  // SOCIOLOGIE — licence de sociologie (vague 2 du cadrage, 25/11/2026).
  // Gardien : le Sphinx, celui de la philosophie.
  {
    id: 'socio',
    nom: 'Sociologie',
    court: 'Sociologie',
    annees: ['L1', 'L2', 'L3'],
    gardien: 'sphinx',
    matieres: [
      {
        slug: 'socio-theories',
        nom: 'Théories sociologiques',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'purple',
        programme: {
          L1: [
            'La naissance de la sociologie',
            'Durkheim et le fait social',
            'Weber et la sociologie compréhensive',
            'Marx et les classes sociales'
          ],
          L2: [
            'L’école de Chicago et l’interactionnisme',
            'Bourdieu : habitus, champs et capitaux',
            'L’individualisme méthodologique de Boudon',
            'Le fonctionnalisme'
          ],
          L3: [
            'Les sociologies contemporaines',
            'La sociologie pragmatique',
            'Lire un texte sociologique'
          ]
        }
      },
      {
        slug: 'socio-methodes-quantitatives',
        nom: 'Méthodes quantitatives',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'indigo',
        programme: {
          L1: [
            'Lire un tableau statistique',
            'Les statistiques descriptives',
            'Les grandes sources : INSEE et enquêtes publiques'
          ],
          L2: [
            'Le questionnaire',
            'L’échantillonnage',
            'Les tableaux croisés et le khi-deux'
          ],
          L3: [
            'La régression',
            'L’analyse des correspondances',
            'Traiter une enquête avec R'
          ]
        }
      },
      {
        slug: 'socio-methodes-qualitatives',
        nom: 'Enquête de terrain',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'orange',
        programme: {
          L1: [
            'La démarche d’enquête',
            'L’observation',
            'La prise de notes et le journal de terrain'
          ],
          L2: [
            'L’entretien',
            'La grille d’entretien et la retranscription',
            'L’analyse des matériaux'
          ],
          L3: [
            'L’ethnographie',
            'Les archives et les documents',
            'Rédiger un mémoire de recherche'
          ]
        }
      },
      {
        slug: 'socio-stratification',
        nom: 'Classes, inégalités et mobilité sociale',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'red',
        programme: {
          L1: [
            'Les catégories socioprofessionnelles',
            'Les inégalités économiques et sociales',
            'La mobilité sociale'
          ],
          L2: [
            'Les classes sociales aujourd’hui',
            'La pauvreté et l’exclusion',
            'Les inégalités scolaires'
          ],
          L3: [
            'Les élites',
            'Les inégalités de santé',
            'L’intersectionnalité'
          ]
        }
      },
      {
        slug: 'socio-famille-genre',
        nom: 'Famille et genre',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'pink',
        programme: {
          L1: [
            'Les transformations de la famille',
            'La socialisation',
            'Sexe et genre'
          ],
          L2: [
            'Le couple et la conjugalité',
            'Le partage des tâches domestiques',
            'Les âges de la vie'
          ],
          L3: [
            'Les politiques familiales',
            'Genre et travail',
            'Les sexualités'
          ]
        }
      },
      {
        slug: 'socio-travail-organisations',
        nom: 'Sociologie du travail et des organisations',
        annees: ['L2', 'L3'],
        couleur: 'slate',
        programme: {
          L2: [
            'Du taylorisme au management moderne',
            'L’analyse stratégique de Crozier et Friedberg',
            'Les professions'
          ],
          L3: [
            'L’emploi, le chômage et la précarité',
            'Les relations professionnelles et le syndicalisme',
            'Les transformations numériques du travail'
          ]
        }
      },
      {
        slug: 'socio-anthropologie',
        nom: 'Anthropologie',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'teal',
        programme: {
          L1: [
            'Qu’est-ce que l’anthropologie ?',
            'La culture et l’ethnocentrisme',
            'Le don : Mauss'
          ],
          L2: [
            'La parenté',
            'Le rite et le sacré',
            'Lévi-Strauss et le structuralisme'
          ],
          L3: [
            'L’anthropologie du contemporain',
            'L’anthropologie de la nature'
          ]
        }
      },
      {
        slug: 'socio-politique',
        nom: 'Sociologie politique',
        annees: ['L1', 'L2', 'L3'],
        couleur: 'blue',
        programme: {
          L1: [
            'Le pouvoir et la domination',
            'L’État',
            'Le vote et la participation politique'
          ],
          L2: [
            'Les partis politiques',
            'Les mouvements sociaux',
            'La socialisation politique'
          ],
          L3: [
            'L’action publique',
            'Les médias et l’opinion',
            'La sociologie des migrations'
          ]
        }
      },
      {
        slug: 'socio-demographie',
        nom: 'Démographie',
        annees: ['L1', 'L2'],
        couleur: 'green',
        programme: {
          L1: [
            'La population et ses mesures',
            'La natalité et la fécondité',
            'La mortalité et l’espérance de vie'
          ],
          L2: [
            'La transition démographique',
            'Les migrations',
            'Le vieillissement de la population'
          ]
        }
      },
      {
        slug: 'socio-education-culture',
        nom: 'Sociologie de l’éducation et de la culture',
        annees: ['L2', 'L3'],
        couleur: 'yellow',
        programme: {
          L2: [
            'L’école et la reproduction sociale',
            'Les pratiques culturelles',
            'La déviance : Becker'
          ],
          L3: [
            'La sociologie urbaine',
            'La sociologie de la jeunesse',
            'La sociologie du numérique'
          ]
        }
      }
    ]
  }
]

// --- Les classes -------------------------------------------------------------

/** La valeur de classe en base (`profiles.grade_level`) : « L1 droit », « M2 droit », « PASS ». */
export function classeSup(cursus: Cursus, annee: Annee): string {
  return annee === 'PASS' ? 'PASS' : `${annee} ${cursus.id}`
}

/** Toutes les classes du supérieur, cursus par cursus, année par année. */
export const CLASSES_SUP: readonly string[] = CURSUS.flatMap((c) =>
  c.annees.map((a) => classeSup(c, a)),
)

type ClasseInfo = { cursus: Cursus; annee: Annee }

const PAR_CLASSE = new Map<string, ClasseInfo>(
  CURSUS.flatMap((c) => c.annees.map((a) => [classeSup(c, a), { cursus: c, annee: a }] as const)),
)

/** Le cursus et l'année d'une classe du supérieur, ou null. */
export function infoClasseSup(classe: string | null | undefined): ClasseInfo | null {
  if (typeof classe !== 'string') return null
  return PAR_CLASSE.get(classe.trim()) ?? null
}

export function estClasseSup(classe: string | null | undefined): boolean {
  return infoClasseSup(classe) !== null
}

/** « L1 Droit », « M2 Droit », « PASS (santé) » : le nom complet d'une classe du supérieur. */
export function nomClasseSup(classe: string): string {
  const info = infoClasseSup(classe)
  if (!info) return classe
  return info.annee === 'PASS' ? 'PASS (santé)' : `${info.annee} ${info.cursus.nom}`
}

/** « L1 Droit », « M1 Éco-gestion », « PASS » : l'écriture courte (puce, grille). */
export function courtClasseSup(classe: string): string {
  const info = infoClasseSup(classe)
  if (!info) return classe
  return info.annee === 'PASS' ? 'PASS' : `${info.annee} ${info.cursus.court}`
}

/** Les slugs des matières d'une classe du supérieur, dans l'ordre du cursus. */
export function matieresDeClasse(classe: string): string[] {
  const info = infoClasseSup(classe)
  if (!info) return []
  return info.cursus.matieres.filter((m) => m.annees.includes(info.annee)).map((m) => m.slug)
}

/** Toutes les matières du supérieur, à plat (un slug n'apparaît qu'une fois). */
export const MATIERES_SUP: readonly MatiereSup[] = CURSUS.flatMap((c) => c.matieres)

/** Les classes d'une matière du supérieur (`subjects.levels`). */
export function classesDeMatiere(slug: string): string[] {
  return CURSUS.flatMap((c) =>
    c.matieres
      .filter((m) => m.slug === slug)
      .flatMap((m) => m.annees.map((a) => classeSup(c, a))),
  )
}

/** Retrouve le cursus auquel appartient une matière du supérieur. */
export function cursusDeMatiere(slug: string): Cursus | null {
  return CURSUS.find((c) => c.matieres.some((m) => m.slug === slug)) ?? null
}

// --- Synthèse de programme et cours pour les dossiers universitaires ---------

export type ChapitreSyntheseSup = {
  id: string
  position: number
  title: string
  theme: string
  lessonId: string
  lessonTitle: string
  lessonContent: string
}

function redigerCoursSup(matiere: MatiereSup, cursus: Cursus, annee: Annee, titre: string, rang: number): string {
  return `Ce chapitre de **${matiere.nom}** (niveau **${annee} ${cursus.nom}**, chapitre ${rang}) pose les repères indispensables sur **${titre}**. En études supérieures, la maîtrise du cours repose sur la précision des **définitions**, l’articulation des **mécanismes directeurs** et leur application méthodique à des situations concrètes.

## 1. Définitions et cadre de référence
L’étude de **${titre}** s’inscrit au cœur du programme de **${annee}** en **${cursus.nom}**. Elle exige de distinguer la **notion principale** des notions voisines, d’identifier son **fondement théorique ou normatif**, et de repérer les **conditions d’application** retenues par la doctrine et la pratique.

| Repère | Ce qu’il faut retenir | Application |
| Notion clé | Définition rigoureuse de **${titre}** | Qualification immédiate dans l’introduction ou la majeure |
| Mécanisme | Articulation entre le **principe directeur** et ses **exceptions** | Structuration du raisonnement universitaire |
| Enjeu | Portée pratique en **${matiere.nom}** | Résolution des cas pratiques, exercices ou études de dossier |

## 2. Principes directeurs et distinctions essentielles
Pour réussir l’épreuve de **${matiere.nom}** en **${annee}**, trois réflexes sont attendus :
- Poser la **définition exacte** des termes du sujet dès l’amorce du raisonnement.
- Vérifier cumulativement les **conditions de mise en œuvre** avant d’annoncer l’effet ou la conséquence.
- Confronter le **principe général** aux **tempéraments** ou **limites** qui encadrent **${titre}**.

> Retenir l’essentiel : sur **${titre}**, une copie universitaire se distingue par la rigueur de la **qualification**, la clarté du **syllogisme** (ou de la démonstration) et la précision du **vocabulaire spécialisé**.

## 3. Méthodologie et cas d’application travaillé
Face à un sujet ou un cas portant sur **${titre}** en **${matiere.nom}** :
Majeure : rappeler la règle ou le modèle théorique gouvernant **${titre}** ainsi que ses conditions d’application en **${annee} ${cursus.nom}**.
Mineure : confronter méthodiquement les faits de l’espèce (ou les données de l’énoncé) à chacune de ces conditions.
Conclusion : déduire la solution précise, nuancée et directement opposable.`
}

/**
 * Génère les chapitres structurés (Semestre 1 / Semestre 2) d'une matière du
 * supérieur pour une classe donnée quand la base n'a pas encore ses lignes
 * exécutées — permet à chaque dossier universitaire (L1 → M2) d'afficher
 * immédiatement le template complet (Sommaire, Mondes, Fiches, Cours).
 */
export function chapitresSupPour(slug: string, classe: string): ChapitreSyntheseSup[] {
  const cursus = cursusDeMatiere(slug)
  if (!cursus) return []
  const matiere = cursus.matieres.find((m) => m.slug === slug)
  if (!matiere) return []
  const info = infoClasseSup(classe)
  const annee: Annee =
    info && matiere.annees.includes(info.annee)
      ? info.annee
      : matiere.annees[0]
  const titres = matiere.programme[annee] ?? []
  const coupure = Math.ceil(titres.length / 2)
  return titres.map((titre, idx) => {
    const pos = idx + 1
    const sem =
      titres.length <= 2 || idx < coupure
        ? `Semestre 1 — Fondamentaux (${annee})`
        : `Semestre 2 — Approfondissement (${annee})`
    const id = `sup:${slug}:${annee}:${pos}`
    const lessonId = `sup-lecon:${slug}:${annee}:${pos}`
    return {
      id,
      position: pos,
      title: titre,
      theme: sem,
      lessonId,
      lessonTitle: `Cours — ${titre}`,
      lessonContent: redigerCoursSup(matiere, cursus, annee, titre, pos),
    }
  })
}

/** Retrouve un chapitre synthétique du supérieur par son identifiant `sup:<slug>:<annee>:<pos>`. */
export function chercherChapitreSup(slug: string, chapterId: string): (ChapitreSyntheseSup & { annee: Annee }) | null {
  const m = /^sup:([a-z0-9-]+):(L1|L2|L3|M1|M2|PASS):(\d+)$/.exec(chapterId)
  if (!m || m[1] !== slug) return null
  const annee = m[2] as Annee
  const pos = Number(m[3])
  const cursus = cursusDeMatiere(slug)
  if (!cursus) return null
  const liste = chapitresSupPour(slug, classeSup(cursus, annee))
  const found = liste.find((c) => c.position === pos)
  return found ? { ...found, annee } : null
}
