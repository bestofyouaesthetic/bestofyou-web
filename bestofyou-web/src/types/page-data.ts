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
      'Eröffnung Ende September/Anfang Oktober 2025! Sichern Sie sich jetzt Ihren exklusiven Frühbucher-Rabatt von 20%. Unsere erfahrenen Ärzte bieten maßgeschneiderte Lösungen für natürliche, strahlende Ergebnisse.',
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
      imageUrl: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/botox/botox_home_card_2.webp',
      href: '/behandlungen/botox',
    },
    {
      key: 'hyaluron',
      name: 'Hyaluron',
      description:
        'Volumengebung und Konturierung für natürlich schöne Gesichtszüge. Hochwertige Hyaluronsäure für optimale Ergebnisse.',
      imageUrl:
        'https://res.cloudinary.com/dxf2yr7ql/image/upload/hyaluron/hyaluron_home_card_2.webp',
      href: '/behandlungen/hyaluron',
    },
    {
      key: 'antiAging',
      name: 'Anti-Aging',
      description:
        'Ganzheitliche Anti-Aging-Behandlungen für jugendliche, strahlende Haut. Moderne Verfahren für nachhaltige Ergebnisse.',
      imageUrl: '/faltenbehandlung.webp',
      href: '/behandlungen/anti-aging',
    },
    {
      key: 'biostimulatoren',
      name: 'Biostimulatoren & Skinbooster',
      description:
        'Natürliche Hautverjüngung durch körpereigene Prozesse. Innovative Biostimulatoren für nachhaltige Ergebnisse.',
      imageUrl:
        'https://res.cloudinary.com/dxf2yr7ql/image/upload/biostimulatoren/biostimulatoren_home_card_2.webp',
      href: '/behandlungen/biostimulatoren',
    },
    {
      key: 'bodyshaping',
      name: 'Bodyshaping',
      description:
        'Gezielte perfekte Körperform ohne Operation. Moderne Behandlungen für eine definierte, natürliche Silhouette.',
      imageUrl:
        'https://res.cloudinary.com/dxf2yr7ql/image/upload/bodyshaping/bodyshaping_home_card_2.webp',
      href: '/behandlungen/bodyshaping',
    },
  ],
  contactSection: {
    title: 'Persönliche Beratung',
    description:
      'Haben Sie Fragen zu unseren Behandlungen? Wir beraten Sie gerne persönlich und individuell.',
    ctaText: 'Beratung anfragen',
    ctaHref: '/kontakt?source=home',
  },
};

// Level 2: Treatment category page data objects
export const botoxCategoryPageData: TreatmentCategoryPageData = {
  id: 'treatment_category_botox',
  heroSection: {
    image: {
      src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/botox/botox.webp',
      alt: 'Botox treatment in Bonn - Best of You Ästhetik',
    },
    categoryBadge: 'Botox ®',
    title: 'Botox® Behandlungen in Bonn',
    description: '',
  },
  shortInfo: {
    shortFacts: [
      { label: 'Betäubung', value: 'Lokalanästhesie' },
      { label: 'Kosten', value: 'ab 120 €' },
      { label: 'Behandlungs-Dauer', value: 'ca. 20 Minuten' },
      { label: 'Ausfallzeit', value: 'keine' },
      { label: 'Nachsorge', value: 'kein ausgiebiges Sonnenbaden direkt nach der Behandlung' },
      { label: 'Arbeitsfähig', value: 'sofort' },
    ],
  },
  introduction: {
    title: 'Über Botox® Behandlungen',
    text: 'Sie wünschen sich glatte und frische Haut, die nicht durch mimikbedingte Falten geprägt ist? Wir von Best of You Ästhetik können Ihnen diesen Wunsch mittels einer professionellen Botox® Faltenbehandlung erfüllen! Bei Best of You Ästhetik stehen Ihnen erfahrene Ärzte mit langjähriger Expertise zur Seite und verhelfen Ihnen zu einem jüngeren und frischeren Aussehen.',
  },
  infoSections: [
    {
      title: 'Was ist Botox® und wie wirkt es?',
      content:
        'Botox® ist ein bewährtes Präparat, das die Kommunikation zwischen Nerven und Muskeln gezielt beeinflusst. In der ästhetischen Medizin wird es zur Entspannung der Gesichtsmuskulatur eingesetzt, wodurch Falten und Krähenfüße deutlich reduziert werden. Die Wirkung setzt bereits nach wenigen Tagen ein und hält etwa 3-6 Monate an.',
    },
    {
      title: 'Welche Falten können behandelt werden?',
      content:
        'Botox® eignet sich hervorragend für die Behandlung verschiedener Falten und Gesichtsbereiche. Bei Best of You Ästhetik beraten wir Sie individuell zu den für Sie geeigneten Behandlungsmöglichkeiten.',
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
          key: 'mundwinkelAnheben',
          name: 'Mundwinkel anheben',
          description:
            'Korrektur hängender Mundwinkel für ein freundlicheres, jüngeres Erscheinungsbild.',
        },
        {
          key: 'nasenspitzeAnheben',
          name: 'Nasenspitze anheben',
          description:
            'Subtile Anhebung der Nasenspitze für eine harmonischere Gesichtsproportion.',
        },
        {
          key: 'bunnyLines',
          name: 'Bunny Lines',
          description: 'Behandlung der Nasenfalten für ein harmonisches und entspanntes Lächeln.',
        },
        {
          key: 'lipFlip',
          name: 'Lip Flip',
          description:
            'Subtile Lippenkorrektur für ein volleres, definiertes Lächeln ohne Volumen.',
        },
        {
          key: 'microBotox',
          name: 'Micro-Botox®',
          description: 'Mikro-Botox® für feine, natürliche Verjüngung und Hautverbesserung.',
        },
        {
          key: 'migraeneBehandlung',
          name: 'Migräne Behandlung',
          description: 'Behandlung von chronischer Migräne mit Botox® für Linderung der Symptome.',
        },
        {
          key: 'zaehneknirschenBehandlung',
          name: 'Zähneknirschen Behandlung',
          description:
            'Entspannung der Kaumuskulatur zur Behandlung von Zähneknirschen und Kieferverspannungen.',
        },
        {
          key: 'gesichtsverschmaelerung',
          name: 'Gesichtsverschmälerung',
          description:
            'Gezielte Gesichtsverschmälerung für eine elegante, definierte Gesichtsform.',
        },
        {
          key: 'gummySmile',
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
          key: 'schwitzenBehandlung',
          name: 'Schwitzen Behandlung',
          description:
            'Behandlung von übermäßigem Schwitzen (Hyperhidrose) in verschiedenen Körperbereichen.',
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
        'Die Kosten für eine Botox®-Behandlung beginnen bei 120 € und richten sich nach dem individuellen Behandlungsbedarf. Bei Best of You Ästhetik erstellen wir Ihnen gerne ein persönliches, unverbindliches Angebot nach einer ausführlichen Beratung.',
    },
  ],
};

export const hyaluronCategoryPageData: TreatmentCategoryPageData = {
  id: 'treatment_category_hyaluron',
  heroSection: {
    image: {
      src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/hyaluron/hyaluron.webp',
      alt: 'Hyaluron treatment in Bonn - Best of You Ästhetik',
    },
    categoryBadge: 'Hyaluron',
    title: 'Hyaluron Behandlungen in Bonn',
    description:
      'Professionelle Hyaluron Behandlungen in Bonn bei Best of You Ästhetik. Natürliche Volumenaufbau, Lippenvergrößerung und Gesichtsverjüngung durch erfahrene Ärzte.',
  },
};

export const antiAgingCategoryPageData: TreatmentCategoryPageData = {
  id: 'treatment_category_anti_aging',
  heroSection: {
    image: {
      src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/anti-aging/anti-aging.webp',
      alt: 'Anti-Aging treatment in Bonn - Best of You Ästhetik',
    },
    categoryBadge: 'Anti-Aging',
    title: 'Anti-Aging Behandlungen in Bonn',
    description:
      'Professionelle Anti-Aging Behandlungen in Bonn bei Best of You Ästhetik. Hautverjüngung, Faltenbehandlung und natürliche Ergebnisse durch moderne Methoden.',
  },
};

export const biostimulatorenCategoryPageData: TreatmentCategoryPageData = {
  id: 'treatment_category_biostimulatoren',
  heroSection: {
    image: {
      src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/biostimulatoren/biostimulatoren.webp',
      alt: 'Biostimulatoren treatment in Bonn - Best of You Ästhetik',
    },
    categoryBadge: 'Biostimulatoren',
    title: 'Biostimulatoren Behandlungen in Bonn',
    description:
      'Professionelle Biostimulatoren Behandlungen in Bonn bei Best of You Ästhetik. Collagenaufbau, Hautstraffung und natürliche Verjüngung durch innovative Präparate.',
  },
};

export const bodyshapingCategoryPageData: TreatmentCategoryPageData = {
  id: 'treatment_category_bodyshaping',
  heroSection: {
    image: {
      src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/bodyshaping/bodyshaping.webp',
      alt: 'Bodyshaping treatment in Bonn - Best of You Ästhetik',
    },
    categoryBadge: 'Bodyshaping',
    title: 'Bodyshaping Behandlungen in Bonn',
    description:
      'Professionelle Bodyshaping Behandlungen in Bonn bei Best of You Ästhetik. Fettreduktion, Körperstraffung und Figurverfeinerung durch moderne Methoden.',
  },
};

// Level 1: Behandlungen overview page data
export const behandlungenPageData: BehandlungenPageData = {
  id: 'behandlungen_overview',
  pageHeader: {
    topText: 'BEST OF YOU',
    mainTitle: 'Schönheitsbehandlungen in Bonn',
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
        'Unsere Haut durchläuft im Laufe des Lebens natürliche Veränderungen. Mit zunehmendem Alter entstehen Falten durch Gesichtsmimik, nachlassende Hautfeuchtigkeit oder äußere Umwelteinflüsse. Bei Best of You Ästhetik behandeln wir Zornesfalten, Krähenfüße, Stirnfalten und Augenringe mit modernsten Methoden. Wir bieten Ihnen umfassende Lösungen, um Ihre Gesichtshaut und das Dekolleté wieder straff und jugendlich wirken zu lassen.',
      button: {
        text: 'FALTENBEHANDLUNGEN',
        href: '/{lang}/behandlungen/anti-aging',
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
        href: '/{lang}/behandlungen/hyaluron',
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
        'Jeder kennt Problemzonen am Körper. Kleine Fettansammlungen und nachlassende Hautspannung können zu einer emotionalen Belastung werden, wenn Betroffene sich nicht mehr wohl in ihrer Haut fühlen und an Selbstvertrauen verlieren. Besonders belastend kann auch übermäßiges Schwitzen sein – unangenehme Gerüche und durchgeschwitzte Kleidung führen oft zu sozialem Rückzug. Bei Best of You Ästhetik eliminieren wir mit der Fett-weg-Spritze Ihre Problemzonen und behandeln überaktive Schweißdrüsen mit Botox® – für ein völlig neues Körpergefühl und mehr Lebensqualität.',
      button: {
        text: 'KÖRPERBEHANDLUNGEN',
        href: '/{lang}/behandlungen/bodyshaping',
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
        'Sie interessieren sich für eine unserer Behandlungen? Unsere erfahrenen Fachärzte nehmen sich gerne Zeit für Ihre persönlichen Anliegen und beantworten alle Fragen zu unseren Behandlungsmöglichkeiten. Ihre Zufriedenheit steht für uns an oberster Stelle, weshalb unsere Spezialisten individuell auf Ihre Wünsche und Bedürfnisse eingehen. Vereinbaren Sie noch heute einen Beratungstermin in unserer Praxis – wir freuen uns darauf, Sie kennenzulernen und gemeinsam den besten Weg für Sie zu finden.',
      button: {
        text: 'BERATUNG ANFRAGEN',
        href: '/{lang}/kontakt?source=behandlungen',
      },
    },
  ],
};

// Type-safe getter functions for specific page types
export function getBehandlungenPageData(): BehandlungenPageData {
  return behandlungenPageData;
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
