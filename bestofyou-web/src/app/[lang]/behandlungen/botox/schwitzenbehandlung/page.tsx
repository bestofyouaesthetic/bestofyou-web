import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function schwitzenBehandlungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Schwitzen Behandlung' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Schwitzen Behandlung"
      treatmentSlug="schwitzenbehandlung"
      categoryName="Botox"
      categorySlug="botox"
      description="Effektive Behandlung von übermäßigem Schwitzen für mehr Komfort und Selbstvertrauen."
      useCases={['Übermäßiges Schwitzen', 'Hyperhidrose', 'Achseln', 'Hände und Füße']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
