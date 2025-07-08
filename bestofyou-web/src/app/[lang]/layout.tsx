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
    title: 'BestOfYou - قريباً',
    description:
      'نحن قريباً! BestOfYou للتجميل - الطب التجميلي في بون. خدمات طبية تجميلية مقدمة من أطباء متخصصين مع استشارة مسبقة. تابعونا لمعرفة المزيد عن خدماتنا القادمة.',
    keywords: [
      'قريباً',
      'BestOfYou بون',
      'الطب التجميلي',
      'أطباء تجميل',
      'استشارة طبية',
      'طب التجميل الترميمي',
      'علاجات تجميلية',
    ],
    siteName: 'BestOfYou - قريباً',
    locale: 'ar_SA',
  },
  de: {
    title: 'BestOfYou - Kommt bald',
    description:
      'Wir sind bald für Sie da! BestOfYou Ästhetik - Ästhetische Medizin in Bonn. Professionelle Behandlungen durch approbierte Ärzte mit persönlicher Beratung. Bleiben Sie dran für weitere Informationen zu unseren kommenden Leistungen.',
    keywords: [
      'Kommt bald',
      'BestOfYou Bonn',
      'Ästhetische Medizin',
      'Approbierte Ärzte',
      'Ärztliche Beratung',
      'Ästhetisch-plastische Chirurgie',
      'Medizinische Behandlungen',
    ],
    siteName: 'BestOfYou - Kommt bald',
    locale: 'de_DE',
  },
  en: {
    title: 'BestOfYou - Coming Soon',
    description:
      'Coming soon! BestOfYou Aesthetic - Aesthetic Medicine in Bonn. Professional treatments by licensed physicians with prior consultation. Stay tuned for more information about our upcoming services.',
    keywords: [
      'Coming Soon',
      'BestOfYou Bonn',
      'Aesthetic Medicine',
      'Licensed Physicians',
      'Medical Consultation',
      'Aesthetic Treatments',
      'Medical Aesthetics',
    ],
    siteName: 'BestOfYou - Coming Soon',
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
  const imageUrl = `${baseUrl}/logo_5.webp`;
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
      apple: [{ url: '/logo_5.webp', sizes: '1024x1024', type: 'image/webp' }],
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
