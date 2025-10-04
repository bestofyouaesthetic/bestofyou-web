export interface TreatmentPageContent {
  hero: {
    title: string;
    description: string;
    categoryBadge: string;
    bgColor: string;
    cta: {
      text: string;
      icon: string;
      href: string;
    };
  };
  overview: {
    title: string;
    text: string;
  };
  howItWorks: {
    title: string;
    text: string;
  };
  keyInfo: {
    anwendungsgebiete: string;
    behandlungsdauer: string;
    betäubung: string;
    nachsorge: string;
    gesellschaftsfähigkeit: string;
    kosten: string;
  };
  benefits: {
    title: string;
    text: string;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      content: string;
    }>;
  };
  cta: {
    title: string;
    description: string;
    primaryButton: {
      text: string;
      href: string;
    };
    secondaryButton: {
      text: string;
      href: string;
    };
  };
}

export const treatmentPagesData: Record<string, TreatmentPageContent> = {
  // Botox Treatments
  'botox-stirnfalten': {
    hero: {
      title: 'Stirnfalten unterspritzen mit Botox®',
      description:
        'Professionelle Stirnfalten-Behandlung für einen entspannten, jugendlichen Ausdruck in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=stirnfalten',
      },
    },
    overview: {
      title: 'Was sind Stirnfalten?',
      text: 'Stirnfalten entstehen durch die wiederholte Aktivität der Muskulatur beim Stirnrunzeln und Heben der Augenbrauen. Mit zunehmendem Alter verlieren die Muskeln ihre Elastizität und die Haut bildet dauerhafte Falten. Eine Botox®-Behandlung entspannt gezielt die Muskulatur und reduziert so die Bildung neuer Falten.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox®-Behandlung?',
      text: 'Bei der Stirnfalten-Behandlung mit Botox® wird das Präparat gezielt in die Muskulatur der Stirn injiziert. Das Botulinumtoxin blockiert die Nervenimpulse zu den Muskeln, wodurch diese entspannt werden. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Nach 3-7 Tagen werden erste Ergebnisse sichtbar, die volle Wirkung entfaltet sich nach etwa 2 Wochen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Stirnfalten, Zornesfalten, Entspannung der Stirnmuskulatur',
      behandlungsdauer: '10-15 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge: '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren',
      gesellschaftsfähigkeit: 'Sofort, erste Ergebnisse nach 3-7 Tagen',
      kosten: 'ab 180€',
    },
    benefits: {
      title: 'Vorteile der Botox® Stirnfalten-Behandlung',
      text: 'Die Botox®-Behandlung bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung ist sehr präzise und zielgerichtet, sodass nur die gewünschten Muskeln entspannt werden. Die Ergebnisse sind natürlich und harmonisch, ohne das typische "gefrorene" Aussehen. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Stirnfalten-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei Stirnfalten hält in der Regel 3-6 Monate an. Individuelle Faktoren wie Stoffwechsel, Muskelstärke und Lebensstil können die Dauer beeinflussen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung oder Oberflächenanästhesie anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content:
            'Die ersten Effekte zeigen sich bereits nach 3-7 Tagen. Die volle Wirkung entfaltet sich nach etwa 2 Wochen. Es ist wichtig, nach der Behandlung geduldig zu sein und die Muskulatur nicht zu stark zu beanspruchen.',
        },
        {
          title: 'Gibt es Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse an der Einstichstelle, die jedoch schnell abklingen. In seltenen Fällen kann es zu temporären Kopfschmerzen kommen. Wir beraten Sie ausführlich über alle möglichen Risiken.',
        },
        {
          title: 'Kann ich nach der Behandlung normal arbeiten?',
          content:
            'Ja, Sie können sofort nach der Behandlung wieder Ihren normalen Tätigkeiten nachgehen. Wir empfehlen jedoch, sich 4 Stunden nach der Behandlung nicht hinzulegen und 24 Stunden lang auf Sport zu verzichten.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Stirnfalten-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für Sie.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=stirnfalten',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-kraehenfuesse': {
    hero: {
      title: 'Krähenfüße unterspritzen mit Botox®',
      description:
        'Sanfte Behandlung der Lachfalten um die Augen für einen frischen, jugendlichen Ausdruck in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=kraehenfuesse',
      },
    },
    overview: {
      title: 'Was sind Krähenfüße?',
      text: 'Krähenfüße sind feine Fältchen, die sich von den äußeren Augenwinkeln ausstrahlen. Sie entstehen durch die wiederholte Aktivität der Augenmuskulatur beim Lachen, Zusammenkneifen der Augen oder bei starker Sonneneinstrahlung. Mit zunehmendem Alter verlieren die Muskeln ihre Elastizität und die Haut bildet dauerhafte Falten. Eine gezielte Botox®-Behandlung entspannt die Muskulatur und reduziert so die Bildung neuer Krähenfüße.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox®-Behandlung bei Krähenfüßen?',
      text: 'Bei der Krähenfüße-Behandlung mit Botox® wird das Präparat gezielt in die Muskulatur um die Augen injiziert. Das Botulinumtoxin blockiert die Nervenimpulse zu den Muskeln, wodurch diese entspannt werden. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Besonders wichtig ist hier die präzise Dosierung, um ein natürliches Lächeln zu erhalten. Nach 3-7 Tagen werden erste Ergebnisse sichtbar, die volle Wirkung entfaltet sich nach etwa 2 Wochen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Krähenfüße, Lachfalten, Augenwinkelfalten, Frischer Blick',
      behandlungsdauer: '10-15 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge: '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren',
      gesellschaftsfähigkeit: 'Sofort, erste Ergebnisse nach 3-7 Tagen',
      kosten: 'ab 160€',
    },
    benefits: {
      title: 'Vorteile der Botox® Krähenfüße-Behandlung',
      text: 'Die Botox®-Behandlung bei Krähenfüßen bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung ist sehr präzise und zielgerichtet, sodass nur die gewünschten Muskeln entspannt werden, während das natürliche Lächeln erhalten bleibt. Die Ergebnisse sind natürlich und harmonisch, ohne das typische "gefrorene" Aussehen. Die Behandlung verhindert auch die Bildung neuer Falten. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Krähenfüße-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei Krähenfüßen hält in der Regel 3-6 Monate an. Die Augenpartie ist sehr beweglich, daher kann die Wirkung hier etwas kürzer sein als bei anderen Bereichen. Individuelle Faktoren wie Stoffwechsel und Muskelstärke beeinflussen die Dauer.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung oder Oberflächenanästhesie anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Bleibt mein Lächeln natürlich?',
          content:
            'Ja, bei korrekter Dosierung bleibt Ihr Lächeln völlig natürlich. Wir arbeiten sehr präzise und verwenden nur die notwendige Menge, um die Krähenfüße zu reduzieren, ohne die natürliche Mimik zu beeinträchtigen.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content:
            'Die ersten Effekte zeigen sich bereits nach 3-7 Tagen. Die volle Wirkung entfaltet sich nach etwa 2 Wochen. Es ist wichtig, nach der Behandlung geduldig zu sein und die Muskulatur nicht zu stark zu beanspruchen.',
        },
        {
          title: 'Gibt es Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse an der Einstichstelle, die jedoch schnell abklingen. In seltenen Fällen kann es zu temporären Kopfschmerzen kommen. Bei der Augenpartie ist besondere Vorsicht geboten - wir beraten Sie ausführlich über alle möglichen Risiken.',
        },
        {
          title: 'Kann ich nach der Behandlung normal arbeiten?',
          content:
            'Ja, Sie können sofort nach der Behandlung wieder Ihren normalen Tätigkeiten nachgehen. Wir empfehlen jedoch, sich 4 Stunden nach der Behandlung nicht hinzulegen und 24 Stunden lang auf Sport zu verzichten.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Krähenfüße-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für einen frischen, jugendlichen Blick.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=kraehenfuesse',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  // Hyaluron Treatments
  'hyaluron-lippenaufspritzen': {
    hero: {
      title: 'Lippen aufspritzen mit Hyaluron',
      description: 'Natürlicher Lippenaufbau für vollere, definierte Lippen in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=lippenaufspritzen',
      },
    },
    overview: {
      title: 'Was ist Hyaluron Lippenaufbau?',
      text: 'Hyaluron ist eine natürliche Substanz, die bereits in unserem Körper vorkommt und für die Feuchtigkeit und Elastizität der Haut verantwortlich ist. Beim Lippenaufbau wird hochwertiges Hyaluronsäure-Gel gezielt in die Lippen injiziert, um Volumen zu schaffen und die Form zu definieren. Das Ergebnis sind natürlich aussehende, vollere Lippen, die perfekt zu Ihrem Gesicht passen.',
    },
    howItWorks: {
      title: 'Wie funktioniert der Hyaluron Lippenaufbau?',
      text: 'Bei der Hyaluron-Behandlung werden sehr feine Nadeln verwendet, um das Hyaluronsäure-Gel präzise in die gewünschten Bereiche der Lippen zu injizieren. Der Arzt arbeitet schrittweise und formt die Lippen nach Ihren Wünschen. Das Hyaluron bindet Wasser und sorgt für sofortiges Volumen. Die Behandlung erfolgt unter lokaler Betäubung und ist nahezu schmerzfrei. Das Ergebnis ist sofort sichtbar und wird in den ersten Tagen noch harmonischer.',
    },
    keyInfo: {
      anwendungsgebiete: 'Lippenaufbau, Volumenvergrößerung, Lippenformung, Lippenkontur',
      behandlungsdauer: '20-30 Minuten',
      betäubung: 'Lokalanästhesie oder Oberflächenanästhesie',
      nachsorge: 'Kühlen, keine Hitze, kein Massieren, Lippenpflege',
      gesellschaftsfähigkeit: 'Sofort, optimale Ergebnisse nach 1-2 Wochen',
      kosten: 'ab 280€',
    },
    benefits: {
      title: 'Vorteile des Hyaluron Lippenaufbaus',
      text: 'Der Hyaluron Lippenaufbau bietet zahlreiche Vorteile: Das Ergebnis ist sofort sichtbar und natürlich aussehend. Hyaluron ist biokompatibel und wird vom Körper abgebaut, wodurch es sehr sicher ist. Die Behandlung ist reversibel und kann bei Bedarf korrigiert werden. Das Hyaluron sorgt nicht nur für Volumen, sondern auch für mehr Feuchtigkeit und Geschmeidigkeit der Lippen. Die Wirkung hält 6-12 Monate an und kann bei Bedarf aufgefrischt werden.',
    },
    faq: {
      title: 'Häufige Fragen zum Lippenaufbau',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Hyaluron-Behandlung',
      items: [
        {
          title: 'Wie lange hält das Ergebnis an?',
          content:
            'Die Wirkung von Hyaluron in den Lippen hält in der Regel 6-12 Monate an. Die genaue Dauer hängt von verschiedenen Faktoren ab, wie Stoffwechsel, Lebensstil und der verwendeten Hyaluronsäure-Qualität.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden eine lokale Betäubung oder Oberflächenanästhesie, sodass Sie während der Behandlung maximal ein leichtes Druckgefühl verspüren.',
        },
        {
          title: 'Wie lange dauert die Heilung?',
          content:
            'Die Heilung ist sehr schnell. Leichte Schwellungen und Rötungen klingen innerhalb von 24-48 Stunden ab. Das finale Ergebnis ist nach 1-2 Wochen erreicht. Sie können sofort nach der Behandlung wieder Ihren normalen Tätigkeiten nachgehen.',
        },
        {
          title: 'Kann das Ergebnis korrigiert werden?',
          content:
            'Ja, Hyaluron ist reversibel. Falls Sie mit dem Ergebnis nicht zufrieden sind, kann das Hyaluron mit einem speziellen Enzym (Hyaluronidase) aufgelöst werden. Dies ist jedoch sehr selten notwendig.',
        },
        {
          title: 'Gibt es Risiken oder Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse, die jedoch schnell abklingen. In seltenen Fällen können allergische Reaktionen auftreten. Wir verwenden nur hochwertige, zertifizierte Hyaluronsäure-Produkte.',
        },
        {
          title: 'Wie viel Volumen ist möglich?',
          content:
            'Die Menge des Hyalurons wird individuell an Ihre Lippen und Wünsche angepasst. Wir empfehlen eine natürliche, schrittweise Vergrößerung für das beste Ergebnis. Extreme Vergrößerungen werden vermieden, um ein natürliches Aussehen zu gewährleisten.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihren Lippenaufbau?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für natürlich schöne Lippen.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=lippenaufspritzen',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  'botox-zornesfalte': {
    hero: {
      title: 'Zornesfalte behandeln mit Botox®',
      description:
        'Professionelle Behandlung der Zornesfalte für einen entspannten, freundlichen Gesichtsausdruck in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=zornesfalte',
      },
    },
    overview: {
      title: 'Was ist eine Zornesfalte?',
      text: 'Die Zornesfalte, auch Glabellafalte genannt, entsteht zwischen den Augenbrauen und kann einen strengen oder müden Gesichtsausdruck verursachen. Sie entwickelt sich durch die wiederholte Aktivität der Muskulatur beim Stirnrunzeln und konzentrierten Schauen. Eine gezielte Botox®-Behandlung entspannt diese Muskulatur und sorgt für einen freundlicheren, entspannteren Gesichtsausdruck.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox®-Behandlung bei Zornesfalten?',
      text: 'Bei der Zornesfalten-Behandlung mit Botox® wird das Präparat gezielt in die Muskulatur zwischen den Augenbrauen injiziert. Das Botulinumtoxin blockiert die Nervenimpulse zu den Muskeln, wodurch diese entspannt werden und die Falte geglättet wird. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Nach 3-7 Tagen werden erste Ergebnisse sichtbar, die volle Wirkung entfaltet sich nach etwa 2 Wochen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Zornesfalte, Glabellafalte, Stirnrunzeln, Entspannung',
      behandlungsdauer: '10-15 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge: '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren',
      gesellschaftsfähigkeit: 'Sofort, erste Ergebnisse nach 3-7 Tagen',
      kosten: 'ab 180€',
    },
    benefits: {
      title: 'Vorteile der Botox® Zornesfalten-Behandlung',
      text: 'Die Botox®-Behandlung bei Zornesfalten bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung sorgt für einen freundlicheren, entspannteren Gesichtsausdruck ohne das typische "gefrorene" Aussehen. Die Ergebnisse sind natürlich und harmonisch. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Zornesfalten-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei Zornesfalten hält in der Regel 3-6 Monate an. Individuelle Faktoren wie Stoffwechsel, Muskelstärke und Lebensstil können die Dauer beeinflussen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung oder Oberflächenanästhesie anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Bleibt mein Gesichtsausdruck natürlich?',
          content:
            'Ja, bei korrekter Dosierung bleibt Ihr Gesichtsausdruck völlig natürlich. Wir arbeiten sehr präzise und verwenden nur die notwendige Menge, um die Zornesfalte zu reduzieren, ohne die natürliche Mimik zu beeinträchtigen.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content:
            'Die ersten Effekte zeigen sich bereits nach 3-7 Tagen. Die volle Wirkung entfaltet sich nach etwa 2 Wochen. Es ist wichtig, nach der Behandlung geduldig zu sein und die Muskulatur nicht zu stark zu beanspruchen.',
        },
        {
          title: 'Gibt es Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse an der Einstichstelle, die jedoch schnell abklingen. In seltenen Fällen kann es zu temporären Kopfschmerzen kommen. Wir beraten Sie ausführlich über alle möglichen Risiken.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Zornesfalten-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für einen entspannten, freundlichen Gesichtsausdruck.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=zornesfalte',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  // Additional Hyaluron Treatments
  'hyaluron-marionettenfalten': {
    hero: {
      title: 'Marionettenfalten mit Hyaluron behandeln',
      description:
        'Sanfte Behandlung der Marionettenfalten für einen positiveren, jugendlicheren Gesichtsausdruck in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=marionettenfalten',
      },
    },
    overview: {
      title: 'Was sind Marionettenfalten?',
      text: 'Marionettenfalten entstehen von den Mundwinkeln nach unten und können einen traurigen oder müden Gesichtsausdruck verursachen. Sie entwickeln sich durch den natürlichen Alterungsprozess, bei dem die Haut an Elastizität verliert und das Volumen abnimmt. Eine gezielte Hyaluron-Behandlung kann diese Falten sanft auffüllen und für einen positiveren, jugendlicheren Gesichtsausdruck sorgen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Hyaluron-Behandlung bei Marionettenfalten?',
      text: 'Bei der Marionettenfalten-Behandlung wird hochwertiges Hyaluronsäure-Gel gezielt in die Faltenbereiche injiziert. Das Hyaluron bindet Wasser und sorgt für sofortiges Volumen und Glättung der Falten. Die Behandlung erfolgt mit sehr feinen Nadeln unter lokaler Betäubung und ist nahezu schmerzfrei. Das Ergebnis ist sofort sichtbar und wird in den ersten Tagen noch harmonischer.',
    },
    keyInfo: {
      anwendungsgebiete: 'Marionettenfalten, Mundwinkelfalten, Gesichtsverjüngung, Volumenaufbau',
      behandlungsdauer: '20-30 Minuten',
      betäubung: 'Lokalanästhesie oder Oberflächenanästhesie',
      nachsorge: 'Kühlen, keine Hitze, kein Massieren, Lippenpflege',
      gesellschaftsfähigkeit: 'Sofort, optimale Ergebnisse nach 1-2 Wochen',
      kosten: 'ab 320€',
    },
    benefits: {
      title: 'Vorteile der Hyaluron Marionettenfalten-Behandlung',
      text: 'Die Hyaluron-Behandlung bei Marionettenfalten bietet zahlreiche Vorteile: Das Ergebnis ist sofort sichtbar und natürlich aussehend. Hyaluron ist biokompatibel und wird vom Körper abgebaut, wodurch es sehr sicher ist. Die Behandlung ist reversibel und kann bei Bedarf korrigiert werden. Das Hyaluron sorgt nicht nur für Volumen, sondern auch für mehr Feuchtigkeit und Geschmeidigkeit der Haut.',
    },
    faq: {
      title: 'Häufige Fragen zur Marionettenfalten-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Hyaluron-Behandlung',
      items: [
        {
          title: 'Wie lange hält das Ergebnis an?',
          content:
            'Die Wirkung von Hyaluron bei Marionettenfalten hält in der Regel 6-12 Monate an. Die genaue Dauer hängt von verschiedenen Faktoren ab, wie Stoffwechsel, Lebensstil und der verwendeten Hyaluronsäure-Qualität.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden eine lokale Betäubung oder Oberflächenanästhesie, sodass Sie während der Behandlung maximal ein leichtes Druckgefühl verspüren.',
        },
        {
          title: 'Wie lange dauert die Heilung?',
          content:
            'Die Heilung ist sehr schnell. Leichte Schwellungen und Rötungen klingen innerhalb von 24-48 Stunden ab. Das finale Ergebnis ist nach 1-2 Wochen erreicht. Sie können sofort nach der Behandlung wieder Ihren normalen Tätigkeiten nachgehen.',
        },
        {
          title: 'Kann das Ergebnis korrigiert werden?',
          content:
            'Ja, Hyaluron ist reversibel. Falls Sie mit dem Ergebnis nicht zufrieden sind, kann das Hyaluron mit einem speziellen Enzym (Hyaluronidase) aufgelöst werden. Dies ist jedoch sehr selten notwendig.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Marionettenfalten-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für einen positiveren, jugendlicheren Gesichtsausdruck.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=marionettenfalten',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  'hyaluron-nasolabialfalte': {
    hero: {
      title: 'Nasolabialfalten mit Hyaluron behandeln',
      description:
        'Professionelle Behandlung der Nasolabialfalten für eine harmonische Gesichtsform in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=nasolabialfalte',
      },
    },
    overview: {
      title: 'Was sind Nasolabialfalten?',
      text: 'Nasolabialfalten verlaufen von den Nasenflügeln zu den Mundwinkeln und sind ein natürlicher Teil des Alterungsprozesses. Sie entstehen durch den Verlust von Volumen und Elastizität in der Haut. Diese Falten können einen müden oder ernsten Gesichtsausdruck verursachen. Eine gezielte Hyaluron-Behandlung kann diese Falten sanft auffüllen und für eine harmonischere Gesichtsform sorgen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Hyaluron-Behandlung bei Nasolabialfalten?',
      text: 'Bei der Nasolabialfalten-Behandlung wird hochwertiges Hyaluronsäure-Gel gezielt in die Faltenbereiche injiziert. Das Hyaluron bindet Wasser und sorgt für sofortiges Volumen und Glättung der Falten. Die Behandlung erfolgt mit sehr feinen Nadeln unter lokaler Betäubung und ist nahezu schmerzfrei. Das Ergebnis ist sofort sichtbar und wird in den ersten Tagen noch harmonischer.',
    },
    keyInfo: {
      anwendungsgebiete: 'Nasolabialfalten, Lachfalten, Gesichtsverjüngung, Volumenaufbau',
      behandlungsdauer: '20-30 Minuten',
      betäubung: 'Lokalanästhesie oder Oberflächenanästhesie',
      nachsorge: 'Kühlen, keine Hitze, kein Massieren, Lippenpflege',
      gesellschaftsfähigkeit: 'Sofort, optimale Ergebnisse nach 1-2 Wochen',
      kosten: 'ab 350€',
    },
    benefits: {
      title: 'Vorteile der Hyaluron Nasolabialfalten-Behandlung',
      text: 'Die Hyaluron-Behandlung bei Nasolabialfalten bietet zahlreiche Vorteile: Das Ergebnis ist sofort sichtbar und natürlich aussehend. Hyaluron ist biokompatibel und wird vom Körper abgebaut, wodurch es sehr sicher ist. Die Behandlung ist reversibel und kann bei Bedarf korrigiert werden. Das Hyaluron sorgt nicht nur für Volumen, sondern auch für mehr Feuchtigkeit und Geschmeidigkeit der Haut.',
    },
    faq: {
      title: 'Häufige Fragen zur Nasolabialfalten-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Hyaluron-Behandlung',
      items: [
        {
          title: 'Wie lange hält das Ergebnis an?',
          content:
            'Die Wirkung von Hyaluron bei Nasolabialfalten hält in der Regel 6-12 Monate an. Die genaue Dauer hängt von verschiedenen Faktoren ab, wie Stoffwechsel, Lebensstil und der verwendeten Hyaluronsäure-Qualität.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden eine lokale Betäubung oder Oberflächenanästhesie, sodass Sie während der Behandlung maximal ein leichtes Druckgefühl verspüren.',
        },
        {
          title: 'Wie lange dauert die Heilung?',
          content:
            'Die Heilung ist sehr schnell. Leichte Schwellungen und Rötungen klingen innerhalb von 24-48 Stunden ab. Das finale Ergebnis ist nach 1-2 Wochen erreicht. Sie können sofort nach der Behandlung wieder Ihren normalen Tätigkeiten nachgehen.',
        },
        {
          title: 'Kann das Ergebnis korrigiert werden?',
          content:
            'Ja, Hyaluron ist reversibel. Falls Sie mit dem Ergebnis nicht zufrieden sind, kann das Hyaluron mit einem speziellen Enzym (Hyaluronidase) aufgelöst werden. Dies ist jedoch sehr selten notwendig.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Nasolabialfalten-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für eine harmonische Gesichtsform.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=nasolabialfalte',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  // Biostimulatoren Treatments
  'biostimulatoren-profhilo': {
    hero: {
      title: 'Profhilo® Behandlung',
      description:
        'Revolutionäre Biostimulatoren-Behandlung für natürlich strahlende, verjüngte Haut in Bonn',
      categoryBadge: 'biostimulatoren',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=profhilo',
      },
    },
    overview: {
      title: 'Was ist Profhilo®?',
      text: 'Profhilo® ist ein innovativer Biostimulator, der hochkonzentrierte Hyaluronsäure enthält und die körpereigene Kollagen- und Elastinproduktion anregt. Diese Behandlung ist besonders für die Verjüngung der Haut geeignet und sorgt für natürliche, strahlende Ergebnisse ohne künstliches Aussehen. Profhilo® wirkt von innen heraus und verbessert die Hautqualität nachhaltig.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Profhilo®-Behandlung?',
      text: 'Bei der Profhilo®-Behandlung wird das Präparat gezielt in die tieferen Hautschichten injiziert. Die hochkonzentrierte Hyaluronsäure stimuliert die körpereigene Produktion von Kollagen und Elastin. Die Behandlung erfolgt an spezifischen Punkten im Gesicht und ist nahezu schmerzfrei. Die ersten Ergebnisse sind bereits nach 4 Wochen sichtbar, die volle Wirkung entfaltet sich nach 2-3 Monaten.',
    },
    keyInfo: {
      anwendungsgebiete: 'Hautverjüngung, Faltenreduktion, Hautqualitätsverbesserung, Strahlkraft',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie',
      nachsorge: 'Kühlen, keine Hitze, keine Massage, Sonnenschutz',
      gesellschaftsfähigkeit: 'Sofort, optimale Ergebnisse nach 2-3 Monaten',
      kosten: 'ab 450€',
    },
    benefits: {
      title: 'Vorteile der Profhilo®-Behandlung',
      text: 'Profhilo® bietet zahlreiche Vorteile: Die Behandlung regt die körpereigene Kollagenproduktion an und sorgt für natürliche, nachhaltige Ergebnisse. Es ist besonders schonend und eignet sich für alle Hauttypen. Die Behandlung verleiht der Haut mehr Strahlkraft und Elastizität. Die Wirkung hält 6-12 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Profhilo®-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Biostimulatoren-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Profhilo® hält in der Regel 6-12 Monate an. Die genaue Dauer hängt von verschiedenen Faktoren ab, wie Stoffwechsel, Lebensstil und Hauttyp.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung oder Oberflächenanästhesie anwenden.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content:
            'Die ersten Ergebnisse sind bereits nach 4 Wochen sichtbar. Die volle Wirkung entfaltet sich nach 2-3 Monaten, wenn die körpereigene Kollagenproduktion vollständig angeregt wurde.',
        },
        {
          title: 'Gibt es Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Schwellungen oder Rötungen an der Einstichstelle, die jedoch schnell abklingen. Da es sich um eine natürliche Substanz handelt, sind allergische Reaktionen sehr selten.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Profhilo®-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für natürlich strahlende Haut.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=profhilo',
      },
      secondaryButton: {
        text: 'Weitere Biostimulatoren-Behandlungen',
        href: 'behandlungen/biostimulatoren',
      },
    },
  },

  // Bodyshaping Treatments
  'bodyshaping-lipolyse': {
    hero: {
      title: 'Lipolyse Behandlung',
      description:
        'Effektive Fettreduktion durch Injektionslipolyse für eine schlankere, definierte Silhouette in Bonn',
      categoryBadge: 'bodyshaping',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=lipolyse',
      },
    },
    overview: {
      title: 'Was ist Injektionslipolyse?',
      text: 'Die Injektionslipolyse ist eine minimal-invasive Methode zur gezielten Fettreduktion durch die Injektion eines speziellen Wirkstoffs. Diese Behandlung eignet sich besonders für hartnäckige Fettpolster, die durch Sport und Ernährung schwer zu reduzieren sind. Die Behandlung ist sehr effektiv und führt zu natürlichen, dauerhaften Ergebnissen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Lipolyse-Behandlung?',
      text: 'Bei der Injektionslipolyse wird ein spezieller Wirkstoff gezielt in die Fettzellen injiziert. Dieser löst die Fettzellen auf und sorgt dafür, dass sie vom Körper natürlich abgebaut werden. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die ersten Ergebnisse sind nach 2-4 Wochen sichtbar, die volle Wirkung entfaltet sich nach 6-8 Wochen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Fettreduktion, Körperformung, Problemzonen, Silhouette',
      behandlungsdauer: '30-60 Minuten',
      betäubung: 'Lokalanästhesie',
      nachsorge: 'Kühlen, keine Hitze, leichte Bewegung, ausreichend trinken',
      gesellschaftsfähigkeit: 'Sofort, optimale Ergebnisse nach 6-8 Wochen',
      kosten: 'ab 280€',
    },
    benefits: {
      title: 'Vorteile der Lipolyse-Behandlung',
      text: 'Die Injektionslipolyse bietet zahlreiche Vorteile: Sie ist minimal-invasiv und erfordert keine Operation. Die Behandlung ist sehr präzise und zielgerichtet. Die Ergebnisse sind natürlich und dauerhaft. Die Behandlung eignet sich für verschiedene Körperbereiche und ist besonders effektiv bei hartnäckigen Fettpolstern.',
    },
    faq: {
      title: 'Häufige Fragen zur Lipolyse-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Bodyshaping-Behandlung',
      items: [
        {
          title: 'Wie lange hält das Ergebnis an?',
          content:
            'Die Ergebnisse der Lipolyse sind dauerhaft, da die Fettzellen vollständig abgebaut werden. Bei einer gesunden Lebensweise bleiben die Ergebnisse bestehen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden eine lokale Betäubung, sodass Sie während der Behandlung maximal ein leichtes Druckgefühl verspüren.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content:
            'Die ersten Ergebnisse sind nach 2-4 Wochen sichtbar. Die volle Wirkung entfaltet sich nach 6-8 Wochen, wenn der Körper die aufgelösten Fettzellen vollständig abgebaut hat.',
        },
        {
          title: 'Gibt es Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse an der Einstichstelle, die jedoch schnell abklingen. In seltenen Fällen kann es zu temporären Verhärtungen kommen.',
        },
        {
          title: 'Für welche Körperbereiche eignet sich die Behandlung?',
          content:
            'Die Lipolyse eignet sich für verschiedene Bereiche wie Bauch, Hüften, Oberschenkel, Arme, Doppelkinn und andere Problemzonen. Wir beraten Sie individuell über die besten Behandlungsmöglichkeiten.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Lipolyse-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für eine schlankere, definierte Silhouette.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=lipolyse',
      },
      secondaryButton: {
        text: 'Weitere Bodyshaping-Behandlungen',
        href: 'behandlungen/bodyshaping',
      },
    },
  },
};

// Helper function to get treatment page data
export function getTreatmentPageData(treatmentKey: string): TreatmentPageContent | null {
  return treatmentPagesData[treatmentKey] || null;
}
