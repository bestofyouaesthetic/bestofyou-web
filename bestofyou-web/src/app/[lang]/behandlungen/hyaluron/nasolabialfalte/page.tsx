import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function nasolabialfaltePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'Nasolabialfalte' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Nasolabialfalte"
      treatmentSlug="nasolabialfalte"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="Sanfte Behandlung der Nasolabialfalten für einen frischen, verjüngten Ausdruck."
      useCases={[
        'Nasolabialfalten',
        'Gesichtsverjüngung',
        'Frischer Ausdruck',
        'Natürliche Ergebnisse',
      ]}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
