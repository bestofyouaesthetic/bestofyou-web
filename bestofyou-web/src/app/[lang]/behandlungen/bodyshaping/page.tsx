import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import InteractiveTeaserSection from '@/components/InteractiveTeaserSection';

interface BodyshapingPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function BodyshapingPage({ params }: BodyshapingPageProps) {
  const { lang } = await params;

  return (
    <>
      <HeroSection
        image={{
          src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757509122/behandlungen/bodyshaping/bodyshaping_2.webp',
          fallbackSrc:
            'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757509122/behandlungen/bodyshaping/bodyshaping_1.webp',
          alt: 'Bodyshaping Behandlungen',
        }}
        category="Bodyshaping"
        title={<>Bodyshaping Behandlungen</>}
        description="Erreichen Sie Ihre Traumfigur mit unseren professionellen Bodyshaping-Behandlungen. Für eine natürliche Konturierung und Straffung des Körpers ohne Operation."
      />

      <TextSection text="Detaillierte Informationen zu unseren Bodyshaping-Behandlungen folgen in Kürze..." />

      <InteractiveTeaserSection
        lang={lang}
        type="vip"
        title="🎉 Exklusiv: Eröffnungsangebot voraussichtlich Ende September"
        description="Seien Sie einer der Ersten und profitieren Sie von unserem besonderen Eröffnungsrabatt! Tragen Sie sich jetzt in unsere VIP-Liste ein und sichern Sie sich exklusive Vorteile bei der voraussichtlichen Eröffnung unserer Praxis."
        buttonText="VIP-LISTE BEITRETEN"
        hideButtonText="FORMULAR AUSBLENDEN"
        buttonVariant="primary"
        gradient={true}
        sourcePath="/behandlungen/bodyshaping"
      />

      <InteractiveTeaserSection
        lang={lang}
        type="contact"
        title="💬 Haben Sie Fragen oder Interesse?"
        description="Möchten Sie mehr über unsere Bodyshaping-Behandlungen erfahren oder haben Sie spezielle Fragen? Kontaktieren Sie uns gerne – wir beraten Sie ausführlich und individuell zu Ihren Wünschen und Möglichkeiten."
        buttonText="KONTAKTFORMULAR ÖFFNEN"
        hideButtonText="FORMULAR AUSBLENDEN"
        buttonVariant="secondary"
        gradient={false}
      />
    </>
  );
}
