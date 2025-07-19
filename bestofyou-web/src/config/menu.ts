export interface MenuItem {
  title: string;
  items: string[];
}

export interface MenuConfig {
  behandlungen: MenuItem[];
}

export const menuConfig: MenuConfig = {
  behandlungen: [
    {
      title: 'Botox ®',
      items: [
        'Augenbrauenlifting',
        'Migräne Behandlung',
        'Schwitzen Behandlung',
        'Zähneknirschen Behandlung',
        'Bunny Lines',
        'Gesichtsverschmälerung',
        'Gummy Smile',
        'Krähenfüße entfernen',
        'Lip Flip',
        'Micro-Botox®',
        'Mundwinkel anheben',
        'Nasenspitze anheben',
        'Stirnfalten',
        'Zornesfalte',
      ],
    },
    {
      title: 'Hyaluron',
      items: [
        'Hyaluronidase',
        'Jawline Contouring',
        'Kinnaufbau',
        'Lippen aufspritzen',
        'Marionettenfalten',
        'Mundfalten/Raucherfalten',
        'Nasenkorrektur',
        'Russian Lipps',
        'Nasolabialfalte',
        'Tränenrinne/Augenringe',
        'V-Lift – Facelifting ohne OP',
        'Wangenaufbau',
      ],
    },
    {
      title: 'Biostimulatoren & Skinbooster',
      items: [
        'Polynukleotide',
        'PRP Behandlung',
        'Profhilo®',
        'Radiesse®',
        'Sculptra®',
        'Skinbooster',
      ],
    },
    {
      title: 'Anti Aging',
      items: [
        'PRP-Behandlung',
        'Mesotherapie',
        'Halsstraffung',
        'Dekolletéverjüngung',
        'Handverjüngung',
        'Fadenlifting',
        'Sonnengeschädigte Haut',
      ],
    },
    {
      title: 'Bodyshaping',
      items: ['Abnehmespritze', 'Lipolyse (Fett-weg-Spritze)', 'Sculptra® Body'],
    },
  ],
};
