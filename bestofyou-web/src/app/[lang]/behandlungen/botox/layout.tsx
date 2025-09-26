import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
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

export default function BotoxLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
