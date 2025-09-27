import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';

interface BiostimulatorenPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function BiostimulatorenPage({ params }: BiostimulatorenPageProps) {
  await params; // Resolve params but don't use lang

  return (
    <>
      <HeroSection
        image={{
          src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/biostimulatoren/biostimulatoren.webp',
          alt: 'Biostimulatoren Behandlungen',
        }}
        categoryBadge="Biostimulatoren & Skinbooster"
        title={<>Biostimulatoren Behandlungen</>}
        description="Stimulieren Sie die natürliche Kollagenproduktion mit modernen Biostimulatoren und Skinboostern. Für strahlende, jugendliche Haut durch innovative Behandlungsmethoden."
      />

      <TextSection
        text="Detaillierte Informationen zu unseren Biostimulatoren-Behandlungen folgen in Kürze..."
        className="container-content-y-12 bg-white"
      />
    </>
  );
}
