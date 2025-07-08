import './globals.css';
import { ReactNode } from 'react';
import GitInfoMeta from '@/components/GitInfoMeta';
import { Metadata } from 'next';

// Default metadata for the root URL
export const metadata: Metadata = {
  title: 'BestOfYou - Kommt bald',
  description:
    'Wir sind bald für Sie da! BestOfYou Ästhetik - Ästhetische Medizin in Bonn. Professionelle Behandlungen durch approbierte Ärzte mit persönlicher Beratung.',
  keywords: [
    'Kommt bald',
    'BestOfYou Bonn',
    'Ästhetische Medizin',
    'Approbierte Ärzte',
    'Ärztliche Beratung',
    'Ästhetisch-plastische Chirurgie',
    'Medizinische Behandlungen',
  ],
  openGraph: {
    title: 'BestOfYou - Kommt bald',
    description:
      'Wir sind bald für Sie da! BestOfYou Ästhetik - Ästhetische Medizin in Bonn. Professionelle Behandlungen durch approbierte Ärzte mit persönlicher Beratung.',
    url: 'https://bestofyou-aesthetic.de',
    siteName: 'BestOfYou - Kommt bald',
    locale: 'de_DE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BestOfYou - Kommt bald',
    description: 'Wir sind bald für Sie da! BestOfYou Ästhetik - Ästhetische Medizin in Bonn.',
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <GitInfoMeta />
      {/* Hidden Netlify form for unsubscribe functionality */}
      <form name="unsubscribe" data-netlify="true" data-netlify-honeypot="bot-field" hidden>
        <input type="email" name="email" />
        <input type="hidden" name="form-name" value="unsubscribe" />
      </form>
      {children}
    </>
  );
}
