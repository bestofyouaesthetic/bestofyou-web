export type MenuKey =
  | 'behandlungen'
  | 'botox'
  | 'hyaluron'
  | 'biostimulatoren'
  | 'antiAging'
  | 'bodyshaping'
  | 'augenbrauenlifting'
  | 'migraeneBehandlung'
  | 'schwitzenBehandlung'
  | 'zaehneknirschenBehandlung'
  | 'bunnyLines'
  | 'gesichtsverschmaelerung'
  | 'gummySmile'
  | 'kraehenfuesse'
  | 'lipFlip'
  | 'stirnfalten'
  | 'microBotox'
  | 'mundwinkelAnheben'
  | 'nasenspitzeAnheben'
  | 'zornesfalte'
  | 'hyaluronidase'
  | 'jawlineContouring'
  | 'kinnaufbau'
  | 'lippenAufspritzen'
  | 'marionettenfalten'
  | 'mundfalten'
  | 'nasenkorrektur'
  | 'russianLipps'
  | 'nasolabialfalte'
  | 'traenenrinne'
  | 'vLift'
  | 'wangenaufbau'
  | 'polynukleotide'
  | 'prpBehandlung'
  | 'profhilo'
  | 'radiesse'
  | 'sculptra'
  | 'skinbooster'
  | 'prpBehandlungAntiAging'
  | 'mesotherapie'
  | 'halsstraffung'
  | 'dekolleteVerjuengung'
  | 'handverjuengung'
  | 'fadenlifting'
  | 'sonnengeschaedigteHaut'
  | 'abnehmespritze'
  | 'lipolyse'
  | 'sculptraBody';

export const menuLabels: Record<MenuKey, string> = {
  // Main menu item
  behandlungen: 'BEHANDLUNGEN',

  // Category titles
  botox: 'Botox ®',
  hyaluron: 'Hyaluron',
  biostimulatoren: 'Biostimulatoren & Skinbooster',
  antiAging: 'Anti Aging',
  bodyshaping: 'Bodyshaping',

  // Botox treatments
  augenbrauenlifting: 'Augenbrauenlifting',
  migraeneBehandlung: 'Migräne Behandlung',
  schwitzenBehandlung: 'Schwitzen Behandlung',
  zaehneknirschenBehandlung: 'Zähneknirschen Behandlung',
  bunnyLines: 'Bunny Lines',
  gesichtsverschmaelerung: 'Gesichtsverschmälerung',
  gummySmile: 'Gummy Smile',
  kraehenfuesse: 'Krähenfüße entfernen',
  lipFlip: 'Lip Flip',
  stirnfalten: 'Stirnfalten',
  microBotox: 'Micro-Botox®',
  mundwinkelAnheben: 'Mundwinkel anheben',
  nasenspitzeAnheben: 'Nasenspitze anheben',
  zornesfalte: 'Zornesfalte',

  // Hyaluronic Acid treatments
  hyaluronidase: 'Hyaluronidase',
  jawlineContouring: 'Jawline Contouring',
  kinnaufbau: 'Kinnaufbau',
  lippenAufspritzen: 'Lippen aufspritzen',
  marionettenfalten: 'Marionettenfalten',
  mundfalten: 'Mundfalten/Raucherfalten',
  nasenkorrektur: 'Nasenkorrektur',
  russianLipps: 'Russian Lipps',
  nasolabialfalte: 'Nasolabialfalte',
  traenenrinne: 'Tränenrinne/Augenringe',
  vLift: 'V-Lift – Facelifting ohne OP',
  wangenaufbau: 'Wangenaufbau',

  // Biostimulators & Skinboosters
  polynukleotide: 'Polynukleotide',
  prpBehandlung: 'PRP Behandlung',
  profhilo: 'Profhilo®',
  radiesse: 'Radiesse®',
  sculptra: 'Sculptra®',
  skinbooster: 'Skinbooster',

  // Anti Aging treatments
  prpBehandlungAntiAging: 'PRP-Behandlung',
  mesotherapie: 'Mesotherapie',
  halsstraffung: 'Halsstraffung',
  dekolleteVerjuengung: 'Dekolletéverjüngung',
  handverjuengung: 'Handverjüngung',
  fadenlifting: 'Fadenlifting',
  sonnengeschaedigteHaut: 'Sonnengeschädigte Haut',

  // Body Shaping treatments
  abnehmespritze: 'Abnehmespritze',
  lipolyse: 'Lipolyse (Fett-weg-Spritze)',
  sculptraBody: 'Sculptra® Body',
};

export interface MenuItem {
  titleKey: MenuKey;
  itemKeys: MenuKey[];
}

export const menuConfig: MenuItem[] = [
  {
    titleKey: 'botox',
    itemKeys: [
      'augenbrauenlifting',
      'migraeneBehandlung',
      'schwitzenBehandlung',
      'zaehneknirschenBehandlung',
      'bunnyLines',
      'gesichtsverschmaelerung',
      'gummySmile',
      'kraehenfuesse',
      'lipFlip',
      'microBotox',
      'mundwinkelAnheben',
      'nasenspitzeAnheben',
      'stirnfalten',
      'zornesfalte',
    ],
  },
  {
    titleKey: 'hyaluron',
    itemKeys: [
      'hyaluronidase',
      'jawlineContouring',
      'kinnaufbau',
      'lippenAufspritzen',
      'marionettenfalten',
      'mundfalten',
      'nasenkorrektur',
      'russianLipps',
      'nasolabialfalte',
      'traenenrinne',
      'vLift',
      'wangenaufbau',
    ],
  },
  {
    titleKey: 'biostimulatoren',
    itemKeys: [
      'polynukleotide',
      'prpBehandlung',
      'profhilo',
      'radiesse',
      'sculptra',
      'skinbooster',
    ],
  },
  {
    titleKey: 'antiAging',
    itemKeys: [
      'prpBehandlungAntiAging',
      'mesotherapie',
      'halsstraffung',
      'dekolleteVerjuengung',
      'handverjuengung',
      'fadenlifting',
      'sonnengeschaedigteHaut',
    ],
  },
  {
    titleKey: 'bodyshaping',
    itemKeys: ['abnehmespritze', 'lipolyse', 'sculptraBody'],
  },
];
