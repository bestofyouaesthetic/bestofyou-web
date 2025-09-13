import { menuConfig, menuLabels, type MenuKey, getPrompt, promptsConfig } from './menu';

// Base interface for all CMS items
export interface BaseCMSItem {
  key: MenuKey;
  name: string;
  categoryKey: MenuKey;
  path: string;
  isCategory: boolean;
}

// Extended interface for categories
export interface CMSCategory extends BaseCMSItem {
  isCategory: true;
  children: CMSTreatment[];
  description: string;
  imageUrl: string;
  expectedFileName: string;
}

// Extended interface for treatments
export interface CMSTreatment extends BaseCMSItem {
  isCategory: false;
  category: string;
  description: string;
  imageUrl: string;
  expectedFileName: string;
  midjourneyPrompt: string;
}

// Union type for all CMS items
export type CMSItem = CMSCategory | CMSTreatment;

// Helper function to get route folder name
const getRouteFolderName = (treatmentKey: MenuKey): string => {
  const routeMap: Record<MenuKey, string> = {
    behandlungen: 'behandlungen',
    botox: 'botox',
    hyaluron: 'hyaluron',
    biostimulatoren: 'biostimulatoren',
    antiAging: 'anti-aging',
    bodyshaping: 'bodyshaping',
    augenbrauenlifting: 'augenbrauenlifting',
    migraeneBehandlung: 'migraenebehandlung',
    schwitzenBehandlung: 'schwitzenbehandlung',
    zaehneknirschenBehandlung: 'zaehneknirschenbehandlung',
    bunnyLines: 'bunnylines',
    gesichtsverschmaelerung: 'gesichtsverschmaelerung',
    gummySmile: 'gummysmile',
    kraehenfuesse: 'kraehenfuesse',
    lipFlip: 'lipflip',
    stirnfalten: 'stirnfalten',
    microBotox: 'microbotox',
    mundwinkelAnheben: 'mundwinkelanheben',
    nasenspitzeAnheben: 'nasenspitzeanheben',
    zornesfalte: 'zornesfalte',
    hyaluronidase: 'hyaluronidase',
    jawlineContouring: 'jawlinecontouring',
    kinnaufbau: 'kinnaufbau',
    lippenAufspritzen: 'lippenaufspritzen',
    marionettenfalten: 'marionettenfalten',
    mundfalten: 'mundfalten',
    nasenkorrektur: 'nasenkorrektur',
    russianLipps: 'russianlipps',
    nasolabialfalte: 'nasolabialfalte',
    traenenrinne: 'traenenrinne',
    vLift: 'vlift',
    wangenaufbau: 'wangenaufbau',
    polynukleotide: 'polynukleotide',
    prpBehandlung: 'prpbehandlung',
    profhilo: 'profhilo',
    radiesse: 'radiesse',
    sculptra: 'sculptra',
    skinbooster: 'skinbooster',
    prpBehandlungAntiAging: 'prpbehandlungantiaging',
    mesotherapie: 'mesotherapie',
    halsstraffung: 'halsstraffung',
    dekolleteVerjuengung: 'dekolleteverjuengung',
    handverjuengung: 'handverjuengung',
    fadenlifting: 'fadenlifting',
    sonnengeschaedigteHaut: 'sonnengeschaedigtehaut',
    abnehmespritze: 'abnehmespritze',
    lipolyse: 'lipolyse',
    sculptraBody: 'sculptrabody',
    personalBeratung: 'consultation',
  };

  return routeMap[treatmentKey] || treatmentKey.toLowerCase();
};

// Helper function to generate Cloudinary URLs
const getCloudinaryUrl = (treatmentKey: MenuKey): string => {
  const baseUrl = 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen';

  // Map category keys to URL paths
  const categoryMap: Record<string, string> = {
    botox: 'botox',
    hyaluron: 'hyaluron',
    biostimulatoren: 'biostimulatoren',
    antiAging: 'anti-aging',
    bodyshaping: 'bodyshaping',
  };

  // Check if this is a category key (Level 2)
  const isCategory = menuConfig.some(cat => cat.titleKey === treatmentKey);

  if (isCategory) {
    // For categories, use the category name directly - always use _2
    const categoryPath = categoryMap[treatmentKey] || treatmentKey.toLowerCase();
    return `${baseUrl}/${categoryPath}/${categoryPath}_2.webp`;
  }

  // For treatments (Level 3), find the category - always use _2
  const category = menuConfig.find(cat => cat.itemKeys.includes(treatmentKey));

  if (!category) return '';

  const categoryPath = categoryMap[category.titleKey] || category.titleKey.toLowerCase();
  const folderName = getRouteFolderName(treatmentKey);

  // Return URL with .webp extension - Cloudinary will serve the latest version
  return `${baseUrl}/${categoryPath}/${folderName}/${folderName}_2.webp`;
};

// Category descriptions
const categoryDescriptions: Partial<Record<MenuKey, string>> = {
  botox:
    'Professionelle Botox®-Behandlungen für natürliche Faltenreduktion und Gesichtsverjüngung',
  hyaluron: 'Hyaluron-Filler für Volumenaufbau und natürliche Gesichtsverschönerung',
  biostimulatoren: 'Biostimulatoren und Skinbooster für nachhaltige Hautverjüngung',
  antiAging: 'Anti-Aging-Behandlungen für straffe, jugendliche Haut',
  bodyshaping: 'Bodyshaping-Behandlungen für eine definierte, schlanke Silhouette',
};

// Treatment descriptions
const treatmentDescriptions: Partial<Record<MenuKey, string>> = {
  augenbrauenlifting:
    'Natürliches Augenbrauenlifting mit Botox® für einen wachen, jugendlichen Blick',
  migraeneBehandlung: 'Botox®-Behandlung zur Linderung von chronischen Migräne-Beschwerden',
  schwitzenBehandlung: 'Botox®-Behandlung gegen übermäßiges Schwitzen in den Achselhöhlen',
  zaehneknirschenBehandlung: 'Botox®-Behandlung gegen Zähneknirschen und Kieferverspannungen',
  bunnyLines: 'Botox®-Behandlung zur Reduktion von Nasenrücken-Fältchen',
  gesichtsverschmaelerung: 'Botox®-Behandlung zur natürlichen Gesichtsverschmälerung',
  gummySmile: 'Botox®-Behandlung zur Korrektur eines Zahnfleischlächelns',
  kraehenfuesse: 'Botox®-Behandlung zur Reduktion von Krähenfüßen um die Augen',
  lipFlip: 'Botox® Lip Flip für natürlich vollere Lippen',
  stirnfalten: 'Botox®-Behandlung zur Reduktion von Stirnfalten',
  microBotox: 'Micro-Botox® für feine Hauttextur-Verbesserung',
  mundwinkelAnheben: 'Botox®-Behandlung zum Anheben der Mundwinkel',
  nasenspitzeAnheben: 'Botox®-Behandlung zum Anheben der Nasenspitze',
  zornesfalte: 'Botox®-Behandlung zur Reduktion der Zornesfalte zwischen den Augenbrauen',
  hyaluronidase: 'Hyaluronidase zur Auflösung von Hyaluron-Fillern',
  jawlineContouring: 'Hyaluron-Filler für definierte Kieferlinie und Gesichtskontur',
  kinnaufbau: 'Hyaluron-Filler für natürlichen Kinnaufbau und Gesichtsbalance',
  lippenAufspritzen: 'Hyaluron-Filler für natürlich volle, schöne Lippen',
  marionettenfalten: 'Hyaluron-Filler zur Reduktion von Marionettenfalten',
  mundfalten: 'Hyaluron-Filler zur Reduktion von Mundfalten und Raucherfalten',
  nasenkorrektur: 'Hyaluron-Filler für nicht-chirurgische Nasenkorrektur',
  russianLipps: 'Russian Lipps - Hyaluron-Filler für definierte Lippenform',
  nasolabialfalte: 'Hyaluron-Filler zur Reduktion von Nasolabialfalten',
  traenenrinne: 'Hyaluron-Filler zur Reduktion von Tränenrinnen und Augenringen',
  vLift: 'V-Lift - Hyaluron-Filler für natürliches Facelifting ohne OP',
  wangenaufbau: 'Hyaluron-Filler für natürlichen Wangenaufbau und Volumen',
  polynukleotide: 'Polynukleotide für natürliche Hautregeneration und -verjüngung',
  prpBehandlung: 'PRP-Behandlung mit eigenem Blutplasma für Hautverjüngung',
  profhilo: 'Profhilo® für intensive Hautfeuchtigkeit und Elastizität',
  radiesse: 'Radiesse® für natürliche Volumenkorrektur und Hautstraffung',
  sculptra: 'Sculptra® für nachhaltige Hautstraffung und Volumenaufbau',
  skinbooster: 'Skinbooster für intensive Hautfeuchtigkeit und Glow',
  prpBehandlungAntiAging: 'PRP Anti-Aging-Behandlung für jugendliche Haut',
  mesotherapie: 'Mesotherapie für gezielte Hautbehandlung und Verjüngung',
  halsstraffung: 'Halsstraffung für jugendliche, straffe Halspartie',
  dekolleteVerjuengung: 'Dekolletéverjüngung für schöne, glatte Haut',
  handverjuengung: 'Handverjüngung für jugendliche, gepflegte Hände',
  fadenlifting: 'Fadenlifting für natürliche Gesichtsstraffung',
  sonnengeschaedigteHaut: 'Behandlung sonnengeschädigter Haut für gesunde Haut',
  abnehmespritze: 'Abnehmespritze für gezielte Fettreduktion',
  lipolyse: 'Lipolyse - Fett-weg-Spritze für lokale Fettreduktion',
  sculptraBody: 'Sculptra® Body für natürliche Körperstraffung',
};

// Generate CMS categories from menu config
export const generateCMSCategories = (): CMSCategory[] => {
  return menuConfig.map(category => {
    const routeFolderName = getRouteFolderName(category.titleKey);
    const treatments = category.itemKeys.map(itemKey =>
      generateCMSTreatment(itemKey, category.titleKey)
    );

    return {
      key: category.titleKey,
      name: menuLabels[category.titleKey],
      categoryKey: category.titleKey,
      path: `/behandlungen/${routeFolderName}/`,
      isCategory: true,
      children: treatments,
      description:
        categoryDescriptions[category.titleKey] ||
        `Professionelle ${menuLabels[category.titleKey]}-Behandlungen`,
      imageUrl: getCloudinaryUrl(category.titleKey),
      expectedFileName: `${routeFolderName}_2.webp`,
    };
  });
};

// Generate CMS treatment from menu key
export const generateCMSTreatment = (treatmentKey: MenuKey, categoryKey: MenuKey): CMSTreatment => {
  const routeFolderName = getRouteFolderName(treatmentKey);

  return {
    key: treatmentKey,
    name: menuLabels[treatmentKey],
    categoryKey: categoryKey,
    path: `/behandlungen/${getRouteFolderName(categoryKey)}/${routeFolderName}/`,
    isCategory: false,
    category: menuLabels[categoryKey],
    description:
      treatmentDescriptions[treatmentKey] ||
      `Professionelle ${menuLabels[treatmentKey]}-Behandlung`,
    imageUrl: getCloudinaryUrl(treatmentKey),
    expectedFileName: `${routeFolderName}_2.webp`,
    midjourneyPrompt: getPrompt(categoryKey as keyof typeof promptsConfig, treatmentKey),
  };
};

// Generate all CMS items (categories and treatments)
export const generateAllCMSItems = (): CMSItem[] => {
  const categories = generateCMSCategories();
  const treatments = categories.flatMap(category => category.children);
  return [...categories, ...treatments];
};

// Generate only categories for CMS
export const cmsCategories = generateCMSCategories();

// Generate only treatments for CMS
export const cmsTreatments = cmsCategories.flatMap(category => category.children);

// Home page treatment cards for CMS
export const homeTreatmentCards: CMSTreatment[] = [
  {
    key: 'botox' as MenuKey,
    name: 'Botox®',
    categoryKey: 'botox' as MenuKey,
    path: '/',
    isCategory: false,
    category: 'Botox',
    description:
      'Professionelle Faltenbehandlung für natürliche, strahlende Ergebnisse. Unsere erfahrenen Ärzte bieten maßgeschneiderte Lösungen.',
    imageUrl: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/botox/botox_home_card_2_invalid.webp', // Test invalid URL
    expectedFileName: 'botox_home_card_2.webp',
    midjourneyPrompt:
      'Professional aesthetic medicine Botox treatment, medical clinic setting, clean modern environment, professional doctor, natural results, high quality medical photography',
  },
  {
    key: 'hyaluron' as MenuKey,
    name: 'Hyaluron',
    categoryKey: 'hyaluron' as MenuKey,
    path: '/',
    isCategory: false,
    category: 'Hyaluron',
    description:
      'Volumengebung und Konturierung für natürlich schöne Gesichtszüge. Hochwertige Hyaluronsäure für optimale Ergebnisse.',
    imageUrl:
      'https://res.cloudinary.com/dxf2yr7ql/image/upload/hyaluron/hyaluron_home_card_2.webp',
    expectedFileName: 'hyaluron_home_card_2.webp',
    midjourneyPrompt:
      'Professional aesthetic medicine Hyaluron filler treatment, medical clinic setting, clean modern environment, professional doctor, natural results, high quality medical photography',
  },
  {
    key: 'antiAging' as MenuKey,
    name: 'Anti-Aging',
    categoryKey: 'antiAging' as MenuKey,
    path: '/',
    isCategory: false,
    category: 'Anti-Aging',
    description:
      'Ganzheitliche Verjüngungsbehandlungen für straffe, revitalisierte Haut. Innovative Therapien für nachhaltige Ergebnisse.',
    imageUrl:
      'https://res.cloudinary.com/dxf2yr7ql/image/upload/antiAging/antiaging_home_card_2.webp',
    expectedFileName: 'antiaging_home_card_2.webp',
    midjourneyPrompt:
      'Professional aesthetic medicine anti-aging treatment, medical clinic setting, clean modern environment, professional doctor, natural results, high quality medical photography',
  },
  {
    key: 'biostimulatoren' as MenuKey,
    name: 'Biostimulatoren',
    categoryKey: 'biostimulatoren' as MenuKey,
    path: '/',
    isCategory: false,
    category: 'Biostimulatoren',
    description:
      'Natürliche Kollagenstimulation für lang anhaltende Verjüngung. Moderne Biostimulatoren für optimale Hautqualität.',
    imageUrl:
      'https://res.cloudinary.com/dxf2yr7ql/image/upload/biostimulatoren/biostimulatoren_home_card_2.webp',
    expectedFileName: 'biostimulatoren_home_card_2.webp',
    midjourneyPrompt:
      'Professional aesthetic medicine biostimulator treatment, medical clinic setting, clean modern environment, professional doctor, natural results, high quality medical photography',
  },
  {
    key: 'bodyshaping' as MenuKey,
    name: 'Bodyshaping',
    categoryKey: 'bodyshaping' as MenuKey,
    path: '/',
    isCategory: false,
    category: 'Bodyshaping',
    description:
      'Konturierung und Straffung für eine perfekte Silhouette. Innovative Behandlungen für Ihr Wohlbefinden.',
    imageUrl:
      'https://res.cloudinary.com/dxf2yr7ql/image/upload/bodyshaping/bodyshaping_home_card_2.webp',
    expectedFileName: 'bodyshaping_home_card_2.webp',
    midjourneyPrompt:
      'Professional aesthetic medicine body shaping treatment, medical clinic setting, clean modern environment, professional doctor, natural results, high quality medical photography',
  },
  {
    key: 'personalBeratung' as MenuKey,
    name: 'Persönliche Beratung',
    categoryKey: 'botox' as MenuKey, // Use botox as category for consistency
    path: '/',
    isCategory: false,
    category: 'Beratung',
    description:
      'Haben Sie Fragen zu unseren Behandlungen? Wir beraten Sie gerne persönlich und individuell.',
    imageUrl:
      'https://res.cloudinary.com/dxf2yr7ql/image/upload/consultation/consultation_home_card_2.webp',
    expectedFileName: 'consultation_home_card_2.webp',
    midjourneyPrompt:
      'Professional medical consultation, aesthetic medicine clinic, doctor and patient consultation, modern medical office, professional healthcare setting, high quality medical photography',
  },
];

// Export all items
export const allCMSItems = generateAllCMSItems();
