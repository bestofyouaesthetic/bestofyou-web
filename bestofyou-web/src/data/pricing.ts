export interface PricingTreatment {
  name: string;
  price: string;
  description?: string;
  link?: string;
}

export interface PricingCategory {
  title: string;
  description: string;
  treatments: PricingTreatment[];
  link?: string;
}

export const pricingData: PricingCategory[] = [
  {
    title: 'Botox® Behandlungen',
    description:
      'Professionelle Faltenbehandlung mit Botox® für natürliche, strahlende Ergebnisse',
    link: '/de/behandlungen/botox',
    treatments: [
      { name: 'Stirnfalten', price: 'ab 150 €', link: '/de/behandlungen/botox/stirnfalten' },
      { name: 'Zornesfalte', price: 'ab 190 €', link: '/de/behandlungen/botox/zornesfalte' },
      { name: 'Krähenfüße', price: 'ab 120 €', link: '/de/behandlungen/botox/kraehenfuesse' },
      {
        name: 'Augenbrauenlifting',
        price: 'ab 150 €',
        link: '/de/behandlungen/botox/augenbrauenlifting',
      },
      {
        name: 'Mundwinkel anheben',
        price: 'ab 200 €',
        link: '/de/behandlungen/botox/mundwinkelanheben',
      },
      {
        name: 'Nasenspitze anheben (Botox)',
        price: 'ab 150 €',
        link: '/de/behandlungen/botox/nasenspitzeanheben',
      },
      { name: 'Bunny Lines', price: 'ab 120 €', link: '/de/behandlungen/botox/bunnylines' },
      { name: 'Lip Flip', price: 'ab 200 €', link: '/de/behandlungen/botox/lipflip' },
      { name: 'Micro-Botox®', price: 'ab 200 €', link: '/de/behandlungen/botox/microbotox' },
      { name: 'Migräne Behandlung', price: 'ab 300 €', link: '/de/behandlungen/botox/migraene' },
      {
        name: 'Zähneknirschen Behandlung',
        price: 'ab 350 €',
        link: '/de/behandlungen/botox/zaehneknirschenbehandlung',
      },
      {
        name: 'Gesichtsverschmälerung mit Botox',
        price: 'ab 350 €',
        link: '/de/behandlungen/botox/gesichtsverschmaelerung',
      },
      {
        name: 'Gummy Smile Korrektur',
        price: 'ab 200 €',
        link: '/de/behandlungen/botox/gummysmile',
      },
      {
        name: 'Schwitzen Behandlung (Hyperhidrose)',
        price: 'ab 350 €',
        link: '/de/behandlungen/botox/schwitzenbehandlung',
      },
    ],
  },
  {
    title: 'Hyaluron Behandlungen',
    description: 'Volumenaufbau und Konturierung mit hochwertiger Hyaluronsäure',
    link: '/de/behandlungen/hyaluron',
    treatments: [
      {
        name: 'Lippenvergrößerung',
        price: 'ab 280 €',
        link: '/de/behandlungen/hyaluron/lippenaufspritzen',
      },
      { name: 'Russian Lips', price: 'ab 280 €', link: '/de/behandlungen/hyaluron/russianlipps' },
      {
        name: 'Nasolabialfalten',
        price: 'ab 300 €',
        link: '/de/behandlungen/hyaluron/nasolabialfalte',
      },
      {
        name: 'Marionetten-/Mundfalten',
        price: 'ab 250 €',
        link: '/de/behandlungen/hyaluron/marionettenfalten',
      },
      {
        name: 'Augenringe/Tränenrinne',
        price: 'ab 350 €',
        link: '/de/behandlungen/hyaluron/traenenrinne',
      },
      { name: 'Wangenvolumen', price: 'ab 300 €', link: '/de/behandlungen/hyaluron/wangenaufbau' },
      {
        name: 'Hyaluronidase (Auflösung)',
        price: 'ab 200 €',
        link: '/de/behandlungen/hyaluron/hyaluronidase',
      },
      {
        name: 'Jawline Contouring',
        price: 'ab 400 €',
        link: '/de/behandlungen/hyaluron/jawlinecontouring',
      },
      { name: 'Kinnaufbau', price: 'ab 250 €', link: '/de/behandlungen/hyaluron/kinnaufbau' },
      {
        name: 'Mund-/Raucherfalten',
        price: 'ab 250 €',
        link: '/de/behandlungen/hyaluron/mundfalten',
      },
      {
        name: 'Nasenkorrektur (non-invasiv)',
        price: 'ab 300 €',
        link: '/de/behandlungen/hyaluron/nasenkorrektur',
      },
      {
        name: 'V-Lift (Facelifting ohne OP)',
        price: 'ab 400 €',
        link: '/de/behandlungen/hyaluron/vlift',
      },
    ],
  },
  {
    title: 'Biostimulatoren & Skinbooster',
    description: 'Natürliche Hautverjüngung durch körpereigene Prozesse',
    link: '/de/behandlungen/biostimulatoren',
    treatments: [
      {
        name: 'Polynukleotide',
        price: 'ab 350 €',
        link: '/de/behandlungen/biostimulatoren/polynukleotide',
      },
      {
        name: 'Profhilo® Gesicht (evtl. Body gesondert)',
        price: 'ab 300 €',
        link: '/de/behandlungen/biostimulatoren/profhilo',
      },
      {
        name: 'PRP-Behandlung Gesicht / Haare',
        price: 'ab 300 € (nach Areal)',
        link: '/de/behandlungen/biostimulatoren/prpbehandlung',
      },
      {
        name: 'Radiesse®',
        price: 'ab 550 € (je nach ml)',
        link: '/de/behandlungen/biostimulatoren/radiesse',
      },
      {
        name: 'Sculptra® Gesicht/Hals/Dekolleté/Oberarme',
        price: 'ab 500 €',
        link: '/de/behandlungen/biostimulatoren/sculptra',
      },
      {
        name: 'Skinbooster Dekolleté',
        price: 'ab 250 €',
        link: '/de/behandlungen/biostimulatoren/skinbooster',
      },
      {
        name: 'Skinbooster Gesicht',
        price: 'ab 250 €',
        link: '/de/behandlungen/biostimulatoren/skinbooster',
      },
    ],
  },
  {
    title: 'Anti-Aging',
    description: 'Ganzheitliche Anti-Aging-Behandlungen für natürliche Verjüngung',
    link: '/de/behandlungen/anti-aging',
    treatments: [
      {
        name: 'Dekolletéverjüngung',
        price: 'ab 250 €',
        link: '/de/behandlungen/anti-aging/dekolleteverjuengung',
      },
      { name: 'Fadenlifting', price: 'ab 400 €', link: '/de/behandlungen/anti-aging/fadenlifting' },
      {
        name: 'Halsstraffung',
        price: 'ab 300 €',
        link: '/de/behandlungen/anti-aging/halsstraffung',
      },
      {
        name: 'Handverjüngung',
        price: 'ab 250 €',
        link: '/de/behandlungen/anti-aging/handverjuengung',
      },
      { name: 'Mesotherapie', price: 'ab 250 €', link: '/de/behandlungen/anti-aging/mesotherapie' },
      {
        name: 'PRP-Behandlung (Anti-Aging)',
        price: 'ab 280 €',
        link: '/de/behandlungen/biostimulatoren/prpbehandlung',
      },
    ],
  },
  {
    title: 'Bodyshaping',
    description: 'Nicht-operative Körperformung und Fettreduktion',
    link: '/de/behandlungen/bodyshaping',
    treatments: [
      {
        name: 'Abnehmespritze',
        price: 'ab 450 €',
        link: '/de/behandlungen/bodyshaping/abnehmespritze',
      },
      {
        name: 'Lipolyse (Fett-weg-Spritze): Gesicht',
        price: 'ab 220 €, Body ab 300 €',
        link: '/de/behandlungen/bodyshaping/lipolyse',
      },
      {
        name: 'Sculptra® Body',
        price: 'ab 450 €',
        link: '/de/behandlungen/bodyshaping/sculptrabody',
      },
    ],
  },
];

// Helper function to get all pricing categories
export function getAllPricingCategories(): PricingCategory[] {
  return pricingData;
}

// Helper function to get a specific category by title
export function getPricingCategory(title: string): PricingCategory | undefined {
  return pricingData.find(category => category.title === title);
}
