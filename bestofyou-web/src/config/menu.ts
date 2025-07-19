export interface MenuItem {
  title: string;
  items: string[];
}

export interface MenuConfig {
  behandlungen: MenuItem[];
  preise: MenuItem[];
  magazin: MenuItem[];
}

export const menuConfig: MenuConfig = {
  behandlungen: [
    {
      title: 'Botox & Muskelrelaxans',
      items: [
        'Stirnfalten',
        'Zornesfalte',
        'Krähenfüße',
        'Gummy Smile',
        'Masseter',
        'Migräne',
        'Hyperhidrose',
        'Lip Flip',
        'Bunny Lines',
        'Barbie Botox',
        'Gesichtsverschmälerung',
        'Halsfalten',
      ],
    },
    {
      title: 'Hyaluron & Volumenaufbau',
      items: [
        'Lippen aufspritzen',
        'Jawline & Kinn',
        'Wangenaufbau',
        'Tränenrinne',
        'Nasenkorrektur',
        'Marionettenfalten',
        'Nasolabialfalten',
        'V-Lift',
        'Hyaluronidase',
      ],
    },
    {
      title: 'Biostimulatoren & Hautregeneration',
      items: [
        'PRP',
        'Polynukleotide',
        'Skinbooster',
        'Sculptra',
        'Radiesse',
        'Mesotherapie',
        'Profhilo',
        'Enzymtherapie',
      ],
    },
    {
      title: 'Anti-Aging & Hautbildverbesserung',
      items: [
        'Microneedling',
        'Radiofrequenz',
        'Peeling',
        'Fadenlifting',
        'Halsstraffung',
        'Handverjüngung',
        'Sonnenschäden',
      ],
    },
  ],
  preise: [
    {
      title: 'Preisliste',
      items: [],
    },
    {
      title: 'Behandlungspakete',
      items: [],
    },
  ],
  magazin: [],
};
