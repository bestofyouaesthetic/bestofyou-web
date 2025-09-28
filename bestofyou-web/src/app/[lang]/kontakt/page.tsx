import React from 'react';
import { Lang, getAvailableLanguages, isLang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import TextSection from '@/components/TextSection';
import ContactForm from '@/components/ContactForm';

interface KontaktPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function KontaktPage({ params }: KontaktPageProps) {
  const { lang } = await params;

  // Ensure the language is valid
  if (!isLang(lang)) {
    return null; // Will be handled by not-found
  }

  return (
    <>
      <GenericHeader topText="KONTAKT" mainTitle="Wie können wir Ihnen weiterhelfen?" />

      <TextSection 
        text="Wir sind für Sie da, wenn es um Ihre Fragen und detaillierte Informationen zu unseren Behandlungen geht. Nehmen Sie gerne Kontakt mit uns auf – vielleicht begrüßen wir Sie bald persönlich in unserer modernen Praxis im Herzen Bonns. Sie erreichen uns bequem per E-Mail oder direkt über unser praktisches Kontaktformular. Wir freuen uns darauf, von Ihnen zu hören und Ihre individuellen Wünsche zu besprechen!" 
        className="bg-white container-content-y-8"
      />

      <ContactForm lang={lang} title="Kontaktformular" id="formular" />
    </>
  );
}

export async function generateStaticParams() {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
}
