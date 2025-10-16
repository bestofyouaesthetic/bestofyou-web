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
    wirkung?: string;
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
        'Professionelle Stirnfalten-Behandlung für einen entspannten, jugendlichen Ausdruck bei Best of You Aesthetics in Bonn',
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
      text: 'Stirnfalten entstehen durch die wiederholte Aktivität der Muskulatur beim Stirnrunzeln und Heben der Augenbrauen. Mit zunehmendem Alter verliert die Haut ihre Elastizität und bildet dauerhafte Falten. Eine Botox®-Behandlung entspannt gezielt die Muskulatur und reduziert so die Bildung neuer Falten.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox®-Behandlung?',
      text: 'Bei der Stirnfalten-Behandlung mit Botox® wird das Präparat gezielt in die Muskulatur der Stirn injiziert. Das Botulinumtoxin blockiert die Nervenimpulse zu den Muskeln, wodurch diese entspannt werden. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Stirnfalten, Zornesfalten, Entspannung der Stirnmuskulatur',
      behandlungsdauer: '10-15 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 150 €',
    },
    benefits: {
      title: 'Vorteile der Botox® Stirnfalten-Behandlung',
      text: 'Die Botox®-Behandlung bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung ist sehr präzise und zielgerichtet, sodass nur die gewünschten Muskeln entspannt werden. Die Ergebnisse sind natürlich und harmonisch, ohne das typische "gefrorene" Aussehen. Außerdem können durch diese Behandlung unspezifische frontale Kopfspannungen/Kopfschmerzen reduziert werden. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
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
            'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse an der Einstichstelle, die jedoch schnell abklingen. Wir beraten Sie ausführlich über alle möglichen Risiken.',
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
        'Sanfte Behandlung der Lachfalten um die Augen für einen frischen, jugendlichen Ausdruck bei Best of You Aesthetics in Bonn',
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
      text: 'Krähenfüße sind feine Fältchen, die sich von den äußeren Augenwinkeln ausstrahlen. Sie entstehen durch die wiederholte Aktivität der Augenmuskulatur beim Lachen, Zusammenkneifen der Augen oder bei starker Sonneneinstrahlung. Mit zunehmendem Alter verliert die Haut ihre Elastizität und bildet dauerhafte Falten. Eine gezielte Botox®-Behandlung entspannt die Muskulatur und reduziert so die Bildung neuer Krähenfüße.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox®-Behandlung bei Krähenfüßen?',
      text: 'Bei der Krähenfüße-Behandlung mit Botox® wird das Präparat gezielt in die Muskulatur im Bereich der Falten injiziert. Das Botulinumtoxin blockiert die Nervenimpulse zu den Muskeln, wodurch diese entspannt werden. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Besonders wichtig ist hier die präzise Dosierung, um ein natürliches Lächeln zu erhalten. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Krähenfüße, Lachfalten, Augenwinkelfalten, Frischer Blick',
      behandlungsdauer: '10-15 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 120 €',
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
            'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse an der Einstichstelle, die jedoch schnell abklingen. Bei der Augenpartie ist besondere Vorsicht geboten - wir beraten Sie ausführlich über alle möglichen Risiken.',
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
      description:
        'Natürlicher Lippenaufbau für vollere, definierte Lippen bei Best of You Aesthetics in Bonn',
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
      text: 'Hyaluron ist eine natürliche Substanz, die bereits in unserem Körper vorkommt und für die Feuchtigkeit und Elastizität der Haut verantwortlich ist. Beim Lippenaufbau wird hochwertige Hyaluronsäure gezielt in die Lippen injiziert, um Volumen zu schaffen und die Form zu definieren. Das Ergebnis sind natürlich aussehende, vollere Lippen, die perfekt zu Ihrem Gesicht passen.',
    },
    howItWorks: {
      title: 'Wie funktioniert der Hyaluron Lippenaufbau?',
      text: 'Bei der Hyaluron-Behandlung werden sehr feine Nadeln verwendet, um die Hyaluronsäure präzise in die gewünschten Bereiche der Lippen zu injizieren. Der Arzt arbeitet schrittweise und formt die Lippen nach Ihren Wünschen. Das Hyaluron bindet Wasser und sorgt für sofortiges Volumen. Die Behandlung erfolgt unter lokaler Betäubung und ist nahezu schmerzfrei. Das Ergebnis ist sofort sichtbar und wird in den ersten Tagen noch harmonischer.',
    },
    keyInfo: {
      anwendungsgebiete: 'Lippenaufbau, Volumenvergrößerung, Lippenformung, Lippenkontur',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Oberflächenanästhesie',
      nachsorge:
        'Kühlen, kein Massieren, Lippenpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 280 €',
    },
    benefits: {
      title: 'Vorteile des Hyaluron Lippenaufbaus',
      text: 'Der Hyaluron Lippenaufbau bietet zahlreiche Vorteile: Das Ergebnis ist sofort sichtbar und natürlich aussehend. Hyaluron ist biokompatibel und wird vom Körper abgebaut, wodurch es sehr sicher ist. Die Behandlung kann bei Bedarf korrigiert werden. Das Hyaluron sorgt nicht nur für Volumen, sondern auch für mehr Feuchtigkeit und Geschmeidigkeit der Lippen. Die Wirkung hält 6-12 Monate an und kann bei Bedarf aufgefrischt werden.',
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
            'Falls Sie mit dem Ergebnis nicht zufrieden sind, kann das Hyaluron mit einem speziellen Enzym (Hyaluronidase) aufgelöst werden. Dies ist jedoch sehr selten notwendig.',
        },
        {
          title: 'Gibt es Risiken oder Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse, die jedoch schnell abklingen. Wir verwenden nur hochwertige, zertifizierte Hyaluronsäure-Produkte.',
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
        'Professionelle Behandlung der Zornesfalte für einen entspannten, freundlichen Gesichtsausdruck bei Best of You Aesthetics in Bonn',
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
      text: 'Bei der Zornesfalten-Behandlung mit Botox® wird das Präparat gezielt in die Muskulatur zwischen den Augenbrauen injiziert. Das Botulinumtoxin blockiert die Nervenimpulse zu den Muskeln, wodurch diese entspannt werden und die Falte geglättet wird. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Zornesfalte, Glabellafalte, Stirnrunzeln, Entspannung',
      behandlungsdauer: '10-15 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 190 €',
    },
    benefits: {
      title: 'Vorteile der Botox® Zornesfalten-Behandlung',
      text: 'Die Botox®-Behandlung bei Zornesfalten bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung sorgt für einen freundlicheren, entspannteren Gesichtsausdruck ohne das typische "gefrorene" Aussehen. Außerdem können durch diese Behandlung unspezifische frontale Kopfspannungen/Kopfschmerzen reduziert werden. Die Ergebnisse sind natürlich und harmonisch. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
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
            'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse an der Einstichstelle, die jedoch schnell abklingen. Wir beraten Sie ausführlich über alle möglichen Risiken.',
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

  'botox-augenbrauenlifting': {
    hero: {
      title: 'Augenbrauenlifting mit Botox®',
      description:
        'Professionelles Augenbrauenlifting für einen wachen, frischen Blick bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=augenbrauenlifting',
      },
    },
    overview: {
      title: 'Was ist ein Augenbrauenlifting?',
      text: 'Ein Augenbrauenlifting mit Botox® hebt die Augenbrauen sanft an und sorgt für einen wachen, frischen Blick. Mit zunehmendem Alter können die Augenbrauen absinken, was einen müden oder traurigen Gesichtsausdruck verursacht. Eine gezielte Botox®-Behandlung entspannt die Muskulatur unterhalb der Augenbrauen und ermöglicht es den Hebemuskeln, die Augenbrauen natürlicher anzuheben.',
    },
    howItWorks: {
      title: 'Wie funktioniert das Botox® Augenbrauenlifting?',
      text: 'Beim Augenbrauenlifting wird Botox® gezielt in die Muskulatur unterhalb der Augenbrauen injiziert. Das Botulinumtoxin entspannt die Senker-Muskulatur, wodurch die natürlichen Hebemuskeln die Augenbrauen anheben können. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Augenbrauenlifting, wacher Blick, Gesichtsverjüngung, müder Ausdruck',
      behandlungsdauer: '15-20 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 150 €',
    },
    benefits: {
      title: 'Vorteile des Botox® Augenbrauenliftings',
      text: 'Das Botox® Augenbrauenlifting bietet zahlreiche Vorteile: Es ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung sorgt für einen natürlichen, wachen Blick ohne das typische "gefrorene" Aussehen. Die Ergebnisse sind harmonisch und natürlich. Sie sehen nach der Behandlung wacher, erholter und frischer aus. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden. Diese Behandlung lässt sich mit anderen Botox®-Behandlungen gut kombinieren – sprechen Sie Ihre behandelnden Ärzt:innen an.',
    },
    faq: {
      title: 'Häufige Fragen zum Augenbrauenlifting',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® beim Augenbrauenlifting hält in der Regel 3-6 Monate an. Individuelle Faktoren wie Stoffwechsel, Muskelstärke und Lebensstil können die Dauer beeinflussen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung oder Oberflächenanästhesie anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Bleibt mein Gesichtsausdruck natürlich?',
          content:
            'Ja, bei korrekter Dosierung bleibt Ihr Gesichtsausdruck völlig natürlich. Wir arbeiten sehr präzise und verwenden nur die notwendige Menge, um die Augenbrauen sanft anzuheben.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content:
            'Die ersten Effekte zeigen sich bereits nach 3-7 Tagen. Die volle Wirkung entfaltet sich nach etwa 2 Wochen. Es ist wichtig, nach der Behandlung geduldig zu sein.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihr Augenbrauenlifting?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für einen wachen, frischen Blick.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=augenbrauenlifting',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-bunnylines': {
    hero: {
      title: 'Bunny Lines mit Botox® behandeln',
      description:
        'Sanfte Behandlung der Nasenfalten für ein harmonisches Lächeln bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=bunnylines',
      },
    },
    overview: {
      title: 'Was sind Bunny Lines?',
      text: 'Bunny Lines sind kleine Falten, die sich auf der Nase bilden, wenn wir lächeln oder die Nase rümpfen. Diese Falten können mit zunehmendem Alter tiefer werden und das Lächeln weniger harmonisch erscheinen lassen. Eine gezielte Botox®-Behandlung kann diese Falten sanft reduzieren und für ein natürlicheres, harmonischeres Lächeln sorgen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox®-Behandlung bei Bunny Lines?',
      text: 'Bei der Bunny Lines-Behandlung wird Botox® gezielt in die Muskulatur der Nase injiziert. Das Botulinumtoxin entspannt die Muskulatur, wodurch die Falten reduziert werden. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Besonders wichtig ist hier die präzise Dosierung, um das natürliche Lächeln zu erhalten. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Bunny Lines, Nasenfalten, harmonisches Lächeln, Gesichtsverjüngung',
      behandlungsdauer: '10-15 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 120 €',
    },
    benefits: {
      title: 'Vorteile der Botox® Bunny Lines-Behandlung',
      text: 'Die Botox®-Behandlung bei Bunny Lines bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung sorgt für ein harmonischeres Lächeln ohne das natürliche Aussehen zu beeinträchtigen. Die Ergebnisse sind natürlich und dezent. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Bunny Lines-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei Bunny Lines hält in der Regel 3-6 Monate an. Die genaue Dauer hängt von verschiedenen Faktoren wie Stoffwechsel und Muskelstärke ab.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Bleibt mein Lächeln natürlich?',
          content:
            'Ja, bei korrekter Dosierung bleibt Ihr Lächeln völlig natürlich. Wir arbeiten sehr präzise und verwenden nur die notwendige Menge für ein harmonisches Ergebnis.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Bunny Lines-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für ein harmonisches Lächeln.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=bunnylines',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-gesichtsverschmaelerung': {
    hero: {
      title: 'Gesichtsverschmälerung mit Botox®',
      description:
        'Gezielte Gesichtsverschmälerung für eine elegante, definierte Gesichtsform bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=gesichtsverschmaelerung',
      },
    },
    overview: {
      title: 'Was ist eine Gesichtsverschmälerung?',
      text: 'Die Gesichtsverschmälerung mit Botox® ist eine innovative Behandlung, die durch die Entspannung der Kaumuskulatur (Masseter) eine schlankere, elegantere Gesichtsform schafft. Diese Behandlung ist besonders bei Patienten mit stark ausgeprägten Kaumuskeln beliebt, die ein zu breites oder eckiges Gesicht haben. Das Ergebnis ist eine natürliche, feminine Gesichtsform.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox® Gesichtsverschmälerung?',
      text: 'Bei der Gesichtsverschmälerung wird Botox® gezielt in die Kaumuskulatur (Masseter/Temporalregion) injiziert. Das Botulinumtoxin entspannt diese Muskeln, wodurch sie sich allmählich zurückbilden. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Gesichtsverschmälerung, Masseter-Reduktion, elegante Gesichtsform, Kieferformung',
      behandlungsdauer: '20-30 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Kauen von harter Nahrung, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 350 €',
    },
    benefits: {
      title: 'Vorteile der Botox® Gesichtsverschmälerung',
      text: 'Die Botox® Gesichtsverschmälerung bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung schafft eine natürliche, elegante Gesichtsform ohne chirurgischen Eingriff. Die Ergebnisse sind dauerhaft und natürlich. Die Wirkung hält 6-12 Monate an und kann bei Bedarf wiederholt werden. Ein weiterer wesentlicher Nebeneffekt dieser Behandlung ist die Reduktion der Spannungen in der craniomandibulären Einheit (Reduktion von Symptomen der craniomandibulären Dysfunktion CMD). Dabei werden Kiefergelenkbeschwerden und Bruxismus (Zähneknirschen) im Verlauf erheblich reduziert.',
    },
    faq: {
      title: 'Häufige Fragen zur Gesichtsverschmälerung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei der Gesichtsverschmälerung hält in der Regel 6-12 Monate an. Da die Muskeln sich zurückbilden, kann die Wirkung länger anhalten als bei anderen Botox®-Behandlungen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content:
            'Die ersten Ergebnisse sind nach 4-6 Wochen sichtbar. Die volle Wirkung entfaltet sich nach 2-3 Monaten, wenn sich die Muskeln vollständig zurückgebildet haben.',
        },
        {
          title: 'Beeinträchtigt die Behandlung das Kauen?',
          content:
            'Nein, die Behandlung beeinträchtigt das normale Kauen nicht. Wir verwenden eine moderate Dosierung, die die Muskeln entspannt, ohne die Funktionalität zu beeinträchtigen.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Gesichtsverschmälerung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für eine elegante Gesichtsform.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=gesichtsverschmaelerung',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-gummysmile': {
    hero: {
      title: 'Gummy Smile mit Botox® behandeln',
      description:
        'Harmonische Korrektur des Gummy Smile für ein selbstbewusstes Lächeln bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=gummysmile',
      },
    },
    overview: {
      title: 'Was ist ein Gummy Smile?',
      text: 'Ein Gummy Smile liegt vor, wenn beim Lächeln zu viel Zahnfleisch sichtbar wird. Dies kann durch eine überaktive Oberlippenmuskulatur verursacht werden, die sich zu stark nach oben zieht. Eine gezielte Botox®-Behandlung kann diese Muskulatur entspannen und für ein harmonischeres, selbstbewussteres Lächeln sorgen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox®-Behandlung beim Gummy Smile?',
      text: 'Bei der Gummy Smile-Behandlung wird Botox® gezielt oberhalb der Oberlippenmuskulatur injiziert. Das Botulinumtoxin entspannt die Muskeln, die die Oberlippe nach oben ziehen, wodurch weniger Zahnfleisch beim Lächeln sichtbar wird. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Gummy Smile, Oberlippenkorrektur, harmonisches Lächeln, selbstbewusstes Lächeln',
      behandlungsdauer: '15-20 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 200 €',
    },
    benefits: {
      title: 'Vorteile der Botox® Gummy Smile-Behandlung',
      text: 'Die Botox® Gummy Smile-Behandlung bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung sorgt für ein harmonischeres, selbstbewussteres Lächeln ohne das natürliche Aussehen zu beeinträchtigen. Die Ergebnisse sind natürlich und dezent. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Gummy Smile-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei der Gummy Smile-Behandlung hält in der Regel 3-6 Monate an. Individuelle Faktoren wie Stoffwechsel und Muskelstärke können die Dauer beeinflussen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Bleibt mein Lächeln natürlich?',
          content:
            'Ja, bei korrekter Dosierung bleibt Ihr Lächeln völlig natürlich. Wir arbeiten sehr präzise und verwenden nur die notwendige Menge für ein harmonisches Ergebnis.',
        },
        {
          title: 'Beeinträchtigt die Behandlung das Sprechen?',
          content:
            'Nein, die Behandlung beeinträchtigt das normale Sprechen nicht. Wir verwenden eine moderate Dosierung, die die Muskeln entspannt, ohne die Funktionalität zu beeinträchtigen.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Gummy Smile-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für ein selbstbewusstes Lächeln.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=gummysmile',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-halsfalten': {
    hero: {
      title: 'Halsfalten mit Botox® behandeln',
      description:
        'Professionelle Behandlung von Halsfalten für eine glatte, jugendliche Halspartie bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=halsfalten',
      },
    },
    overview: {
      title: 'Was sind Halsfalten?',
      text: 'Halsfalten entstehen durch die natürliche Alterung der Haut und können durch verschiedene Faktoren wie Sonnenexposition, genetische Veranlagung und Lebensstil beeinflusst werden. Diese Falten können das Gesamtbild des Gesichts beeinträchtigen und einen älteren Eindruck vermitteln. Eine gezielte Botox®-Behandlung kann diese Falten reduzieren und für eine glattere, jugendlichere Halspartie sorgen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox®-Behandlung bei Halsfalten?',
      text: 'Bei der Halsfalten-Behandlung wird Botox® gezielt in die Muskulatur des Halses injiziert. Das Botulinumtoxin entspannt die Muskeln, wodurch die Haut geglättet wird und die Falten reduziert werden. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Halsfalten, Halsverjüngung, glatte Haut, jugendliches Aussehen',
      behandlungsdauer: '20-30 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 250€',
    },
    benefits: {
      title: 'Vorteile der Botox® Halsfalten-Behandlung',
      text: 'Die Botox® Halsfalten-Behandlung bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung sorgt für eine glattere, jugendlichere Halspartie ohne das natürliche Aussehen zu beeinträchtigen. Die Ergebnisse sind natürlich und harmonisch. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Halsfalten-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei Halsfalten hält in der Regel 3-6 Monate an. Die Halspartie ist sehr beweglich, daher kann die Wirkung hier etwas kürzer sein als bei anderen Bereichen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Beeinträchtigt die Behandlung das Schlucken?',
          content:
            'Nein, die Behandlung beeinträchtigt das normale Schlucken nicht. Wir verwenden eine moderate Dosierung, die die Muskeln entspannt, ohne die Funktionalität zu beeinträchtigen.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content:
            'Die ersten Effekte zeigen sich bereits nach 3-7 Tagen. Die volle Wirkung entfaltet sich nach etwa 2 Wochen. Es ist wichtig, nach der Behandlung geduldig zu sein.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Halsfalten-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für eine glatte, jugendliche Halspartie.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=halsfalten',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-hyperhidrose': {
    hero: {
      title: 'Hyperhidrose mit Botox® behandeln',
      description:
        'Effektive Behandlung von übermäßigem Schwitzen für mehr Lebensqualität bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=hyperhidrose',
      },
    },
    overview: {
      title: 'Was ist Hyperhidrose?',
      text: 'Hyperhidrose ist eine übermäßige Schweißproduktion, die das normale Maß überschreitet. Diese Erkrankung kann verschiedene Körperbereiche betreffen und die Lebensqualität erheblich beeinträchtigen. Eine gezielte Botox®-Behandlung kann die Schweißproduktion in den behandelten Bereichen deutlich reduzieren und für mehr Komfort und Selbstbewusstsein sorgen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox®-Behandlung bei Hyperhidrose?',
      text: 'Bei der Hyperhidrose-Behandlung wird Botox® gezielt in die Schweißdrüsen injiziert. Das Botulinumtoxin blockiert die Nervenimpulse zu den Schweißdrüsen, wodurch die Schweißproduktion reduziert wird. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Hyperhidrose, übermäßiges Schwitzen, Achseln, Hände, Füße, Lebensqualität',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Oberflächenanästhesie',
      nachsorge:
        'Kühlen, keine Massage, normale Hygiene, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 350 €',
    },
    benefits: {
      title: 'Vorteile der Botox® Hyperhidrose-Behandlung',
      text: 'Die Botox® Hyperhidrose-Behandlung bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung reduziert die Schweißproduktion erheblich und verbessert die Lebensqualität deutlich. Die Ergebnisse sind sofort spürbar und natürlich. Die Wirkung hält 6-12 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Hyperhidrose-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei Hyperhidrose hält in der Regel 6-12 Monate an. Die genaue Dauer hängt von verschiedenen Faktoren wie Stoffwechsel und Lebensstil ab.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden eine lokale Betäubung oder Oberflächenanästhesie, sodass Sie während der Behandlung maximal ein leichtes Stechen verspüren.',
        },
        {
          title: 'Für welche Körperbereiche eignet sich die Behandlung?',
          content:
            'Die Behandlung eignet sich besonders für Achseln, Hände und Füße. Wir beraten Sie individuell über die besten Behandlungsmöglichkeiten für Ihren spezifischen Fall.',
        },
        {
          title: 'Gibt es Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Schwellungen oder Rötungen an der Einstichstelle, die jedoch schnell abklingen.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Hyperhidrose-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für mehr Lebensqualität.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=hyperhidrose',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-lipflip': {
    hero: {
      title: 'Lip Flip mit Botox®',
      description:
        'Subtile Lippenkorrektur für natürlich vollere Lippen bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=lipflip',
      },
    },
    overview: {
      title: 'Was ist ein Lip Flip?',
      text: 'Der Lip Flip ist eine innovative Botox®-Behandlung, die die Oberlippe sanft nach außen dreht, wodurch sie voller und definierter erscheint. Diese Behandlung ist besonders beliebt bei Patienten, die eine subtile Vergrößerung ohne Volumenaufbau wünschen. Das Ergebnis sind natürlich aussehende, vollere Lippen mit perfekter Definition.',
    },
    howItWorks: {
      title: 'Wie funktioniert der Botox® Lip Flip?',
      text: 'Beim Lip Flip wird Botox® gezielt in die Muskulatur um die Oberlippe injiziert. Das Botulinumtoxin entspannt die Muskeln, wodurch sich die Oberlippe nach außen dreht und voller erscheint. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Lip Flip, Lippenvergrößerung, Lippenformung, natürliche Volumierung',
      behandlungsdauer: '15-20 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 200 €',
    },
    benefits: {
      title: 'Vorteile des Botox® Lip Flips',
      text: 'Der Botox® Lip Flip bietet zahlreiche Vorteile: Er ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung sorgt für natürlich vollere Lippen ohne künstliches Volumen. Die Ergebnisse sind subtil und harmonisch. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zum Lip Flip',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® beim Lip Flip hält in der Regel 3-6 Monate an. Die Lippenpartie ist sehr beweglich, daher kann die Wirkung hier etwas kürzer sein als bei anderen Bereichen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Bleibt mein Lächeln natürlich?',
          content:
            'Ja, bei korrekter Dosierung bleibt Ihr Lächeln völlig natürlich. Wir arbeiten sehr präzise und verwenden nur die notwendige Menge für ein harmonisches Ergebnis.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihren Lip Flip?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für natürlich vollere Lippen.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=lipflip',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-masseter': {
    hero: {
      title: 'Masseter mit Botox® behandeln',
      description:
        'Gezielte Masseter-Behandlung für eine elegante Gesichtsform bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=masseter',
      },
    },
    overview: {
      title: 'Was ist die Masseter-Behandlung?',
      text: 'Die Masseter-Behandlung mit Botox® ist eine innovative Methode zur Gesichtsverschmälerung durch die Entspannung der Kaumuskulatur. Diese Behandlung ist besonders bei Patienten mit stark ausgeprägten Kaumuskeln beliebt, die ein zu breites oder eckiges Gesicht haben. Das Ergebnis ist eine natürliche, elegante Gesichtsform ohne chirurgischen Eingriff.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox® Masseter-Behandlung?',
      text: 'Bei der Masseter-Behandlung wird Botox® gezielt in die Kaumuskulatur (Masseter/Temporalregion) injiziert. Das Botulinumtoxin entspannt diese Muskeln, wodurch sie sich allmählich zurückbilden. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Masseter-Reduktion, Gesichtsverschmälerung, elegante Gesichtsform, Kieferformung',
      behandlungsdauer: '20-30 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Kauen von harter Nahrung, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 350 €',
    },
    benefits: {
      title: 'Vorteile der Botox® Masseter-Behandlung',
      text: 'Die Botox® Masseter-Behandlung bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung schafft eine natürliche, elegante Gesichtsform ohne chirurgischen Eingriff. Die Ergebnisse sind dauerhaft und natürlich. Die Wirkung hält 6-12 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Masseter-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei der Masseter-Behandlung hält in der Regel 6-12 Monate an. Da die Muskeln sich zurückbilden, kann die Wirkung länger anhalten als bei anderen Botox®-Behandlungen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content:
            'Die ersten Ergebnisse sind nach 4-6 Wochen sichtbar. Die volle Wirkung entfaltet sich nach 2-3 Monaten, wenn sich die Muskeln vollständig zurückgebildet haben.',
        },
        {
          title: 'Beeinträchtigt die Behandlung das Kauen?',
          content:
            'Nein, die Behandlung beeinträchtigt das normale Kauen nicht. Wir verwenden eine moderate Dosierung, die die Muskeln entspannt, ohne die Funktionalität zu beeinträchtigen.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Masseter-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für eine elegante Gesichtsform.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=masseter',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-microbotox': {
    hero: {
      title: 'Micro Botox® Behandlung',
      description:
        'Revolutionäre Mikro-Botox-Behandlung für natürlich strahlende Haut bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=microbotox',
      },
    },
    overview: {
      title: 'Was ist Micro Botox®?',
      text: 'Micro Botox® ist eine innovative Behandlungstechnik, bei der sehr kleine Mengen von Botulinumtoxin in die oberflächlichen Hautschichten injiziert werden. Diese Behandlung sorgt für eine natürliche Hautverjüngung, verbesserte Hauttextur und reduziert feine Linien und Poren. Das Ergebnis ist strahlende, jugendliche Haut ohne das typische "gefrorene" Aussehen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Micro Botox®-Behandlung?',
      text: 'Bei der Micro Botox®-Behandlung wird eine sehr verdünnte Botox®-Lösung in die oberflächlichen Hautschichten injiziert. Die Behandlung erfolgt mit sehr feinen Nadeln in einem engmaschigen Raster. Das Botulinumtoxin reduziert die Aktivität der Schweiß- und Talgdrüsen und sorgt für eine glattere Hauttextur. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Hautverjüngung, Porenreduktion, Hauttextur, Strahlkraft, feine Linien',
      behandlungsdauer: '45-60 Minuten',
      betäubung: 'Oberflächenanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung, milde Pflegeprodukte',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 200 €',
    },
    benefits: {
      title: 'Vorteile der Micro Botox®-Behandlung',
      text: 'Micro Botox® bietet zahlreiche Vorteile: Die Behandlung sorgt für natürlich strahlende Haut ohne das typische "gefrorene" Aussehen. Sie reduziert Poren und verbessert die Hauttextur erheblich. Die Behandlung ist besonders schonend und eignet sich für alle Hauttypen. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Micro Botox®-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Micro Botox® hält in der Regel 3-6 Monate an. Die genaue Dauer hängt von verschiedenen Faktoren wie Hauttyp, Lebensstil und Pflege ab.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und eine Oberflächenanästhesie. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Für welche Hauttypen eignet sich die Behandlung?',
          content:
            'Micro Botox® eignet sich für alle Hauttypen und ist besonders effektiv bei öliger Haut, großen Poren und feinen Linien. Wir beraten Sie individuell über die besten Behandlungsmöglichkeiten.',
        },
        {
          title: 'Gibt es Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Rötungen oder Schwellungen, die jedoch schnell abklingen. Da es sich um eine sehr sanfte Behandlung handelt, sind Nebenwirkungen sehr selten.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Micro Botox®-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für natürlich strahlende Haut.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=microbotox',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-migraene': {
    hero: {
      title: 'Migräne mit Botox® behandeln',
      description:
        'Effektive Migränebehandlung für mehr Lebensqualität bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=migraene',
      },
    },
    overview: {
      title: 'Was ist eine Migräne-Behandlung?',
      text: 'Die Botox®-Behandlung bei Migräne ist eine bewährte Methode zur Vorbeugung von chronischen Migräneanfällen und chronischen Spannungskopfschmerzen. Die Behandlung kann die Häufigkeit und Intensität der Anfälle erheblich reduzieren und verbessert die Lebensqualität deutlich.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox® Migräne-Behandlung?',
      text: 'Bei der Migräne-Behandlung wird Botox® gezielt an präzise definierten Punkten im Kopf- und Nackenbereich injiziert. Das Botulinumtoxin blockiert die Freisetzung von schmerzauslösenden Botenstoffen und entspannt die Muskulatur. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei.',
    },
    keyInfo: {
      anwendungsgebiete: 'Chronische Migräne, Kopfschmerzen, Lebensqualität, Schmerzreduktion',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        'Kühlen, normale Aktivitäten, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 300 €',
    },
    benefits: {
      title: 'Vorteile der Botox® Migräne-Behandlung',
      text: 'Die Botox® Migräne-Behandlung bietet zahlreiche Vorteile: Sie reduziert die Häufigkeit und Intensität von Migräneanfällen erheblich. Die Behandlung ist minimal-invasiv und erfordert keine Ausfallzeit. Sie verbessert die Lebensqualität deutlich und ist bei chronischer Migräne sehr effektiv.',
    },
    faq: {
      title: 'Häufige Fragen zur Migräne-Behandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie oft muss die Behandlung wiederholt werden?',
          content:
            'Die Behandlungssitzungen sollten anfangs der Therapie 2-3 Mal wiederholt werden, dann können sie nach Bedarf erneuert werden.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Für wen eignet sich die Behandlung?',
          content:
            'Die Behandlung eignet sich für Patienten mit chronischer Migräne und chronischen Spannungskopfschmerzen. Wir beraten Sie individuell über die besten Behandlungsmöglichkeiten.',
        },
        {
          title: 'Gibt es Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Rötungen oder Schwellungen an der Einstichstelle, die jedoch schnell abklingen.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Migräne-Behandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für mehr Lebensqualität.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=migraene',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-migraenebehandlung': {
    hero: {
      title: 'Migränebehandlung mit Botox®',
      description:
        'Professionelle Migränebehandlung für eine bessere Lebensqualität bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=migraenebehandlung',
      },
    },
    overview: {
      title: 'Was ist eine professionelle Migränebehandlung?',
      text: 'Unsere professionelle Migränebehandlung mit Botox® ist speziell auf chronische Migränepatienten ausgerichtet. Diese evidenzbasierte Behandlung reduziert die Häufigkeit und Intensität von Migräneanfällen erheblich und verbessert die Lebensqualität nachhaltig. Die Behandlung wird nach den neuesten medizinischen Standards durchgeführt.',
    },
    howItWorks: {
      title: 'Wie funktioniert unsere professionelle Migränebehandlung?',
      text: 'Bei unserer professionellen Migränebehandlung wird Botox® nach einem speziellen Protokoll an präzise definierten Punkten im Kopf- und Nackenbereich injiziert. Das Botulinumtoxin blockiert die schmerzauslösenden Nervenimpulse und entspannt die Muskulatur. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Chronische Migräne, chronische Kopfschmerzen, Lebensqualität, Schmerzmanagement',
      behandlungsdauer: '45-60 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        'Kühlen, normale Aktivitäten, Kopfschmerztagebuch führen, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 300 €',
    },
    benefits: {
      title: 'Vorteile unserer professionellen Migränebehandlung',
      text: 'Unsere professionelle Migränebehandlung bietet zahlreiche Vorteile: Sie reduziert die Migräneanfälle um bis zu 50% und verbessert die Lebensqualität erheblich. Die Behandlung erfolgt nach evidenzbasierten Protokollen. Sie ist minimal-invasiv und erfordert keine Ausfallzeit.',
    },
    faq: {
      title: 'Häufige Fragen zur professionellen Migränebehandlung',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie oft muss die Behandlung wiederholt werden?',
          content:
            'Die Behandlungssitzungen sollten anfangs der Therapie 2-3 Mal wiederholt werden, dann können sie nach Bedarf erneuert werden.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Für wen eignet sich die Behandlung?',
          content:
            'Die Behandlung eignet sich für Patienten mit chronischer Migräne und chronischen Spannungskopfschmerzen. Wir führen eine ausführliche Anamnese durch.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre professionelle Migränebehandlung?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für eine bessere Lebensqualität.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=migraenebehandlung',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-mundwinkelanheben': {
    hero: {
      title: 'Mundwinkel anheben mit Botox®',
      description:
        'Harmonische Korrektur der Mundwinkel für einen positiven Gesichtsausdruck bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=mundwinkelanheben',
      },
    },
    overview: {
      title: 'Was ist das Mundwinkelanheben?',
      text: 'Das Mundwinkelanheben mit Botox® ist eine sanfte Behandlung, die die Mundwinkel leicht anhebt und für einen positiveren, freundlicheren Gesichtsausdruck sorgt. Mit zunehmendem Alter können die Mundwinkel absinken, was einen traurigen oder müden Eindruck vermittelt. Eine gezielte Botox®-Behandlung kann diese Muskulatur entspannen und für ein harmonischeres Lächeln sorgen.',
    },
    howItWorks: {
      title: 'Wie funktioniert das Botox® Mundwinkelanheben?',
      text: 'Beim Mundwinkelanheben wird Botox® gezielt in die Muskulatur um die Mundwinkel injiziert. Das Botulinumtoxin entspannt die Senker-Muskulatur, wodurch die natürlichen Hebemuskeln die Mundwinkel sanft anheben können. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Mundwinkelanheben, positiver Gesichtsausdruck, trauriger Ausdruck, harmonisches Lächeln',
      behandlungsdauer: '15-20 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 200 €',
    },
    benefits: {
      title: 'Vorteile des Botox® Mundwinkelanhebens',
      text: 'Das Botox® Mundwinkelanheben bietet zahlreiche Vorteile: Es ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung sorgt für einen positiveren, freundlicheren Gesichtsausdruck ohne das natürliche Lächeln zu beeinträchtigen. Die Ergebnisse sind harmonisch und natürlich. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zum Mundwinkelanheben',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® beim Mundwinkelanheben hält in der Regel 3-6 Monate an. Individuelle Faktoren wie Stoffwechsel, Muskelstärke und Lebensstil können die Dauer beeinflussen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung oder Oberflächenanästhesie anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Bleibt mein Lächeln natürlich?',
          content:
            'Ja, bei korrekter Dosierung bleibt Ihr Lächeln völlig natürlich. Wir arbeiten sehr präzise und verwenden nur die notwendige Menge, um die Mundwinkel sanft anzuheben.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content:
            'Die ersten Effekte zeigen sich bereits nach 3-7 Tagen. Die volle Wirkung entfaltet sich nach etwa 2 Wochen. Es ist wichtig, nach der Behandlung geduldig zu sein.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihr Mundwinkelanheben?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für einen positiven Gesichtsausdruck.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=mundwinkelanheben',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-nasenspitzeanheben': {
    hero: {
      title: 'Nasenspitze anheben mit Botox®',
      description:
        'Subtile Nasenkorrektur für ein harmonischeres Profil bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=nasenspitzeanheben',
      },
    },
    overview: {
      title: 'Was ist das Nasenspitzeanheben?',
      text: 'Das Nasenspitzeanheben mit Botox® ist eine innovative Behandlung, die die Nasenspitze sanft anhebt und für ein harmonischeres Profil sorgt. Diese Behandlung ist besonders bei Patienten beliebt, die eine subtile Nasenkorrektur ohne chirurgischen Eingriff wünschen. Das Ergebnis ist eine natürlich aussehende, leicht angehobene Nasenspitze.',
    },
    howItWorks: {
      title: 'Wie funktioniert das Botox® Nasenspitzeanheben?',
      text: 'Beim Nasenspitzeanheben wird Botox® gezielt in die Muskulatur der Nasenspitze injiziert. Das Botulinumtoxin entspannt die Senker-Muskulatur, wodurch die natürlichen Hebemuskeln die Nasenspitze sanft anheben können. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Nasenspitzeanheben, Nasenprofil, harmonisches Gesicht, subtile Korrektur',
      behandlungsdauer: '15-20 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 150 €',
    },
    benefits: {
      title: 'Vorteile des Botox® Nasenspitzeanhebens',
      text: 'Das Botox® Nasenspitzeanheben bietet zahlreiche Vorteile: Es ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung sorgt für ein harmonischeres Nasenprofil ohne chirurgischen Eingriff. Die Ergebnisse sind natürlich und subtil. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zum Nasenspitzeanheben',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® beim Nasenspitzeanheben hält in der Regel 3-6 Monate an. Individuelle Faktoren wie Stoffwechsel und Muskelstärke können die Dauer beeinflussen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Bleibt mein Gesichtsausdruck natürlich?',
          content:
            'Ja, bei korrekter Dosierung bleibt Ihr Gesichtsausdruck völlig natürlich. Wir arbeiten sehr präzise und verwenden nur die notwendige Menge für ein harmonisches Ergebnis.',
        },
        {
          title: 'Wie stark kann die Nasenspitze angehoben werden?',
          content:
            'Die Anhebung ist subtil und natürlich. Wir können die Nasenspitze um wenige Millimeter anheben, was für ein harmonischeres Profil sorgt, ohne unnatürlich zu wirken.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihr Nasenspitzeanheben?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für ein harmonischeres Profil.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=nasenspitzeanheben',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-schwitzenbehandlung': {
    hero: {
      title: 'Schwitzenbehandlung (Hyperhidrose-Behandlung) mit Botox®',
      description:
        'Effektive Behandlung von übermäßigem Schwitzen für mehr Komfort bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=schwitzenbehandlung',
      },
    },
    overview: {
      title: 'Was ist eine Schwitzenbehandlung (Hyperhidrose-Behandlung)?',
      text: 'Botox® ist eine wirksame Methode zur Behandlung von übermäßigem Schwitzen (Hyperhidrose). Durch die gezielte Blockierung der Schweißdrüsen in den betroffenen Bereichen – z. B. Achseln, Händen oder Füßen – wird die Schweißproduktion deutlich reduziert. Die Behandlung ist schnell, effektiv und sorgt für ein langanhaltendes Gefühl von Frische und Sicherheit im Alltag.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox® Schwitzenbehandlung (Hyperhidrose-Behandlung)?',
      text: 'Bei der Schwitzenbehandlung (Hyperhidrose-Behandlung) wird Botox® gezielt in die Schweißdrüsen injiziert. Das Botulinumtoxin blockiert die Nervenimpulse zu den Schweißdrüsen, wodurch die Schweißproduktion reduziert wird. Die Behandlung erfolgt mit sehr feinen Nadeln unter lokaler Betäubung und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Übermäßiges Schwitzen, Hyperhidrose, Achseln, Hände, Füße, Lebensqualität',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Oberflächenanästhesie',
      nachsorge:
        'Kühlen, keine Massage, normale Hygiene, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 350 €',
    },
    benefits: {
      title: 'Vorteile der Botox® Schwitzenbehandlung (Hyperhidrose-Behandlung)',
      text: 'Die Botox® Schwitzenbehandlung (Hyperhidrose-Behandlung) bietet zahlreiche Vorteile: Sie reduziert die Schweißproduktion um bis zu 90% und verbessert die Lebensqualität erheblich. Die Behandlung ist minimal-invasiv und erfordert keine Ausfallzeit. Sie ist besonders effektiv bei verschiedenen Körperbereichen. Die Wirkung hält 6-12 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Schwitzenbehandlung (Hyperhidrose-Behandlung)',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei der Schwitzenbehandlung (Hyperhidrose-Behandlung) hält in der Regel 6-12 Monate an. Die genaue Dauer hängt von verschiedenen Faktoren wie Stoffwechsel und Lebensstil ab.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden eine lokale Betäubung oder Oberflächenanästhesie, sodass Sie während der Behandlung maximal ein leichtes Stechen verspüren.',
        },
        {
          title: 'Für welche Körperbereiche eignet sich die Behandlung?',
          content:
            'Die Behandlung eignet sich besonders für Achseln, Hände und Füße. Wir beraten Sie individuell über die besten Behandlungsmöglichkeiten für Ihren spezifischen Fall.',
        },
        {
          title: 'Gibt es Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen sind leichte Schwellungen oder Rötungen an der Einstichstelle, die jedoch schnell abklingen.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Schwitzenbehandlung (Hyperhidrose-Behandlung)?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für mehr Komfort.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=schwitzenbehandlung',
      },
      secondaryButton: {
        text: 'Weitere Botox®-Behandlungen',
        href: 'behandlungen/botox',
      },
    },
  },

  'botox-zaehneknirschenbehandlung': {
    hero: {
      title: 'Zähneknirschen (Bruxismus) mit Botox® behandeln',
      description:
        'Effektive Behandlung von Zähneknirschen für gesunde Zähne und entspannte Kiefermuskulatur bei Best of You Aesthetics in Bonn',
      categoryBadge: 'botox',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=zaehneknirschenbehandlung',
      },
    },
    overview: {
      title: 'Was ist Zähneknirschen (Bruxismus)?',
      text: 'Zähneknirschen (Bruxismus) ist ein unbewusster Vorgang, bei dem die Zähne aufeinander gepresst oder gerieben werden. Vielen Menschen ist dies nicht bewusst oder sie nehmen es gar nicht wahr, weil es meistens nachts während des Schlafens auftritt. Dies kann zu Zahnschäden, Kopfschmerzen und Kiefergelenksbeschwerden führen. Eine gezielte Botox®-Behandlung kann die Kaumuskulatur entspannen und die Symptome des Zähneknirschens deutlich reduzieren.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Botox® Zähneknirschen-Behandlung (Bruxismus-Behandlung)?',
      text: 'Bei der Zähneknirschen-Behandlung (Bruxismus-Behandlung) wird Botox® gezielt in die Kaumuskulatur (Masseter/Temporalregion) injiziert. Das Botulinumtoxin entspannt diese Muskeln, wodurch die Kraft beim Zähneknirschen reduziert wird. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Zähneknirschen, Bruxismus, Kieferverspannungen, Zahnschäden, Kopfschmerzen',
      behandlungsdauer: '20-30 Minuten',
      betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
      nachsorge:
        '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Kauen von harter Nahrung, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      wirkung: 'Nach 7-14 Tagen',
      kosten: 'ab 350 €',
    },
    benefits: {
      title: 'Vorteile der Botox® Zähneknirschen-Behandlung (Bruxismus-Behandlung)',
      text: 'Die Botox® Zähneknirschen-Behandlung (Bruxismus-Behandlung) bietet zahlreiche Vorteile: Sie reduziert die Kraft beim Zähneknirschen erheblich und schützt die Zähne vor weiteren Schäden. Die Behandlung lindert Kieferverspannungen und Kopfschmerzen. Sie ist minimal-invasiv und erfordert keine Ausfallzeit. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Zähneknirschen-Behandlung (Bruxismus-Behandlung)',
      subtitle: 'Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung',
      items: [
        {
          title: 'Wie lange hält die Wirkung an?',
          content:
            'Die Wirkung von Botox® bei der Zähneknirschen-Behandlung (Bruxismus-Behandlung) hält in der Regel 3-6 Monate an. Die genaue Dauer hängt von verschiedenen Faktoren wie Muskelstärke und Lebensstil ab.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
        },
        {
          title: 'Beeinträchtigt die Behandlung das Kauen?',
          content:
            'Nein, die Behandlung beeinträchtigt das normale Kauen nicht. Wir verwenden eine moderate Dosierung, die die Kraft beim Zähneknirschen reduziert, ohne die normale Kauffunktion zu beeinträchtigen.',
        },
        {
          title: 'Wann sind die ersten Ergebnisse sichtbar?',
          content: 'Die volle Wirkung entfaltet sich nach 7-14 Tagen.',
        },
      ],
    },
    cta: {
      title: 'Bereit für Ihre Zähneknirschen-Behandlung (Bruxismus-Behandlung)?',
      description:
        'Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für gesunde Zähne und entspannte Kiefermuskulatur.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=zaehneknirschenbehandlung',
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
      title: 'Marionettenfalten (Merkelfalten) mit Hyaluron behandeln',
      description:
        'Sanfte Behandlung der Marionettenfalten für einen positiveren, jugendlicheren Gesichtsausdruck bei Best of You Aesthetics in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=marionettenfalten',
      },
    },
    overview: {
      title: 'Was sind Marionettenfalten (Merkelfalten)?',
      text: 'Marionettenfalten (Merkelfalten) entstehen von den Mundwinkeln nach unten und können einen traurigen oder müden Gesichtsausdruck verursachen. Sie entwickeln sich durch den natürlichen Alterungsprozess, bei dem die Haut an Elastizität verliert und das Volumen abnimmt. Eine gezielte Hyaluron-Behandlung kann diese Falten sanft auffüllen und für einen positiveren, jugendlicheren Gesichtsausdruck sorgen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Hyaluron-Behandlung bei Marionettenfalten (Merkelfalten)?',
      text: 'Bei der Marionettenfalten-Behandlung (Merkelfalten-Behandlung) wird hochwertige Hyaluronsäure gezielt in die Faltenbereiche injiziert. Das Hyaluron bindet Wasser und sorgt für sofortiges Volumen und Glättung der Falten. Die Behandlung erfolgt mit sehr feinen Nadeln unter lokaler Betäubung und ist nahezu schmerzfrei. Das Ergebnis ist sofort sichtbar und wird in den ersten Tagen noch harmonischer.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Marionettenfalten, Merkelfalten, Mundwinkelfalten, Gesichtsverjüngung, Volumenaufbau',
      behandlungsdauer: '20-30 Minuten',
      betäubung: 'Lokalanästhesie oder Oberflächenanästhesie',
      nachsorge:
        'Kühlen, kein Massieren, Lippenpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 250 €',
    },
    benefits: {
      title: 'Vorteile der Hyaluron Marionettenfalten-Behandlung',
      text: 'Die Hyaluron-Behandlung bei Marionettenfalten bietet zahlreiche Vorteile: Das Ergebnis ist sofort sichtbar und natürlich aussehend. Hyaluron ist biokompatibel und wird vom Körper abgebaut, wodurch es sehr sicher ist. Die Behandlung kann bei Bedarf korrigiert werden. Das Hyaluron sorgt nicht nur für Volumen, sondern auch für mehr Feuchtigkeit und Geschmeidigkeit der Haut.',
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
            'Falls Sie mit dem Ergebnis nicht zufrieden sind, kann das Hyaluron mit einem speziellen Enzym (Hyaluronidase) aufgelöst werden. Dies ist jedoch sehr selten notwendig.',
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
        'Professionelle Behandlung der Nasolabialfalten für eine harmonische Gesichtsform bei Best of You Aesthetics in Bonn',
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
      text: 'Bei der Nasolabialfalten-Behandlung wird hochwertige Hyaluronsäure gezielt in die Faltenbereiche injiziert. Das Hyaluron bindet Wasser und sorgt für sofortiges Volumen und Glättung der Falten. Die Behandlung erfolgt mit sehr feinen Nadeln unter lokaler Betäubung und ist nahezu schmerzfrei. Das Ergebnis ist sofort sichtbar und wird in den ersten Tagen noch harmonischer.',
    },
    keyInfo: {
      anwendungsgebiete: 'Nasolabialfalten, Lachfalten, Gesichtsverjüngung, Volumenaufbau',
      behandlungsdauer: '20-30 Minuten',
      betäubung: 'Lokalanästhesie oder Oberflächenanästhesie',
      nachsorge:
        'Kühlen, kein Massieren, Lippenpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 300 €',
    },
    benefits: {
      title: 'Vorteile der Hyaluron Nasolabialfalten-Behandlung',
      text: 'Die Hyaluron-Behandlung bei Nasolabialfalten bietet zahlreiche Vorteile: Das Ergebnis ist sofort sichtbar und natürlich aussehend. Hyaluron ist biokompatibel und wird vom Körper abgebaut, wodurch es sehr sicher ist. Die Behandlung kann bei Bedarf korrigiert werden. Das Hyaluron sorgt nicht nur für Volumen, sondern auch für mehr Feuchtigkeit und Geschmeidigkeit der Haut.',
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
          title: 'Kann ich nach der Behandlung normal arbeiten?',
          content:
            'Sie können sofort nach der Behandlung wieder Ihren normalen Tätigkeiten nachgehen. Wir empfehlen jedoch manchmal, die Behandlung nach der Arbeit oder an einem freien Tag durchzuführen, da es manchmal zu Schwellungen nach der Behandlung kommen kann. Das finale Ergebnis ist nach 1-2 Tagen erreicht.',
        },
        {
          title: 'Kann das Ergebnis korrigiert werden?',
          content:
            'Falls Sie mit dem Ergebnis nicht zufrieden sind, kann das Hyaluron mit einem speziellen Enzym (Hyaluronidase) aufgelöst werden. Dies ist jedoch sehr selten notwendig.',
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

  'hyaluron-hyaluronidase': {
    hero: {
      title: 'Hyaluronidase (Hylase) Behandlung',
      description:
        'Schnelle und effektive Auflösung von Hyaluron für optimale Ergebnisse bei Best of You Aesthetics in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=hyaluronidase',
      },
    },
    overview: {
      title: 'Was ist Hyaluronidase (Hylase)?',
      text: 'Hyaluronidase (Hylase) ist ein Enzym, das Hyaluronsäure schnell und effektiv auflösen kann. Diese Behandlung wird eingesetzt, wenn eine Korrektur oder vollständige Entfernung von Hyaluron erforderlich ist. Unsere erfahrenen Ärzte verwenden Hyaluronidase präzise und sicher, um optimale Ergebnisse zu erzielen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Hyaluronidase-Behandlung (Hylase-Behandlung)?',
      text: 'Hyaluronidase (Hylase) wird direkt in die behandelte Region injiziert und beginnt sofort, die Hyaluronsäure aufzulösen. Das Enzym baut die Hyaluronsäure-Moleküle ab, wodurch das Volumen reduziert wird. Die Wirkung ist bereits nach wenigen Stunden sichtbar und vollständig nach 24-48 Stunden.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Hyaluron-Korrektur, Überkorrektur-Ausgleich, Volumen-Reduktion, Asymmetrie-Korrektur',
      behandlungsdauer: '15-30 Minuten',
      betäubung: 'Lokalanästhesie möglich',
      nachsorge:
        'Kühlen der behandelten Stelle, 24 Stunden kein Sport, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort',
      kosten: 'ab 200 €',
    },
    benefits: {
      title: 'Vorteile der Hyaluronidase-Behandlung (Hylase-Behandlung)',
      text: 'Die Hyaluronidase-Behandlung bietet schnelle und präzise Korrekturmöglichkeiten. Sie ermöglicht es, unerwünschte Ergebnisse zu korrigieren und die gewünschte Ästhetik zu erreichen. Die Behandlung ist sicher, effektiv und bietet sofortige Verbesserungen.',
    },
    faq: {
      title: 'Häufige Fragen zur Hyaluronidase (Hylase)',
      subtitle: 'Alles was Sie über die Hyaluronidase-Behandlung wissen müssen',
      items: [
        {
          title: 'Wie lange dauert es, bis Hyaluronidase wirkt?',
          content:
            'Die Wirkung beginnt bereits nach wenigen Stunden und ist nach 24-48 Stunden vollständig. Sie werden eine deutliche Reduktion des Volumens bemerken.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir können bei Bedarf eine Lokalanästhesie anwenden, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Kann ich nach der Behandlung normal arbeiten?',
          content:
            'Ja, Sie können sofort nach der Behandlung Ihren normalen Aktivitäten nachgehen. Wir empfehlen jedoch manchmal, die Behandlung nach der Arbeit oder an einem freien Tag durchzuführen, da es manchmal zu Schwellungen nach der Behandlung kommen kann.',
        },
      ],
    },
    cta: {
      title: 'Hyaluronidase-Behandlung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Hyaluronidase-Behandlung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=hyaluronidase',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  'hyaluron-jawlinecontouring': {
    hero: {
      title: 'Jawline Contouring mit Hyaluron',
      description:
        'Definierte und strukturierte Kieferlinie für ein elegantes Profil bei Best of You Aesthetics in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=jawlinecontouring',
      },
    },
    overview: {
      title: 'Was ist Jawline Contouring?',
      text: 'Jawline Contouring mit Hyaluron ist eine innovative Behandlung zur Definition und Strukturierung der Kieferlinie. Durch präzise Injektionen von Hyaluronsäure wird die Kieferlinie konturiert und definiert, was zu einem eleganteren und strukturierteren Profil führt.',
    },
    howItWorks: {
      title: 'Wie funktioniert das Jawline Contouring?',
      text: 'Bei der Behandlung wird Hyaluronsäure strategisch entlang der Kieferlinie injiziert, um Definition und Struktur zu schaffen. Das Hyaluron fügt sich natürlich in das Gewebe ein und sorgt für ein elegantes, natürliches Ergebnis. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Kieferlinie-Definition, Profil-Verschönerung, Gesichtsstruktur, Konturierung',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Massage möglich, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 400 €',
    },
    benefits: {
      title: 'Vorteile des Jawline Contourings',
      text: 'Das Jawline Contouring bietet eine natürliche und elegante Definition der Kieferlinie. Es verbessert das Profil, schafft mehr Struktur im Gesicht und sorgt für ein selbstbewussteres Aussehen. Die Ergebnisse sind sofort sichtbar und halten bis zu 12-18 Monate an.',
    },
    faq: {
      title: 'Häufige Fragen zum Jawline Contouring',
      subtitle: 'Alles was Sie über das Jawline Contouring wissen müssen',
      items: [
        {
          title: 'Wie lange halten die Ergebnisse?',
          content:
            'Die Ergebnisse des Jawline Contourings halten in der Regel 12-18 Monate an, abhängig von der verwendeten Hyaluronsäure und Ihrem individuellen Stoffwechsel.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wann sehe ich die ersten Ergebnisse?',
          content:
            'Die ersten Ergebnisse sind sofort nach der Behandlung sichtbar. Die volle Wirkung entfaltet sich nach 1-2 Wochen, wenn eventuelle Schwellungen abgeklungen sind.',
        },
      ],
    },
    cta: {
      title: 'Jawline Contouring vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für ein Jawline Contouring.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=jawlinecontouring',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  'hyaluron-kinnaufbau': {
    hero: {
      title: 'Kinnaufbau mit Hyaluron',
      description:
        'Definiertes und harmonisches Kinn für ein ausgewogenes Profil bei Best of You Aesthetics in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=kinnaufbau',
      },
    },
    overview: {
      title: 'Was ist ein Kinnaufbau?',
      text: 'Der Kinnaufbau mit Hyaluron ist eine beliebte Behandlung zur Definition und Harmonisierung des Kinns. Durch gezielte Injektionen von Hyaluronsäure wird das Kinn definiert, verlängert oder verbreitert, um ein ausgewogenes und harmonisches Profil zu schaffen.',
    },
    howItWorks: {
      title: 'Wie funktioniert der Kinnaufbau?',
      text: 'Bei der Behandlung wird Hyaluronsäure präzise in das Kinn injiziert, um die gewünschte Form und Definition zu erreichen. Das Hyaluron fügt sich natürlich in das Gewebe ein und sorgt für ein natürliches, harmonisches Ergebnis. Die Behandlung erfolgt mit sehr feinen Nadeln und ist gut tolerierbar.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Kinn-Definition, Profil-Harmonisierung, Kinn-Verlängerung, Gesichtsbalance',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Massage möglich, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 250 €',
    },
    benefits: {
      title: 'Vorteile des Kinnaufbaus',
      text: 'Der Kinnaufbau mit Hyaluron bietet eine natürliche und harmonische Verbesserung des Profils. Er schafft mehr Balance im Gesicht, definiert das Kinn und sorgt für ein selbstbewussteres Aussehen. Die Ergebnisse sind sofort sichtbar und halten bis zu 12-18 Monate an.',
    },
    faq: {
      title: 'Häufige Fragen zum Kinnaufbau',
      subtitle: 'Alles was Sie über den Kinnaufbau wissen müssen',
      items: [
        {
          title: 'Wie viel Hyaluron wird für das Kinn benötigt?',
          content:
            'Die Menge hängt von Ihren individuellen Bedürfnissen ab. In der Regel werden 0,5-2ml Hyaluronsäure verwendet, um das gewünschte Ergebnis zu erzielen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wann sehe ich die endgültigen Ergebnisse?',
          content:
            'Die ersten Ergebnisse sind sofort sichtbar. Die volle Wirkung und die endgültige Form entfalten sich nach 1-2 Wochen.',
        },
      ],
    },
    cta: {
      title: 'Kinnaufbau vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für einen Kinnaufbau.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=kinnaufbau',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  'hyaluron-mundfalten': {
    hero: {
      title: 'Mundfalten mit Hyaluron behandeln',
      description:
        'Natürliche Glättung der Mundfalten für ein verjüngtes Aussehen bei Best of You Aesthetics in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=mundfalten',
      },
    },
    overview: {
      title: 'Was sind Mundfalten (Raucherfalten)?',
      text: 'Raucherfalten, auch als Lippenfältchen oder Mimikfalten bezeichnet, sind feine Linien, die sich um die Lippen herum bilden. Sie entstehen vor allem durch den natürlichen Alterungsprozess, die Auswirkungen des Rauchens, Sonneneinstrahlung und wiederholte Mimik, wie zum Beispiel Lippen bewegen oder Lachen. Diese Falten können das Gesicht müde oder älter erscheinen lassen und können durch das Rauchen verstärkt werden. Eine Behandlung mit Hyaluronsäure kann helfen, diese Falten zu reduzieren und das Hautbild zu verbessern.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Mundfalten-Behandlung?',
      text: 'Bei der Behandlung werden kleine Mengen Hyaluronsäure präzise in die Mundfalten injiziert. Das Hyaluron füllt die Falten auf und glättet sie von innen heraus. Die Behandlung erfolgt mit sehr feinen Nadeln und ist gut tolerierbar. Die Ergebnisse sind sofort sichtbar und halten bis zu 12-18 Monate an.',
    },
    keyInfo: {
      anwendungsgebiete: 'Mundfalten-Glättung, Marionettenfalten, Nasolabialfalten, Verjüngung',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Massage möglich, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 250 €',
    },
    benefits: {
      title: 'Vorteile der Mundfalten-Behandlung (Raucherfalten-Behandlung)',
      text: 'Die Hyaluron-Behandlung der Mundfalten bietet eine natürliche und effektive Verjüngung. Sie glättet die Falten, schafft mehr Volumen im Gesicht und sorgt für ein frisches, jugendliches Aussehen. Die Behandlung ist sicher, hat keine Ausfallzeit und bietet lang anhaltende Ergebnisse.',
    },
    faq: {
      title: 'Häufige Fragen zur Mundfalten-Behandlung',
      subtitle: 'Alles was Sie über die Mundfalten-Behandlung wissen müssen',
      items: [
        {
          title: 'Wie lange halten die Ergebnisse?',
          content:
            'Die Ergebnisse der Mundfalten-Behandlung halten in der Regel 12-18 Monate an, abhängig von der verwendeten Hyaluronsäure und Ihrem individuellen Stoffwechsel.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wann sehe ich die ersten Ergebnisse?',
          content:
            'Die ersten Ergebnisse sind sofort nach der Behandlung sichtbar. Die volle Wirkung entfaltet sich nach 1-2 Wochen, wenn eventuelle Schwellungen abgeklungen sind.',
        },
      ],
    },
    cta: {
      title: 'Mundfalten-Behandlung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Mundfalten-Behandlung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=mundfalten',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  'hyaluron-nasenkorrektur': {
    hero: {
      title: 'Nasenkorrektur mit Hyaluron',
      description:
        'Non-invasive Nasenkorrektur für eine harmonische Nasenform bei Best of You Aesthetics in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=nasenkorrektur',
      },
    },
    overview: {
      title: 'Was ist eine Hyaluron-Nasenkorrektur?',
      text: 'Die Nasenkorrektur mit Hyaluron ist eine innovative, non-invasive Alternative zur chirurgischen Nasenkorrektur. Durch präzise Injektionen von Hyaluronsäure können Nasenform, Nasenrücken und Nasenspitze harmonisiert und korrigiert werden. Diese Behandlung ist sicher und bietet sofortige Ergebnisse.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Hyaluron-Nasenkorrektur?',
      text: 'Bei der Behandlung wird Hyaluronsäure strategisch in verschiedene Bereiche der Nase injiziert, um die gewünschte Form zu erreichen. Das Hyaluron fügt sich natürlich in das Gewebe ein und sorgt für eine harmonische Nasenform. Die Behandlung erfolgt mit sehr feinen Nadeln und ist gut tolerierbar.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Nasenform-Korrektur, Nasenrücken-Glättung, Nasenspitze-Formung, Harmonisierung',
      behandlungsdauer: '30-60 Minuten',
      betäubung: 'Lokalanästhesie empfohlen',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, vorsichtige Berührung, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 300 €',
    },
    benefits: {
      title: 'Vorteile der Hyaluron-Nasenkorrektur',
      text: 'Die Hyaluron-Nasenkorrektur bietet eine sichere und effektive Alternative zur chirurgischen Nasenkorrektur. Sie hat keine Ausfallzeit und bietet sofortige Ergebnisse. Die Behandlung kann bei Bedarf korrigiert oder angepasst werden.',
    },
    faq: {
      title: 'Häufige Fragen zur Hyaluron-Nasenkorrektur',
      subtitle: 'Alles was Sie über die Hyaluron-Nasenkorrektur wissen müssen',
      items: [
        {
          title: 'Wie lange halten die Ergebnisse?',
          content:
            'Die Ergebnisse der Hyaluron-Nasenkorrektur halten in der Regel 12-18 Monate an, abhängig von der verwendeten Hyaluronsäure und Ihrem individuellen Stoffwechsel.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Kann die Behandlung korrigiert werden?',
          content: 'Bei Bedarf kann das Hyaluron mit Hyaluronidase aufgelöst werden.',
        },
      ],
    },
    cta: {
      title: 'Nasenkorrektur vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Hyaluron-Nasenkorrektur.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=nasenkorrektur',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  'hyaluron-russianlipps': {
    hero: {
      title: 'Russian Lipps mit Hyaluron',
      description:
        'Natürliche und elegante Lippenvergrößerung im Russian Lipps Stil bei Best of You Aesthetics in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=russianlipps',
      },
    },
    overview: {
      title: 'Was sind Russian Lipps?',
      text: 'Russian Lipps sind eine spezielle Technik der Lippenvergrößerung, die für natürliche und elegante Ergebnisse bekannt ist. Diese Methode betont die Lippenkontur und schafft ein harmonisches, natürliches Aussehen. Die Behandlung erfolgt mit hochwertiger Hyaluronsäure und ist auf individuelle Gesichtsproportionen abgestimmt.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Russian Lipps Behandlung?',
      text: 'Bei der Russian Lipps Behandlung wird Hyaluronsäure präzise in die Lippenkontur injiziert, um eine natürliche Form zu schaffen. Die Technik betont die Lippenform ohne übertriebene Volumenzunahme. Die Behandlung erfolgt mit sehr feinen Nadeln und ist gut tolerierbar.',
    },
    keyInfo: {
      anwendungsgebiete: 'Lippenvergrößerung, Lippenkontur, natürliche Lippenform, Harmonisierung',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Lippenpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 280 €',
    },
    benefits: {
      title: 'Vorteile der Russian Lipps Behandlung',
      text: 'Die Russian Lipps Behandlung bietet eine natürliche und elegante Lippenvergrößerung. Sie schafft harmonische Proportionen, betont die Lippenkontur und sorgt für ein selbstbewusstes Aussehen. Die Ergebnisse sind sofort sichtbar und halten bis zu 12-18 Monate an.',
    },
    faq: {
      title: 'Häufige Fragen zu Russian Lipps',
      subtitle: 'Alles was Sie über Russian Lipps wissen müssen',
      items: [
        {
          title: 'Wie unterscheiden sich Russian Lipps von normalen Lippenbehandlungen?',
          content:
            'Russian Lipps betonen die Lippenkontur und schaffen eine natürliche Form, während normale Lippenbehandlungen oft mehr Volumen fokussieren.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wann sehe ich die endgültigen Ergebnisse?',
          content:
            'Die ersten Ergebnisse sind sofort sichtbar. Die volle Wirkung und die endgültige Form entfalten sich nach 1-2 Wochen.',
        },
      ],
    },
    cta: {
      title: 'Russian Lipps vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für Russian Lipps.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=russianlipps',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  'hyaluron-traenenrinne': {
    hero: {
      title: 'Tränenrinne mit Hyaluron behandeln',
      description:
        'Natürliche Glättung der Tränenrinne für ein verjüngtes Aussehen bei Best of You Aesthetics in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=traenenrinne',
      },
    },
    overview: {
      title: 'Was ist eine Tränenrinne?',
      text: 'Die Tränenrinne ist eine Falte, die von der inneren Ecke des Auges nach unten verläuft. Sie kann das Gesicht müde und älter wirken lassen. Eine Behandlung mit Hyaluron kann diese Falte effektiv glätten und für ein frisches, verjüngtes Aussehen sorgen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Tränenrinne-Behandlung?',
      text: 'Bei der Behandlung wird Hyaluronsäure präzise in die Tränenrinne injiziert, um sie aufzufüllen und zu glätten. Das Hyaluron fügt sich natürlich in das Gewebe ein und schafft ein natürliches, verjüngtes Aussehen. Die Behandlung erfolgt mit sehr feinen Nadeln und ist gut tolerierbar.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Tränenrinne-Glättung, Augenringe-Behandlung, Verjüngung, Frisches Aussehen',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Massage möglich, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 350 €',
    },
    benefits: {
      title: 'Vorteile der Tränenrinne-Behandlung',
      text: 'Die Hyaluron-Behandlung der Tränenrinne bietet eine natürliche und effektive Verjüngung. Sie glättet die Falte, schafft ein frisches Aussehen und sorgt für mehr Ausstrahlung. Die Behandlung ist sicher, hat keine Ausfallzeit und bietet lang anhaltende Ergebnisse.',
    },
    faq: {
      title: 'Häufige Fragen zur Tränenrinne-Behandlung',
      subtitle: 'Alles was Sie über die Tränenrinne-Behandlung wissen müssen',
      items: [
        {
          title: 'Wie lange halten die Ergebnisse?',
          content:
            'Die Ergebnisse der Tränenrinne-Behandlung halten in der Regel 12-18 Monate an, abhängig von der verwendeten Hyaluronsäure und Ihrem individuellen Stoffwechsel.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wann sehe ich die ersten Ergebnisse?',
          content:
            'Die ersten Ergebnisse sind sofort nach der Behandlung sichtbar. Die volle Wirkung entfaltet sich nach 1-2 Wochen, wenn eventuelle Schwellungen abgeklungen sind.',
        },
      ],
    },
    cta: {
      title: 'Tränenrinne-Behandlung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Tränenrinne-Behandlung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=traenenrinne',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  'hyaluron-vlift': {
    hero: {
      title: 'V-Lift mit Hyaluron',
      description:
        'Natürliches Gesichtslifting für ein verjüngtes und straffes Aussehen bei Best of You Aesthetics in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=vlift',
      },
    },
    overview: {
      title: 'Was ist ein V-Lift?',
      text: 'Der V-Lift mit Hyaluron ist eine innovative Behandlung, die ein natürliches Gesichtslifting ohne Operation erreicht. Durch strategische Injektionen von Hyaluronsäure wird das Gesicht von innen heraus gestrafft und verjüngt, was zu einem V-förmigen, jugendlichen Gesichtsprofil führt.',
    },
    howItWorks: {
      title: 'Wie funktioniert der V-Lift?',
      text: 'Bei der V-Lift Behandlung wird Hyaluronsäure strategisch in verschiedene Bereiche des Gesichts injiziert, um ein natürliches Lifting-Effekt zu erzielen. Das Hyaluron hebt und strafft das Gewebe, schafft mehr Definition und sorgt für ein jugendliches, straffes Aussehen.',
    },
    keyInfo: {
      anwendungsgebiete: 'Gesichtslifting, V-Form-Profil, Straffung, Verjüngung, Definition',
      behandlungsdauer: '45-60 Minuten',
      betäubung: 'Lokalanästhesie empfohlen',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Massage möglich, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 400 €',
    },
    benefits: {
      title: 'Vorteile des V-Lifts',
      text: 'Der V-Lift mit Hyaluron bietet eine natürliche Alternative zur chirurgischen Gesichtsstraffung. Er schafft ein jugendliches, definiertes Gesichtsprofil, strafft das Gewebe und sorgt für mehr Ausstrahlung. Die Behandlung ist sicher und bietet sofortige Ergebnisse.',
    },
    faq: {
      title: 'Häufige Fragen zum V-Lift',
      subtitle: 'Alles was Sie über den V-Lift wissen müssen',
      items: [
        {
          title: 'Wie lange halten die Ergebnisse?',
          content:
            'Die Ergebnisse des V-Lifts halten in der Regel 12-18 Monate an, abhängig von der verwendeten Hyaluronsäure und Ihrem individuellen Stoffwechsel.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wann sehe ich die ersten Ergebnisse?',
          content:
            'Die ersten Ergebnisse sind sofort nach der Behandlung sichtbar. Die volle Wirkung und das endgültige Lifting entfalten sich nach 1-2 Wochen.',
        },
      ],
    },
    cta: {
      title: 'V-Lift vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für einen V-Lift.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=vlift',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  'hyaluron-wangenaufbau': {
    hero: {
      title: 'Wangenaufbau mit Hyaluron',
      description:
        'Natürlicher Wangenaufbau für ein jugendliches und definiertes Gesicht bei Best of You Aesthetics in Bonn',
      categoryBadge: 'hyaluron',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=wangenaufbau',
      },
    },
    overview: {
      title: 'Was ist ein Wangenaufbau?',
      text: 'Der Wangenaufbau mit Hyaluron ist eine beliebte Behandlung zur Wiederherstellung von Volumen und Definition in den Wangen. Durch gezielte Injektionen von Hyaluronsäure werden die Wangen aufgefüllt und konturiert, was zu einem jugendlichen und definierten Gesicht führt.',
    },
    howItWorks: {
      title: 'Wie funktioniert der Wangenaufbau?',
      text: 'Bei der Behandlung wird Hyaluronsäure präzise in die Wangen injiziert, um Volumen zu schaffen und die Gesichtskontur zu definieren. Das Hyaluron fügt sich natürlich in das Gewebe ein und sorgt für ein natürliches, jugendliches Aussehen. Die Behandlung erfolgt mit sehr feinen Nadeln und ist gut tolerierbar.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Wangenaufbau, Gesichtskontur, Volumen-Restaurierung, Verjüngung, Definition',
      behandlungsdauer: '45-60 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Massage möglich, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 300 €',
    },
    benefits: {
      title: 'Vorteile des Wangenaufbaus',
      text: 'Der Wangenaufbau mit Hyaluron bietet eine natürliche und effektive Verjüngung. Er schafft mehr Volumen in den Wangen, definiert die Gesichtskontur und sorgt für ein jugendliches, straffes Aussehen. Die Ergebnisse sind sofort sichtbar und halten bis zu 12-18 Monate an.',
    },
    faq: {
      title: 'Häufige Fragen zum Wangenaufbau',
      subtitle: 'Alles was Sie über den Wangenaufbau wissen müssen',
      items: [
        {
          title: 'Wie viel Hyaluron wird für die Wangen benötigt?',
          content:
            'Die Menge hängt von Ihren individuellen Bedürfnissen ab. In der Regel werden 1-3ml Hyaluronsäure pro Wange verwendet, um das gewünschte Ergebnis zu erzielen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wann sehe ich die endgültigen Ergebnisse?',
          content:
            'Die ersten Ergebnisse sind sofort sichtbar. Die volle Wirkung und die endgültige Form entfalten sich nach 1-2 Wochen.',
        },
      ],
    },
    cta: {
      title: 'Wangenaufbau vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für einen Wangenaufbau.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=wangenaufbau',
      },
      secondaryButton: {
        text: 'Weitere Hyaluron-Behandlungen',
        href: 'behandlungen/hyaluron',
      },
    },
  },

  // Biostimulatoren Treatments
  'biostimulatoren-polynukleotide': {
    hero: {
      title: 'Polynukleotide Behandlung',
      description:
        'Innovative Biostimulatoren-Therapie für natürlich verjüngte Haut bei Best of You Aesthetics in Bonn',
      categoryBadge: 'biostimulatoren',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=polynukleotide',
      },
    },
    overview: {
      title: 'Was sind Polynukleotide?',
      text: 'Polynukleotide sind innovative Biostimulatoren, die aus DNA-Fragmenten bestehen und eine natürliche Regeneration der Haut anregen. Diese Behandlung stimuliert die körpereigene Produktion von Kollagen und Hyaluronsäure, was zu einer sichtbaren Verjüngung und Straffung der Haut führt.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Polynukleotide-Behandlung?',
      text: 'Bei der Behandlung werden Polynukleotide in die Haut injiziert, wo sie als biologische Signale wirken und die natürlichen Regenerationsprozesse der Haut aktivieren. Dies führt zur verstärkten Produktion von Kollagen, Elastin und Hyaluronsäure, was zu einer sichtbaren Verbesserung der Hautqualität führt.',
    },
    keyInfo: {
      anwendungsgebiete: 'Hautverjüngung, Faltenreduktion, Hautstraffung, Regeneration, Anti-Aging',
      behandlungsdauer: '45-60 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Hautpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 350 €',
    },
    benefits: {
      title: 'Vorteile der Polynukleotide-Behandlung',
      text: 'Die Polynukleotide-Behandlung bietet eine natürliche und nachhaltige Verjüngung der Haut. Sie stimuliert die körpereigene Regeneration, verbessert die Hautqualität und sorgt für ein frisches, jugendliches Aussehen. Die Ergebnisse entwickeln sich über mehrere Wochen und halten bis zu 18 Monate an.',
    },
    faq: {
      title: 'Häufige Fragen zu Polynukleotiden',
      subtitle: 'Alles was Sie über die Polynukleotide-Behandlung wissen müssen',
      items: [
        {
          title: 'Wie lange dauert es, bis ich Ergebnisse sehe?',
          content:
            'Die ersten Ergebnisse sind nach 2-3 Wochen sichtbar. Die volle Wirkung entfaltet sich über 6-8 Wochen, da die Hautregeneration Zeit benötigt.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wie oft sollte die Behandlung wiederholt werden?',
          content:
            'Abhängig von Ihrer Haut wird die Behandlungsreihe von Ihren behandelnden Ärzt:innen für Sie abgestimmt. Durchschnittlich empfehlen wir für optimale Ergebnisse 2-3 Behandlungen im Abstand von 4-6 Wochen, gefolgt von jährlichen Auffrischungen.',
        },
      ],
    },
    cta: {
      title: 'Polynukleotide-Behandlung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Polynukleotide-Behandlung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=polynukleotide',
      },
      secondaryButton: {
        text: 'Weitere Biostimulatoren-Behandlungen',
        href: 'behandlungen/biostimulatoren',
      },
    },
  },

  'biostimulatoren-prpbehandlung': {
    hero: {
      title: 'PRP-Behandlung (Platelet Rich Plasma)',
      description:
        'Natürliche Verjüngung mit körpereigenen Wachstumsfaktoren bei Best of You Aesthetics in Bonn',
      categoryBadge: 'biostimulatoren',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=prpbehandlung',
      },
    },
    overview: {
      title: 'Was ist eine PRP-Behandlung?',
      text: 'Die PRP-Behandlung (Platelet Rich Plasma) ist eine innovative Therapie, die körpereigene Wachstumsfaktoren nutzt, um die Hautregeneration zu stimulieren. Dabei wird Blutplasma mit erhöhter Thrombozytenkonzentration gewonnen und in die Haut injiziert, um natürliche Heilungs- und Verjüngungsprozesse zu aktivieren.',
    },
    howItWorks: {
      title: 'Wie funktioniert die PRP-Behandlung?',
      text: 'Bei der Behandlung wird zunächst Blut entnommen und in einer Zentrifuge aufbereitet, um das plättchenreiche Plasma zu gewinnen. Dieses wird dann in die behandelten Hautbereiche injiziert, wo die Wachstumsfaktoren die Produktion von Kollagen, Elastin und neuen Fibroblasten der Haut anregen.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Hautverjüngung, Faltenreduktion, Narbenbehandlung, Haarausfall, Anti-Aging',
      behandlungsdauer: '60-90 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Hautpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 300 €',
    },
    benefits: {
      title: 'Vorteile der PRP-Behandlung',
      text: 'Die PRP-Behandlung nutzt körpereigene Substanzen und ist daher sehr verträglich. Sie fördert die natürliche Hautregeneration, verbessert die Hautqualität und sorgt für ein frisches, verjüngtes Aussehen. Die Behandlung ist sicher und hat keine allergischen Reaktionen zur Folge.',
    },
    faq: {
      title: 'Häufige Fragen zur PRP-Behandlung',
      subtitle: 'Alles was Sie über die PRP-Behandlung wissen müssen',
      items: [
        {
          title: 'Wie lange dauert es, bis ich Ergebnisse sehe?',
          content:
            'Die ersten Ergebnisse sind nach 3-4 Wochen sichtbar. Die volle Wirkung entfaltet sich über 6-8 Wochen, da die Hautregeneration Zeit benötigt.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wie oft sollte die Behandlung wiederholt werden?',
          content:
            'Abhängig von Ihrer Haut wird die Behandlungsreihe von Ihren behandelnden Ärzt:innen für Sie abgestimmt. Durchschnittlich empfehlen wir für optimale Ergebnisse 2-3 Behandlungen im Abstand von 4-6 Wochen, gefolgt von jährlichen Auffrischungen.',
        },
      ],
    },
    cta: {
      title: 'PRP-Behandlung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine PRP-Behandlung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=prpbehandlung',
      },
      secondaryButton: {
        text: 'Weitere Biostimulatoren-Behandlungen',
        href: 'behandlungen/biostimulatoren',
      },
    },
  },

  'biostimulatoren-radiesse': {
    hero: {
      title: 'Radiesse® Behandlung',
      description:
        'Langanhaltende Hautstraffung und Faltenbehandlung bei Best of You Aesthetics in Bonn',
      categoryBadge: 'biostimulatoren',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=radiesse',
      },
    },
    overview: {
      title: 'Was ist Radiesse®?',
      text: 'Radiesse® ist ein innovativer Biostimulator auf Basis von Calcium Hydroxylapatit (CaHA), der sowohl sofortige als auch langfristige Ergebnisse bietet. Das Produkt füllt Falten auf und stimuliert gleichzeitig die körpereigene Kollagenproduktion für nachhaltige Hautverjüngung.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Radiesse®-Behandlung?',
      text: 'Bei der Behandlung wird Radiesse® in die Haut injiziert, wo es sofort Volumen schafft und Falten auffüllt. Gleichzeitig stimuliert das Calcium Hydroxylapatit die körpereigene Kollagenproduktion, was zu einer natürlichen Hautstraffung und -verjüngung führt.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Faltenbehandlung, Hautstraffung, Volumenaufbau, Kollagenstimulation, Anti-Aging',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Massage möglich, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 550 €',
    },
    benefits: {
      title: 'Vorteile der Radiesse®-Behandlung',
      text: 'Radiesse® bietet sowohl sofortige als auch langfristige Ergebnisse. Es füllt Falten auf und stimuliert gleichzeitig die Kollagenproduktion für nachhaltige Hautverjüngung. Die Ergebnisse halten bis zu 12-18 Monate an.',
    },
    faq: {
      title: 'Häufige Fragen zu Radiesse®',
      subtitle: 'Alles was Sie über die Radiesse®-Behandlung wissen müssen',
      items: [
        {
          title: 'Wie lange halten die Ergebnisse?',
          content:
            'Die Ergebnisse der Radiesse®-Behandlung halten in der Regel 12-18 Monate an, da das Produkt sowohl sofortige als auch langfristige Kollagenstimulation bietet.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wann sehe ich die ersten Ergebnisse?',
          content:
            'Die ersten Ergebnisse sind sofort nach der Behandlung sichtbar. Die volle Wirkung durch Kollagenstimulation entfaltet sich über 6-8 Wochen. Die Wirkung hält lange, da Radiesse® zur Bildung von körpereigenem frischen Kollagen stimuliert.',
        },
      ],
    },
    cta: {
      title: 'Radiesse®-Behandlung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Radiesse®-Behandlung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=radiesse',
      },
      secondaryButton: {
        text: 'Weitere Biostimulatoren-Behandlungen',
        href: 'behandlungen/biostimulatoren',
      },
    },
  },

  'biostimulatoren-sculptra': {
    hero: {
      title: 'Sculptra® Behandlung',
      description:
        'Natürliche Hautstraffung durch Kollagenstimulation bei Best of You Aesthetics in Bonn',
      categoryBadge: 'biostimulatoren',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=sculptra',
      },
    },
    overview: {
      title: 'Was ist Sculptra®?',
      text: 'Sculptra® ist ein innovativer Biostimulator auf Basis von Poly-L-Milchsäure (PLLA), der die körpereigene Kollagenproduktion anregt. Die Behandlung führt zu einer natürlichen Hautstraffung und -verjüngung, die sich über mehrere Monate entwickelt.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Sculptra®-Behandlung?',
      text: 'Bei der Behandlung wird Sculptra® in die Haut injiziert, wo es als biologische Matrix wirkt und die körpereigene Kollagenproduktion stimuliert. Dies führt zu einer natürlichen Hautstraffung und -verjüngung, die sich über 3-6 Monate entwickelt.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Hautstraffung, Faltenreduktion, Gesichtskonturierung, Kollagenstimulation, Anti-Aging',
      behandlungsdauer: '45-60 Minuten',
      betäubung: 'Lokalanästhesie empfohlen',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Massage möglich, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 500 €',
    },
    benefits: {
      title: 'Vorteile der Sculptra®-Behandlung',
      text: 'Sculptra® bietet eine natürliche und nachhaltige Hautverjüngung durch Kollagenstimulation. Die Ergebnisse entwickeln sich über mehrere Monate und halten bis zu 2 Jahre an. Die Behandlung ist besonders wirksam bei Hautstraffung und Gesichtskonturierung.',
    },
    faq: {
      title: 'Häufige Fragen zu Sculptra®',
      subtitle: 'Alles was Sie über die Sculptra®-Behandlung wissen müssen',
      items: [
        {
          title: 'Wie lange dauert es, bis ich Ergebnisse sehe?',
          content:
            'Die ersten Ergebnisse sind nach 4-6 Wochen sichtbar. Die volle Wirkung entfaltet sich über 3-6 Monate, da die Kollagenproduktion Zeit benötigt.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wie oft sollte die Behandlung wiederholt werden?',
          content:
            'Abhängig von Ihrer Haut wird die Behandlungsreihe von Ihren behandelnden Ärzt:innen für Sie abgestimmt. Durchschnittlich empfehlen wir für optimale Ergebnisse 2-3 Behandlungen im Abstand von 6-8 Wochen. Die Ergebnisse halten bis zu 2 Jahre an. Langfristig kommt es zu einer Straffung durch Bildung neuer Kollagenfasern in der Haut.',
        },
      ],
    },
    cta: {
      title: 'Sculptra®-Behandlung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Sculptra®-Behandlung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=sculptra',
      },
      secondaryButton: {
        text: 'Weitere Biostimulatoren-Behandlungen',
        href: 'behandlungen/biostimulatoren',
      },
    },
  },

  'biostimulatoren-skinbooster': {
    hero: {
      title: 'Skinbooster Behandlung',
      description:
        'Intensive Hautfeuchtigkeit und natürliche Verjüngung bei Best of You Aesthetics in Bonn',
      categoryBadge: 'biostimulatoren',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=skinbooster',
      },
    },
    overview: {
      title: 'Was sind Skinbooster?',
      text: 'Skinbooster sind spezielle Hyaluronsäure-Injektionen, die tief in die Haut eingebracht werden, um die Hautfeuchtigkeit zu verbessern und eine natürliche Verjüngung zu erreichen. Diese Behandlung sorgt für strahlende, hydratisierte Haut von innen heraus.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Skinbooster-Behandlung?',
      text: 'Bei der Behandlung wird spezielle Hyaluronsäure in sehr feinen Injektionen gleichmäßig in die Haut eingebracht. Es gibt verschiedene Präparate auch mit Zusatzstoffen wie Vitamine, Antioxidantien, Aminosäuren etc. Das Hyaluron bindet Wasser und sorgt für eine intensive Hydratation, was zu strahlender, verjüngter Haut führt.',
    },
    keyInfo: {
      anwendungsgebiete: 'Hautfeuchtigkeit, Hautverjüngung, Strahlkraft, Hydratation, Anti-Aging',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, intensive Hautpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 250 €',
    },
    benefits: {
      title: 'Vorteile der Skinbooster-Behandlung',
      text: 'Skinbooster bieten eine intensive Hydratation der Haut und sorgen für strahlende, verjüngte Haut. Die Behandlung ist besonders wirksam bei trockener Haut und sorgt für ein frisches, gesundes Aussehen.',
    },
    faq: {
      title: 'Häufige Fragen zu Skinboostern',
      subtitle: 'Alles was Sie über die Skinbooster-Behandlung wissen müssen',
      items: [
        {
          title: 'Wie lange halten die Ergebnisse?',
          content:
            'Die Ergebnisse der Skinbooster-Behandlung halten in der Regel 6-9 Monate an, abhängig von Ihrem individuellen Stoffwechsel und Lebensstil.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wie oft sollte die Behandlung wiederholt werden?',
          content:
            'Abhängig von Ihrer Haut wird die Behandlungsreihe von Ihren behandelnden Ärzt:innen für Sie abgestimmt. Durchschnittlich empfehlen wir für optimale Ergebnisse 2-3 Behandlungen im Abstand von 4-6 Wochen, gefolgt von jährlichen Auffrischungen.',
        },
      ],
    },
    cta: {
      title: 'Skinbooster-Behandlung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Skinbooster-Behandlung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=skinbooster',
      },
      secondaryButton: {
        text: 'Weitere Biostimulatoren-Behandlungen',
        href: 'behandlungen/biostimulatoren',
      },
    },
  },

  'biostimulatoren-profhilo': {
    hero: {
      title: 'Profhilo® Behandlung',
      description:
        'Revolutionäre Biostimulatoren-Behandlung für natürlich strahlende, verjüngte Haut bei Best of You Aesthetics in Bonn',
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
      nachsorge:
        'Kühlen, keine Massage, Sonnenschutz, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 300 €',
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
            'Die Wirkung von Profhilo® ist stimulierend und hält in der Regel ca. 12 Monate an. Langfristig verbessert Profhilo® die Hautqualität. Die genaue Dauer und Wirkweise hängt von verschiedenen Faktoren ab, wie Stoffwechsel, Lebensstil und Hauttyp.',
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
            'Mögliche Nebenwirkungen sind leichte Schwellungen oder Rötungen an der Einstichstelle, die jedoch schnell abklingen.',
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
        'Effektive Fettreduktion durch Injektionslipolyse für eine schlankere, definierte Silhouette bei Best of You Aesthetics in Bonn',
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

  // Anti-Aging Treatments
  'anti-aging-dekolleteverjuengung': {
    hero: {
      title: 'Décolletéverjüngung',
      description:
        'Natürliche Verjüngung des Dekolletés für strahlende Haut bei Best of You Aesthetics in Bonn',
      categoryBadge: 'anti-aging',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=dekolleteverjuengung',
      },
    },
    overview: {
      title: 'Was ist eine Décolletéverjüngung?',
      text: 'Die Décolletéverjüngung ist eine spezialisierte Behandlung zur Verjüngung der Haut im Dekolleté-Bereich. Dieser Bereich ist besonders empfindlich und zeigt oft als erstes Zeichen der Hautalterung. Durch gezielte Behandlungen können Falten, Pigmentflecken und Hauterschlaffung effektiv behandelt werden.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Décolletéverjüngung?',
      text: 'Die Behandlung erfolgt durch verschiedene Methoden wie Hyaluron-Injektionen, Laserbehandlungen oder Biostimulatoren. Diese stimulieren die körpereigene Kollagenproduktion und verbessern die Hautqualität. Das Dekolleté wird von innen heraus verjüngt und erhält seine natürliche Strahlkraft zurück.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Dekolleté-Verjüngung, Faltenreduktion, Pigmentflecken, Hautstraffung, Anti-Aging',
      behandlungsdauer: '45-60 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, intensive Hautpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 250 €',
    },
    benefits: {
      title: 'Vorteile der Décolletéverjüngung',
      text: 'Die Décolletéverjüngung bietet eine natürliche und effektive Behandlung der empfindlichen Haut im Dekolleté-Bereich. Sie reduziert Falten, verbessert die Hautstruktur und sorgt für ein jugendliches, strahlendes Aussehen. Die Behandlung ist sicher und bietet lang anhaltende Ergebnisse.',
    },
    faq: {
      title: 'Häufige Fragen zur Décolletéverjüngung',
      subtitle: 'Alles was Sie über die Décolletéverjüngung wissen müssen',
      items: [
        {
          title: 'Wie lange dauert es, bis ich Ergebnisse sehe?',
          content:
            'Die ersten Ergebnisse sind nach 2-3 Wochen sichtbar. Die volle Wirkung entfaltet sich über 6-8 Wochen, da die Hautregeneration Zeit benötigt.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wie oft sollte die Behandlung wiederholt werden?',
          content:
            'Abhängig von Ihrer Haut wird die Behandlungsreihe von Ihren behandelnden Ärzt:innen für Sie abgestimmt. Durchschnittlich empfehlen wir für optimale Ergebnisse 2-3 Behandlungen im Abstand von 4-6 Wochen, gefolgt von jährlichen Auffrischungen.',
        },
      ],
    },
    cta: {
      title: 'Décolletéverjüngung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Décolletéverjüngung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=dekolleteverjuengung',
      },
      secondaryButton: {
        text: 'Weitere Anti-Aging-Behandlungen',
        href: 'behandlungen/anti-aging',
      },
    },
  },

  'anti-aging-fadenlifting': {
    hero: {
      title: 'Fadenlifting',
      description: 'Natürliches Gesichtslifting ohne Operation bei Best of You Aesthetics in Bonn',
      categoryBadge: 'anti-aging',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=fadenlifting',
      },
    },
    overview: {
      title: 'Was ist ein Fadenlifting?',
      text: 'Das Fadenlifting ist eine minimalinvasive Behandlung zur Gesichtsstraffung ohne Operation. Spezielle Fäden werden unter die Haut eingebracht, um das Gewebe zu heben und zu straffen. Diese Methode bietet natürliche und sofortige Ergebnisse mit minimaler Ausfallzeit.',
    },
    howItWorks: {
      title: 'Wie funktioniert das Fadenlifting?',
      text: 'Bei der Behandlung werden resorbierbare Fäden mit kleinen Widerhaken oder Noppen unter die Haut eingebracht. Diese Fäden heben das Gewebe an und stimulieren gleichzeitig die Kollagenproduktion. Das Ergebnis ist ein natürliches Lifting, das sich über mehrere Monate weiter verbessert.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Gesichtslifting, Hautstraffung, Faltenreduktion, Gewebehebung, Anti-Aging',
      behandlungsdauer: '60-90 Minuten',
      betäubung: 'Lokalanästhesie empfohlen',
      nachsorge:
        'Kühlen, 48 Stunden kein Sport, sanfte Gesichtspflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort, vollständig nach 3-5 Tagen',
      kosten: 'ab 400 €',
    },
    benefits: {
      title: 'Vorteile des Fadenliftings',
      text: 'Das Fadenlifting bietet eine natürliche Alternative zur chirurgischen Gesichtsstraffung. Es ist minimalinvasiv, hat kurze Ausfallzeiten und bietet sofortige sowie langfristige Ergebnisse. Die Behandlung ist sicher und die Fäden lösen sich natürlich auf.',
    },
    faq: {
      title: 'Häufige Fragen zum Fadenlifting',
      subtitle: 'Alles was Sie über das Fadenlifting wissen müssen',
      items: [
        {
          title: 'Wie lange halten die Ergebnisse?',
          content:
            'Die Ergebnisse des Fadenliftings halten in der Regel 18-24 Monate an. Die Fäden lösen sich auf, aber das neu gebildete Kollagen sorgt für langfristige Verbesserungen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wann sehe ich die ersten Ergebnisse?',
          content:
            'Die ersten Ergebnisse sind sofort nach der Behandlung sichtbar. Die volle Wirkung entfaltet sich über 3-6 Monate.',
        },
      ],
    },
    cta: {
      title: 'Fadenlifting vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für ein Fadenlifting.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=fadenlifting',
      },
      secondaryButton: {
        text: 'Weitere Anti-Aging-Behandlungen',
        href: 'behandlungen/anti-aging',
      },
    },
  },

  'anti-aging-halsstraffung': {
    hero: {
      title: 'Halsstraffung',
      description:
        'Natürliche Straffung des Halses für ein verjüngtes Aussehen bei Best of You Aesthetics in Bonn',
      categoryBadge: 'anti-aging',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=halsstraffung',
      },
    },
    overview: {
      title: 'Was ist eine Halsstraffung?',
      text: 'Die Halsstraffung ist eine spezialisierte Behandlung zur Verbesserung der Hautqualität und Straffung des Halses. Dieser Bereich zeigt oft früh Zeichen der Hautalterung wie Schlaffheit, Falten und schlaffe Haut. Moderne Behandlungen können diese Probleme effektiv und natürlich angehen.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Halsstraffung?',
      text: 'Die Behandlung erfolgt durch verschiedene Methoden wie Radiofrequenz, Laser oder Biostimulatoren. Diese stimulieren die Kollagenproduktion und straffen die Haut von innen heraus. Die Haut wird fester, elastischer und erhält ihre natürliche Spannkraft zurück.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Halsstraffung, Hautstraffung, Faltenreduktion, Gewebestraffung, Anti-Aging',
      behandlungsdauer: '45-60 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Hautpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 300 €',
    },
    benefits: {
      title: 'Vorteile der Halsstraffung',
      text: 'Die Halsstraffung bietet eine natürliche und effektive Verbesserung der Hautqualität im Halsbereich. Sie strafft schlaffe Haut, reduziert Falten und sorgt für ein jugendliches, definiertes Aussehen. Die Behandlung ist sicher und bietet lang anhaltende Ergebnisse.',
    },
    faq: {
      title: 'Häufige Fragen zur Halsstraffung',
      subtitle: 'Alles was Sie über die Halsstraffung wissen müssen',
      items: [
        {
          title: 'Wie lange dauert es, bis ich Ergebnisse sehe?',
          content:
            'Die ersten Ergebnisse sind nach 2-4 Wochen sichtbar. Die volle Wirkung entfaltet sich über 3-6 Monate, da die Kollagenproduktion Zeit benötigt.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wie oft sollte die Behandlung wiederholt werden?',
          content:
            'Abhängig von Ihrer Haut wird die Behandlungsreihe von Ihren behandelnden Ärzt:innen für Sie abgestimmt. Durchschnittlich empfehlen wir für optimale Ergebnisse 2-3 Behandlungen im Abstand von 4-6 Wochen, gefolgt von jährlichen Auffrischungen.',
        },
      ],
    },
    cta: {
      title: 'Halsstraffung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Halsstraffung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=halsstraffung',
      },
      secondaryButton: {
        text: 'Weitere Anti-Aging-Behandlungen',
        href: 'behandlungen/anti-aging',
      },
    },
  },

  'anti-aging-handverjuengung': {
    hero: {
      title: 'Handverjüngung',
      description:
        'Natürliche Verjüngung der Hände für strahlende Haut bei Best of You Aesthetics in Bonn',
      categoryBadge: 'anti-aging',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=handverjuengung',
      },
    },
    overview: {
      title: 'Was ist eine Handverjüngung?',
      text: 'Die Handverjüngung ist eine spezialisierte Behandlung zur Verjüngung der Haut an den Händen. Die Haut an den Händen ist dünn und zeigt oft früh Zeichen der Hautalterung wie Falten, Pigmentflecken und Volumenverlust. Moderne Behandlungen können diese Probleme effektiv behandeln.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Handverjüngung?',
      text: 'Die Behandlung erfolgt durch verschiedene Methoden wie Hyaluron-Injektionen, Laserbehandlungen oder Biostimulatoren. Diese füllen Volumenverluste auf, reduzieren Falten und verbessern die Hautstruktur. Die Hände erhalten ihre natürliche Jugendlichkeit und Strahlkraft zurück.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Handverjüngung, Volumenaufbau, Faltenreduktion, Pigmentbehandlung, Anti-Aging',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, intensive Handpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 250 €',
    },
    benefits: {
      title: 'Vorteile der Handverjüngung',
      text: 'Die Handverjüngung bietet eine natürliche und effektive Behandlung der empfindlichen Haut an den Händen. Sie füllt Volumenverluste auf, reduziert Falten und sorgt für ein jugendliches, gepflegtes Aussehen. Die Behandlung ist sicher und bietet lang anhaltende Ergebnisse.',
    },
    faq: {
      title: 'Häufige Fragen zur Handverjüngung',
      subtitle: 'Alles was Sie über die Handverjüngung wissen müssen',
      items: [
        {
          title: 'Wie lange dauert es, bis ich Ergebnisse sehe?',
          content:
            'Die ersten Ergebnisse sind nach 1-2 Wochen sichtbar. Die volle Wirkung entfaltet sich über 4-6 Wochen, da die Hautregeneration Zeit benötigt.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wie oft sollte die Behandlung wiederholt werden?',
          content:
            'Abhängig von Ihrer Haut wird die Behandlungsreihe von Ihren behandelnden Ärzt:innen für Sie abgestimmt. Durchschnittlich empfehlen wir für optimale Ergebnisse 2-3 Behandlungen im Abstand von 4-6 Wochen, gefolgt von jährlichen Auffrischungen.',
        },
      ],
    },
    cta: {
      title: 'Handverjüngung vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Handverjüngung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=handverjuengung',
      },
      secondaryButton: {
        text: 'Weitere Anti-Aging-Behandlungen',
        href: 'behandlungen/anti-aging',
      },
    },
  },

  'anti-aging-mesotherapie': {
    hero: {
      title: 'Mesotherapie',
      description:
        'Intensive Hautbehandlung mit Mikroinjektionen bei Best of You Aesthetics in Bonn',
      categoryBadge: 'anti-aging',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=mesotherapie',
      },
    },
    overview: {
      title: 'Was ist Mesotherapie?',
      text: 'Die Mesotherapie ist eine innovative Behandlungsmethode, bei der spezielle Wirkstoffe wie PRP, HA (Hyaluronsäure) und Vitamine direkt in die Haut injiziert werden. Diese Behandlung versorgt die Haut mit essentiellen Nährstoffen und stimuliert die natürlichen Regenerationsprozesse für strahlende, verjüngte Haut.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Mesotherapie?',
      text: 'Bei der Behandlung werden kleine Mengen spezieller Wirkstoffe wie PRP, HA (Hyaluronsäure) und Vitamine mit sehr feinen Nadeln direkt in die Haut injiziert. Diese Wirkstoffe enthalten essenzielle Nährstoffe und Mineralien, die die Hautregeneration stimulieren und die Hautqualität von innen heraus verbessern.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Hautverjüngung, Nährstoffversorgung, Regeneration, Anti-Aging, Hautqualität',
      behandlungsdauer: '30-45 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, intensive Hautpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 250 €',
    },
    benefits: {
      title: 'Vorteile der Mesotherapie',
      text: 'Die Mesotherapie bietet eine natürliche und effektive Behandlung der Haut durch gezielte Nährstoffversorgung. Sie verbessert die Hautqualität, stimuliert die Regeneration und sorgt für ein frisches, gesundes Aussehen. Die Behandlung ist sicher und hat keine Ausfallzeit.',
    },
    faq: {
      title: 'Häufige Fragen zur Mesotherapie',
      subtitle: 'Alles was Sie über die Mesotherapie wissen müssen',
      items: [
        {
          title: 'Wie lange dauert es, bis ich Ergebnisse sehe?',
          content:
            'Die ersten Ergebnisse sind nach 1-2 Wochen sichtbar. Die volle Wirkung entfaltet sich über 4-6 Wochen, da die Hautregeneration Zeit benötigt.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wie oft sollte die Behandlung wiederholt werden?',
          content:
            'Für optimale Ergebnisse empfehlen wir 4-6 Behandlungen im Abstand von 2-3 Wochen, gefolgt von monatlichen Auffrischungen.',
        },
      ],
    },
    cta: {
      title: 'Mesotherapie vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Mesotherapie.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=mesotherapie',
      },
      secondaryButton: {
        text: 'Weitere Anti-Aging-Behandlungen',
        href: 'behandlungen/anti-aging',
      },
    },
  },

  'anti-aging-prpbehandlungantiaging': {
    hero: {
      title: 'PRP-Behandlung Anti-Aging',
      description:
        'Natürliche Verjüngung mit körpereigenen Wachstumsfaktoren bei Best of You Aesthetics in Bonn',
      categoryBadge: 'anti-aging',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=prpbehandlungantiaging',
      },
    },
    overview: {
      title: 'Was ist eine PRP-Behandlung Anti-Aging?',
      text: 'Die PRP-Behandlung Anti-Aging ist eine innovative Therapie, die körpereigene Wachstumsfaktoren für eine natürliche Hautverjüngung nutzt. Dabei wird Blutplasma mit erhöhter Thrombozytenkonzentration gewonnen und in die Haut injiziert, um natürliche Heilungs- und Verjüngungsprozesse zu aktivieren.',
    },
    howItWorks: {
      title: 'Wie funktioniert die PRP-Behandlung Anti-Aging?',
      text: 'Bei der Behandlung wird zunächst Blut entnommen und in einer Zentrifuge aufbereitet, um das plättchenreiche Plasma zu gewinnen. Dieses wird dann in die behandelten Hautbereiche injiziert, wo die Wachstumsfaktoren die Produktion von Kollagen, Elastin und neuen Fibroblasten der Haut anregen.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Hautverjüngung, Faltenreduktion, Hautregeneration, Anti-Aging, Kollagenstimulation',
      behandlungsdauer: '60-90 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge:
        'Kühlen, 24 Stunden kein Sport, sanfte Hautpflege, 48 Stunden keine Sauna, 48 Stunden keine direkte Sonneneinstrahlung',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 280 €',
    },
    benefits: {
      title: 'Vorteile der PRP-Behandlung Anti-Aging',
      text: 'Die PRP-Behandlung Anti-Aging nutzt körpereigene Substanzen und ist daher sehr verträglich. Sie fördert die natürliche Hautregeneration, verbessert die Hautqualität und sorgt für ein frisches, verjüngtes Aussehen. Die Behandlung ist sicher und hat keine allergischen Reaktionen zur Folge.',
    },
    faq: {
      title: 'Häufige Fragen zur PRP-Behandlung Anti-Aging',
      subtitle: 'Alles was Sie über die PRP-Behandlung Anti-Aging wissen müssen',
      items: [
        {
          title: 'Wie lange dauert es, bis ich Ergebnisse sehe?',
          content:
            'Die ersten Ergebnisse sind nach 3-4 Wochen sichtbar. Die volle Wirkung entfaltet sich über 6-8 Wochen, da die Hautregeneration Zeit benötigt.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wie oft sollte die Behandlung wiederholt werden?',
          content:
            'Abhängig von Ihrer Haut wird die Behandlungsreihe von Ihren behandelnden Ärzt:innen für Sie abgestimmt. Durchschnittlich empfehlen wir für optimale Ergebnisse 2-3 Behandlungen im Abstand von 4-6 Wochen, gefolgt von jährlichen Auffrischungen.',
        },
      ],
    },
    cta: {
      title: 'PRP-Behandlung Anti-Aging vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine PRP-Behandlung Anti-Aging.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=prpbehandlungantiaging',
      },
      secondaryButton: {
        text: 'Weitere Anti-Aging-Behandlungen',
        href: 'behandlungen/anti-aging',
      },
    },
  },

  'anti-aging-sonnengeschaedigtehaut': {
    hero: {
      title: 'Sonnengeschädigte Haut Behandlung',
      description:
        'Reparatur und Verjüngung sonnengeschädigter Haut bei Best of You Aesthetics in Bonn',
      categoryBadge: 'anti-aging',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=sonnengeschaedigtehaut',
      },
    },
    overview: {
      title: 'Was ist die Behandlung sonnengeschädigter Haut?',
      text: 'Die Behandlung sonnengeschädigter Haut ist eine spezialisierte Therapie zur Reparatur und Verjüngung von Haut, die durch UV-Strahlung geschädigt wurde. Diese Behandlung kann Pigmentflecken, Falten, raue Haut und andere Schäden effektiv behandeln und die Hautqualität deutlich verbessern.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Behandlung sonnengeschädigter Haut?',
      text: 'Die Behandlung erfolgt durch verschiedene Methoden wie Laserbehandlungen, chemische Peelings oder Biostimulatoren. Diese stimulieren die Hautregeneration, reduzieren Pigmentflecken und verbessern die Hautstruktur. Die Haut wird von innen heraus repariert und verjüngt.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Sonnenschäden-Reparatur, Pigmentbehandlung, Hautverjüngung, Faltenreduktion, Anti-Aging',
      behandlungsdauer: '45-60 Minuten',
      betäubung: 'Lokalanästhesie oder Kühlung',
      nachsorge: 'Sonnenschutz, 24 Stunden kein Sport, intensive Hautpflege',
      gesellschaftsfähigkeit: 'Sofort / nach 1-2 Tagen',
      kosten: 'ab 320€',
    },
    benefits: {
      title: 'Vorteile der Behandlung sonnengeschädigter Haut',
      text: 'Die Behandlung sonnengeschädigter Haut bietet eine natürliche und effektive Reparatur von UV-Schäden. Sie reduziert Pigmentflecken, verbessert die Hautstruktur und sorgt für ein frisches, gesundes Aussehen. Die Behandlung ist sicher und bietet lang anhaltende Ergebnisse.',
    },
    faq: {
      title: 'Häufige Fragen zur Behandlung sonnengeschädigter Haut',
      subtitle: 'Alles was Sie über die Behandlung sonnengeschädigter Haut wissen müssen',
      items: [
        {
          title: 'Wie lange dauert es, bis ich Ergebnisse sehe?',
          content:
            'Die ersten Ergebnisse sind nach 2-3 Wochen sichtbar. Die volle Wirkung entfaltet sich über 6-8 Wochen, da die Hautregeneration Zeit benötigt.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie oder Kühlung, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Wie oft sollte die Behandlung wiederholt werden?',
          content:
            'Für optimale Ergebnisse empfehlen wir 3-4 Behandlungen im Abstand von 4-6 Wochen, gefolgt von jährlichen Auffrischungen.',
        },
      ],
    },
    cta: {
      title: 'Behandlung sonnengeschädigter Haut vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für die Behandlung sonnengeschädigter Haut.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=sonnengeschaedigtehaut',
      },
      secondaryButton: {
        text: 'Weitere Anti-Aging-Behandlungen',
        href: 'behandlungen/anti-aging',
      },
    },
  },

  // Bodyshaping Treatments
  'bodyshaping-abnehmespritze': {
    hero: {
      title: 'Abnehmespritze',
      description:
        'Medizinisch begleitetes Abnehmen mit modernen GLP-1-Präparaten bei Best of You Aesthetics in Bonn',
      categoryBadge: 'bodyshaping',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Beratung vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=abnehmespritze',
      },
    },
    overview: {
      title: 'Was ist die Abnehmespritze?',
      text: 'Die Abnehmespritze bezeichnet moderne Medikamente wie Wegovy®, Saxenda® und Mounjaro®, die zur medizinisch begleiteten Gewichtsreduktion eingesetzt werden. Diese Präparate enthalten Wirkstoffe wie Semaglutid, Liraglutid oder Tirzepatid, die das Sättigungsgefühl erhöhen, den Appetit reduzieren und den Blutzuckerspiegel regulieren. Die Behandlung erfolgt durch regelmäßige Selbstinjektionen unter ärztlicher Begleitung.',
    },
    howItWorks: {
      title: 'Wie funktioniert die Abnehmespritze?',
      text: 'Die Abnehmespritze enthält GLP-1-Agonisten oder GIP/GLP-1-Agonisten, die das natürliche Hormon GLP-1 nachahmen. Diese Wirkstoffe regulieren den Appetit, erhöhen das Sättigungsgefühl und verlangsamen die Magenentleerung. Das Medikament wird einmal wöchentlich subkutan injiziert (meist am Bauch oder Oberschenkel). Die Therapie wird ärztlich begleitet und individuell dosiert.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Gewichtsreduktion, Adipositas-Therapie, medizinisches Abnehmen, Stoffwechselregulation',
      behandlungsdauer: 'Einmalige Injektion pro Woche (Selbstinjektion)',
      betäubung: 'Nicht erforderlich',
      nachsorge: 'Regelmäßige ärztliche Kontrollen, gesunde Ernährung, Bewegung',
      gesellschaftsfähigkeit: 'Sofort',
      kosten: 'ab 450 €',
    },
    benefits: {
      title: 'Vorteile der Abnehmespritze',
      text: 'Die Abnehmespritze bietet eine medizinisch fundierte Methode zur nachhaltigen Gewichtsreduktion. Sie reduziert den Appetit auf natürliche Weise, unterstützt die Blutzuckerregulation und ermöglicht eine kontrollierte Gewichtsabnahme unter ärztlicher Begleitung. Die Behandlung ist sicher, effektiv und wird durch eine individuelle Ernährungs- und Bewegungsberatung ergänzt.',
    },
    faq: {
      title: 'Häufige Fragen zur Abnehmespritze',
      subtitle: 'Alles was Sie über die Abnehmespritze wissen müssen',
      items: [
        {
          title: 'Welche Medikamente werden verwendet?',
          content:
            'Wir verwenden zugelassene Präparate wie Wegovy® (Semaglutid), Saxenda® (Liraglutid) oder Mounjaro® (Tirzepatid). Die Auswahl des geeigneten Medikaments erfolgt individuell nach ausführlicher ärztlicher Beratung.',
        },
        {
          title: 'Wie lange dauert die Behandlung?',
          content:
            'Die Behandlung erfolgt über mehrere Monate. Die genaue Dauer wird individuell festgelegt und hängt von Ihren Zielen und dem Behandlungserfolg ab. Regelmäßige ärztliche Kontrollen begleiten die Therapie.',
        },
        {
          title: 'Für wen eignet sich die Behandlung?',
          content:
            'Die Behandlung eignet sich für Personen mit Übergewicht oder Adipositas, die unter ärztlicher Begleitung abnehmen möchten. Eine ausführliche Anamnese und Beratung ist erforderlich, um die Eignung zu prüfen.',
        },
        {
          title: 'Gibt es Nebenwirkungen?',
          content:
            'Mögliche Nebenwirkungen können Übelkeit, Verdauungsbeschwerden oder Appetitlosigkeit sein, besonders zu Beginn der Therapie. Diese klingen in der Regel nach kurzer Zeit ab. Wir begleiten Sie engmaschig und passen die Dosierung individuell an.',
        },
      ],
    },
    cta: {
      title: 'Beratung zur Abnehmespritze vereinbaren',
      description:
        'Lassen Sie sich von unseren erfahrenen Ärzten ausführlich beraten. Wir erstellen einen individuellen Behandlungsplan für Ihre Gewichtsreduktion.',
      primaryButton: {
        text: 'Beratungstermin vereinbaren',
        href: 'kontakt?treatment=abnehmespritze',
      },
      secondaryButton: {
        text: 'Weitere Bodyshaping-Behandlungen',
        href: 'behandlungen/bodyshaping',
      },
    },
  },

  'bodyshaping-sculptrabody': {
    hero: {
      title: 'Sculptra Body',
      description:
        'Körpershaping und Hautstraffung mit Sculptra bei Best of You Aesthetics in Bonn',
      categoryBadge: 'bodyshaping',
      bgColor: 'bg-gray-50',
      cta: {
        text: 'Termin vereinbaren',
        icon: 'CALENDAR',
        href: 'kontakt?treatment=sculptrabody',
      },
    },
    overview: {
      title: 'Was ist Sculptra Body?',
      text: 'Sculptra Body ist eine innovative Behandlungsmethode zur Körpershaping und Hautstraffung. Dabei wird ein spezieller Biostimulator injiziert, der die körpereigene Kollagenproduktion anregt und für eine natürliche Straffung der Haut sorgt. Diese Behandlung ist besonders effektiv für größere Körperbereiche.',
    },
    howItWorks: {
      title: 'Wie funktioniert Sculptra Body?',
      text: 'Bei der Behandlung wird Sculptra, ein Biostimulator auf Basis von Poly-L-Milchsäure, in die behandelten Körperbereiche injiziert. Dieser Wirkstoff stimuliert die körpereigene Kollagenproduktion und sorgt für eine natürliche Straffung und Volumengewinnung der Haut.',
    },
    keyInfo: {
      anwendungsgebiete:
        'Körpershaping, Hautstraffung, Volumengewinnung, Gesäß, Oberschenkel, Arme',
      behandlungsdauer: '60-90 Minuten',
      betäubung: 'Lokalanästhesie empfohlen',
      nachsorge: 'Kühlen, 48 Stunden kein Sport, Lymphdrainage empfohlen',
      gesellschaftsfähigkeit: 'Sofort, vollständig nach 3-5 Tagen',
      kosten: 'ab 450€',
    },
    benefits: {
      title: 'Vorteile von Sculptra Body',
      text: 'Sculptra Body bietet eine natürliche und langfristige Lösung für Körpershaping und Hautstraffung. Es nutzt körpereigene Prozesse und sorgt für natürliche, anhaltende Ergebnisse. Die Behandlung ist sicher und hat keine chirurgischen Risiken.',
    },
    faq: {
      title: 'Häufige Fragen zu Sculptra Body',
      subtitle: 'Alles was Sie über Sculptra Body wissen müssen',
      items: [
        {
          title: 'Wie lange halten die Ergebnisse?',
          content:
            'Die Ergebnisse von Sculptra Body halten in der Regel 2-3 Jahre an. Das neu gebildete Kollagen sorgt für langfristige Verbesserungen.',
        },
        {
          title: 'Ist die Behandlung schmerzhaft?',
          content:
            'Die Behandlung ist in der Regel gut tolerierbar. Wir verwenden Lokalanästhesie, um das Wohlbefinden zu maximieren.',
        },
        {
          title: 'Für welche Bereiche eignet sich die Behandlung?',
          content:
            'Sculptra Body eignet sich besonders für größere Körperbereiche wie Gesäß, Oberschenkel, Arme oder Bauch.',
        },
      ],
    },
    cta: {
      title: 'Sculptra Body vereinbaren',
      description:
        'Lassen Sie sich von unseren Experten beraten und vereinbaren Sie Ihren Termin für eine Sculptra Body-Behandlung.',
      primaryButton: {
        text: 'Termin vereinbaren',
        href: 'kontakt?treatment=sculptrabody',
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
