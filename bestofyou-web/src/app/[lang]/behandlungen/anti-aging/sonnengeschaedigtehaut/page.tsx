import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import { IconType } from '@/util/icons';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function sonnengeschaedigtehautPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return (
    <>
      <HeroSection
        image={{
          src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/sonnengeschaedigtehaut/sonnengeschaedigtehaut_2.webp',
          fallbackSrc:
            'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/sonnengeschaedigtehaut/sonnengeschaedigtehaut_1.webp',
          alt: 'Sonnengeschädigte Haut Behandlung',
        }}
        category="anti-aging"
        title={<>Sonnengeschädigte Haut Behandlung</>}
        description="Sonnengeschädigte Haut Behandlung in Bonn bei Best of You Aesthetics"
        bgColor="bg-gray-50"
        cta={{
          href: `/${lang}/kontakt?treatment=sonnengeschaedigtehaut`,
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
