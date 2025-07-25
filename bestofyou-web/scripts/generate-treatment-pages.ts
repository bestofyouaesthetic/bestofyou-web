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

  return `import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function ${treatmentKey}Page({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href={\`/\${lang}\`} className="hover:text-[#C7B78B]">Home</Link>
            <span className="mx-2">/</span>
            <Link href={\`/\${lang}/behandlungen\`} className="hover:text-[#C7B78B]">Behandlungen</Link>
            <span className="mx-2">/</span>
            <Link href={\`/\${lang}/behandlungen/${categorySlug}\`} className="hover:text-[#C7B78B]">
              ${categoryDisplayName}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#7A4D32]">${treatmentDisplayName}</span>
          </nav>

          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">${treatmentDisplayName}</h1>
          <p className="text-lg text-gray-700">
            Detailed information about ${treatmentDisplayName.toLowerCase()} treatment will be displayed here.
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2>About ${treatmentDisplayName}</h2>
          <p>
            This page will contain comprehensive information about the ${treatmentDisplayName.toLowerCase()} treatment,
            including procedure details, benefits, risks, and what to expect.
          </p>

          <h2>Treatment Process</h2>
          <p>Detailed explanation of the treatment process, duration, and recovery time.</p>

          <h2>Results</h2>
          <p>Information about expected results, timeline, and maintenance requirements.</p>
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
