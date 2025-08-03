import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function botoxPage({ params }: CategoryPageProps) {
  const { lang } = await params;

  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <HeroSection
        image={{
          src: '/botox_lp.png',
          alt: 'Botox Behandlung - Faltenfreie und straffe Haut',
        }}
        category="Botox®"
        title={
          <>
            Faltenfreie und
            <br />
            straffe Haut mit
            <br />
            <span className="text-[#C7B78B]">Botox®</span>
          </>
        }
        description="Entdecken Sie die transformative Kraft von Botox® für ein jugendliches, faltenfreies Aussehen. Unsere erfahrenen Ärzte bieten maßgeschneiderte Behandlungen für natürliche, strahlende Ergebnisse."
        cta={{
          href: `/${lang}/termin-buchen`,
          text: 'Termin buchen',
          icon: 'CALENDAR',
        }}
      />
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
