import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function hyaluronidasePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'Hyaluronidase' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Hyaluronidase"
      treatmentSlug="hyaluronidase"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="Professionelle Auflösung von Hyaluron-Füllern für natürliche Korrekturen."
      useCases={['Füller-Auflösung', 'Korrektur', 'Natürliche Ergebnisse', 'Sicherheit']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
