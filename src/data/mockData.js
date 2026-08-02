/**
 * HexaLead Performance - Mock Data Repository
 * Native French B2B Verticals, Campaigns, Real-Time Leads & Compliance Data
 */

export const INITIAL_VERTICALS = [
  {
    id: 'lld-utilitaires',
    slug: 'location-lld-utilitaires',
    name: 'LLD & Véhicules Utilitaires',
    icon: 'Truck',
    badge: 'Forte Demande',
    cplRange: '45 € - 85 €',
    avgConversionRate: '94.2%',
    description: 'Demandes de location longue durée (LLD / LOA) de fourgons, camionnettes et véhicules de société pour PME/TPE.',
    fields: [
      { name: 'vehicleType', label: 'Type de véhicule souhaité', type: 'select', options: ['Fourgon compact (3-5 m³)', 'Grand Fourgon (10-14 m³)', 'Camion Benne / Châssis', 'Véhicule de Fonction Commercial'] },
      { name: 'fleetSize', label: 'Taille du parc souhaité', type: 'select', options: ['1 véhicule', '2 à 5 véhicules', '6 à 15 véhicules', 'Plus de 15 véhicules'] },
      { name: 'durationMonths', label: 'Durée du contrat', type: 'select', options: ['12 à 24 mois', '36 mois', '48 mois', '60 mois'] },
      { name: 'startDate', label: 'Date de démarrage prévue', type: 'date' }
    ]
  },
  {
    id: 'materiel-industriel',
    slug: 'location-materiel-industriel',
    name: 'Location Matériel BTP & Industriel',
    icon: 'HardHat',
    badge: 'High CPL Tier',
    cplRange: '65 € - 140 €',
    avgConversionRate: '96.8%',
    description: 'Engins de chantier, nacelles, mini-pelles, chariots élévateurs et groupes électrogènes pour professionnels du bâtiment.',
    fields: [
      { name: 'equipmentType', label: 'Type de matériel recherché', type: 'select', options: ['Mini-pelle / Pelleteuse (> 8T)', 'Nacelle élévatrice / Toucan', 'Chariot télescopique / Élévateur', 'Groupe électrogène forte puissance'] },
      { name: 'projectDuration', label: 'Durée d\'utilisation', type: 'select', options: ['1 à 2 semaines', '1 mois à 3 mois', '3 à 6 mois', 'Chantier long (> 6 mois)'] },
      { name: 'operatorRequired', label: 'Chauffeur / Opérateur requis ?', type: 'select', options: ['Non (Location seule)', 'Oui (Avec chauffeur qualifié CACES)'] }
    ]
  },
  {
    id: 'stockage-logistique',
    slug: 'stockage-logistique-b2b',
    name: 'Entreposage & Logistique B2B',
    icon: 'Warehouse',
    badge: 'Volume Entreprise',
    cplRange: '50 € - 110 €',
    avgConversionRate: '92.5%',
    description: 'Recherche de surfaces de stockage sécurisées, stockage de palettes et prestation de fulfillment e-commerce.',
    fields: [
      { name: 'surfaceRequired', label: 'Surface de stockage (m²)', type: 'select', options: ['50 à 200 m²', '200 à 500 m²', '500 à 1 500 m²', 'Plus de 1 500 m² / Plateforme'] },
      { name: 'storageType', label: 'Nature des marchandises', type: 'select', options: ['Stockage Palettes standard', 'Marchandises hors gabarit', 'Température contrôlée / Frigo', 'Fulfillment / Préparation de commandes'] },
      { name: 'preferredRegion', label: 'Zone géographique prioritaire', type: 'select', options: ['Île-de-France (75, 91, 93, 95)', 'Auvergne-Rhône-Alpes (Lyon)', 'Hauts-de-France (Lille)', 'Provence-Alpes-Côte d\'Azur (Marseille)'] }
    ]
  },
  {
    id: 'solaire-photovoltaique-b2b',
    slug: 'autocommation-solaire-b2b',
    name: 'Solaire & Ombragères B2B',
    icon: 'Sun',
    badge: 'Éco-Transition',
    cplRange: '75 € - 160 €',
    avgConversionRate: '91.0%',
    description: 'Projets d\'installation de centrales solaires en toiture industrielle, ombrières de parking et autocommation PME/ETI.',
    fields: [
      { name: 'roofSurface', label: 'Surface de toiture disponible (m²)', type: 'select', options: ['300 à 1 000 m²', '1 000 à 3 000 m²', 'Plus de 3 000 m²'] },
      { name: 'buildingOwnership', label: 'Propriété du bâtiment', type: 'select', options: ['Propriétaire occupant', 'Locataire commercial', 'Bailleur / Investisseur'] }
    ]
  }
];

export const MOCK_CAMPAIGN_DIRECTORY = [
  {
    id: 'cmp-lld-national-01',
    title: 'LLD Utilitaires Pro - Offre Nationale PME',
    advertiser: 'LocaFleet France SAS',
    verticalId: 'lld-utilitaires',
    cplPrice: 55.00,
    pricingType: 'FIXED_CPL',
    allowedTraffic: ['SEO', 'SEA / Google Ads', 'Emailing B2B Opt-in', 'Native Ads'],
    targetGeo: ['Toute la France (Hors DOM-TOM)'],
    dailyCap: 50,
    monthlyCap: 1200,
    currentMonthlyLeads: 482,
    approvalRate: 95.4,
    status: 'ACTIVE',
    qualificationRules: 'Raison sociale valide (SIRET obligatoire), besoin sous 60 jours, téléphone vérifié.'
  },
  {
    id: 'cmp-btp-ile-de-france-02',
    title: 'Location Engins Chantier Île-de-France & Nord',
    advertiser: 'BTP Equipment Rental Group',
    verticalId: 'materiel-industriel',
    cplPrice: 85.00,
    pricingType: 'FIXED_CPL',
    allowedTraffic: ['SEO', 'Google Ads Search', 'LinkedIn Ads B2B'],
    targetGeo: ['75', '92', '93', '94', '95', '77', '78', '91', '59', '62'],
    dailyCap: 25,
    monthlyCap: 500,
    currentMonthlyLeads: 210,
    approvalRate: 97.1,
    status: 'ACTIVE',
    qualificationRules: 'Chantier identifié, SIRET bâtiment/travaux publics valide, appel de qualification de 2 minutes.'
  },
  {
    id: 'cmp-logistique-lyon-paris-03',
    title: 'Recherche Entrepôts & Hubs Logistiques',
    advertiser: 'EuroLogistics Solutions',
    verticalId: 'stockage-logistique',
    cplPrice: 95.00,
    pricingType: 'TIERED_CPL',
    tieredRules: '1-50 leads = 95€ | 51-200 leads = 110€',
    allowedTraffic: ['SEO', 'Emailing B2B', 'Display Direct'],
    targetGeo: ['IDF (75/92/93/94)', 'Auvergne-Rhône-Alpes (69/38)', 'PACA (13)'],
    dailyCap: 15,
    monthlyCap: 300,
    currentMonthlyLeads: 145,
    approvalRate: 93.8,
    status: 'ACTIVE',
    qualificationRules: 'Surface minimum de 200 m², besoin sous 3 mois, entreprise en activité.'
  }
];

export const INITIAL_LEAD_STREAM = [
  {
    id: 'lead-9831-fr',
    campaignTitle: 'LLD Utilitaires Pro - Offre Nationale PME',
    campaignId: 'cmp-lld-national-01',
    publisherName: 'B2B Media Performance Ltd',
    publisherId: 'pub-402',
    status: 'ACCEPTED',
    cplAmount: 55.00,
    firstName: 'Thierry',
    lastName: 'Moreau',
    companyName: 'Moreau Électricité Industrielle SAS',
    siret: '48291048200029',
    email: 't.moreau@moreau-elec-pro.fr',
    phone: '+33 6 42 19 88 34',
    postalCode: '69003',
    department: 'Rhône (69)',
    details: 'Recherche 4 véhicules utilitaires 12 m³ en LLD 36 mois. Démarrage octobre.',
    consentVersion: 'v2.4-CNIL-2026',
    optInUrl: 'https://comparateur-utilitaire-pro.fr/demande-devis',
    ipAddress: '195.154.122.89',
    createdAt: '2026-08-02T17:42:10Z'
  },
  {
    id: 'lead-9830-fr',
    campaignTitle: 'Location Engins Chantier Île-de-France',
    campaignId: 'cmp-btp-ile-de-france-02',
    publisherName: 'ChantierPro Media',
    publisherId: 'pub-108',
    status: 'ACCEPTED',
    cplAmount: 85.00,
    firstName: 'Laurent',
    lastName: 'Girard',
    companyName: 'Girard BTP & Réseaux',
    siret: '81290311200015',
    email: 'contact@girard-btp.fr',
    phone: '+33 7 81 00 45 12',
    postalCode: '93200',
    department: 'Seine-Saint-Denis (93)',
    details: 'Location mini-pelle 8 tonnes avec nacelle élévatrice pour 2 mois. Chantier Saint-Denis.',
    consentVersion: 'v2.4-CNIL-2026',
    optInUrl: 'https://devis-engins-btp.fr/form-idf',
    ipAddress: '82.64.19.110',
    createdAt: '2026-08-02T16:15:40Z'
  },
  {
    id: 'lead-9829-fr',
    campaignTitle: 'Recherche Entrepôts & Hubs Logistiques',
    campaignId: 'cmp-logistique-lyon-paris-03',
    publisherName: 'Affiliate Network Direct',
    publisherId: 'pub-99',
    status: 'REJECTED',
    rejectionReason: 'DUPLICATE',
    rejectionDetails: 'Prospect déjà soumis sur cette campagne il y a 14 jours (Fenêtre de dédoublonnage de 60 jours).',
    cplAmount: 95.00,
    firstName: 'Marc',
    lastName: 'Vidal',
    companyName: 'Vidal Logistique Distribution',
    siret: '39401928400033',
    email: 'm.vidal@vidal-express.fr',
    phone: '+33 6 11 22 33 44',
    postalCode: '75011',
    department: 'Paris (75)',
    details: 'Besoin de 800 m² de stockage palette en Île-de-France.',
    consentVersion: 'v2.4-CNIL-2026',
    optInUrl: 'https://logistique-comparatif.fr/entrepots',
    ipAddress: '217.128.90.4',
    createdAt: '2026-08-02T15:02:11Z'
  },
  {
    id: 'lead-9828-fr',
    campaignTitle: 'LLD Utilitaires Pro - Offre Nationale PME',
    campaignId: 'cmp-lld-national-01',
    publisherName: 'B2B Media Performance Ltd',
    publisherId: 'pub-402',
    status: 'ACCEPTED',
    cplAmount: 55.00,
    firstName: 'Sophie',
    lastName: 'Benali',
    companyName: 'AcroPlast Industrie SARL',
    siret: '51920491800041',
    email: 's.benali@acroplast.fr',
    phone: '+33 1 45 89 20 11',
    postalCode: '92100',
    department: 'Hauts-de-Seine (92)',
    details: 'Demande LLD 2 camions benne pour équipe travaux.',
    consentVersion: 'v2.4-CNIL-2026',
    optInUrl: 'https://comparateur-utilitaire-pro.fr/demande-devis',
    ipAddress: '194.254.60.12',
    createdAt: '2026-08-02T14:18:22Z'
  }
];

export const MOCK_INVOICES = [
  {
    id: 'inv-2026-0801',
    invoiceNumber: 'FR-INV-2026-0801',
    period: 'Juillet 2026',
    advertiser: 'LocaFleet France SAS',
    totalLeads: 420,
    cplRateAvg: 55.00,
    subtotal: 23100.00,
    vatAmount: 4620.00, // 20% TVA
    totalAmount: 27720.00,
    status: 'PAID',
    dueDate: '2026-08-15',
    paidDate: '2026-08-01',
    sepaIBAN: 'FR76 1005 8000 0112 3456 7890 143'
  },
  {
    id: 'inv-2026-0802',
    invoiceNumber: 'FR-INV-2026-0802',
    period: 'En cours (Août 2026)',
    advertiser: 'BTP Equipment Rental Group',
    totalLeads: 180,
    cplRateAvg: 85.00,
    subtotal: 15300.00,
    vatAmount: 3060.00,
    totalAmount: 18360.00,
    status: 'ISSUED',
    dueDate: '2026-08-31',
    paidDate: null,
    sepaIBAN: 'FR76 1005 8000 0112 3456 7890 143'
  }
];
