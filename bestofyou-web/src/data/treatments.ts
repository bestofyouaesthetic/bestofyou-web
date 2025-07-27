import { Lang } from '@/types/translations';

export interface Treatment {
  slug: string;
  categorySlug: string;
  translations: {
    [key in Lang]: {
      name: string;
      description: string;
      useCases: string[];
    };
  };
}

export interface Category {
  slug: string;
  translations: {
    [key in Lang]: {
      name: string;
    };
  };
}

export const categories: Category[] = [
  {
    slug: 'botox',
    translations: {
      de: { name: 'Botox®' },
      en: { name: 'Botox®' },
      ar: { name: 'بوتوكس®' },
    },
  },
  {
    slug: 'hyaluron',
    translations: {
      de: { name: 'Hyaluron' },
      en: { name: 'Hyaluron' },
      ar: { name: 'حمض الهيالورونيك' },
    },
  },
  {
    slug: 'biostimulatoren',
    translations: {
      de: { name: 'Biostimulatoren' },
      en: { name: 'Biostimulators' },
      ar: { name: 'المنشطات الحيوية' },
    },
  },
  {
    slug: 'anti-aging',
    translations: {
      de: { name: 'Anti-Aging' },
      en: { name: 'Anti-Aging' },
      ar: { name: 'مكافحة الشيخوخة' },
    },
  },
  {
    slug: 'bodyshaping',
    translations: {
      de: { name: 'Body Shaping' },
      en: { name: 'Body Shaping' },
      ar: { name: 'تشكيل الجسم' },
    },
  },
];

export const treatments: Treatment[] = [
  // Botox Treatments
  {
    slug: 'augenbrauenlifting',
    categorySlug: 'botox',
    translations: {
      de: {
        name: 'Augenbrauenlifting',
        description: 'Natürliches Anheben der Augenbrauen für einen wachen, jugendlichen Blick.',
        useCases: [
          'Augenbrauenlifting',
          'Wacher Blick',
          'Jugendlicher Ausdruck',
          'Natürliches Ergebnis',
        ],
      },
      en: {
        name: 'Eyebrow Lifting',
        description: 'Natural lifting of eyebrows for an awake, youthful appearance.',
        useCases: ['Eyebrow Lifting', 'Awake Look', 'Youthful Expression', 'Natural Result'],
      },
      ar: {
        name: 'رفع الحاجبين',
        description: 'رفع طبيعي للحاجبين للحصول على مظهر يقظ وشاب.',
        useCases: ['رفع الحاجبين', 'نظرة يقظة', 'تعبير شاب', 'نتيجة طبيعية'],
      },
    },
  },
  {
    slug: 'bunnylines',
    categorySlug: 'botox',
    translations: {
      de: {
        name: 'Bunny Lines',
        description: 'Sanfte Behandlung der Nasenfalten für einen glatteren Nasenbereich.',
        useCases: ['Bunny Lines', 'Nasenfalten', 'Glattere Nase', 'Natürlicher Look'],
      },
      en: {
        name: 'Bunny Lines',
        description: 'Gentle treatment of nose wrinkles for a smoother nasal area.',
        useCases: ['Bunny Lines', 'Nose Wrinkles', 'Smoother Nose', 'Natural Look'],
      },
      ar: {
        name: 'خطوط الأرنب',
        description: 'علاج لطيف لتجاعيد الأنف للحصول على منطقة أنف أكثر نعومة.',
        useCases: ['خطوط الأرنب', 'تجاعيد الأنف', 'أنف أكثر نعومة', 'مظهر طبيعي'],
      },
    },
  },
  {
    slug: 'kraehenfuesse',
    categorySlug: 'botox',
    translations: {
      de: {
        name: 'Krähenfüße',
        description:
          'Sanfte Behandlung der Lachfalten um die Augen für einen frischen, jugendlichen Ausdruck.',
        useCases: ['Lachfalten', 'Augenfalten', 'Frischer Blick', 'Jugendlicher Ausdruck'],
      },
      en: {
        name: "Crow's Feet",
        description:
          'Gentle treatment of laugh lines around the eyes for a fresh, youthful expression.',
        useCases: ['Laugh Lines', 'Eye Wrinkles', 'Fresh Look', 'Youthful Expression'],
      },
      ar: {
        name: 'أقدام الغراب',
        description: 'علاج لطيف لخطوط الضحك حول العينين للحصول على تعبير منعش وشاب.',
        useCases: ['خطوط الضحك', 'تجاعيد العين', 'مظهر منعش', 'تعبير شاب'],
      },
    },
  },
  {
    slug: 'lipflip',
    categorySlug: 'botox',
    translations: {
      de: {
        name: 'Lip Flip',
        description:
          'Subtilte Vergrößerung der Oberlippe für einen verführerischen, natürlichen Look.',
        useCases: ['Lip Flip', 'Oberlippe', 'Verführerischer Look', 'Natürliche Vergrößerung'],
      },
      en: {
        name: 'Lip Flip',
        description: 'Subtle enlargement of the upper lip for a seductive, natural look.',
        useCases: ['Lip Flip', 'Upper Lip', 'Seductive Look', 'Natural Enlargement'],
      },
      ar: {
        name: 'قلب الشفة',
        description: 'تكبير دقيق للشفة العليا للحصول على مظهر جذاب وطبيعي.',
        useCases: ['قلب الشفة', 'الشفة العليا', 'مظهر جذاب', 'تكبير طبيعي'],
      },
    },
  },
  {
    slug: 'migraenebehandlung',
    categorySlug: 'botox',
    translations: {
      de: {
        name: 'Migränebehandlung',
        description: 'Effektive Behandlung von Migräne durch gezielte Botox-Injektionen.',
        useCases: ['Migräne', 'Kopfschmerzen', 'Schmerzlinderung', 'Präventive Behandlung'],
      },
      en: {
        name: 'Migraine Treatment',
        description: 'Effective treatment of migraines through targeted Botox injections.',
        useCases: ['Migraine', 'Headaches', 'Pain Relief', 'Preventive Treatment'],
      },
      ar: {
        name: 'علاج الصداع النصفي',
        description: 'علاج فعال للصداع النصفي من خلال حقن البوتوكس المستهدفة.',
        useCases: ['الصداع النصفي', 'الصداع', 'تخفيف الألم', 'العلاج الوقائي'],
      },
    },
  },
  {
    slug: 'stirnfalten',
    categorySlug: 'botox',
    translations: {
      de: {
        name: 'Stirnfalten',
        description:
          'Glättung horizontaler Stirnfalten für einen entspannten, jugendlichen Ausdruck.',
        useCases: [
          'Stirnfalten',
          'Horizontale Falten',
          'Entspannter Ausdruck',
          'Jugendlicher Look',
        ],
      },
      en: {
        name: 'Forehead Lines',
        description: 'Smoothing of horizontal forehead lines for a relaxed, youthful expression.',
        useCases: ['Forehead Lines', 'Horizontal Lines', 'Relaxed Expression', 'Youthful Look'],
      },
      ar: {
        name: 'تجاعيد الجبهة',
        description: 'تنعيم الخطوط الأفقية للجبهة للحصول على تعبير مسترخي وشاب.',
        useCases: ['تجاعيد الجبهة', 'خطوط أفقية', 'تعبير مسترخي', 'مظهر شاب'],
      },
    },
  },
  {
    slug: 'zaehneknirschenbehandlung',
    categorySlug: 'botox',
    translations: {
      de: {
        name: 'Zähneknirschen Behandlung',
        description: 'Behandlung von Bruxismus durch gezielte Muskelentspannung.',
        useCases: ['Zähneknirschen', 'Bruxismus', 'Muskelentspannung', 'Kieferprobleme'],
      },
      en: {
        name: 'Teeth Grinding Treatment',
        description: 'Treatment of bruxism through targeted muscle relaxation.',
        useCases: ['Teeth Grinding', 'Bruxism', 'Muscle Relaxation', 'Jaw Problems'],
      },
      ar: {
        name: 'علاج صرير الأسنان',
        description: 'علاج صرير الأسنان من خلال استرخاء العضلات المستهدف.',
        useCases: ['صرير الأسنان', 'صرير الأسنان', 'استرخاء العضلات', 'مشاكل الفك'],
      },
    },
  },
  {
    slug: 'zornesfalte',
    categorySlug: 'botox',
    translations: {
      de: {
        name: 'Zornesfalte',
        description:
          'Glättung der vertikalen Falte zwischen den Augenbrauen für einen freundlicheren Ausdruck.',
        useCases: ['Zornesfalte', 'Vertikale Falte', 'Freundlicher Ausdruck', 'Entspannter Blick'],
      },
      en: {
        name: 'Frown Lines',
        description: 'Smoothing of the vertical line between eyebrows for a friendlier expression.',
        useCases: ['Frown Lines', 'Vertical Line', 'Friendly Expression', 'Relaxed Look'],
      },
      ar: {
        name: 'خط الغضب',
        description: 'تنعيم الخط العمودي بين الحاجبين للحصول على تعبير أكثر ودية.',
        useCases: ['خط الغضب', 'خط عمودي', 'تعبير ودود', 'نظرة مسترخية'],
      },
    },
  },

  // Hyaluron Treatments
  {
    slug: 'nasenkorrektur',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Nasenkorrektur',
        description: 'Subtile Nasenkorrektur ohne Operation für eine harmonische Nasenform.',
        useCases: ['Nasenkorrektur', 'Nasenform', 'Harmonie', 'Non-surgical'],
      },
      en: {
        name: 'Nose Correction',
        description: 'Subtle nose correction without surgery for a harmonious nose shape.',
        useCases: ['Nose Correction', 'Nose Shape', 'Harmony', 'Non-surgical'],
      },
      ar: {
        name: 'تصحيح الأنف',
        description: 'تصحيح دقيق للأنف بدون جراحة للحصول على شكل أنف متناسق.',
        useCases: ['تصحيح الأنف', 'شكل الأنف', 'تناسق', 'غير جراحي'],
      },
    },
  },
  {
    slug: 'lippenaufspritzen',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Lippen Aufspritzen',
        description:
          'Natürliche Vergrößerung und Formung der Lippen für einen verführerischen Look.',
        useCases: [
          'Lippenvergrößerung',
          'Lippenformung',
          'Verführerischer Look',
          'Natürliches Volumen',
        ],
      },
      en: {
        name: 'Lip Enhancement',
        description: 'Natural enlargement and shaping of lips for a seductive look.',
        useCases: ['Lip Enlargement', 'Lip Shaping', 'Seductive Look', 'Natural Volume'],
      },
      ar: {
        name: 'تكبير الشفاه',
        description: 'تكبير وتشكيل طبيعي للشفاه للحصول على مظهر جذاب.',
        useCases: ['تكبير الشفاه', 'تشكيل الشفاه', 'مظهر جذاب', 'حجم طبيعي'],
      },
    },
  },
  {
    slug: 'wangenaufbau',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Wangenaufbau',
        description:
          'Wiederherstellung des Wangenvolumens für einen jugendlichen, frischen Ausdruck.',
        useCases: ['Wangenaufbau', 'Volumenaufbau', 'Jugendlicher Ausdruck', 'Frische Wangen'],
      },
      en: {
        name: 'Cheek Enhancement',
        description: 'Restoration of cheek volume for a youthful, fresh expression.',
        useCases: ['Cheek Enhancement', 'Volume Building', 'Youthful Expression', 'Fresh Cheeks'],
      },
      ar: {
        name: 'بناء الخدود',
        description: 'استعادة حجم الخدود للحصول على تعبير شاب ومنعش.',
        useCases: ['بناء الخدود', 'بناء الحجم', 'تعبير شاب', 'خدود منعشة'],
      },
    },
  },
  {
    slug: 'kinnaufbau',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Kinnaufbau',
        description: 'Stärkung und Definition des Kinns für ein ausgewogenes Gesichtsprofil.',
        useCases: ['Kinnaufbau', 'Kinnformung', 'Gesichtsprofil', 'Ausgewogene Proportionen'],
      },
      en: {
        name: 'Chin Enhancement',
        description: 'Strengthening and definition of the chin for a balanced facial profile.',
        useCases: ['Chin Enhancement', 'Chin Shaping', 'Facial Profile', 'Balanced Proportions'],
      },
      ar: {
        name: 'بناء الذقن',
        description: 'تقوية وتحديد الذقن للحصول على مظهر وجه متوازن.',
        useCases: ['بناء الذقن', 'تشكيل الذقن', 'مظهر الوجه', 'نسب متوازنة'],
      },
    },
  },
  {
    slug: 'traenenrinne',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Tränenrinne',
        description: 'Auffüllung der Tränenrinne für einen wachen, erholten Blick.',
        useCases: ['Tränenrinne', 'Wacher Blick', 'Erholter Ausdruck', 'Frische Augen'],
      },
      en: {
        name: 'Tear Trough',
        description: 'Filling of the tear trough for an awake, rested look.',
        useCases: ['Tear Trough', 'Awake Look', 'Rested Expression', 'Fresh Eyes'],
      },
      ar: {
        name: 'أخدود الدموع',
        description: 'ملء أخدود الدموع للحصول على نظرة يقظة ومستريحة.',
        useCases: ['أخدود الدموع', 'نظرة يقظة', 'تعبير مستريح', 'عيون منعشة'],
      },
    },
  },
  {
    slug: 'nasolabialfalte',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Nasolabialfalte',
        description:
          'Glättung der Nasolabialfalte für einen jugendlicheren, harmonischeren Ausdruck.',
        useCases: ['Nasolabialfalte', 'Jugendlicher Ausdruck', 'Harmonie', 'Glatte Haut'],
      },
      en: {
        name: 'Nasolabial Fold',
        description: 'Smoothing of the nasolabial fold for a more youthful, harmonious expression.',
        useCases: ['Nasolabial Fold', 'Youthful Expression', 'Harmony', 'Smooth Skin'],
      },
      ar: {
        name: 'طية الأنف الشفوية',
        description: 'تنعيم طية الأنف الشفوية للحصول على تعبير أكثر شباباً وتناسقاً.',
        useCases: ['طية الأنف الشفوية', 'تعبير شاب', 'تناسق', 'بشرة ناعمة'],
      },
    },
  },
  {
    slug: 'marionettenfalten',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Marionettenfalten',
        description:
          'Glättung der Marionettenfalten für einen freundlicheren, weniger müden Ausdruck.',
        useCases: [
          'Marionettenfalten',
          'Freundlicher Ausdruck',
          'Weniger müde',
          'Jugendlicher Look',
        ],
      },
      en: {
        name: 'Marionette Lines',
        description: 'Smoothing of marionette lines for a friendlier, less tired expression.',
        useCases: ['Marionette Lines', 'Friendly Expression', 'Less Tired', 'Youthful Look'],
      },
      ar: {
        name: 'خطوط الماريونيت',
        description: 'تنعيم خطوط الماريونيت للحصول على تعبير أكثر ودية وأقل إرهاقاً.',
        useCases: ['خطوط الماريونيت', 'تعبير ودود', 'أقل إرهاقاً', 'مظهر شاب'],
      },
    },
  },
  {
    slug: 'mundfalten',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Mundfalten',
        description: 'Glättung der Mundfalten für einen weicheren, jugendlicheren Ausdruck.',
        useCases: ['Mundfalten', 'Weicher Ausdruck', 'Jugendlicher Look', 'Glatte Haut'],
      },
      en: {
        name: 'Perioral Lines',
        description: 'Smoothing of perioral lines for a softer, more youthful expression.',
        useCases: ['Perioral Lines', 'Soft Expression', 'Youthful Look', 'Smooth Skin'],
      },
      ar: {
        name: 'تجاعيد الفم',
        description: 'تنعيم تجاعيد الفم للحصول على تعبير أكثر نعومة وشباباً.',
        useCases: ['تجاعيد الفم', 'تعبير ناعم', 'مظهر شاب', 'بشرة ناعمة'],
      },
    },
  },
  {
    slug: 'russianlipps',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Russian Lipps',
        description: 'Spezielle Technik für natürliche, verführerische Lippenvergrößerung.',
        useCases: [
          'Russian Lipps',
          'Lippenvergrößerung',
          'Verführerischer Look',
          'Natürliches Ergebnis',
        ],
      },
      en: {
        name: 'Russian Lipps',
        description: 'Special technique for natural, seductive lip enhancement.',
        useCases: ['Russian Lipps', 'Lip Enhancement', 'Seductive Look', 'Natural Result'],
      },
      ar: {
        name: 'شفاه روسية',
        description: 'تقنية خاصة لتكبير الشفاه الطبيعي والجذاب.',
        useCases: ['شفاه روسية', 'تكبير الشفاه', 'مظهر جذاب', 'نتيجة طبيعية'],
      },
    },
  },
  {
    slug: 'jawlinecontouring',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Jawline Contouring',
        description:
          'Definition und Konturierung der Kieferlinie für ein elegantes Gesichtsprofil.',
        useCases: ['Jawline Contouring', 'Kieferlinie', 'Elegantes Profil', 'Definition'],
      },
      en: {
        name: 'Jawline Contouring',
        description: 'Definition and contouring of the jawline for an elegant facial profile.',
        useCases: ['Jawline Contouring', 'Jawline', 'Elegant Profile', 'Definition'],
      },
      ar: {
        name: 'تشكيل خط الفك',
        description: 'تحديد وتشكيل خط الفك للحصول على مظهر وجه أنيق.',
        useCases: ['تشكيل خط الفك', 'خط الفك', 'مظهر أنيق', 'تحديد'],
      },
    },
  },
  {
    slug: 'vlift',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'V-Lift',
        description: 'Natürliches Anheben des Gesichts durch strategische Hyaluron-Platzierung.',
        useCases: ['V-Lift', 'Gesichtsanhebung', 'Natürliches Ergebnis', 'Jugendlicher Look'],
      },
      en: {
        name: 'V-Lift',
        description: 'Natural face lifting through strategic hyaluron placement.',
        useCases: ['V-Lift', 'Face Lifting', 'Natural Result', 'Youthful Look'],
      },
      ar: {
        name: 'رفع V',
        description: 'رفع طبيعي للوجه من خلال وضع حمض الهيالورونيك الاستراتيجي.',
        useCases: ['رفع V', 'رفع الوجه', 'نتيجة طبيعية', 'مظهر شاب'],
      },
    },
  },
  {
    slug: 'hyaluronidase',
    categorySlug: 'hyaluron',
    translations: {
      de: {
        name: 'Hyaluronidase',
        description:
          'Auflösung von Hyaluron-Füllern für Korrekturen oder bei unerwünschten Ergebnissen.',
        useCases: ['Hyaluronidase', 'Hyaluron-Auflösung', 'Korrektur', 'Sicherheit'],
      },
      en: {
        name: 'Hyaluronidase',
        description: 'Dissolution of hyaluron fillers for corrections or unwanted results.',
        useCases: ['Hyaluronidase', 'Hyaluron Dissolution', 'Correction', 'Safety'],
      },
      ar: {
        name: 'هيالورونيداز',
        description: 'حل حشوات حمض الهيالورونيك للتصحيحات أو النتائج غير المرغوب فيها.',
        useCases: ['هيالورونيداز', 'حل حمض الهيالورونيك', 'تصحيح', 'أمان'],
      },
    },
  },

  // Biostimulators
  {
    slug: 'polynukleotide',
    categorySlug: 'biostimulatoren',
    translations: {
      de: {
        name: 'Polynukleotide',
        description: 'Natürliche Stimulation der Kollagenproduktion für straffe, jugendliche Haut.',
        useCases: ['Polynukleotide', 'Kollagenproduktion', 'Straffe Haut', 'Jugendlicher Look'],
      },
      en: {
        name: 'Polynucleotides',
        description: 'Natural stimulation of collagen production for firm, youthful skin.',
        useCases: ['Polynucleotides', 'Collagen Production', 'Firm Skin', 'Youthful Look'],
      },
      ar: {
        name: 'متعدد النوكليوتيدات',
        description: 'تحفيز طبيعي لإنتاج الكولاجين للحصول على بشرة مشدودة وشابة.',
        useCases: ['متعدد النوكليوتيدات', 'إنتاج الكولاجين', 'بشرة مشدودة', 'مظهر شاب'],
      },
    },
  },
  {
    slug: 'profhilo',
    categorySlug: 'biostimulatoren',
    translations: {
      de: {
        name: 'Profhilo',
        description: 'Intensive Feuchtigkeitsbehandlung für strahlende, hydratisierte Haut.',
        useCases: ['Profhilo', 'Feuchtigkeit', 'Strahlende Haut', 'Hydratation'],
      },
      en: {
        name: 'Profhilo',
        description: 'Intensive moisture treatment for radiant, hydrated skin.',
        useCases: ['Profhilo', 'Moisture', 'Radiant Skin', 'Hydration'],
      },
      ar: {
        name: 'بروفيلو',
        description: 'علاج رطوبة مكثف للحصول على بشرة مشرقة ورطبة.',
        useCases: ['بروفيلو', 'رطوبة', 'بشرة مشرقة', 'ترطيب'],
      },
    },
  },
  {
    slug: 'prpbehandlung',
    categorySlug: 'biostimulatoren',
    translations: {
      de: {
        name: 'PRP-Behandlung',
        description: 'Behandlung mit plättchenreichem Plasma für natürliche Regeneration.',
        useCases: ['PRP', 'Plättchenreiches Plasma', 'Natürliche Regeneration', 'Eigene Zellen'],
      },
      en: {
        name: 'PRP Treatment',
        description: 'Treatment with platelet-rich plasma for natural regeneration.',
        useCases: ['PRP', 'Platelet-Rich Plasma', 'Natural Regeneration', 'Own Cells'],
      },
      ar: {
        name: 'علاج PRP',
        description: 'علاج بالبلازما الغنية بالصفائح الدموية للتجديد الطبيعي.',
        useCases: ['PRP', 'بلازما غنية بالصفائح', 'تجديد طبيعي', 'خلايا خاصة'],
      },
    },
  },
  {
    slug: 'radiesse',
    categorySlug: 'biostimulatoren',
    translations: {
      de: {
        name: 'Radiesse',
        description: 'Langanhaltende Volumenaufbau-Behandlung mit Calciumhydroxylapatit.',
        useCases: ['Radiesse', 'Volumenaufbau', 'Langanhaltend', 'Calciumhydroxylapatit'],
      },
      en: {
        name: 'Radiesse',
        description: 'Long-lasting volume building treatment with calcium hydroxylapatite.',
        useCases: ['Radiesse', 'Volume Building', 'Long-lasting', 'Calcium Hydroxylapatite'],
      },
      ar: {
        name: 'رادييس',
        description: 'علاج بناء حجم طويل الأمد مع هيدروكسيباتيت الكالسيوم.',
        useCases: ['رادييس', 'بناء الحجم', 'طويل الأمد', 'هيدروكسيباتيت الكالسيوم'],
      },
    },
  },
  {
    slug: 'sculptra',
    categorySlug: 'biostimulatoren',
    translations: {
      de: {
        name: 'Sculptra',
        description: 'Stimulation der Kollagenproduktion für natürlichen Volumenaufbau.',
        useCases: ['Sculptra', 'Kollagenproduktion', 'Natürlicher Aufbau', 'Volumen'],
      },
      en: {
        name: 'Sculptra',
        description: 'Stimulation of collagen production for natural volume building.',
        useCases: ['Sculptra', 'Collagen Production', 'Natural Building', 'Volume'],
      },
      ar: {
        name: 'سكالبترا',
        description: 'تحفيز إنتاج الكولاجين لبناء الحجم الطبيعي.',
        useCases: ['سكالبترا', 'إنتاج الكولاجين', 'بناء طبيعي', 'حجم'],
      },
    },
  },
  {
    slug: 'skinbooster',
    categorySlug: 'biostimulatoren',
    translations: {
      de: {
        name: 'Skin Booster',
        description: 'Intensive Feuchtigkeitsbehandlung für strahlende, gesunde Haut.',
        useCases: ['Skin Booster', 'Feuchtigkeit', 'Strahlende Haut', 'Gesunde Haut'],
      },
      en: {
        name: 'Skin Booster',
        description: 'Intensive moisture treatment for radiant, healthy skin.',
        useCases: ['Skin Booster', 'Moisture', 'Radiant Skin', 'Healthy Skin'],
      },
      ar: {
        name: 'معزز البشرة',
        description: 'علاج رطوبة مكثف للحصول على بشرة مشرقة وصحية.',
        useCases: ['معزز البشرة', 'رطوبة', 'بشرة مشرقة', 'بشرة صحية'],
      },
    },
  },

  // Anti-Aging Treatments
  {
    slug: 'fadenlifting',
    categorySlug: 'anti-aging',
    translations: {
      de: {
        name: 'Fadenlifting',
        description: 'Natürliches Anheben des Gesichts durch resorbierbare Fäden.',
        useCases: [
          'Fadenlifting',
          'Gesichtsanhebung',
          'Natürliches Ergebnis',
          'Resorbierbare Fäden',
        ],
      },
      en: {
        name: 'Thread Lifting',
        description: 'Natural face lifting through resorbable threads.',
        useCases: ['Thread Lifting', 'Face Lifting', 'Natural Result', 'Resorbable Threads'],
      },
      ar: {
        name: 'رفع الخيوط',
        description: 'رفع طبيعي للوجه من خلال خيوط قابلة للامتصاص.',
        useCases: ['رفع الخيوط', 'رفع الوجه', 'نتيجة طبيعية', 'خيوط قابلة للامتصاص'],
      },
    },
  },
  {
    slug: 'halsstraffung',
    categorySlug: 'anti-aging',
    translations: {
      de: {
        name: 'Halsstraffung',
        description: 'Straffung der Halspartie für einen jugendlicheren, definierten Hals.',
        useCases: ['Halsstraffung', 'Jugendlicher Hals', 'Definition', 'Straffe Haut'],
      },
      en: {
        name: 'Neck Tightening',
        description: 'Tightening of the neck area for a more youthful, defined neck.',
        useCases: ['Neck Tightening', 'Youthful Neck', 'Definition', 'Tight Skin'],
      },
      ar: {
        name: 'شد الرقبة',
        description: 'شد منطقة الرقبة للحصول على رقبة أكثر شباباً وتحديداً.',
        useCases: ['شد الرقبة', 'رقبة شابة', 'تحديد', 'بشرة مشدودة'],
      },
    },
  },
  {
    slug: 'handverjuengung',
    categorySlug: 'anti-aging',
    translations: {
      de: {
        name: 'Handverjüngung',
        description: 'Verjüngung der Hände für ein jugendliches, gepflegtes Erscheinungsbild.',
        useCases: ['Handverjüngung', 'Jugendliche Hände', 'Gepflegtes Aussehen', 'Altersflecken'],
      },
      en: {
        name: 'Hand Rejuvenation',
        description: 'Rejuvenation of hands for a youthful, well-groomed appearance.',
        useCases: ['Hand Rejuvenation', 'Youthful Hands', 'Well-groomed Look', 'Age Spots'],
      },
      ar: {
        name: 'تجديد اليدين',
        description: 'تجديد اليدين للحصول على مظهر شاب ومهندم.',
        useCases: ['تجديد اليدين', 'يدان شابتان', 'مظهر مهندم', 'بقع العمر'],
      },
    },
  },
  {
    slug: 'mesotherapie',
    categorySlug: 'anti-aging',
    translations: {
      de: {
        name: 'Mesotherapie',
        description:
          'Intensive Behandlung mit Vitaminen und Nährstoffen für gesunde, strahlende Haut.',
        useCases: ['Mesotherapie', 'Vitamine', 'Nährstoffe', 'Gesunde Haut'],
      },
      en: {
        name: 'Mesotherapy',
        description: 'Intensive treatment with vitamins and nutrients for healthy, radiant skin.',
        useCases: ['Mesotherapy', 'Vitamins', 'Nutrients', 'Healthy Skin'],
      },
      ar: {
        name: 'الميزوثيرابي',
        description: 'علاج مكثف بالفيتامينات والعناصر الغذائية للحصول على بشرة صحية ومشرقة.',
        useCases: ['الميزوثيرابي', 'فيتامينات', 'عناصر غذائية', 'بشرة صحية'],
      },
    },
  },
  {
    slug: 'prpbehandlungantiaging',
    categorySlug: 'anti-aging',
    translations: {
      de: {
        name: 'PRP Anti-Aging',
        description: 'Anti-Aging-Behandlung mit plättchenreichem Plasma für natürliche Verjüngung.',
        useCases: ['PRP Anti-Aging', 'Natürliche Verjüngung', 'Eigene Zellen', 'Anti-Aging'],
      },
      en: {
        name: 'PRP Anti-Aging',
        description: 'Anti-aging treatment with platelet-rich plasma for natural rejuvenation.',
        useCases: ['PRP Anti-Aging', 'Natural Rejuvenation', 'Own Cells', 'Anti-Aging'],
      },
      ar: {
        name: 'PRP مكافحة الشيخوخة',
        description: 'علاج مكافحة الشيخوخة بالبلازما الغنية بالصفائح الدموية للتجديد الطبيعي.',
        useCases: ['PRP مكافحة الشيخوخة', 'تجديد طبيعي', 'خلايا خاصة', 'مكافحة الشيخوخة'],
      },
    },
  },
  {
    slug: 'sonnengeschaedigtehaut',
    categorySlug: 'anti-aging',
    translations: {
      de: {
        name: 'Sonnengeschädigte Haut',
        description: 'Behandlung sonnengeschädigter Haut für gesunde, strahlende Haut.',
        useCases: ['Sonnenschäden', 'Gesunde Haut', 'Strahlende Haut', 'Hautschutz'],
      },
      en: {
        name: 'Sun-Damaged Skin',
        description: 'Treatment of sun-damaged skin for healthy, radiant skin.',
        useCases: ['Sun Damage', 'Healthy Skin', 'Radiant Skin', 'Skin Protection'],
      },
      ar: {
        name: 'البشرة المتضررة من الشمس',
        description: 'علاج البشرة المتضررة من الشمس للحصول على بشرة صحية ومشرقة.',
        useCases: ['أضرار الشمس', 'بشرة صحية', 'بشرة مشرقة', 'حماية البشرة'],
      },
    },
  },
  {
    slug: 'dekolleteverjuengung',
    categorySlug: 'anti-aging',
    translations: {
      de: {
        name: 'Dekolleté-Verjüngung',
        description: 'Verjüngung des Dekolletés für ein jugendliches, gepflegtes Erscheinungsbild.',
        useCases: [
          'Dekolleté-Verjüngung',
          'Jugendliches Dekolleté',
          'Gepflegtes Aussehen',
          'Straffe Haut',
        ],
      },
      en: {
        name: 'Décolleté Rejuvenation',
        description: 'Rejuvenation of the décolleté for a youthful, well-groomed appearance.',
        useCases: [
          'Décolleté Rejuvenation',
          'Youthful Décolleté',
          'Well-groomed Look',
          'Tight Skin',
        ],
      },
      ar: {
        name: 'تجديد منطقة الصدر',
        description: 'تجديد منطقة الصدر للحصول على مظهر شاب ومهندم.',
        useCases: ['تجديد منطقة الصدر', 'منطقة صدر شابة', 'مظهر مهندم', 'بشرة مشدودة'],
      },
    },
  },

  // Body Shaping Treatments
  {
    slug: 'abnehmespritze',
    categorySlug: 'bodyshaping',
    translations: {
      de: {
        name: 'Abnehmspritze',
        description:
          'Effektive Fettverbrennung durch gezielte Injektionen für eine schlankere Silhouette.',
        useCases: [
          'Abnehmspritze',
          'Fettverbrennung',
          'Schlanke Silhouette',
          'Gezielte Behandlung',
        ],
      },
      en: {
        name: 'Fat Burning Injection',
        description: 'Effective fat burning through targeted injections for a slimmer silhouette.',
        useCases: ['Fat Burning Injection', 'Fat Burning', 'Slim Silhouette', 'Targeted Treatment'],
      },
      ar: {
        name: 'حقنة إنقاص الوزن',
        description: 'حرق الدهون الفعال من خلال الحقن المستهدفة للحصول على مظهر أنحف.',
        useCases: ['حقنة إنقاص الوزن', 'حرق الدهون', 'مظهر أنحف', 'علاج مستهدف'],
      },
    },
  },
  {
    slug: 'lipolyse',
    categorySlug: 'bodyshaping',
    translations: {
      de: {
        name: 'Lipolyse',
        description: 'Zerstörung von Fettzellen für eine dauerhafte Fettreduktion.',
        useCases: ['Lipolyse', 'Fettzellen', 'Dauerhafte Reduktion', 'Körperformung'],
      },
      en: {
        name: 'Lipolysis',
        description: 'Destruction of fat cells for permanent fat reduction.',
        useCases: ['Lipolysis', 'Fat Cells', 'Permanent Reduction', 'Body Shaping'],
      },
      ar: {
        name: 'تحلل الدهون',
        description: 'تدمير الخلايا الدهنية لتقليل الدهون الدائم.',
        useCases: ['تحلل الدهون', 'الخلايا الدهنية', 'تقليل دائم', 'تشكيل الجسم'],
      },
    },
  },
  {
    slug: 'sculptrabody',
    categorySlug: 'bodyshaping',
    translations: {
      de: {
        name: 'Sculptra Body',
        description: 'Volumenaufbau und Straffung für eine definierte, jugendliche Körperform.',
        useCases: ['Sculptra Body', 'Volumenaufbau', 'Körperstraffung', 'Definition'],
      },
      en: {
        name: 'Sculptra Body',
        description: 'Volume building and tightening for a defined, youthful body shape.',
        useCases: ['Sculptra Body', 'Volume Building', 'Body Tightening', 'Definition'],
      },
      ar: {
        name: 'سكالبترا الجسم',
        description: 'بناء الحجم والشد للحصول على شكل جسم محدد وشاب.',
        useCases: ['سكالبترا الجسم', 'بناء الحجم', 'شد الجسم', 'تحديد'],
      },
    },
  },
];

// Helper functions
export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find(treatment => treatment.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find(category => category.slug === slug);
}

export function getTreatmentsByCategory(categorySlug: string): Treatment[] {
  return treatments.filter(treatment => treatment.categorySlug === categorySlug);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getAllTreatments(): Treatment[] {
  return treatments;
}
