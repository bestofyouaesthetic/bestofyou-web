export interface TreatmentData {
  description: string;
  useCases: string[];
}

export const treatmentData: Record<string, TreatmentData> = {
  // Botox Treatments
  augenbrauenlifting: {
    description:
      'Professionelles Augenbrauenlifting für einen wachen, frischen Blick und natürliche Gesichtsverjüngung.',
    useCases: [
      'Hängende Augenbrauen',
      'Müder Blick',
      'Gesichtsverjüngung',
      'Natürliche Aufrichtung',
    ],
  },
  bunnyLines: {
    description: 'Sanfte Behandlung der Nasenfalten für ein harmonisches und entspanntes Lächeln.',
    useCases: ['Nasenfalten', 'Lachfalten', 'Gesichtsentspannung', 'Natürliches Lächeln'],
  },
  gesichtsverschmaelerung: {
    description: 'Gezielte Gesichtsverschmälerung für eine elegante, definierte Gesichtsform.',
    useCases: ['Breites Gesicht', 'Kieferverschmälerung', 'Gesichtsformung', 'Definition'],
  },
  gummySmile: {
    description:
      'Korrektur des Zahnfleischlachens für ein ausgewogenes und selbstbewusstes Lächeln.',
    useCases: [
      'Zahnfleischlachen',
      'Lächeln-Korrektur',
      'Harmonisches Lächeln',
      'Selbstbewusstsein',
    ],
  },
  kraehenfuesse: {
    description:
      'Sanfte Behandlung der Lachfalten um die Augen für einen frischen, jugendlichen Ausdruck.',
    useCases: ['Lachfalten', 'Augenfalten', 'Frischer Blick', 'Jugendlicher Ausdruck'],
  },
  lipFlip: {
    description: 'Subtile Lippenkorrektur für ein volleres, definiertes Lächeln ohne Volumen.',
    useCases: ['Lippenformung', 'Lächeln-Definition', 'Natürliche Lippen', 'Harmonisches Gesicht'],
  },
  microBotox: {
    description: 'Mikro-Botox® für feine, natürliche Verjüngung und Hautverbesserung.',
    useCases: [
      'Feine Falten',
      'Hautverjüngung',
      'Natürliche Ergebnisse',
      'Minimal-invasive Behandlung',
    ],
  },
  migraeneBehandlung: {
    description:
      'Therapeutische Botox®-Behandlung zur Linderung von Migräne und Spannungskopfschmerzen.',
    useCases: [
      'Migräne',
      'Spannungskopfschmerzen',
      'Chronische Schmerzen',
      'Therapeutische Anwendung',
    ],
  },
  mundwinkelAnheben: {
    description: 'Lifting der Mundwinkel für einen freundlicheren, positiveren Gesichtsausdruck.',
    useCases: [
      'Hängende Mundwinkel',
      'Freundlicher Ausdruck',
      'Gesichtsverjüngung',
      'Positive Ausstrahlung',
    ],
  },
  nasenspitzeAnheben: {
    description: 'Subtile Anhebung der Nasenspitze für eine harmonische Nasenform.',
    useCases: ['Nasenspitze', 'Nasenformung', 'Harmonisches Profil', 'Natürliche Korrektur'],
  },
  schwitzenBehandlung: {
    description:
      'Effektive Behandlung von übermäßigem Schwitzen für mehr Komfort und Selbstvertrauen.',
    useCases: ['Übermäßiges Schwitzen', 'Hyperhidrose', 'Achseln', 'Hände und Füße'],
  },
  stirnfalten: {
    description:
      'Professionelle Behandlung von Stirnfalten für einen entspannten, jugendlichen Ausdruck.',
    useCases: ['Stirnfalten', 'Zornesfalten', 'Entspannung', 'Jugendlicher Ausdruck'],
  },
  zaehneknirschenBehandlung: {
    description: 'Therapeutische Behandlung von Zähneknirschen und Kieferverspannungen.',
    useCases: ['Zähneknirschen', 'Kieferverspannungen', 'Bruxismus', 'Schmerzlinderung'],
  },
  zornesfalte: {
    description:
      'Sanfte Behandlung der Zornesfalte zwischen den Augenbrauen für einen entspannten Ausdruck.',
    useCases: ['Zornesfalte', 'Glabella-Falten', 'Entspannung', 'Harmonischer Ausdruck'],
  },

  // Hyaluron Treatments
  hyaluronidase: {
    description: 'Professionelle Auflösung von Hyaluron-Füllern für natürliche Korrekturen.',
    useCases: ['Füller-Auflösung', 'Korrektur', 'Natürliche Ergebnisse', 'Sicherheit'],
  },
  jawlineContouring: {
    description: 'Definierte Kieferlinie für eine elegante, strukturierte Gesichtsform.',
    useCases: ['Kieferlinie', 'Gesichtsdefinition', 'Struktur', 'Elegante Form'],
  },
  kinnaufbau: {
    description: 'Harmonischer Kinnaufbau für eine ausgewogene Gesichtsproportion.',
    useCases: ['Kinnaufbau', 'Gesichtsproportion', 'Harmonie', 'Definition'],
  },
  lippenAufspritzen: {
    description: 'Natürlicher Lippenaufbau für vollere, definierte Lippen.',
    useCases: ['Lippenaufbau', 'Volumen', 'Definition', 'Natürliche Form'],
  },
  marionettenfalten: {
    description: 'Sanfte Behandlung der Marionettenfalten für einen positiveren Gesichtsausdruck.',
    useCases: ['Marionettenfalten', 'Mundwinkel', 'Positiver Ausdruck', 'Verjüngung'],
  },
  mundfalten: {
    description: 'Professionelle Behandlung von Mundfalten für glatte, jugendliche Haut.',
    useCases: ['Mundfalten', 'Periorale Falten', 'Glatte Haut', 'Verjüngung'],
  },
  nasenkorrektur: {
    description: 'Subtile Nasenkorrektur ohne Operation für eine harmonische Nasenform.',
    useCases: ['Nasenkorrektur', 'Nasenform', 'Harmonie', 'Non-surgical'],
  },
  nasolabialfalte: {
    description: 'Sanfte Behandlung der Nasolabialfalten für einen frischen, verjüngten Ausdruck.',
    useCases: [
      'Nasolabialfalten',
      'Gesichtsverjüngung',
      'Frischer Ausdruck',
      'Natürliche Ergebnisse',
    ],
  },
  russianLipps: {
    description: 'Russische Lippen-Technik für natürliche, definierte Lippenform.',
    useCases: ['Lippenformung', 'Definition', 'Natürliche Technik', 'Harmonische Lippen'],
  },
  traenenrinne: {
    description: 'Behandlung der Tränenrinne für einen wachen, erholten Blick.',
    useCases: ['Tränenrinne', 'Wacher Blick', 'Erholter Ausdruck', 'Augenverjüngung'],
  },
  vLift: {
    description: 'V-Lift Technik für eine natürliche Gesichtsverjüngung und -straffung.',
    useCases: ['Gesichtsverjüngung', 'Straffung', 'V-Lift Technik', 'Natürliche Ergebnisse'],
  },
  wangenaufbau: {
    description: 'Harmonischer Wangenaufbau für eine jugendliche, strukturierte Gesichtsform.',
    useCases: ['Wangenaufbau', 'Gesichtsstruktur', 'Jugendlichkeit', 'Harmonie'],
  },

  // Biostimulatoren
  polynukleotide: {
    description:
      'Innovative Polynukleotid-Behandlung für natürliche Hautregeneration und -verjüngung.',
    useCases: ['Hautregeneration', 'Verjüngung', 'Innovative Technik', 'Natürliche Ergebnisse'],
  },
  prpBehandlung: {
    description:
      'PRP-Behandlung mit körpereigenen Wachstumsfaktoren für natürliche Hautverjüngung.',
    useCases: ['Hautverjüngung', 'Körpereigene Faktoren', 'Natürliche Behandlung', 'Regeneration'],
  },
  profhilo: {
    description: 'Profhilo®-Behandlung für intensive Hautfeuchtigkeit und natürliche Verjüngung.',
    useCases: ['Hautfeuchtigkeit', 'Verjüngung', 'Intensive Pflege', 'Natürliche Ergebnisse'],
  },
  radiesse: {
    description: 'Radiesse®-Behandlung für langanhaltende Volumenkorrektur und Hautstraffung.',
    useCases: ['Volumenkorrektur', 'Hautstraffung', 'Langanhaltend', 'Natürliche Form'],
  },
  sculptra: {
    description: 'Sculptra®-Behandlung für natürliche Kollagenstimulation und Gesichtsverjüngung.',
    useCases: [
      'Kollagenstimulation',
      'Gesichtsverjüngung',
      'Natürliche Ergebnisse',
      'Langanhaltend',
    ],
  },
  skinbooster: {
    description: 'Skinbooster-Behandlung für intensive Hautfeuchtigkeit und natürliche Verjüngung.',
    useCases: ['Hautfeuchtigkeit', 'Verjüngung', 'Intensive Pflege', 'Natürliche Ergebnisse'],
  },

  // Anti-Aging
  prpBehandlungAntiAging: {
    description: 'PRP-Anti-Aging-Behandlung für natürliche Hautverjüngung und -regeneration.',
    useCases: ['Anti-Aging', 'Hautverjüngung', 'Regeneration', 'Natürliche Behandlung'],
  },
  mesotherapie: {
    description: 'Mesotherapie für intensive Hautpflege und natürliche Verjüngung.',
    useCases: ['Hautpflege', 'Verjüngung', 'Intensive Behandlung', 'Natürliche Ergebnisse'],
  },
  halsstraffung: {
    description: 'Professionelle Halsstraffung für einen jugendlichen, definierten Halsbereich.',
    useCases: ['Halsstraffung', 'Jugendlichkeit', 'Definition', 'Harmonisches Profil'],
  },
  dekolleteVerjuengung: {
    description: 'Dekolleté-Verjüngung für einen jugendlichen, gepflegten Brustbereich.',
    useCases: ['Dekolleté-Verjüngung', 'Jugendlichkeit', 'Pflege', 'Harmonisches Aussehen'],
  },
  handverjuengung: {
    description: 'Handverjüngung für jugendliche, gepflegte Hände.',
    useCases: ['Handverjüngung', 'Jugendlichkeit', 'Pflege', 'Natürliche Ergebnisse'],
  },
  fadenlifting: {
    description: 'Fadenlifting für natürliche Gesichtsstraffung und -verjüngung.',
    useCases: ['Gesichtsstraffung', 'Verjüngung', 'Fadenlifting', 'Natürliche Ergebnisse'],
  },
  sonnengeschaedigteHaut: {
    description: 'Behandlung sonnengeschädigter Haut für Regeneration und Verjüngung.',
    useCases: ['Sonnenschäden', 'Hautregeneration', 'Verjüngung', 'Schutz'],
  },

  // Body Shaping
  abnehmespritze: {
    description: 'Professionelle Abnehmspritze für gezielte Fettreduktion und Körperformung.',
    useCases: ['Fettreduktion', 'Körperformung', 'Gezielte Behandlung', 'Natürliche Ergebnisse'],
  },
  lipolyse: {
    description: 'Lipolyse-Behandlung für effektive Fettreduktion und Körperstraffung.',
    useCases: ['Fettreduktion', 'Körperstraffung', 'Effektive Behandlung', 'Natürliche Form'],
  },
  sculptraBody: {
    description: 'Sculptra® Body für natürliche Körperformung und -straffung.',
    useCases: ['Körperformung', 'Straffung', 'Natürliche Ergebnisse', 'Langanhaltend'],
  },
};
