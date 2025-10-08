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
    title: 'Best of You - قريباً',
    description:
      'نحن قريباً! Best of You للتجميل - الطب التجميلي في بون. خدمات طبية تجميلية مقدمة من أطباء تجميل مع استشارة مسبقة. تابعونا لمعرفة المزيد عن خدماتنا القادمة.',
    keywords: [
      'قريباً',
      'Best of You بون',
      'الطب التجميلي',
      'أطباء تجميل',
      'استشارة طبية',
      'طب التجميل الترميمي',
      'علاجات تجميلية',
    ],
    siteName: 'Best of You - قريباً',
    locale: 'ar_SA',
  },
  de: {
    title: 'Botox Bonn - Best of You Ästhetik | Professionelle Botox® Behandlungen',
    description:
      'Botox® Behandlungen in Bonn bei Best of You Ästhetik. Professionelle Faltenbehandlung durch erfahrene Ärzte. Natürliche Ergebnisse, persönliche Beratung. Jetzt Termin vereinbaren!',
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
    ],
    siteName: 'Best of You Ästhetik - Botox Bonn',
    locale: 'de_DE',
  },
  en: {
    title: 'Best of You - Coming Soon',
    description:
      'Coming soon! Best of You Aesthetics - Aesthetics Medicine in Bonn. Professional treatments by licensed physicians with prior consultation. Stay tuned for more information about our upcoming services.',
    keywords: [
      'Coming Soon',
      'Best of You Bonn',
      'Aesthetics Medicine',
      'Licensed Physicians',
      'Medical Consultation',
      'Aesthetics Treatments',
      'Medical Aesthetics',
    ],
    siteName: 'Best of You - Coming Soon',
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
  const imageUrl = `${baseUrl}/logos/logo_2_vertical_og.png`;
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
      // Additional Open Graph tags
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': meta.title,
      // WhatsApp specific
      'og:image:secure_url': imageUrl,
      'og:image:type': 'image/png',
      'og:image': imageUrl, // Some platforms need this duplicate
      // Twitter Card alt text
      'twitter:image:alt': meta.title,
    },
    icons: {
      // Main favicon
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon0.svg', type: 'image/svg+xml' },
      ],
      // Apple touch icon for iOS devices
      apple: [{ url: '/logoWithTitel.png', sizes: '1024x1024', type: 'image/png' }],
    },
    // PWA manifest
    manifest: '/manifest.json',

    // PWA settings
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
