import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function vLiftPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'V Lift' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="V Lift"
      treatmentSlug="vlift"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="V-Lift Technik für eine natürliche Gesichtsverjüngung und -straffung."
      useCases={['Gesichtsverjüngung', 'Straffung', 'V-Lift Technik', 'Natürliche Ergebnisse']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
