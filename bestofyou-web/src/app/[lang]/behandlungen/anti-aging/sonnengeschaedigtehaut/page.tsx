import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function sonnengeschaedigteHautPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Anti-Aging', href: `/${lang}/behandlungen/anti-aging` },
    { name: 'Sonnengeschaedigte Haut' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Sonnengeschaedigte Haut"
      treatmentSlug="sonnengeschaedigtehaut"
      categoryName="Anti-Aging"
      categorySlug="anti-aging"
      description="Behandlung sonnengeschädigter Haut für Regeneration und Verjüngung."
      useCases={['Sonnenschäden', 'Hautregeneration', 'Verjüngung', 'Schutz']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
