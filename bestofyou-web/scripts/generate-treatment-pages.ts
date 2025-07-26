import fs from 'fs';
import path from 'path';
import { menuConfig, MenuConfig, MenuItem } from '../src/config/menu';

// Helper function to create URL-friendly slug
function createSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters except spaces and hyphens
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .trim();
}

// Helper function to create category slug
function createCategorySlug(titleKey: string): string {
  const categorySlugs: Record<string, string> = {
    botox: 'botox',
    hyaluron: 'hyaluron',
    biostimulatoren: 'biostimulatoren',
    antiAging: 'anti-aging',
    bodyshaping: 'bodyshaping',
  };
  return categorySlugs[titleKey] || titleKey;
}

// Helper function to get category display name
function getCategoryDisplayName(titleKey: string): string {
  const categoryNames: Record<string, string> = {
    botox: 'Botox',
    hyaluron: 'Hyaluron',
    biostimulatoren: 'Biostimulatoren',
    antiAging: 'Anti-Aging',
    bodyshaping: 'Body Shaping',
  };
  return categoryNames[titleKey] || titleKey;
}

// Helper function to get treatment display name
function getTreatmentDisplayName(itemKey: string): string {
  // Convert camelCase to Title Case
  return itemKey
    .replace(/([A-Z])/g, ' $1') // Add space before capital letters
    .replace(/^./, str => str.toUpperCase()) // Capitalize first letter
    .trim();
}

// Generate page content
function generatePageContent(categoryKey: string, treatmentKey: string): string {
  const categorySlug = createCategorySlug(categoryKey);
  const treatmentSlug = createSlug(treatmentKey);
  const categoryDisplayName = getCategoryDisplayName(categoryKey);
  const treatmentDisplayName = getTreatmentDisplayName(treatmentKey);

  // Get treatment data
  const treatmentData = getTreatmentData(treatmentKey);

  return `import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function ${treatmentKey}Page({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: \`/\${lang}\` },
    { name: 'Behandlungen', href: \`/\${lang}/behandlungen\` },
    { name: '${categoryDisplayName}', href: \`/\${lang}/behandlungen/${categorySlug}\` },
    { name: '${treatmentDisplayName}' }
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="${treatmentDisplayName}"
      treatmentSlug="${treatmentSlug}"
      categoryName="${categoryDisplayName}"
      categorySlug="${categorySlug}"
      description="${treatmentData.description}"
      useCases={${JSON.stringify(treatmentData.useCases)}}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
`;
}

// Helper function to get treatment data
function getTreatmentData(treatmentKey: string): { description: string; useCases: string[] } {
  const treatmentDataMap: Record<string, { description: string; useCases: string[] }> = {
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
      description:
        'Sanfte Behandlung der Nasenfalten für ein harmonisches und entspanntes Lächeln.',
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
      useCases: [
        'Lippenformung',
        'Lächeln-Definition',
        'Natürliche Lippen',
        'Harmonisches Gesicht',
      ],
    },
    microBotox: {
      description: 'Mikro-Botox für feine, natürliche Verjüngung und Hautverbesserung.',
      useCases: [
        'Feine Falten',
        'Hautverjüngung',
        'Natürliche Ergebnisse',
        'Minimal-invasive Behandlung',
      ],
    },
    migraeneBehandlung: {
      description:
        'Therapeutische Botox-Behandlung zur Linderung von Migräne und Spannungskopfschmerzen.',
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
      description:
        'Sanfte Behandlung der Marionettenfalten für einen positiveren Gesichtsausdruck.',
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
      description:
        'Sanfte Behandlung der Nasolabialfalten für einen frischen, verjüngten Ausdruck.',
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
      useCases: [
        'Hautverjüngung',
        'Körpereigene Faktoren',
        'Natürliche Behandlung',
        'Regeneration',
      ],
    },
    profhilo: {
      description: 'Profhilo-Behandlung für intensive Hautfeuchtigkeit und natürliche Verjüngung.',
      useCases: ['Hautfeuchtigkeit', 'Verjüngung', 'Intensive Pflege', 'Natürliche Ergebnisse'],
    },
    radiesse: {
      description: 'Radiesse-Behandlung für langanhaltende Volumenkorrektur und Hautstraffung.',
      useCases: ['Volumenkorrektur', 'Hautstraffung', 'Langanhaltend', 'Natürliche Form'],
    },
    sculptra: {
      description: 'Sculptra-Behandlung für natürliche Kollagenstimulation und Gesichtsverjüngung.',
      useCases: [
        'Kollagenstimulation',
        'Gesichtsverjüngung',
        'Natürliche Ergebnisse',
        'Langanhaltend',
      ],
    },
    skinbooster: {
      description:
        'Skinbooster-Behandlung für intensive Hautfeuchtigkeit und natürliche Verjüngung.',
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
      description: 'Sculptra Body für natürliche Körperformung und -straffung.',
      useCases: ['Körperformung', 'Straffung', 'Natürliche Ergebnisse', 'Langanhaltend'],
    },
  };

  return (
    treatmentDataMap[treatmentKey] || {
      description: `${getTreatmentDisplayName(treatmentKey)} ist eine bewährte Behandlungsmethode für verschiedene ästhetische Anliegen.`,
      useCases: ['Behandlung', 'Verjüngung', 'Natürliche Ergebnisse', 'Professionelle Anwendung'],
    }
  );
}

// Generate category page content
function generateCategoryPageContent(categoryKey: string): string {
  const categorySlug = createCategorySlug(categoryKey);
  const categoryDisplayName = getCategoryDisplayName(categoryKey);
  const category = menuConfig.behandlungen.find(cat => cat.titleKey === categoryKey);

  if (!category) {
    throw new Error(`Category ${categoryKey} not found`);
  }

  const treatmentLinks = category.itemKeys
    .sort((a, b) => getTreatmentDisplayName(a).localeCompare(getTreatmentDisplayName(b)))
    .map(itemKey => {
      const treatmentSlug = createSlug(itemKey);
      const treatmentDisplayName = getTreatmentDisplayName(itemKey);
      return `            <Link
              href={\`/\${lang}/behandlungen/${categorySlug}/${treatmentSlug}\`}
              className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
            >
              <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">${treatmentDisplayName}</h3>
              <p className="text-gray-600">
                Learn more about ${treatmentDisplayName.toLowerCase()} treatment and its benefits.
              </p>
            </Link>`;
    })
    .join('\n');

  return `import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function ${categoryKey}Page({ params }: CategoryPageProps) {
  const { lang } = await params;

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href={\`/\${lang}\`} className="hover:text-[#C7B78B]">Home</Link>
            <span className="mx-2">/</span>
            <Link href={\`/\${lang}/behandlungen\`} className="hover:text-[#C7B78B]">Behandlungen</Link>
            <span className="mx-2">/</span>
            <span className="text-[#7A4D32]">${categoryDisplayName}</span>
          </nav>

          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">${categoryDisplayName}</h1>
          <p className="text-lg text-gray-700 mb-8">
            Discover our comprehensive range of ${categoryDisplayName.toLowerCase()} treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
${treatmentLinks}
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
`;
}

// Generate main treatments page content
function generateMainTreatmentsPageContent(): string {
  const categoryLinks = menuConfig.behandlungen
    .map(category => {
      const categorySlug = createCategorySlug(category.titleKey);
      const categoryDisplayName = getCategoryDisplayName(category.titleKey);
      const treatmentCount = category.itemKeys.length;

      return `            <Link
              href={\`/\${lang}/behandlungen/${categorySlug}\`}
              className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
            >
              <h3 className="text-2xl font-semibold text-[#7A4D32] mb-3">${categoryDisplayName}</h3>
              <p className="text-gray-600 mb-4">
                Explore our ${treatmentCount} ${categoryDisplayName.toLowerCase()} treatments.
              </p>
              <div className="text-sm text-[#C7B78B] font-medium">View Treatments →</div>
            </Link>`;
    })
    .join('\n');

  return `import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';

interface TreatmentsPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function TreatmentsPage({ params }: TreatmentsPageProps) {
  const { lang } = await params;

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href={\`/\${lang}\`} className="hover:text-[#C7B78B]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#7A4D32]">Behandlungen</span>
          </nav>

          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Behandlungen</h1>
          <p className="text-lg text-gray-700 mb-8">
            Discover our comprehensive range of aesthetic treatments and procedures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
${categoryLinks}
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
`;
}

// Main function
async function main(): Promise<void> {
  console.log('🚀 Starting treatment pages generation...');

  const baseDir = path.join(__dirname, '../src/app/[lang]/behandlungen');

  // Generate main treatments page
  const mainPageContent = generateMainTreatmentsPageContent();
  fs.writeFileSync(path.join(baseDir, 'page.tsx'), mainPageContent);
  console.log('✅ Generated main treatments page');

  // Generate category pages
  for (const category of menuConfig.behandlungen) {
    const categorySlug = createCategorySlug(category.titleKey);
    const categoryDir = path.join(baseDir, categorySlug);

    // Create category directory if it doesn't exist
    if (!fs.existsSync(categoryDir)) {
      fs.mkdirSync(categoryDir, { recursive: true });
    }

    // Generate category page
    const categoryPageContent = generateCategoryPageContent(category.titleKey);
    fs.writeFileSync(path.join(categoryDir, 'page.tsx'), categoryPageContent);
    console.log(`✅ Generated ${category.titleKey} category page`);

    // Generate individual treatment pages
    for (const itemKey of category.itemKeys) {
      const treatmentSlug = createSlug(itemKey);
      const treatmentDir = path.join(categoryDir, treatmentSlug);

      // Create treatment directory if it doesn't exist
      if (!fs.existsSync(treatmentDir)) {
        fs.mkdirSync(treatmentDir, { recursive: true });
      }

      // Generate treatment page
      const treatmentPageContent = generatePageContent(category.titleKey, itemKey);
      fs.writeFileSync(path.join(treatmentDir, 'page.tsx'), treatmentPageContent);
      console.log(`  ✅ Generated ${itemKey} treatment page`);
    }
  }

  console.log('🎉 All treatment pages generated successfully!');
}

// Run the script
main().catch(error => {
  console.error('❌ Error generating treatment pages:', error);
  process.exit(1);
});
