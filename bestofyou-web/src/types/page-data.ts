// Page data models for treatment pages

export interface HeroSectionData {
  bgColor?: string; // Background color class
  image: {
    src: string;
    alt: string;
  };
  categoryBadge: string; // Small golden title above main title with dash
  title: string;
  description?: string; // Optional description
  cta?: {
    href: string;
    text: string;
    icon: string;
  };
}

export interface GenericHeaderData {
  topText: string;
  mainTitle: string;
}

export interface GenericTwoColumnSectionData {
  image: {
    src: string;
    alt: string;
  };
  imagePosition: 'left' | 'right';
  title: string;
  description: string;
  button: {
    text: string;
    href: string;
  };
}

// Level 1: Behandlungen overview page data interface
export interface BehandlungenPageData {
  id: string;
  pageHeader: GenericHeaderData;
  treatmentSections: GenericTwoColumnSectionData[];
}

// Level 2: Treatment category page data interface (botox, hyaluron, etc.)
export interface ShortFact {
  label: string;
  value: string;
}

export interface ShortInfoData {
  shortFacts: ShortFact[];
}

export interface IntroductionData {
  title: string;
  text: string;
}

export interface BotoxTreatment {
  key: string;
  name: string;
  description: string;
}

export interface InfoSection {
  title: string;
  content: string;
  botoxTreatments?: BotoxTreatment[];
}

export interface TreatmentCategoryPageData {
  id: string;
  heroSection: HeroSectionData;
  shortInfo?: ShortInfoData;
  introduction?: IntroductionData;
  infoSections?: InfoSection[];
}

// Level 3: Individual treatment page data interface (stirnfalten, augenbraunlifting, etc.)
export interface IndividualTreatmentPageData {
  id: string;
  heroSection: HeroSectionData;
  // Future: additional fields specific to individual treatments
}

// Termin buchen page data interface
export interface TerminBuchenPageData {
  id: string;
  heroSection: GenericHeaderData;
  vipSection: {
    title: string;
    subtitle: string;
    description: string;
    primaryButton: {
      text: string;
      href: string;
    };
    secondaryButton: {
      text: string;
      href: string;
    };
  };
  contactInfo: {
    address: {
      name: string;
      street: string;
      city: string;
    };
    phone: string;
    email: string;
    hours: string[];
  };
  benefits: {
    title: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
}

// Home page data interfaces
export interface TreatmentCard {
  key: string;
  name: string;
  description: string;
  imageUrl: string;
  href: string;
}

export interface ContactSection {
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
}

export interface HomePageData {
  id: string;
  heroSection: HeroSectionData;
  treatmentCards: TreatmentCard[];
  contactSection: ContactSection;
}

// Home page data object
export const homePageData: HomePageData = {
  id: 'home',
  heroSection: {
    bgColor: 'bg-gray-200',
    image: {
      src: '/homeGirlNew_cropped_more.webp',
      alt: 'Aesthetic medicine illustration',
    },
    categoryBadge: 'BEST OF YOU',
    title: 'Ihre Experten für\nästhetische\nBehandlungen in\nBonn',
    description:
      'Soft Opening im Oktober 2025! Offizielle Eröffnung im November 2025. Sichern Sie sich jetzt Ihren exklusiven Frühbucher-Rabatt von 20%. Unsere erfahrenen Ärzte bieten maßgeschneiderte Lösungen für natürliche, strahlende Ergebnisse.',
    cta: {
      href: '/behandlungen',
      text: 'LEISTUNGEN',
      icon: 'arrow-right',
    },
  },
  treatmentCards: [
    {
      key: 'botox',
      name: 'Botox®',
      description:
        'Professionelle Faltenbehandlung für natürliche, strahlende Ergebnisse. Unsere erfahrenen Ärzte bieten maßgeschneiderte Lösungen.',
      imageUrl: '/home/botox_card.webp',
      href: '/behandlungen/botox',
    },
    {
      key: 'hyaluron',
      name: 'Hyaluron',
      description:
        'Volumengebung und Konturierung für natürlich schöne Gesichtszüge. Hochwertige Hyaluronsäure für optimale Ergebnisse.',
      imageUrl: '/home/hyaluron_card.webp',
      href: '/behandlungen/hyaluron',
    },
    {
      key: 'anti-aging',
      name: 'Anti-Aging',
      description:
        'Ganzheitliche Anti-Aging-Behandlungen für jugendliche, strahlende Haut. Moderne Verfahren für nachhaltige Ergebnisse.',
      imageUrl: '/home/anti-aging_card.webp',
      href: '/behandlungen/anti-aging',
    },
    {
      key: 'medizinische-behandlungen',
      name: 'Medizinische Behandlungen',
      description:
        'Botox® zur medizinischen Behandlung von Migräne, Zähneknirschen und Kiefergelenkbeschwerden.',
      imageUrl: '/webp-gen/medizinische-behandlungen.webp',
      href: '/behandlungen/medizinische-behandlungen',
    },
    {
      key: 'biostimulatoren',
      name: 'Biostimulatoren & Skinbooster',
      description:
        'Natürliche Hautverjüngung durch körpereigene Prozesse. Innovative Biostimulatoren für nachhaltige Ergebnisse.',
      imageUrl: '/home/biostimulatoren_card.webp',
      href: '/behandlungen/biostimulatoren',
    },
    {
      key: 'bodyshaping',
      name: 'Bodyshaping',
      description:
        'Gezielte perfekte Körperform ohne Operation. Moderne Behandlungen für eine definierte, natürliche Silhouette.',
      imageUrl: '/home/bodyshaping_card.webp',
      href: '/behandlungen/bodyshaping',
    },
  ],
  contactSection: {
    title: 'Persönliche Beratung',
    description:
      'Haben Sie Fragen zu unseren Behandlungen? Wir beraten Sie gerne persönlich und individuell. Unsere unverbindliche Beratung gibt Ihnen die Möglichkeit, sich umfassend zu informieren, ohne sich festlegen zu müssen.',
    ctaText: 'Beratung anfragen',
    ctaHref: '/kontakt?source=home',
  },
};

// Level 2: Treatment category page data objects
export const botoxCategoryPageData: TreatmentCategoryPageData = {
  id: 'treatment_category_botox',
  heroSection: {
    image: {
      src: '/behandlungen/botox/botox.webp',
      alt: 'Botox treatment in Bonn - Best of You',
    },
    categoryBadge: 'Botox ®',
    title: 'Botox® Behandlungen',
    description: 'bei Best of You Aesthetics in Bonn',
  },
  shortInfo: {
    shortFacts: [
      {
        label: 'Anwendungsgebiete',
        value: 'Stirn-, Krähenfüße, Zornesfalten und weitere Mimikfalten',
      },
      { label: 'Behandlungsdauer', value: '20-30 Minuten' },
      { label: 'Betäubung', value: 'keine oder lokale Betäubungscreme' },
      {
        label: 'Nachsorge',
        value: '48h Sonne, Solarium und Hitze meiden, anschließend täglich Sonnenschutz (SPF 50)',
      },
      { label: 'Gesellschaftsfähigkeit', value: 'Sofort' },
      { label: 'Kosten', value: 'ab 120 € / Zone' },
    ],
  },
  introduction: {
    title: 'Über Botox® Behandlungen',
    text: 'Sie wünschen sich glatte und frische Haut, die nicht durch mimikbedingte Falten geprägt ist? Wir von Best of You können Ihnen diesen Wunsch mittels einer professionellen Botox® Behandlung erfüllen! Bei Best of You stehen Ihnen erfahrene Ärzte mit langjähriger Expertise zur Seite und verhelfen Ihnen zu einem jüngeren und frischeren Aussehen.',
  },
  infoSections: [
    {
      title: 'Was ist Botox® und wie wirkt es?',
      content:
        'Botox® ist ein bewährtes Präparat, das die Kommunikation zwischen Nerven und Muskeln gezielt beeinflusst. In der ästhetischen Medizin wird es zur Entspannung der Gesichtsmuskulatur eingesetzt, wodurch Falten deutlich reduziert werden. Die Wirkung setzt bereits nach wenigen Tagen ein und hält etwa 3-6 Monate an.',
    },
    {
      title: 'Welche Falten können behandelt werden?',
      content:
        'Botox® eignet sich hervorragend für die Behandlung verschiedener Falten und Gesichtsbereiche. Bei Best of You beraten wir Sie individuell zu den für Sie geeigneten Behandlungsmöglichkeiten.',
      botoxTreatments: [
        {
          key: 'stirnfalten',
          name: 'Stirnfalten',
          description:
            'Sanfte Glättung der horizontalen Stirnfalten für einen entspannten, jugendlichen Ausdruck.',
        },
        {
          key: 'zornesfalte',
          name: 'Zornesfalte',
          description:
            'Behandlung der vertikalen Falten zwischen den Augenbrauen für einen freundlicheren Blick.',
        },
        {
          key: 'kraehenfuesse',
          name: 'Krähenfüße',
          description:
            'Reduktion der Lachfalten um die Augen für einen frischen, jugendlichen Ausdruck.',
        },
        {
          key: 'augenbrauenlifting',
          name: 'Augenbrauenlifting',
          description:
            'Anhebung der Augenbrauen für einen wachen, frischen Blick und natürliche Gesichtsverjüngung.',
        },
        {
          key: 'mundwinkelanheben',
          name: 'Mundwinkel anheben',
          description:
            'Korrektur hängender Mundwinkel für ein freundlicheres, jüngeres Erscheinungsbild.',
        },
        {
          key: 'nasenspitzeanheben',
          name: 'Nasenspitze anheben',
          description:
            'Subtile Anhebung der Nasenspitze für eine harmonischere Gesichtsproportion.',
        },
        {
          key: 'bunnylines',
          name: 'Bunny Lines',
          description: 'Behandlung der Nasenfalten für ein harmonisches und entspanntes Lächeln.',
        },
        {
          key: 'lipflip',
          name: 'Lip Flip',
          description:
            'Subtile Lippenkorrektur für ein volleres, definiertes Lächeln ohne Volumen.',
        },
        {
          key: 'microbotox',
          name: 'Micro-Botox®',
          description: 'Mikro-Botox® für feine, natürliche Verjüngung und Hautverbesserung.',
        },
        {
          key: 'gummysmile',
          name: 'Gummy Smile',
          description:
            'Korrektur des Zahnfleischlachens für ein ausgewogenes und selbstbewusstes Lächeln.',
        },
      ],
    },
    {
      title: 'Behandlung von übermäßigem Schwitzen',
      content:
        'Botox® wird auch erfolgreich zur Behandlung von Hyperhidrose (übermäßiges Schwitzen) eingesetzt. Besonders in den Achseln kann die Behandlung den Schweißfluss deutlich reduzieren und so für mehr Lebensqualität sorgen.',
      botoxTreatments: [
        {
          key: 'schwitzenbehandlung',
          name: 'Schwitzen Behandlung',
          description:
            'Behandlung von übermäßigem Schwitzen (Hyperhidrose) in verschiedenen Körperbereichen.',
        },
      ],
    },
    {
      title: 'Behandlung von Migräne',
      content:
        'Botox® wird erfolgreich zur Behandlung chronischer Migräne eingesetzt. Durch gezielte Injektionen in präzise definierte Punkte im Kopf- und Nackenbereich können Häufigkeit und Intensität von Migräneattacken deutlich reduziert werden.',
      botoxTreatments: [
        {
          key: 'migraenebehandlung',
          name: 'Migräne Behandlung',
          description: 'Behandlung von chronischer Migräne mit Botox® für Linderung der Symptome.',
        },
      ],
    },
    {
      title: 'Behandlung von Zähneknirschen (Bruxismus)',
      content:
        'Botox® eignet sich hervorragend zur Behandlung von Zähneknirschen (Bruxismus) und Kieferverspannungen. Durch gezielte Entspannung der Kaumuskulatur werden Beschwerden reduziert und die Zahnsubstanz geschützt.',
      botoxTreatments: [
        {
          key: 'zaehneknirschenbehandlung',
          name: 'Zähneknirschen Behandlung',
          description:
            'Entspannung der Kaumuskulatur zur Behandlung von Zähneknirschen und Kieferverspannungen.',
        },
      ],
    },
    {
      title: 'Sicherheit und Risiken',
      content:
        'Bei fachgerechter Anwendung durch erfahrene Ärzte ist Botox® eine sehr sichere Behandlungsmethode. Mögliche Nebenwirkungen wie leichte Rötungen oder Schwellungen sind selten und klingen schnell ab. Wir informieren Sie gerne ausführlich über alle Aspekte der Behandlung.',
    },
    {
      title: 'Kosten und Beratung',
      content:
        'Die Kosten für eine Botox®-Behandlung variieren unterschiedlich und richten sich nach dem individuellen Behandlungsbedarf. Bei Best of You erstellen wir Ihnen gerne ein persönliches, unverbindliches Angebot nach einer ausführlichen Beratung.',
    },
  ],
};

export const hyaluronCategoryPageData: TreatmentCategoryPageData = {
  id: 'treatment_category_hyaluron',
  heroSection: {
    image: {
      src: '/behandlungen/hyaluron/hyaluron.webp',
      alt: 'Hyaluron treatment in Bonn - Best of You',
    },
    categoryBadge: 'Hyaluron',
    title: 'Hyaluron Behandlungen',
    description: 'bei Best of You Aesthetics in Bonn',
  },
  shortInfo: {
    shortFacts: [
      {
        label: 'Anwendungsgebiete',
        value: 'Nasolabialfalten, Lippen- und Mundfalten, Knitterfältchen und mehr',
      },
      { label: 'Behandlungsdauer', value: '30 bis 45 Minuten' },
      { label: 'Betäubung', value: 'Anästhesiecreme' },
      {
        label: 'Nachsorge',
        value: 'Kühlung, Sonne, Wärme, Sauna und Solarium 2–3 Tage vermeiden',
      },
      { label: 'Gesellschaftsfähigkeit', value: 'sofort nach der Behandlung gegeben' },
      { label: 'Kosten', value: 'ab 180 €' },
    ],
  },
  introduction: {
    title: 'Über Hyaluron Behandlungen',
    text: 'Sie wünschen sich natürlich volle Lippen, definierte Gesichtskonturen oder eine sanfte Verjüngung? Hyaluronsäure ist der Goldstandard für natürliche Volumenaufbau und Gesichtsverjüngung. Bei Best of You verwenden wir ausschließlich hochwertige, zertifizierte Hyaluronsäure-Präparate für optimale und natürliche Ergebnisse.',
  },
  infoSections: [
    {
      title: 'Was ist Hyaluronsäure und wie wirkt sie?',
      content:
        'Hyaluronsäure ist ein natürlicher Bestandteil unseres Körpers und bindet Feuchtigkeit in der Haut. In der ästhetischen Medizin wird sie zur Volumenaufbau, Faltenbehandlung und Gesichtsverjüngung eingesetzt. Die Wirkung ist sofort sichtbar und hält je nach Präparat 6-18 Monate an.',
    },
    {
      title: 'Welche Behandlungen sind möglich?',
      content:
        'Hyaluronsäure eignet sich für vielfältige Behandlungen im Gesichtsbereich. Bei Best of You beraten wir Sie individuell zu den für Sie geeigneten Behandlungsmöglichkeiten.',
      botoxTreatments: [
        {
          key: 'lippenaufspritzen',
          name: 'Lippenvergrößerung',
          description:
            'Natürliche Lippenvergrößerung für volle, definierte Lippen mit harmonischen Proportionen.',
        },
        {
          key: 'russianlipps',
          name: 'Russian Lipps',
          description:
            'Natürliche Lippenvergrößerung mit dem Russian-Lipp-Technique für besonders natürliche Ergebnisse.',
        },
        {
          key: 'nasolabialfalte',
          name: 'Nasolabialfalten',
          description:
            'Glättung der Falten zwischen Nase und Mundwinkeln für einen frischen Ausdruck.',
        },
        {
          key: 'marionettenfalten',
          name: 'Marionettenfalten',
          description: 'Behandlung der Falten um die Mundwinkel für ein jüngeres Erscheinungsbild.',
        },
        {
          key: 'traenenrinne',
          name: 'Augenringe',
          description: 'Aufpolsterung der Tränenrinne für einen erholten und frischen Blick.',
        },
        {
          key: 'wangenaufbau',
          name: 'Wangenvolumen',
          description: 'Natürlicher Volumenaufbau der Wangen für jugendliche Gesichtskonturen.',
        },
        {
          key: 'hyaluronidase',
          name: 'Hyaluronidase',
          description: 'Auflösung von Hyaluronsäure-Füllern bei Bedarf oder Korrektur.',
        },
        {
          key: 'jawlinecontouring',
          name: 'Jawline Contouring',
          description: 'Definierung und Konturierung des Kiefers für ein markantes Profil.',
        },
        {
          key: 'kinnaufbau',
          name: 'Kinnaufbau',
          description: 'Volumenaufbau am Kinn für harmonische Gesichtsproportionen.',
        },
        {
          key: 'mundfalten',
          name: 'Mundfalten/Raucherfalten',
          description: 'Glättung der Falten um den Mund für ein jüngeres Erscheinungsbild.',
        },
        {
          key: 'nasenkorrektur',
          name: 'Nasenkorrektur',
          description: 'Korrektur der Nasenform ohne Operation durch Hyaluronsäure.',
        },
        {
          key: 'vlift',
          name: 'V-Lift – Facelifting ohne OP',
          description: 'Gesichtsstraffung ohne Operation durch gezielte Hyaluronsäure-Injektionen.',
        },
      ],
    },
    {
      title: 'Sicherheit und Qualität',
      content:
        'Bei Best of You verwenden wir ausschließlich zertifizierte, hochwertige Hyaluronsäure-Präparate. Unsere erfahrenen Ärzte führen alle Behandlungen mit höchster Präzision und Sicherheit durch. Mögliche Nebenwirkungen sind minimal und klingen schnell ab.',
    },
    {
      title: 'Kosten und Beratung',
      content:
        'Die Kosten für eine Hyaluron-Behandlung variieren nach Menge und Behandlungsbereich. Bei Best of You erstellen wir Ihnen gerne ein persönliches, unverbindliches Angebot nach einer ausführlichen Beratung.',
    },
  ],
};

export const antiAgingCategoryPageData: TreatmentCategoryPageData = {
  id: 'treatment_category_anti_aging',
  heroSection: {
    image: {
      src: '/behandlungen/anti-aging/anti-aging.webp',
      alt: 'Anti-Aging treatment in Bonn - Best of You',
    },
    categoryBadge: 'Anti-Aging',
    title: 'Anti-Aging Behandlungen',
    description: 'bei Best of You Aesthetics in Bonn',
  },
  shortInfo: {
    shortFacts: [
      { label: 'Betäubung', value: 'Anästhesiecreme' },
      { label: 'Kosten', value: 'ab 250 €' },
      { label: 'Behandlungs-Dauer', value: '30-45 Minuten' },
      { label: 'Ausfallzeit', value: '1-3 Tage' },
      { label: 'Nachsorge', value: 'Sonnenschutz, kein Sport oder Sauna 48h' },
      { label: 'Arbeitsfähig', value: 'sofort' },
    ],
  },
  introduction: {
    title: 'Über Anti-Aging Behandlungen',
    text: 'Zeitlos schön und natürlich verjüngt – das ist Ihr Wunsch? Unsere ganzheitlichen Anti-Aging Behandlungen bei Best of You kombinieren bewährte Methoden mit modernster Technologie. Wir behandeln nicht nur Symptome, sondern arbeiten an der Ursache des Alterungsprozesses für nachhaltige, natürliche Ergebnisse.',
  },
  infoSections: [
    {
      title: 'Was ist Anti-Aging und wie funktioniert es?',
      content:
        'Anti-Aging umfasst alle Maßnahmen zur Verlangsamung und Umkehrung des natürlichen Alterungsprozesses. Durch gezielte Behandlungen stimulieren wir die körpereigene Kollagenproduktion, verbessern die Hautqualität und reduzieren sichtbare Alterserscheinungen für ein frisches, jugendliches Aussehen.',
    },
    {
      title: 'Welche Behandlungen bieten wir an?',
      content:
        'Unser umfassendes Anti-Aging Programm bei Best of You umfasst verschiedene Behandlungsansätze, die individuell auf Ihre Bedürfnisse abgestimmt werden.',
      botoxTreatments: [
        {
          key: 'dekolleteverjuengung',
          name: 'Dekolletéverjüngung',
          description: 'Verjüngung und Straffung des Dekolletés für jugendliche Ausstrahlung.',
        },
        {
          key: 'fadenlifting',
          name: 'Fadenlifting',
          description: 'Natürliche Hautstraffung durch resorbierbare Fäden ohne Operation.',
        },
        {
          key: 'halsstraffung',
          name: 'Halsstraffung',
          description: 'Straffung der Halspartie für einen jugendlichen und definierten Hals.',
        },
        {
          key: 'handverjuengung',
          name: 'Handverjüngung',
          description: 'Verjüngung der Hände durch Volumenaufbau und Hautstraffung.',
        },
        {
          key: 'mesotherapie',
          name: 'Mesotherapie',
          description: 'Direkte Nährstoffversorgung der Haut durch Mikroinjektionen.',
        },
        {
          key: 'prpbehandlungantiaging',
          name: 'PRP-Behandlung',
          description: 'Eigenbluttherapie für natürliche Hautverjüngung und -regeneration.',
        },
        {
          key: 'sonnengeschaedigtehaut',
          name: 'Sonnengeschädigte Haut',
          description:
            'Behandlung von sonnengeschädigter Haut für eine gesunde, jugendliche Ausstrahlung.',
        },
      ],
    },
    {
      title: 'Ganzheitlicher Ansatz',
      content:
        'Bei Best of You verfolgen wir einen ganzheitlichen Anti-Aging Ansatz. Neben ästhetischen Behandlungen beraten wir Sie auch zu Lebensstil, Ernährung und Hautpflege für optimale und nachhaltige Ergebnisse.',
    },
    {
      title: 'Kosten und Beratung',
      content:
        'Die Kosten für Anti-Aging Behandlungen variieren unterschiedlich und richten sich nach dem individuellen Behandlungsplan. Bei Best of You erstellen wir Ihnen gerne ein persönliches, unverbindliches Angebot nach einer ausführlichen Beratung.',
    },
  ],
};

export const biostimulatorenCategoryPageData: TreatmentCategoryPageData = {
  id: 'treatment_category_biostimulatoren',
  heroSection: {
    image: {
      src: '/webp-gen/biostimulatoren_2.webp',
      alt: 'Biostimulatoren treatment in Bonn - Best of You',
    },
    categoryBadge: 'Biostimulatoren',
    title: 'Biostimulatoren & Skinbooster',
    description: 'bei Best of You Aesthetics in Bonn',
  },
  shortInfo: {
    shortFacts: [
      { label: 'Betäubung', value: 'Anästhesiecreme' },
      { label: 'Kosten', value: 'ab 200 €' },
      { label: 'Behandlungs-Dauer', value: 'ca. 30-45 Minuten' },
      { label: 'Ausfallzeit', value: '1-2 Tage' },
      { label: 'Nachsorge', value: '48h kein Sport, keine Sauna und mit Sonnenschutz' },
      { label: 'Arbeitsfähig', value: 'sofort' },
    ],
  },
  introduction: {
    title: 'Über Biostimulatoren Behandlungen',
    text: 'Natürliche Verjüngung durch körpereigene Prozesse – das ist das Prinzip der Biostimulatoren. Diese innovativen Präparate aktivieren die natürliche Kollagenproduktion und sorgen für nachhaltige, natürliche Ergebnisse. Bei Best of You setzen wir auf bewährte und moderne Biostimulatoren für optimale Hautverjüngung.',
  },
  infoSections: [
    {
      title: 'Was sind Biostimulatoren und wie wirken sie?',
      content:
        'Biostimulatoren sind Präparate, die die körpereigene Kollagenproduktion anregen und so für natürliche Hautverjüngung sorgen. Sie wirken langfristig und nachhaltig, da sie die Haut von innen heraus stärken und verjüngen. Die Ergebnisse entwickeln sich über mehrere Monate und halten bis zu 2 Jahre an.',
    },
    {
      title: 'Welche Biostimulatoren bieten wir an?',
      content:
        'Bei Best of You verwenden wir verschiedene bewährte Biostimulatoren, die individuell auf Ihre Bedürfnisse abgestimmt werden.',
      botoxTreatments: [
        {
          key: 'polynukleotide',
          name: 'Polynukleotide',
          description: 'Natürliche Hautverjüngung durch Stimulation der Kollagenproduktion.',
        },
        {
          key: 'profhilo',
          name: 'Profhilo®',
          description: 'Innovativer Biostimulator für natürliche Hautverjüngung und -straffung.',
        },
        {
          key: 'prpbehandlung',
          name: 'PRP-Behandlung',
          description: 'Eigenbluttherapie für natürliche Hautverjüngung und -regeneration.',
        },
        {
          key: 'radiesse',
          name: 'Radiesse®',
          description: 'Volumenaufbau und Hautstraffung durch Calcium Hydroxylapatite.',
        },
        {
          key: 'sculptra',
          name: 'Sculptra®',
          description: 'Langzeitige Hautverjüngung mit sofortiger und nachhaltiger Wirkung.',
        },
        {
          key: 'skinbooster',
          name: 'Skinbooster',
          description: 'Intensive Hautfeuchtigkeit und -straffung durch Hyaluronsäure.',
        },
      ],
    },
    {
      title: 'Vorteile der Biostimulatoren',
      content:
        'Biostimulatoren bieten den Vorteil einer natürlichen, nachhaltigen Verjüngung ohne Fremdkörper. Die Ergebnisse entwickeln sich allmählich und wirken natürlich. Bei Best of You beraten wir Sie umfassend über die für Sie geeigneten Biostimulatoren.',
    },
    {
      title: 'Kosten und Beratung',
      content:
        'Die Kosten für Biostimulatoren-Behandlungen variieren unterschiedlich und richten sich nach dem gewählten Präparat und Behandlungsbereich. Bei Best of You erstellen wir Ihnen gerne ein persönliches, unverbindliches Angebot nach einer ausführlichen Beratung.',
    },
  ],
};

export const bodyshapingCategoryPageData: TreatmentCategoryPageData = {
  id: 'treatment_category_bodyshaping',
  heroSection: {
    image: {
      src: '/behandlungen/bodyshaping/bodyshaping.webp',
      alt: 'Bodyshaping treatment in Bonn - Best of You',
    },
    categoryBadge: 'Bodyshaping',
    title: 'Bodyshaping Behandlungen',
    description: 'bei Best of You Aesthetics in Bonn',
  },
  shortInfo: {
    shortFacts: [
      { label: 'Betäubung', value: 'Anästhesiecreme' },
      { label: 'Kosten', value: 'ab 250 €' },
      { label: 'Behandlungs-Dauer', value: '30-45 Minuten' },
      { label: 'Ausfallzeit', value: '1-3 Tage' },
      { label: 'Nachsorge', value: '48h kein Sport, keine Sauna, Sonnenschutz' },
      { label: 'Arbeitsfähig', value: 'sofort' },
    ],
  },
  introduction: {
    title: 'Über Bodyshaping Behandlungen',
    text: 'Ihr Traumkörper ohne Operation – das ist möglich! Unsere innovativen Bodyshaping Behandlungen bei Best of You helfen Ihnen dabei, Problemzonen zu reduzieren und Ihre natürliche Körperform zu optimieren. Mit modernsten, schonenden Methoden erreichen Sie nachhaltige Ergebnisse für mehr Selbstvertrauen und Wohlbefinden.',
  },
  infoSections: [
    {
      title: 'Was ist Bodyshaping und wie funktioniert es?',
      content:
        'Bodyshaping umfasst alle nicht-operativen Methoden zur Körperformung und Fettreduktion. Durch gezielte Behandlungen können wir Problemzonen reduzieren, die Haut straffen und Ihre natürliche Körperform optimieren. Die Ergebnisse sind nachhaltig und natürlich.',
    },
    {
      title: 'Welche Bodyshaping Behandlungen bieten wir an?',
      content:
        'Bei Best of You bieten wir verschiedene bewährte Bodyshaping Methoden, die individuell auf Ihre Bedürfnisse abgestimmt werden.',
      botoxTreatments: [
        {
          key: 'abnehmespritze',
          name: 'Abnehmespritze',
          description: 'Gezielte Fettreduktion durch Injektionen ohne Operation.',
        },
        {
          key: 'lipolyse',
          name: 'Lipolyse (Fett-weg-Spritze)',
          description: 'Effektive Fettreduktion durch gezielte Injektionen in Problemzonen.',
        },
        {
          key: 'sculptrabody',
          name: 'Sculptra® Body',
          description: 'Natürliche Hautstraffung durch Stimulation der Kollagenproduktion.',
        },
      ],
    },
    {
      title: 'Individuelle Beratung und Behandlung',
      content:
        'Jeder Körper ist einzigartig. Bei Best of You erstellen wir für Sie einen individuellen Behandlungsplan, der optimal auf Ihre Bedürfnisse und Ziele abgestimmt ist. Wir beraten Sie umfassend über alle Möglichkeiten und begleiten Sie auf Ihrem Weg zu mehr Wohlbefinden.',
    },
    {
      title: 'Kosten und Beratung',
      content:
        'Die Kosten für Bodyshaping Behandlungen variieren unterschiedlich und richten sich nach der gewählten Methode und dem Behandlungsbereich. Bei Best of You erstellen wir Ihnen gerne ein persönliches, unverbindliches Angebot nach einer ausführlichen Beratung.',
    },
  ],
};

// Level 1: Behandlungen overview page data
export const behandlungenPageData: BehandlungenPageData = {
  id: 'behandlungen_overview',
  pageHeader: {
    topText: 'BEST OF YOU',
    mainTitle: 'Ästhetische Medizin in Bonn',
  },
  treatmentSections: [
    {
      image: {
        src: '/behandlungen/faltenbehandlungen.webp',
        alt: 'Woman with closed eyes and gentle smile, representing beauty and skincare',
      },
      imagePosition: 'right',
      title: 'Faltenbehandlungen',
      description:
        'Unsere Haut durchläuft im Laufe des Lebens natürliche Veränderungen. Mit zunehmendem Alter entstehen Falten durch Gesichtsmimik, nachlassende Hautfeuchtigkeit oder äußere Umwelteinflüsse. Bei Best of You behandeln wir Gesichtsfalten wie Stirnfalten, Zornesfalten, Lachfalten, usw. mit modernsten Methoden. Wir bieten Ihnen umfassende Lösungen, um Ihre Gesichtshaut wieder straff und jugendlich wirken zu lassen.',
      button: {
        text: 'FALTENBEHANDLUNGEN',
        href: '/{lang}/behandlungen/faltenbehandlungen',
      },
    },
    {
      image: {
        src: '/behandlungen/gesichtsbehandlungen.webp',
        alt: 'Professional aesthetic treatment consultation',
      },
      imagePosition: 'left',
      title: 'Gesichtsbehandlungen',
      description:
        'Der erste Eindruck ist entscheidend. Unser Gesicht ist oft der erste Blickfang für andere Menschen. Ein harmonisches Gesicht mit definierten Konturen, natürlich geformten Lippen und ausgewogenen Proportionen entspricht dem heutigen Schönheitsideal. Viele Menschen empfinden jedoch bestimmte Gesichtsmerkmale als störend. Bereits kleine, gezielte Behandlungen können zu einem völlig neuen Selbstvertrauen und Wohlbefinden führen.',
      button: {
        text: 'GESICHTSBEHANDLUNGEN',
        href: '/{lang}/behandlungen/gesichtsbehandlungen',
      },
    },
    {
      image: {
        src: '/behandlungen/koerperbehandlungen.webp',
        alt: 'Body contouring and aesthetic treatments',
      },
      imagePosition: 'right',
      title: 'Körperbehandlungen',
      description:
        'Jeder kennt Problemzonen am Körper. Kleine Fettansammlungen und nachlassende Hautspannung können zu einer emotionalen Belastung werden, wenn Betroffene sich nicht mehr wohl in ihrer Haut fühlen und an Selbstvertrauen verlieren. Besonders belastend kann auch übermäßiges Schwitzen sein – unangenehme Gerüche und durchgeschwitzte Kleidung führen oft zu sozialem Rückzug. Bei Best of You eliminieren wir mit der Fett-weg-Spritze Ihre Problemzonen und behandeln überaktive Schweißdrüsen mit Botox® – für ein völlig neues Körpergefühl und mehr Lebensqualität.',
      button: {
        text: 'KÖRPERBEHANDLUNGEN',
        href: '/{lang}/behandlungen/koerperbehandlungen',
      },
    },
    {
      image: {
        src: '/webp-gen/medizinische-behandlungen.webp',
        alt: 'Medizinische Botox Behandlungen für Migräne und Kiefergelenkbeschwerden',
      },
      imagePosition: 'left',
      title: 'Medizinische Behandlungen',
      description:
        'Botox® wird nicht nur in der ästhetischen Medizin eingesetzt, sondern auch zur erfolgreichen Behandlung verschiedener medizinischer Beschwerden. Bei Best of You behandeln unsere approbierten Ärzte chronische Migräne, Zähneknirschen (Bruxismus) und Kiefergelenkbeschwerden (CMD) mit gezielten Botox®-Injektionen. Diese Behandlungen können Schmerzen lindern, die Häufigkeit von Beschwerden reduzieren und Ihre Lebensqualität deutlich verbessern.',
      button: {
        text: 'MEDIZINISCHE BEHANDLUNGEN',
        href: '/{lang}/behandlungen/medizinische-behandlungen',
      },
    },
    {
      image: {
        src: '/behandlungen/beratung.webp',
        alt: 'Persönliche Beratung für Schönheitsbehandlungen mit unseren Experten',
      },
      imagePosition: 'left',
      title: 'Beratung',
      description:
        'Sie interessieren sich für eine unserer Behandlungen? Unsere erfahrenen ÄrztenInnen nehmen sich gerne Zeit für Ihre persönlichen Anliegen und beantworten alle Fragen zu unseren Behandlungsmöglichkeiten. Ihre Zufriedenheit steht für uns an oberster Stelle, weshalb unsere Spezialisten individuell auf Ihre Wünsche und Bedürfnisse eingehen. Vereinbaren Sie noch heute einen Beratungstermin in unserer Praxis für ästhetische Medizin – wir freuen uns darauf, Sie kennenzulernen und gemeinsam den besten Weg für Sie zu finden.',
      button: {
        text: 'BERATUNG ANFRAGEN',
        href: '/{lang}/kontakt?source=behandlungen',
      },
    },
  ],
};

// Termin buchen page data
export const terminBuchenPageData: TerminBuchenPageData = {
  id: 'termin-buchen',
  heroSection: {
    topText: 'TERMIN BUCHEN',
    mainTitle: 'Vereinbaren Sie Ihren Beratungs- oder Behandlungstermin',
  },
  vipSection: {
    title: 'Frühbucher-Rabatt sichern',
    subtitle: 'Sichern Sie sich jetzt Ihren exklusiven Frühbucher-Rabatt von 20%!',
    description:
      'Melden Sie sich für unsere VIP-Liste an und sichern Sie sich Ihren Rabatt für die erste Behandlung. Buchen Sie jetzt Ihren Beratungs- oder Behandlungstermin! Angebot gültig nur bis Ende Oktober.',
    primaryButton: {
      text: 'Jetzt VIP-Liste anmelden',
      href: '#vip-form',
    },
    secondaryButton: {
      text: 'Termin direkt buchen',
      href: '#appointment-form',
    },
  },
  contactInfo: {
    address: {
      name: 'Best of You Aesthetics',
      street: 'Am Michaelshof 4A 3.OG',
      city: '53177 Bonn',
    },
    phone: 'Kommt bald',
    email: 'info@bestofyou-aesthetic.de',
    hours: ['Nach Terminvereinbarung', '(Wochenende im Soft Opening vor Ort)'],
  },
  benefits: {
    title: 'Was Sie bei Ihrem Beratungs- oder Behandlungstermin erwartet',
    items: [
      {
        icon: 'info',
        title: 'Unverbindliche Beratung oder direkte Behandlung',
        description:
          'Unsere erfahrenen Ärzte beraten Sie ausführlich über alle Behandlungsmöglichkeiten ohne Verpflichtung oder führen Ihre gewünschte Behandlung direkt durch.',
      },
      {
        icon: 'check',
        title: 'Individuelle Behandlung',
        description:
          'Jede Behandlung wird auf Ihre persönlichen Bedürfnisse und Wünsche maßgeschneidert.',
      },
      {
        icon: 'heart',
        title: 'Moderne Methoden',
        description:
          'Wir verwenden die neuesten Technologien und bewährten Behandlungsmethoden für optimale Ergebnisse.',
      },
    ],
  },
};

// Type-safe getter functions for specific page types
export function getBehandlungenPageData(): BehandlungenPageData {
  return behandlungenPageData;
}

export function getTerminBuchenPageData(): TerminBuchenPageData {
  return terminBuchenPageData;
}

export function getTreatmentCategoryPageData(pageId: string): TreatmentCategoryPageData {
  switch (pageId) {
    case 'treatment_category_botox':
      return botoxCategoryPageData;
    case 'treatment_category_hyaluron':
      return hyaluronCategoryPageData;
    case 'treatment_category_anti_aging':
      return antiAgingCategoryPageData;
    case 'treatment_category_biostimulatoren':
      return biostimulatorenCategoryPageData;
    case 'treatment_category_bodyshaping':
      return bodyshapingCategoryPageData;
    default:
      return botoxCategoryPageData; // Default fallback
  }
}

// Future: Level 3 individual treatment getter function
// export function getIndividualTreatmentPageData(pageId: string): IndividualTreatmentPageData {
//   // Implementation for individual treatments like stirnfalten, augenbraunlifting, etc.
// }
