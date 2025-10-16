import './globals.css';
import { ReactNode } from 'react';
import { Metadata } from 'next';

// Default metadata for the root URL
export const metadata: Metadata = {
  title: 'Ästhetik in Bonn - Botox®, Hyaluron - Medizinisch-ästhetisch | Best of You',
  description:
    'Ästhetik in Bonn - Best of You. Professionelle medizinisch-ästhetische Behandlungen mit Botox® und Hyaluron. Natürliche Ergebnisse durch erfahrene Ärzte.',
  keywords: [
    'Ästhetik Bonn',
    'Best of You Bonn',
    'Botox Bonn',
    'Hyaluron Bonn',
    'Medizinisch-ästhetische Behandlungen',
    'Ästhetische Medizin',
    'Approbierte Ärzte',
    'Botox® Behandlung',
    'Hyaluronsäure',
    'Faltenbehandlung Bonn',
  ],
  openGraph: {
    title: 'Ästhetik in Bonn - Botox®, Hyaluron - Medizinisch-ästhetisch | Best of You',
    description:
      'Ästhetik in Bonn - Best of You. Professionelle medizinisch-ästhetische Behandlungen mit Botox® und Hyaluron. Natürliche Ergebnisse durch erfahrene Ärzte.',
    url: 'https://bestofyou-aesthetic.de',
    siteName: 'Best of You Ästhetik',
    locale: 'de_DE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ästhetik in Bonn - Botox®, Hyaluron - Medizinisch-ästhetisch | Best of You',
    description:
      'Ästhetik in Bonn - Best of You. Professionelle medizinisch-ästhetische Behandlungen mit Botox® und Hyaluron.',
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: 'any' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
    ],
    shortcut: '/favicon/favicon.ico',
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/favicon/site.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Best of You',
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="de">
      <head>
        <meta charSet="UTF-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, viewport-fit=cover, user-scalable=no"
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body>
        {/* Hidden Netlify form for unsubscribe functionality */}
        <form name="unsubscribe" data-netlify="true" data-netlify-honeypot="bot-field" hidden>
          <input type="email" name="email" />
          <input type="hidden" name="form-name" value="unsubscribe" />
        </form>
        {children}
      </body>
    </html>
  );
}
