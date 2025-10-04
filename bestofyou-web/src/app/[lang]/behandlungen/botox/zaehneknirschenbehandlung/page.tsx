import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import { IconType } from '@/util/icons';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function zaehneknirschenbehandlungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return (
    <>
      <HeroSection
        image={{
          src: '/webp-gen/downloaded/zaehneknirschenbehandlung_2.webp',
          alt: 'Zähneknirschen Behandlung mit Botox®',
        }}
        categoryBadge="botox"
        title={<>Zähneknirschen Behandlung mit Botox®</>}
        description="Zähneknirschen Behandlung in Bonn bei Best of You Aesthetics"
        bgColor="bg-gray-50"
        cta={{
          href: `/${lang}/kontakt?treatment=zaehneknirschenbehandlung`,
          text: 'Termin vereinbaren',
          icon: 'CALENDAR' as IconType,
        }}
      />
    </>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
