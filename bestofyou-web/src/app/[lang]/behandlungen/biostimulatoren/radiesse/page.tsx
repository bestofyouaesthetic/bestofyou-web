import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import { IconType } from '@/util/icons';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function radiessePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return (
    <>
      <HeroSection
        image={{
          src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/biostimulatoren/radiesse/radiesse_2.webp',
          fallbackSrc:
            'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/biostimulatoren/radiesse/radiesse_1.webp',
          alt: 'Radiesse Behandlung',
        }}
        category="biostimulatoren"
        title={<>Radiesse Behandlung</>}
        description="Radiesse in Bonn bei Best of You Aesthetics"
        bgColor="bg-gray-50"
        cta={{
          href: `/${lang}/kontakt?treatment=radiesse`,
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
