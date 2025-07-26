import React from 'react';
import { notFound } from 'next/navigation';
import { menuConfig } from '@/config/menu';
import { treatmentData } from '@/config/treatment-data';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';
import { Metadata } from 'next';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
    slug: string[];
  }>;
}

// Helper function to create URL-friendly slug
function createSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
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
  return itemKey
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
}

// Generate metadata for treatment pages
export async function generateMetadata({ params }: TreatmentPageProps): Promise<Metadata> {
  const { lang, slug } = await params;

  if (slug.length !== 2) {
    return {
      title: 'Behandlung nicht gefunden - Bestofyou Aesthetics',
      description: 'Die angeforderte Behandlung konnte nicht gefunden werden.',
    };
  }

  const [categorySlug, treatmentSlug] = slug;

  // Find the category
  const category = menuConfig.behandlungen.find(
    cat => createCategorySlug(cat.titleKey) === categorySlug
  );
  if (!category) {
    return {
      title: 'Behandlung nicht gefunden - Bestofyou Aesthetics',
      description: 'Die angeforderte Behandlung konnte nicht gefunden werden.',
    };
  }

  // Find the treatment
  const treatmentKey = category.itemKeys.find(item => createSlug(item) === treatmentSlug);
  if (!treatmentKey) {
    return {
      title: 'Behandlung nicht gefunden - Bestofyou Aesthetics',
      description: 'Die angeforderte Behandlung konnte nicht gefunden werden.',
    };
  }

  const treatmentDisplayName = getTreatmentDisplayName(treatmentKey);
  const categoryDisplayName = getCategoryDisplayName(category.titleKey);
  const treatmentInfo = treatmentData[treatmentKey] || {
    description: `${treatmentDisplayName} ist eine bewährte Behandlungsmethode für verschiedene ästhetische Anliegen.`,
    useCases: ['Behandlung', 'Verjüngung', 'Natürliche Ergebnisse', 'Professionelle Anwendung'],
  };

  const baseUrl = 'https://bestofyou-aesthetic.de';
  const currentUrl = `${baseUrl}/${lang}/behandlungen/${categorySlug}/${treatmentSlug}`;

  return {
    title: `${treatmentDisplayName} Bonn – Bestofyou Aesthetics (ab Sept. 2025)`,
    description: treatmentInfo.description,
    keywords: [
      treatmentDisplayName,
      categoryDisplayName,
      'Bonn',
      'Bestofyou Aesthetics',
      'ästhetische Medizin',
      'Behandlung',
      ...treatmentInfo.useCases,
    ],
    authors: [{ name: 'Bestofyou Aesthetics' }],
    creator: 'Bestofyou Aesthetics',
    publisher: 'Bestofyou Aesthetics',
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: currentUrl,
      languages: {
        'de-DE': `/de/behandlungen/${categorySlug}/${treatmentSlug}`,
        'en-US': `/en/behandlungen/${categorySlug}/${treatmentSlug}`,
      },
    },
    openGraph: {
      title: `${treatmentDisplayName} Bonn – Bestofyou Aesthetics`,
      description: treatmentInfo.description,
      url: currentUrl,
      siteName: 'Bestofyou Aesthetics',
      locale: lang === 'de' ? 'de_DE' : lang === 'en' ? 'en_US' : 'ar_SA',
      type: 'website',
      images: [
        {
          url: `${baseUrl}/logoWithTitel.png`,
          width: 1200,
          height: 630,
          alt: `${treatmentDisplayName} - Bestofyou Aesthetics`,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: 'Bestofyou Aesthetics',
      title: `${treatmentDisplayName} Bonn – Bestofyou Aesthetics`,
      description: treatmentInfo.description,
      images: [`${baseUrl}/logoWithTitel.png`],
    },
  };
}

// Generate static params for all treatment pages
export async function generateStaticParams() {
  const params: Array<{ lang: string; slug: string[] }> = [];

  for (const lang of ['de', 'en', 'ar']) {
    for (const category of menuConfig.behandlungen) {
      const categorySlug = createCategorySlug(category.titleKey);

      for (const treatmentKey of category.itemKeys) {
        const treatmentSlug = createSlug(treatmentKey);
        params.push({
          lang,
          slug: [categorySlug, treatmentSlug],
        });
      }
    }
  }

  return params;
}

export default async function TreatmentPage({ params }: TreatmentPageProps) {
  const { lang, slug } = await params;

  if (slug.length !== 2) {
    notFound();
  }

  const [categorySlug, treatmentSlug] = slug;

  // Find the category
  const category = menuConfig.behandlungen.find(
    cat => createCategorySlug(cat.titleKey) === categorySlug
  );
  if (!category) {
    notFound();
  }

  // Find the treatment
  const treatmentKey = category.itemKeys.find(item => createSlug(item) === treatmentSlug);
  if (!treatmentKey) {
    notFound();
  }

  const treatmentDisplayName = getTreatmentDisplayName(treatmentKey);
  const categoryDisplayName = getCategoryDisplayName(category.titleKey);
  const treatmentInfo = treatmentData[treatmentKey] || {
    description: `${treatmentDisplayName} ist eine bewährte Behandlungsmethode für verschiedene ästhetische Anliegen.`,
    useCases: ['Behandlung', 'Verjüngung', 'Natürliche Ergebnisse', 'Professionelle Anwendung'],
  };

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: categoryDisplayName, href: `/${lang}/behandlungen/${categorySlug}` },
    { name: treatmentDisplayName },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName={treatmentDisplayName}
      treatmentSlug={treatmentSlug}
      categoryName={categoryDisplayName}
      categorySlug={categorySlug}
      description={treatmentInfo.description}
      useCases={treatmentInfo.useCases}
      breadcrumbPath={breadcrumbPath}
    />
  );
}
