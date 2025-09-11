import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import { IconType } from '@/util/icons';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function prpbehandlungantiagingPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return (
    <>
      <HeroSection
        image={{
          src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/prpbehandlungantiaging/prpbehandlungantiaging_2.webp',
          fallbackSrc:
            'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/prpbehandlungantiaging/prpbehandlungantiaging_1.webp',
          alt: 'PRP Anti-Aging Behandlung',
        }}
        category="anti-aging"
        title={<>PRP Anti-Aging Behandlung</>}
        description="PRP Anti-Aging in Bonn bei Best of You Aesthetics"
        bgColor="bg-gray-50"
        cta={{
          href: `/${lang}/kontakt?treatment=prpbehandlungantiaging`,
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
