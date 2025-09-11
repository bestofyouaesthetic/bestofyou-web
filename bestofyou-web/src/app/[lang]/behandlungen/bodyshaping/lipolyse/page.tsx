import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import { IconType } from '@/util/icons';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function lipolysePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return (
    <>
      <HeroSection
        image={{
          src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/bodyshaping/lipolyse/lipolyse_2.webp',
          fallbackSrc:
            'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/bodyshaping/lipolyse/lipolyse_1.webp',
          alt: 'Lipolyse Behandlung',
        }}
        category="bodyshaping"
        title={<>Lipolyse Behandlung</>}
        description="Lipolyse in Bonn bei Best of You Aesthetics"
        bgColor="bg-gray-50"
        cta={{
          href: `/${lang}/kontakt?treatment=lipolyse`,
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
