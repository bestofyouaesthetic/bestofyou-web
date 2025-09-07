import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import GenericTwoColumnSection from '@/components/GenericTwoColumnSection';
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
        image={{ src: '/stirnfalten_lp.png', alt: 'Stirnfalten Behandlung mit Botox®' }}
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

      <GenericTwoColumnSection
        image={{
          src: '/faltenbehandlung.webp',
          alt: 'Stirnfalten Behandlung',
        }}
        imagePosition="right"
        title="Stirnfalten effektiv behandeln"
        description="Mit der Botox® Behandlung können wir Stirnfalten gezielt und effektiv reduzieren. Die Behandlung ist schnell, sicher und führt zu natürlich aussehenden Ergebnissen."
        button={{
          text: 'Jetzt beraten lassen',
          href: `/${lang}/kontakt?treatment=stirnfalten`,
        }}
      />
    </>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }]; // Only German for now
}
