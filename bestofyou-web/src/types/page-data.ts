// Page data models for treatment pages

export interface HeroSectionData {
  image: {
    src: string;
    alt: string;
  };
  categoryBadge: string; // Small golden title above main title with dash
  title: string;
  description: string;
}

export interface PageData {
  id: string;
  heroSection: HeroSectionData;
}

// Botox page data
export const botoxPageData: PageData = {
  id: 'treatment_page_botox',
  heroSection: {
    image: {
      src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/botox/botox.webp',
      alt: 'Botox treatment in Bonn - Best of You Ästhetik',
    },
    categoryBadge: 'Botox ®',
    title: 'Botox® Behandlungen in Bonn',
    description:
      'Professionelle Botox® Behandlungen in Bonn bei Best of You Ästhetik. Erfahrene Ärzte, natürliche Ergebnisse, persönliche Beratung. Jetzt Termin vereinbaren!',
  },
};

// Hyaluron page data
export const hyaluronPageData: PageData = {
  id: 'treatment_page_hyaluron',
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

// Anti-Aging page data
export const antiAgingPageData: PageData = {
  id: 'treatment_page_anti_aging',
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

// Biostimulatoren page data
export const biostimulatorenPageData: PageData = {
  id: 'treatment_page_biostimulatoren',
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

// Bodyshaping page data
export const bodyshapingPageData: PageData = {
  id: 'treatment_page_bodyshaping',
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

// Function to get page data by ID
export function getPageData(pageId: string): PageData {
  switch (pageId) {
    case 'treatment_page_botox':
      return botoxPageData;
    case 'treatment_page_hyaluron':
      return hyaluronPageData;
    case 'treatment_page_anti_aging':
      return antiAgingPageData;
    case 'treatment_page_biostimulatoren':
      return biostimulatorenPageData;
    case 'treatment_page_bodyshaping':
      return bodyshapingPageData;
    default:
      return botoxPageData; // Default fallback
  }
}
