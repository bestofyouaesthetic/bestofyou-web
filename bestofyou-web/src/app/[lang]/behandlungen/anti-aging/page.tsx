import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';

interface AntiAgingPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function AntiAgingPage({ params }: AntiAgingPageProps) {
  await params; // Resolve params but don't use lang

  return (
    <>
      <HeroSection
        image={{
          src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/anti-aging/anti-aging.webp',
          alt: 'Anti-Aging Behandlungen',
        }}
        categoryBadge="Anti Aging"
        title={<>Anti-Aging Behandlungen</>}
        description="Verlangsamen Sie den Alterungsprozess mit unseren innovativen Anti-Aging-Behandlungen. Für strahlende, jugendliche Haut und ein natürliches, frisches Aussehen."
      />

      <TextSection
        text="Detaillierte Informationen zu unseren Anti-Aging-Behandlungen folgen in Kürze..."
        className="container-content-y-12 bg-white"
      />
    </>
  );
}
