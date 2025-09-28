export type MenuKey =
  | 'behandlungen'
  | 'botox'
  | 'hyaluron'
  | 'biostimulatoren'
  | 'anti-aging'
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
  | 'sculptraBody'
  | 'personalBeratung';

export const menuLabels: Record<MenuKey, string> = {
  // Main menu item
  behandlungen: 'BEHANDLUNGEN',

  // Category titles
  botox: 'Botox ®',
  hyaluron: 'Hyaluron',
  biostimulatoren: 'Biostimulatoren & Skinbooster',
  'anti-aging': 'Anti Aging',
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

  // Home page special items
  personalBeratung: 'Persönliche Beratung',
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
    titleKey: 'anti-aging',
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

export const promptsConfig = {
  botox: {
    augenbrauenlifting: `A natural portrait of a realistic young woman (late 20s–early 30s) of Middle Eastern descent, with a naturally lifted eyebrow area after Botox for Augenbrauenlifting. Photorealistic, neutral background, soft natural lighting. Shown in a flattering 3/4 angle (not fully facing, not a side profile) to highlight the eyebrow arch. Perfect square (600x600). Face and upper body centered with ~20px padding on left/right; do not crop shoulders on the sides. Crop only from the bottom so shoulders extend naturally below the frame. Transparent background intended. Suitable for an aesthetic clinic hero section. --ar 1:1 --v 6 --q 2`,
    migraeneBehandlung: `A natural portrait of a South Asian woman in her 30s gently touching her temples, looking relieved after Botox treatment for migraines. Photorealistic, neutral background, soft natural lighting. Square (600x600), ~20px padding left/right, no side cropping of shoulders, crop from bottom only. Transparent background intended. Aesthetic clinic hero. --ar 1:1 --v 6 --q 2`,
    schwitzenBehandlung: `Upper body view of a man in his 30s of African descent wearing a light shirt, relaxed and confident after Botox treatment for excessive underarm sweating. Photorealistic, neutral background, soft natural light. Square (600x600), ~20px side padding, no side crop, crop bottom only. Transparent background intended. Hero image. --ar 1:1 --v 6 --q 2`,
    zaehneknirschenBehandlung: `Portrait of a Latin American woman in her late 20s with a relaxed jawline after Botox for teeth grinding (Bruxismus). 3/4 angle to show jaw contour, photorealistic, neutral background, soft natural lighting. Square (600x600), ~20px side padding, no side crop, crop bottom only. Transparent background intended. Hero. --ar 1:1 --v 6 --q 2`,
    bunnyLines: `Close-up portrait of an East Asian woman in her 20s smiling gently with a smooth nose bridge after Botox for Bunny Lines. Photorealistic, neutral background, soft natural light. Square (600x600), ~20px side padding, shoulders not cropped if visible, crop bottom only. Transparent background intended. Hero. --ar 1:1 --v 6 --q 2`,
    gesichtsverschmaelerung: `Portrait of a woman in her 30s with a naturally slimmed facial contour after Botox for facial slimming (Masseter), modest look, not over-retouched. Photorealistic, neutral background, soft lighting. Square (600x600), ~20px side padding, no side crop, bottom-only crop. Transparent background intended. Hero. --ar 1:1 --v 6 --q 2`,
    gummySmile: `Portrait of a man in his 30s with a relaxed, natural smile after Botox for gummy smile correction. Photorealistic, neutral background, soft lighting. Square (600x600), ~20px side padding, no side crop, bottom-only crop. Transparent background intended. Hero. --ar 1:1 --v 6 --q 2`,
    kraehenfuesse: `Close-up portrait of a Mediterranean woman in her 40s, smiling softly with smooth skin around the eyes after Botox for crow’s feet. Photorealistic, neutral background, soft light. Square (600x600), ~20px side padding, no side crop, crop bottom only. Transparent background intended. Hero. --ar 1:1 --v 6 --q 2`,
    lipFlip: `Portrait of a young woman in her 20s of African descent, smiling naturally with subtly enhanced lips after Botox Lip Flip. Photorealistic, neutral background, soft natural light. Square (600x600), ~20px side padding, no side crop, bottom-only crop. Transparent background intended. Hero. --ar 1:1 --v 6 --q 2`,
    microBotox: `Portrait of an Asian man in his 30s with refined skin texture after Micro-Botox, modest professional look. Photorealistic, neutral background, soft light. Square (600x600), ~20px side padding, no side cropping, crop bottom only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    mundwinkelAnheben: `Portrait of a woman in her 40s with subtly upturned mouth corners after Botox for Mundwinkel anheben, natural expression. Photorealistic, neutral background, soft light. Square (600x600), ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    nasenspitzeAnheben: `Close-up of a woman in her 20s with a slightly lifted nose tip after Botox, shown in a gentle 3/4 angle. Photorealistic, neutral background, soft light. Square (600x600), ~20px padding, no side crop, bottom-only crop. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    stirnfalten: `Portrait of a woman in her late 20s–early 30s with a smooth forehead after Botox for Stirnfalten, relaxed soft smile. Photorealistic, neutral background, soft natural light. Square (600x600), ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    zornesfalte: `Close-up portrait of a man in his 40s with smooth glabella (between brows) after Botox for Zornesfalte, professional modest look. Photorealistic, neutral background, soft light. Square (600x600), ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
  },

  hyaluron: {
    hyaluronidase: `Portrait of a woman in her 30s with balanced, natural facial features after Hyaluronidase correction (dissolving filler). Photorealistic, neutral background, soft light. Square (600x600), ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    jawlineContouring: `Portrait of a man in his 30s with a defined jawline after Hyaluron jawline contouring, African descent. Photorealistic, neutral background, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    kinnaufbau: `Portrait of a Middle Eastern woman with a naturally defined chin after Hyaluron chin augmentation. Photorealistic, neutral background, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    lippenAufspritzen: `Portrait of a young woman in her 20s of African descent, full yet natural-looking lips after Hyaluron filler, modest style. Photorealistic, neutral background, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    marionettenfalten: `Portrait of a woman in her 40s with softened marionette lines after Hyaluron filler, gentle smile. Photorealistic, neutral background, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    mundfalten: `Close-up portrait of an East Asian woman in her 50s with smoothed vertical lip lines after Hyaluron filler. Photorealistic, neutral background, soft light. Square, ~20px side padding, shoulders not cropped if visible, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    nasenkorrektur: `Portrait of a man in his 30s with a refined, straightened nose bridge after non-surgical Hyaluron rhinoplasty, Latin American descent. Photorealistic, neutral background, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    russianLipps: `Portrait of a Slavic woman with defined “Russian Lips” style, yet natural and modest. Photorealistic, neutral background, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    nasolabialfalte: `Portrait of a Mediterranean woman in her 40s with softened nasolabial folds after Hyaluron filler, relaxed smile. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    traenenrinne: `Close-up portrait of an Asian woman with smooth tear trough area after Hyaluron filler under the eyes, rested look. Photorealistic, neutral bg, soft light. Square, ~20px side padding, shoulders not cropped if visible, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    vLift: `Portrait of a woman in her 30s with a subtle V-shaped youthful face after Hyaluron V-Lift, modest look. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    wangenaufbau: `Portrait of a man in his 30s of African descent with naturally defined cheeks after Hyaluron cheek augmentation. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
  },

  biostimulatoren: {
    polynukleotide: `Portrait of a woman in her 40s with fresh, rejuvenated skin after polynucleotide treatment, modest and realistic. Photorealistic, neutral bg, soft light. Square (600x600), ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    prpBehandlung: `Portrait of a Middle Eastern woman with glowing, healthy skin after PRP (vampire facial). Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    profhilo: `Portrait of a man in his late 30s with hydrated, elastic skin after Profhilo treatment, modest professional look. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    radiesse: `Portrait of a woman in her 50s with a firm, defined jawline after Radiesse, Mediterranean descent. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    sculptra: `Portrait of an African woman in her 40s with firmer skin and restored volume after Sculptra biostimulation. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    skinbooster: `Portrait of an East Asian woman with radiant, hydrated skin after Skinbooster treatment, modest natural look. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
  },

  'anti-aging': {
    prpBehandlungAntiAging: `Portrait of a woman in her 40s with a youthful glow after PRP Anti-Aging, modest natural beauty. Photorealistic, neutral bg, soft light. Square (600x600), ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    mesotherapie: `Portrait of a man in his 40s with healthy, even skin after Mesotherapy, realistic and modest. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    halsstraffung: `Portrait focusing on the neck area of a woman in her 50s with smoother neck skin after tightening treatment, gentle 3/4 angle. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    dekolleteVerjuengung: `Upper chest/décolleté of a woman in her 40s with smoother skin after rejuvenation, modest neckline. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    handverjuengung: `Close-up of a woman's hands (40s) with youthful smooth skin after filler treatment, natural nails. Photorealistic, neutral bg, soft light. Square, ~20px padding, crop bottom only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    fadenlifting: `Portrait of a woman in her 50s with subtly lifted cheeks after thread lift (Fadenlifting), natural expression. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
    sonnengeschaedigteHaut: `Portrait of a man in his 50s with even skin tone after treatment for sun damage, realistic and modest. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. --ar 1:1 --v 6 --q 2`,
  },

  bodyshaping: {
    abnehmespritze: `Upper body of a man in his 30s with a modest athletic look, gently showing a slimmer waistline after weight-loss injection (Abnehmespritze). Photorealistic, neutral bg, soft light. Square (600x600), ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    lipolyse: `Close-up of a woman's abdomen with a smooth contour after Lipolyse (fat-dissolving injection), modest presentation. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
    sculptraBody: `Upper body of an African woman in her 40s showing firmer skin and subtle volume improvement after Sculptra Body. Photorealistic, neutral bg, soft light. Square, ~20px side padding, no side crop, bottom-only. Transparent intended. Hero. --ar 1:1 --v 6 --q 2`,
  },
} as const;

export const getPrompt = (category: keyof typeof promptsConfig, key: string) =>
  promptsConfig[category]?.[key as keyof (typeof promptsConfig)[typeof category]] ?? '';
