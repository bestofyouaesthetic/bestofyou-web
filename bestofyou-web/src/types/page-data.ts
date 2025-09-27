// Page data model for treatment pages
export interface PageData {
  id: string; // e.g., "treatment_page_botox"
  heroSection: HeroSectionData;
  // Future: textSection, teaserSections, etc.
}

export interface HeroSectionData {
  image: {
    src: string;
    alt: string;
  };
  categoryBadge: string; // Small golden title above main title with dash
  title: string;
  description: string;
}

// Treatment page IDs
export type TreatmentPageId =
  | 'treatment_page_botox'
  | 'treatment_page_hyaluron'
  | 'treatment_page_anti_aging'
  | 'treatment_page_biostimulatoren'
  | 'treatment_page_bodyshaping';

// Mock data for now - later will be fetched from CMS
export const mockPageData: Record<TreatmentPageId, PageData> = {
  treatment_page_botox: {
    id: 'treatment_page_botox',
    heroSection: {
      image: {
        src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/botox/botox.webp',
        alt: 'Botox® Behandlungen in Bonn - Best of You Ästhetik',
      },
      categoryBadge: 'Botox ®',
      title: 'Botox® Behandlungen in Bonn',
      description:
        'Professionelle Botox® Behandlungen in Bonn bei Best of You Ästhetik. Erfahrene Ärzte, natürliche Ergebnisse, persönliche Beratung. Jetzt Termin vereinbaren!',
    },
  },
  treatment_page_hyaluron: {
    id: 'treatment_page_hyaluron',
    heroSection: {
      image: {
        src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/hyaluron/hyaluron.webp',
        alt: 'Hyaluron Behandlungen in Bonn - Best of You Ästhetik',
      },
      categoryBadge: 'Hyaluron',
      title: 'Hyaluron Behandlungen in Bonn',
      description:
        'Professionelle Hyaluron Behandlungen in Bonn bei Best of You Ästhetik. Natürliche Ergebnisse, erfahrene Ärzte.',
    },
  },
  treatment_page_anti_aging: {
    id: 'treatment_page_anti_aging',
    heroSection: {
      image: {
        src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/anti-aging/anti-aging.webp',
        alt: 'Anti-Aging Behandlungen in Bonn - Best of You Ästhetik',
      },
      categoryBadge: 'Anti-Aging',
      title: 'Anti-Aging Behandlungen in Bonn',
      description:
        'Professionelle Anti-Aging Behandlungen in Bonn bei Best of You Ästhetik. Moderne Methoden für jugendliche Haut.',
    },
  },
  treatment_page_biostimulatoren: {
    id: 'treatment_page_biostimulatoren',
    heroSection: {
      image: {
        src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/biostimulatoren/biostimulatoren.webp',
        alt: 'Biostimulatoren Behandlungen in Bonn - Best of You Ästhetik',
      },
      categoryBadge: 'Biostimulatoren',
      title: 'Biostimulatoren Behandlungen in Bonn',
      description:
        'Professionelle Biostimulatoren Behandlungen in Bonn bei Best of You Ästhetik. Innovative Ansätze für natürliche Ergebnisse.',
    },
  },
  treatment_page_bodyshaping: {
    id: 'treatment_page_bodyshaping',
    heroSection: {
      image: {
        src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/bodyshaping/bodyshaping.webp',
        alt: 'Bodyshaping Behandlungen in Bonn - Best of You Ästhetik',
      },
      categoryBadge: 'Bodyshaping',
      title: 'Bodyshaping Behandlungen in Bonn',
      description:
        'Professionelle Bodyshaping Behandlungen in Bonn bei Best of You Ästhetik. Effektive Methoden für Ihre Traumfigur.',
    },
  },
};

// Function to get page data (mock for now, later will fetch from CMS)
export async function getPageData(pageId: TreatmentPageId): Promise<PageData> {
  // Simulate async fetch
  await new Promise(resolve => setTimeout(resolve, 100));

  const data = mockPageData[pageId];
  if (!data) {
    throw new Error(`Page data not found for ID: ${pageId}`);
  }

  return data;
}
