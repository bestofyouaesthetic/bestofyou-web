import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function jawlineContouringPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'Jawline Contouring' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Jawline Contouring"
      treatmentSlug="jawlinecontouring"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="Definierte Kieferlinie für eine elegante, strukturierte Gesichtsform."
      useCases={['Kieferlinie', 'Gesichtsdefinition', 'Struktur', 'Elegante Form']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
