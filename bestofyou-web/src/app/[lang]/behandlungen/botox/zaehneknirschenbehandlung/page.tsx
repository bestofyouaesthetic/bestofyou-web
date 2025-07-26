import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function zaehneknirschenBehandlungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Zaehneknirschen Behandlung' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Zaehneknirschen Behandlung"
      treatmentSlug="zaehneknirschenbehandlung"
      categoryName="Botox"
      categorySlug="botox"
      description="Therapeutische Behandlung von Zähneknirschen und Kieferverspannungen."
      useCases={['Zähneknirschen', 'Kieferverspannungen', 'Bruxismus', 'Schmerzlinderung']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
