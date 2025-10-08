import { Metadata } from 'next';
import { getAvailableLanguages, Lang } from '@/types/translations';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { CookieBanner } from '@/components/CookieConsent';
import ScrollToTop from '@/components/ScrollToTop';

import GAScript from '@/components/GAScript';
import '../globals.css';

export const generateStaticParams = async () => {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
};

// Metadata for each language
const metadataByLang = {
  ar: {
    title: 'الطب التجميلي في بون - بوتوكس®، حمض الهيالورونيك - طبي تجميلي | Best of You',
    description:
      'الطب التجميلي في بون - Best of You. علاجات طبية تجميلية احترافية بالبوتوكس® وحمض الهيالورونيك. نتائج طبيعية من أطباء ذوي خبرة.',
    keywords: [
      'الطب التجميلي بون',
      'Best of You بون',
      'بوتوكس بون',
      'حمض الهيالورونيك بون',
      'علاجات طبية تجميلية',
      'أطباء تجميل',
      'بوتوكس®',
      'علاج التجاعيد',
      'طب التجميل',
    ],
    siteName: 'Best of You - الطب التجميلي',
    locale: 'ar_SA',
  },
  de: {
    title: 'Ästhetik in Bonn Botox®, Hyaluron Medizinisch-ästhetisch | Best of You',
    description:
      'Ästhetik in Bonn - Best of You. Professionelle medizinisch-ästhetische Behandlungen mit Botox® und Hyaluron. Natürliche Ergebnisse durch erfahrene Ärzte.',
    keywords: [
      'Botox Bonn',
      'Botox® Bonn',
      'Botox Behandlung Bonn',
      'Faltenbehandlung Bonn',
      'Best of You Bonn',
      'Ästhetische Medizin Bonn',
      'Botox Arzt Bonn',
      'Botox Praxis Bonn',
      'Gesichtsverjüngung Bonn',
      'Anti-Aging Bonn',
      'Botox Stirnfalten',
      'Botox Krähenfüße',
      'Botox Zornesfalte',
      'Botox Migräne',
      'Botox Hyperhidrose',
      'Hyaluron Bonn',
      'Ästhetik Bonn',
    ],
    siteName: 'Best of You Ästhetik',
    locale: 'de_DE',
  },
  en: {
    title: 'Aesthetics in Bonn - Botox®, Hyaluronic Acid - Medical-Aesthetic | Best of You',
    description:
      'Aesthetics in Bonn - Best of You. Professional medical-aesthetic treatments with Botox® and hyaluronic acid. Natural results by experienced physicians.',
    keywords: [
      'Aesthetics Bonn',
      'Best of You Bonn',
      'Botox Bonn',
      'Hyaluronic Acid Bonn',
      'Medical-Aesthetic Treatments',
      'Aesthetic Medicine',
      'Licensed Physicians',
      'Botox® Treatment',
      'Wrinkle Treatment',
      'Dermal Fillers',
    ],
    siteName: 'Best of You Aesthetics',
    locale: 'en_US',
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Lang }>;
}): Promise<Metadata> {
  // Get the current language from params
  const lang = (await params).lang;
  const meta = metadataByLang[lang] || metadataByLang.de;
  const url = `/${lang}`;

  // Define URLs and site information
  const baseUrl = 'https://bestofyou-aesthetic.de';
  const currentUrl = `${baseUrl}${url}`;
  const imageUrl = `${baseUrl}/logos/logo_2_vertical_og.png?v=2`;
  const siteName = 'Best of You Ästhetik';

  return {
    title: meta.title,
    description: meta.description,
    keywords: [...meta.keywords], // Convert readonly array to mutable array
    authors: [{ name: 'Best of You Ästhetik' }],
    creator: 'Best of You Ästhetik',
    publisher: 'Best of You Ästhetik',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: currentUrl,
      languages: {
        'de-DE': '/de',
        'en-US': '/en',
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: currentUrl,
      siteName: siteName,
      locale: meta.locale,
      type: 'website',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: meta.title,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: siteName,
      title: meta.title,
      description: meta.description,
      images: [imageUrl],
    },
    other: {
      'application-name': siteName,
      'mobile-web-app-capable': 'yes',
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
      title: meta.siteName,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: Lang }>;
}) {
  const { lang } = await params;
  const isRTL = lang === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={dir} className={isRTL ? 'font-sans-ar' : 'font-sans'}>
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
      <body className={`${isRTL ? 'font-sans-ar' : 'font-sans'} min-h-screen`}>
        <ScrollToTop />
        <Header lang={lang} />
        <main>{children}</main>
        <Footer />
        <CookieBanner lang={lang} />
        <GAScript />
      </body>
    </html>
  );
}
