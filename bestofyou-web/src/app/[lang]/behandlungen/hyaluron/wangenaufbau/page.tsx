import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function wangenaufbauPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'Wangenaufbau' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Wangenaufbau"
      treatmentSlug="wangenaufbau"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="Harmonischer Wangenaufbau für eine jugendliche, strukturierte Gesichtsform."
      useCases={['Wangenaufbau', 'Gesichtsstruktur', 'Jugendlichkeit', 'Harmonie']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
