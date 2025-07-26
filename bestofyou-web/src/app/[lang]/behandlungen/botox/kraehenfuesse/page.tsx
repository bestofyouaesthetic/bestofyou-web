import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function kraehenfuessePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Kraehenfuesse' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Kraehenfuesse"
      treatmentSlug="kraehenfuesse"
      categoryName="Botox"
      categorySlug="botox"
      description="Sanfte Behandlung der Lachfalten um die Augen für einen frischen, jugendlichen Ausdruck."
      useCases={['Lachfalten', 'Augenfalten', 'Frischer Blick', 'Jugendlicher Ausdruck']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
