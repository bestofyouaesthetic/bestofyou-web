import { Metadata } from 'next';
import { getAvailableLanguages, Lang } from '@/types/translations';
import '../globals.css';

export const generateStaticParams = async () => {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
};

// Metadata for each language
const metadataByLang = {
  ar: {
    title: 'BestOfYou للتجميل - الطب التجميلي في بون',
    description:
      'علاجات تجميلية احترافية في بون. البوتوكس، الفيلر، علاج التجاعيد والمزيد. نتائج طبيعية من خبراء ذوي خبرة.',
    keywords: [
      'بوتوكس بون',
      'فيلر بون',
      'الطب التجميلي بون',
      'علاج التجاعيد',
      'تجديد البشرة',
      'حقن البوتوكس',
      'علاج الوجه',
    ],
    siteName: 'BestOfYou للتجميل',
    locale: 'ar_SA',
  },
  de: {
    title: 'BestOfYou Ästhetik - Ästhetische Medizin in Bonn',
    description:
      'Professionelle ästhetische Behandlungen in Bonn. Botox, Filler, Faltenbehandlung & mehr. Natürliche Ergebnisse von erfahrenen Experten.',
    keywords: [
      'Botox Bonn',
      'Filler Bonn',
      'Ästhetische Medizin Bonn',
      'Faltenbehandlung',
      'Gesichtsverjüngung',
    ],
    siteName: 'BestOfYou Ästhetik',
    locale: 'de_DE',
  },
  en: {
    title: 'BestOfYou Aesthetic - Aesthetic Medicine in Bonn',
    description:
      'Professional aesthetic treatments in Bonn. Botox, fillers, wrinkle treatment & more. Natural results from experienced experts.',
    keywords: [
      'Botox Bonn',
      'Fillers Bonn',
      'Aesthetic Medicine Bonn',
      'Wrinkle Treatment',
      'Facial Rejuvenation',
    ],
    siteName: 'BestOfYou Aesthetic',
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
  const imageUrl = `${baseUrl}/logo_5.png`;
  const siteName = 'BestOfYou Ästhetik';

  return {
    title: meta.title,
    description: meta.description,
    keywords: [...meta.keywords], // Convert readonly array to mutable array
    authors: [{ name: 'BestOfYou Ästhetik' }],
    creator: 'BestOfYou Ästhetik',
    publisher: 'BestOfYou Ästhetik',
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
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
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
    <html lang={lang} dir={dir} className={isRTL ? 'rtl' : 'ltr'}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className={`${isRTL ? 'font-sans-ar' : 'font-sans'} bg-gray-50 min-h-screen`}>
        <main className="flex-1 pt-16">
          <div className={isRTL ? 'rtl-override' : ''}>{children}</div>
        </main>
      </body>
    </html>
  );
}
