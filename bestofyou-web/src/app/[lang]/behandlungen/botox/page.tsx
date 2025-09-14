import React from 'react';
import { Lang } from '@/types/translations';
import { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import InteractiveTeaserSection from '@/components/InteractiveTeaserSection';
import StructuredData from '@/components/StructuredData';

interface BotoxPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export async function generateMetadata({ params }: BotoxPageProps): Promise<Metadata> {
  await params; // Acknowledge params but don't use lang for now

  return {
    title: 'Botox Bonn - Best of You Ästhetik | Professionelle Botox® Behandlungen',
    description:
      'Botox® Behandlungen in Bonn bei Best of You Ästhetik. Professionelle Faltenbehandlung durch erfahrene Ärzte. Stirnfalten, Krähenfüße, Zornesfalten. Jetzt Termin vereinbaren!',
    keywords: [
      'Botox Bonn',
      'Botox® Bonn',
      'Botox Behandlung Bonn',
      'Faltenbehandlung Bonn',
      'Botox Stirnfalten Bonn',
      'Botox Krähenfüße Bonn',
      'Botox Zornesfalte Bonn',
      'Botox Arzt Bonn',
      'Botox Praxis Bonn',
      'Best of You Bonn',
      'Ästhetische Medizin Bonn',
      'Gesichtsverjüngung Bonn',
      'Anti-Aging Bonn',
    ],
    openGraph: {
      title: 'Botox Bonn - Best of You Ästhetik | Professionelle Botox® Behandlungen',
      description:
        'Botox® Behandlungen in Bonn bei Best of You Ästhetik. Professionelle Faltenbehandlung durch erfahrene Ärzte. Jetzt Termin vereinbaren!',
      url: 'https://bestofyou-aesthetic.de/behandlungen/botox',
      siteName: 'Best of You Ästhetik',
      locale: 'de_DE',
      type: 'website',
    },
  };
}

export default async function BotoxPage({ params }: BotoxPageProps) {
  const { lang } = await params;

  return (
    <>
      <StructuredData type="MedicalBusiness" data={{}} />
      <StructuredData type="Service" data={{}} />

      <HeroSection
        image={{
          src: 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/botox/botox_2.webp',
          alt: 'Botox® Behandlungen in Bonn - Best of You Ästhetik',
        }}
        category="Botox ®"
        title={<>Botox® Behandlungen in Bonn</>}
        description="Professionelle Botox® Behandlungen in Bonn bei Best of You Ästhetik. Erfahrene Ärzte, natürliche Ergebnisse, persönliche Beratung. Jetzt Termin vereinbaren!"
      />

      <TextSection text="Botox® ist eine der beliebtesten und sichersten Behandlungen in der ästhetischen Medizin. Bei Best of You Ästhetik in Bonn bieten wir professionelle Botox® Behandlungen für Stirnfalten, Krähenfüße, Zornesfalten und weitere Anwendungen. Unsere erfahrenen Ärzte verwenden nur hochwertige Präparate und sorgen für natürliche, harmonische Ergebnisse. Jede Behandlung wird individuell auf Ihre Bedürfnisse abgestimmt." />

      <InteractiveTeaserSection
        lang={lang}
        type="vip"
        title="🎉 Exklusiv: Eröffnungsangebot - Bald verfügbar!"
        description="Seien Sie einer der Ersten und profitieren Sie von unserem besonderen Eröffnungsrabatt! Tragen Sie sich jetzt in unsere VIP-Liste ein und sichern Sie sich exklusive Vorteile bei der voraussichtlichen Eröffnung unserer Praxis."
        buttonText="VIP-LISTE BEITRETEN"
        hideButtonText="FORMULAR AUSBLENDEN"
        buttonVariant="primary"
        gradient={true}
        sourcePath="/behandlungen/botox"
      />

      <InteractiveTeaserSection
        lang={lang}
        type="contact"
        title="💬 Haben Sie Fragen oder Interesse?"
        description="Möchten Sie mehr über unsere Botox®-Behandlungen erfahren oder haben Sie spezielle Fragen? Kontaktieren Sie uns gerne – wir beraten Sie ausführlich und individuell zu Ihren Wünschen und Möglichkeiten."
        buttonText="KONTAKTFORMULAR ÖFFNEN"
        hideButtonText="FORMULAR AUSBLENDEN"
        buttonVariant="secondary"
        gradient={false}
      />
    </>
  );
}
