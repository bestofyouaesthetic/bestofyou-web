import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function traenenrinnePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'Traenenrinne' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Traenenrinne"
      treatmentSlug="traenenrinne"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="Behandlung der Tränenrinne für einen wachen, erholten Blick."
      useCases={['Tränenrinne', 'Wacher Blick', 'Erholter Ausdruck', 'Augenverjüngung']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
