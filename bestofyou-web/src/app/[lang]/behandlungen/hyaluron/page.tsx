import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';

interface HyaluronPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function HyaluronPage({ params }: HyaluronPageProps) {
  await params; // Resolve params but don't use lang

  return (
    <>
      <HeroSection
        image={{
          src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/hyaluron/hyaluron.webp',
          alt: 'Hyaluron Behandlungen',
        }}
        categoryBadge="Hyaluron"
        title={<>Hyaluron Behandlungen</>}
        description="Erleben Sie natürliche Volumenkorrektur und Faltenbehandlung mit hochwertigen Hyaluron-Füllern. Unsere spezialisierten Ärzte sorgen für natürliche und harmonische Ergebnisse."
      />

      <TextSection
        text="Detaillierte Informationen zu unseren Hyaluron-Behandlungen folgen in Kürze..."
        className="container-content-y-12 bg-white"
      />
    </>
  );
}
