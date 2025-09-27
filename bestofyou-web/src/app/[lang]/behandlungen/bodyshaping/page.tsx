import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';

interface BodyshapingPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function BodyshapingPage({ params }: BodyshapingPageProps) {
  await params; // Resolve params but don't use lang

  return (
    <>
      <HeroSection
        image={{
          src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/bodyshaping/bodyshaping.webp',
          alt: 'Bodyshaping Behandlungen',
        }}
        categoryBadge="Bodyshaping"
        title={<>Bodyshaping Behandlungen</>}
        description="Erreichen Sie Ihre Traumfigur mit unseren professionellen Bodyshaping-Behandlungen. Für eine natürliche Konturierung und Straffung des Körpers ohne Operation."
      />

      <TextSection
        text="Detaillierte Informationen zu unseren Bodyshaping-Behandlungen folgen in Kürze..."
        className="container-content-y-12 bg-white"
      />
    </>
  );
}
