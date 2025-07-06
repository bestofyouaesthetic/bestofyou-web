import { Metadata } from 'next';
import { getAvailableLanguages } from '@/types/translations';
import { Lang } from '@/types/translations';
import '../globals.css';

export const generateStaticParams = async () => {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
};

export const generateMetadata = async (): Promise<Metadata> => {
  return {
    title: 'BestOfYou Aesthetic',
    description: 'Coming Soon - BestOfYou Aesthetic',
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/site.webmanifest',
  };
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  // Ensure the lang is one of the supported languages, default to 'de'
  const lang = (
    ['en', 'de', 'ar'].includes(resolvedParams.lang) ? resolvedParams.lang : 'de'
  ) as Lang;
  const isRTL = lang === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={dir} className={isRTL ? 'rtl' : 'ltr'}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>BestOfYou Ästhetik</title>
      </head>
      <body className={`${isRTL ? 'font-sans-ar' : 'font-sans'} bg-gray-50 min-h-screen`}>
        <main className="flex-1 pt-16">
          <div className={isRTL ? 'rtl-override' : ''}>
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
