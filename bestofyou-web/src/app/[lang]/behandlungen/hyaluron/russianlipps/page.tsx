import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function russianLippsPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'Russian Lipps' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Russian Lipps"
      treatmentSlug="russianlipps"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="Russische Lippen-Technik für natürliche, definierte Lippenform."
      useCases={['Lippenformung', 'Definition', 'Natürliche Technik', 'Harmonische Lippen']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
