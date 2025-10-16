/**
 * Treatment Pages Enhancement TODO List
 *
 * This file contains the remaining treatment pages that need to be converted
 * to use the modular data system with TreatmentPageLayout component.
 */

export interface TreatmentPageTodo {
  id: string;
  category: string;
  name: string;
  germanName: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in_progress' | 'completed';
  notes?: string;
}

export const treatmentPagesTodo: TreatmentPageTodo[] = [
  // Botox Treatments (13 remaining) - HIGH PRIORITY
  // ✅ COMPLETED: botox-stirnfalten, botox-kraehenfuesse, botox-zornesfalte
  {
    id: 'botox-augenbrauenlifting',
    category: 'botox',
    name: 'augenbrauenlifting',
    germanName: 'Augenbrauenlifting',
    priority: 'high',
    status: 'pending',
    notes: 'Professional eyebrow lifting for a fresh, awake look',
  },
  {
    id: 'botox-bunnylines',
    category: 'botox',
    name: 'bunnylines',
    germanName: 'Bunny Lines / Nasenfalten',
    priority: 'high',
    status: 'pending',
    notes: 'Gentle treatment of nasal folds for harmonious smile',
  },
  {
    id: 'botox-gesichtsverschmaelerung',
    category: 'botox',
    name: 'gesichtsverschmaelerung',
    germanName: 'Gesichtsverschmälerung',
    priority: 'high',
    status: 'pending',
    notes: 'Targeted facial slimming for elegant, defined facial shape',
  },
  {
    id: 'botox-gummysmile',
    category: 'botox',
    name: 'gummysmile',
    germanName: 'Gummy Smile',
    priority: 'high',
    status: 'pending',
    notes: 'Correction of gum smile for balanced, confident smile',
  },
  {
    id: 'botox-halsfalten',
    category: 'botox',
    name: 'halsfalten',
    germanName: 'Halsfalten',
    priority: 'high',
    status: 'pending',
    notes: 'Neck wrinkle treatment for smoother neck appearance',
  },
  {
    id: 'botox-hyperhidrose',
    category: 'botox',
    name: 'hyperhidrose',
    germanName: 'Hyperhidrose',
    priority: 'high',
    status: 'pending',
    notes: 'Excessive sweating treatment',
  },
  {
    id: 'botox-lipflip',
    category: 'botox',
    name: 'lipflip',
    germanName: 'Lip Flip',
    priority: 'high',
    status: 'pending',
    notes: 'Subtle lip correction for fuller, defined smile without volume',
  },
  {
    id: 'botox-masseter',
    category: 'botox',
    name: 'masseter',
    germanName: 'Masseter',
    priority: 'high',
    status: 'pending',
    notes: 'Masseter muscle treatment for jaw slimming',
  },
  {
    id: 'botox-microbotox',
    category: 'botox',
    name: 'microbotox',
    germanName: 'Micro Botox',
    priority: 'high',
    status: 'pending',
    notes: 'Micro-Botox for fine, natural rejuvenation and skin improvement',
  },
  {
    id: 'botox-migraene',
    category: 'botox',
    name: 'migraene',
    germanName: 'Migräne',
    priority: 'high',
    status: 'pending',
    notes: 'Migraine treatment with Botox',
  },
  {
    id: 'botox-migraenebehandlung',
    category: 'botox',
    name: 'migraenebehandlung',
    germanName: 'Migränebehandlung',
    priority: 'high',
    status: 'pending',
    notes: 'Professional migraine treatment',
  },
  {
    id: 'botox-mundwinkelanheben',
    category: 'botox',
    name: 'mundwinkelanheben',
    germanName: 'Mundwinkelanheben',
    priority: 'high',
    status: 'pending',
    notes: 'Corner of mouth lifting for positive facial expression',
  },
  {
    id: 'botox-nasenspitzeanheben',
    category: 'botox',
    name: 'nasenspitzeanheben',
    germanName: 'Nasenspitzeanheben',
    priority: 'high',
    status: 'pending',
    notes: 'Nose tip lifting',
  },
  {
    id: 'botox-schwitzenbehandlung',
    category: 'botox',
    name: 'schwitzenbehandlung',
    germanName: 'Schwitzenbehandlung',
    priority: 'high',
    status: 'pending',
    notes: 'Sweating treatment',
  },
  {
    id: 'botox-zaehneknirschenbehandlung',
    category: 'botox',
    name: 'zaehneknirschenbehandlung',
    germanName: 'Zähneknirschenbehandlung',
    priority: 'high',
    status: 'pending',
    notes: 'Teeth grinding treatment',
  },

  // Hyaluron Treatments (5 remaining) - MEDIUM PRIORITY
  // ✅ COMPLETED: hyaluron-lippenaufspritzen, hyaluron-marionettenfalten, hyaluron-nasolabialfalte
  {
    id: 'hyaluron-hyaluronidase',
    category: 'hyaluron',
    name: 'hyaluronidase',
    germanName: 'Hyaluronidase',
    priority: 'medium',
    status: 'pending',
    notes: 'Hyaluron dissolving enzyme treatment',
  },
  {
    id: 'hyaluron-jawlinecontouring',
    category: 'hyaluron',
    name: 'jawlinecontouring',
    germanName: 'Jawline Contouring',
    priority: 'medium',
    status: 'pending',
    notes: 'Jawline contouring with hyaluron',
  },
  {
    id: 'hyaluron-kinnaufbau',
    category: 'hyaluron',
    name: 'kinnaufbau',
    germanName: 'Kinnaufbau',
    priority: 'medium',
    status: 'pending',
    notes: 'Chin augmentation with hyaluron',
  },
  {
    id: 'hyaluron-mundfalten',
    category: 'hyaluron',
    name: 'mundfalten',
    germanName: 'Mundfalten',
    priority: 'medium',
    status: 'pending',
    notes: 'Mouth wrinkle treatment with hyaluron',
  },
  {
    id: 'hyaluron-nasenkorrektur',
    category: 'hyaluron',
    name: 'nasenkorrektur',
    germanName: 'Nasenkorrektur',
    priority: 'medium',
    status: 'pending',
    notes: 'Non-surgical nose correction with hyaluron',
  },
  {
    id: 'hyaluron-russianlipps',
    category: 'hyaluron',
    name: 'russianlipps',
    germanName: 'Russian Lipps',
    priority: 'medium',
    status: 'pending',
    notes: 'Russian lip technique for natural lip enhancement',
  },
  {
    id: 'hyaluron-traenenrinne',
    category: 'hyaluron',
    name: 'traenenrinne',
    germanName: 'Tränenrinne',
    priority: 'medium',
    status: 'pending',
    notes: 'Tear trough treatment with hyaluron',
  },
  {
    id: 'hyaluron-vlift',
    category: 'hyaluron',
    name: 'vlift',
    germanName: 'V-Lift',
    priority: 'medium',
    status: 'pending',
    notes: 'V-Lift technique for facial lifting',
  },
  {
    id: 'hyaluron-wangenaufbau',
    category: 'hyaluron',
    name: 'wangenaufbau',
    germanName: 'Wangenaufbau',
    priority: 'medium',
    status: 'pending',
    notes: 'Cheek augmentation with hyaluron',
  },

  // Biostimulatoren Treatments (4 remaining) - LOW PRIORITY
  // ✅ COMPLETED: biostimulatoren-profhilo
  {
    id: 'biostimulatoren-polynukleotide',
    category: 'biostimulatoren',
    name: 'polynukleotide',
    germanName: 'Polynukleotide',
    priority: 'low',
    status: 'pending',
    notes: 'Polynucleotide treatment for skin rejuvenation',
  },
  {
    id: 'biostimulatoren-prpbehandlung',
    category: 'biostimulatoren',
    name: 'prpbehandlung',
    germanName: 'PRP-Behandlung',
    priority: 'low',
    status: 'pending',
    notes: 'PRP (Platelet Rich Plasma) treatment',
  },
  {
    id: 'biostimulatoren-radiesse',
    category: 'biostimulatoren',
    name: 'radiesse',
    germanName: 'Radiesse',
    priority: 'low',
    status: 'pending',
    notes: 'Radiesse biostimulator treatment',
  },
  {
    id: 'biostimulatoren-sculptra',
    category: 'biostimulatoren',
    name: 'sculptra',
    germanName: 'Sculptra',
    priority: 'low',
    status: 'pending',
    notes: 'Sculptra biostimulator treatment',
  },
  {
    id: 'biostimulatoren-skinbooster',
    category: 'biostimulatoren',
    name: 'skinbooster',
    germanName: 'Skinbooster',
    priority: 'low',
    status: 'pending',
    notes: 'Skin booster treatment for hydration',
  },

  // Anti-Aging Treatments (6 remaining) - LOW PRIORITY
  {
    id: 'anti-aging-dekolleteverjuengung',
    category: 'anti-aging',
    name: 'dekolleteverjuengung',
    germanName: 'Décolletéverjüngung',
    priority: 'low',
    status: 'pending',
    notes: 'Décolleté rejuvenation treatment',
  },
  {
    id: 'anti-aging-fadenlifting',
    category: 'anti-aging',
    name: 'fadenlifting',
    germanName: 'Fadenlifting',
    priority: 'low',
    status: 'pending',
    notes: 'Thread lifting treatment',
  },
  {
    id: 'anti-aging-halsstraffung',
    category: 'anti-aging',
    name: 'halsstraffung',
    germanName: 'Halsstraffung',
    priority: 'low',
    status: 'pending',
    notes: 'Neck tightening treatment',
  },
  {
    id: 'anti-aging-handverjuengung',
    category: 'anti-aging',
    name: 'handverjuengung',
    germanName: 'Handverjüngung',
    priority: 'low',
    status: 'pending',
    notes: 'Hand rejuvenation treatment',
  },
  {
    id: 'anti-aging-mesotherapie',
    category: 'anti-aging',
    name: 'mesotherapie',
    germanName: 'Mesotherapie',
    priority: 'low',
    status: 'pending',
    notes: 'Mesotherapy treatment',
  },
  {
    id: 'anti-aging-prpbehandlungantiaging',
    category: 'anti-aging',
    name: 'prpbehandlungantiaging',
    germanName: 'PRP-Behandlung Anti-Aging',
    priority: 'low',
    status: 'pending',
    notes: 'PRP anti-aging treatment',
  },
  {
    id: 'anti-aging-sonnengeschaedigtehaut',
    category: 'anti-aging',
    name: 'sonnengeschaedigtehaut',
    germanName: 'Sonnengeschädigte Haut',
    priority: 'low',
    status: 'pending',
    notes: 'Sun-damaged skin treatment',
  },

  // Bodyshaping Treatments (1 remaining) - LOW PRIORITY
  // ✅ COMPLETED: bodyshaping-lipolyse
  {
    id: 'bodyshaping-abnehmespritze',
    category: 'bodyshaping',
    name: 'abnehmespritze',
    germanName: 'Abnehmespritze',
    priority: 'low',
    status: 'pending',
    notes: 'Fat dissolving injection treatment',
  },
  {
    id: 'bodyshaping-sculptrabody',
    category: 'bodyshaping',
    name: 'sculptrabody',
    germanName: 'Sculptra Body',
    priority: 'low',
    status: 'pending',
    notes: 'Sculptra body contouring treatment',
  },
];

// Helper functions
export function getTodosByCategory(category: string): TreatmentPageTodo[] {
  return treatmentPagesTodo.filter(todo => todo.category === category);
}

export function getTodosByPriority(priority: 'high' | 'medium' | 'low'): TreatmentPageTodo[] {
  return treatmentPagesTodo.filter(todo => todo.priority === priority);
}

export function getTodosByStatus(
  status: 'pending' | 'in_progress' | 'completed'
): TreatmentPageTodo[] {
  return treatmentPagesTodo.filter(todo => todo.status === status);
}

export function getCompletedCount(): number {
  return treatmentPagesTodo.filter(todo => todo.status === 'completed').length;
}

export function getTotalCount(): number {
  return treatmentPagesTodo.length;
}

export function getProgressPercentage(): number {
  return Math.round((getCompletedCount() / getTotalCount()) * 100);
}
