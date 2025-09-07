import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import { IconType } from '@/util/icons';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function StirnfaltenPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return (
    <>
      <HeroSection
        image={{ src: '/webp-gen/stirnfalten_nbg.webp', alt: 'Stirnfalten Behandlung mit Botox®' }}
        category="Faltenbehandlung"
        title={<>Stirnfalten unterspritzen mit Botox®</>}
        description="Stirnfalten entfernen in Bonn bei Best of You Aesthetics"
        bgColor="bg-gray-50"
        cta={{
          href: `/${lang}/kontakt?treatment=stirnfalten`,
          text: 'Termin vereinbaren',
          icon: 'CALENDAR' as IconType,
        }}
      />
    </>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }]; // Only German for now
}
