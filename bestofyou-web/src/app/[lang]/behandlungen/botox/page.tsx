import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import TextSection from '@/components/TextSection';
import TeaserSection from '@/components/TeaserSection';

interface BotoxPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function BotoxPage({ params }: BotoxPageProps) {
  const { lang } = await params;

  return (
    <>
      <GenericHeader 
        topText="BEHANDLUNGEN" 
        mainTitle="Botox® Behandlungen" 
      />
      
      <TextSection 
        text="Detaillierte Informationen zu unseren Botox®-Behandlungen folgen in Kürze..."
      />
      
      <TeaserSection
        title="🎉 Exklusiv: Eröffnungsangebot Ende September"
        description="Seien Sie einer der Ersten und profitieren Sie von unserem besonderen Eröffnungsrabatt! Tragen Sie sich jetzt in unsere VIP-Liste ein und sichern Sie sich exklusive Vorteile bei der Eröffnung unserer Praxis."
        buttonText="VIP-LISTE BEITRETEN"
        buttonHref={`/${lang}`}
        buttonVariant="primary"
        gradient={true}
      />
      
      <TeaserSection
        title="💬 Haben Sie Fragen oder Interesse?"
        description="Möchten Sie mehr über unsere Botox®-Behandlungen erfahren oder haben Sie spezielle Fragen? Kontaktieren Sie uns gerne – wir beraten Sie ausführlich und individuell zu Ihren Wünschen und Möglichkeiten."
        buttonText="JETZT KONTAKT AUFNEHMEN"
        buttonHref={`/${lang}/kontakt?source=botox-page`}
        buttonVariant="secondary"
        gradient={false}
      />
    </>
  );
}